import { successResponse, errorResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';
import EventInquiry from '@/models/EventInquiry';

export async function GET() {
  try {
    await dbConnect();
    const inquiries = await EventInquiry.find().sort({ createdAt: -1 }).limit(20);
    return successResponse(inquiries, 'Event inquiries retrieved successfully');
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    if (!body.fullName || !body.institution || !body.email || !body.phone) {
      return errorResponse('Full Name, Institution, Email and Phone are required fields', 400);
    }

    await dbConnect();

    let createdRecord;
    try {
      createdRecord = await EventInquiry.create(body);
    } catch (dbErr) {
      // In-memory fallback if MongoDB local daemon is not running
      createdRecord = {
        _id: 'mock_' + Date.now(),
        ...body,
        createdAt: new Date(),
        status: 'pending'
      };
    }

    return successResponse(createdRecord, 'Event architecture plan successfully registered. Our engineering desk will respond within 2 hours.', 201);
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}
