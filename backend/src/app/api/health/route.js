import { successResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';

export async function GET() {
  const db = await dbConnect();
  return successResponse({
    status: 'healthy',
    service: 'HackPro Next.js Backend API',
    database: db ? 'connected (MongoDB)' : 'in-memory fallback active',
    serverTime: new Date().toISOString(),
  }, 'HackPro Backend API is fully operational');
}
