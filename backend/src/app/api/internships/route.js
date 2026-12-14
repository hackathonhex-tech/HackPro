import { successResponse, errorResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';
import InternshipApplication from '@/models/InternshipApplication';
import { sendInternshipConfirmationEmail } from '@/lib/brevoService';
import { verifyAdminRequest } from '@/lib/adminAuth';

// Persistent global in-memory fallback store for local dev when Atlas IP isn't whitelisted
if (!global.__hackproInternships) {
  global.__hackproInternships = [];
}

export async function GET(req) {
  try {
    if (!verifyAdminRequest(req)) {
      return errorResponse('Unauthorized: Admin login required to view enrolled students.', 401);
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    await dbConnect();

    // If fetching a single record (e.g., to download/preview PDF resume)
    if (id) {
      try {
        const doc = await InternshipApplication.findById(id);
        if (doc) {
          return successResponse(doc, 'Application detail retrieved');
        }
      } catch (e) {
        // Fallback to memory store
      }
      const memDoc = global.__hackproInternships.find((item) => String(item._id) === String(id));
      if (!memDoc) {
        return errorResponse('Application not found', 404);
      }
      return successResponse(memDoc, 'Application detail retrieved (memory)');
    }

    let dbRecords = [];
    try {
      dbRecords = await InternshipApplication.find()
        .select('-resumeBase64')
        .sort({ createdAt: -1 })
        .limit(200)
        .lean();
    } catch (dbErr) {
      console.warn('⚠️ MongoDB GET internships deferred, serving memory cache:', dbErr.message);
    }

    // Merge DB records + memory records (deduplicated by _id)
    const seenIds = new Set(dbRecords.map((r) => String(r._id)));
    const memOnly = global.__hackproInternships
      .filter((r) => !seenIds.has(String(r._id)))
      .map(({ resumeBase64, ...rest }) => ({ ...rest, hasResume: !!resumeBase64 }));

    const merged = [
      ...memOnly,
      ...dbRecords.map((r) => ({ ...r, hasResume: !!r.resumeFileName })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return successResponse(merged, 'Enrolled internship applications retrieved successfully');
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const requiredFields = [
      'fullName',
      'email',
      'mobile',
      'college',
      'degree',
      'branch',
      'currentYear',
      'graduationYear',
      'preferredTrack',
      'duration',
      'earliestStartDate',
      'workMode',
      'keySkills',
      'resumeFileName',
      'motivation',
    ];

    for (const field of requiredFields) {
      if (!body[field] || String(body[field]).trim() === '') {
        return errorResponse(`Missing required field: ${field}`, 400);
      }
    }

    if (!body.consentAgreed) {
      return errorResponse('Please agree to the privacy consent to submit your application.', 400);
    }

    if (body.resumeFileSize && Number(body.resumeFileSize) > 2 * 1024 * 1024) {
      return errorResponse('Resume PDF exceeds the maximum allowed size of 2 MB.', 400);
    }

    await dbConnect();

    let createdRecord;
    try {
      createdRecord = await InternshipApplication.create(body);
    } catch (dbErr) {
      createdRecord = {
        _id: 'HP-INT-' + Date.now(),
        ...body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'submitted',
      };
      global.__hackproInternships.unshift(createdRecord);
    }

    // Dispatch Brevo confirmation email asynchronously without failing submission
    try {
      await sendInternshipConfirmationEmail({
        toEmail:
          body.applicationType === 'nomination' && body.nominatorEmail
            ? body.nominatorEmail
            : body.email,
        studentName: body.fullName,
        preferredTrack: body.preferredTrack,
        duration: body.duration,
        workMode: body.workMode,
        applicationType: body.applicationType,
        nominatorName: body.nominatorName,
        referenceId: String(createdRecord._id),
      });
    } catch (mailErr) {
      console.warn('⚠️ Internship email dispatch skipped:', mailErr.message);
    }

    const sanitized =
      typeof createdRecord.toObject === 'function' ? createdRecord.toObject() : { ...createdRecord };
    delete sanitized.resumeBase64;

    return successResponse(
      sanitized,
      'Internship application submitted successfully! Check your email for confirmation. We reply within 3 working days.',
      201
    );
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

export async function PATCH(req) {
  try {
    if (!verifyAdminRequest(req)) {
      return errorResponse('Unauthorized: Admin login required.', 401);
    }
    const { id, status } = await req.json();
    const allowedStatuses = ['submitted', 'shortlisted', 'challenge_sent', 'interviewing', 'selected'];

    if (!id || !allowedStatuses.includes(status)) {
      return errorResponse('Valid application id and status are required.', 400);
    }

    await dbConnect();

    let updated = null;
    try {
      updated = await InternshipApplication.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).select('-resumeBase64');
    } catch (e) {
      // Fallback to memory cache
    }

    if (!updated) {
      const idx = global.__hackproInternships.findIndex((item) => String(item._id) === String(id));
      if (idx !== -1) {
        global.__hackproInternships[idx].status = status;
        global.__hackproInternships[idx].updatedAt = new Date().toISOString();
        const { resumeBase64, ...rest } = global.__hackproInternships[idx];
        updated = rest;
      }
    }

    if (!updated) {
      return errorResponse('Application record not found.', 404);
    }

    return successResponse(updated, 'Application status updated');
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

export async function DELETE(req) {
  try {
    if (!verifyAdminRequest(req)) {
      return errorResponse('Unauthorized: Admin login required.', 401);
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return errorResponse('Application id is required.', 400);
    }

    await dbConnect();

    let deleted = false;
    try {
      const res = await InternshipApplication.findByIdAndDelete(id);
      if (res) deleted = true;
    } catch (e) {
      // Try memory fallback
    }

    const prevLen = global.__hackproInternships.length;
    global.__hackproInternships = global.__hackproInternships.filter(
      (item) => String(item._id) !== String(id)
    );
    if (global.__hackproInternships.length < prevLen) deleted = true;

    if (!deleted) {
      return errorResponse('Application record not found.', 404);
    }

    return successResponse({ id }, 'Application removed successfully');
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}
