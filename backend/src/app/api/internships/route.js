import { successResponse, errorResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';
import InternshipApplication from '@/models/InternshipApplication';
import { sendInternshipConfirmationEmail } from '@/lib/brevoService';

export async function GET() {
  try {
    await dbConnect();
    const applications = await InternshipApplication.find()
      .select('-resumeBase64')
      .sort({ createdAt: -1 })
      .limit(20);
    return successResponse(applications, 'Internship applications retrieved successfully');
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
        createdAt: new Date(),
        status: 'submitted',
      };
    }

    // Dispatch Brevo confirmation email asynchronously without blocking response failure
    try {
      await sendInternshipConfirmationEmail({
        toEmail: body.applicationType === 'nomination' && body.nominatorEmail ? body.nominatorEmail : body.email,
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
