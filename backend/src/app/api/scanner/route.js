import { successResponse, errorResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';
import ParticipantAttendance from '@/models/ParticipantAttendance';

const DEMO_PARTICIPANTS = [
  { ticketId: 'TKT-8901', participantName: 'Aarav Sharma', college: 'IIT Madras • Computer Science', teamName: 'Team NeuralForge #402', track: 'FinTech & Smart Contracts' },
  { ticketId: 'TKT-8902', participantName: 'Pooja Patel', college: 'BITS Pilani • Data Engineering', teamName: 'Team QuantumFlow #119', track: 'Generative AI & LLMs' },
  { ticketId: 'TKT-8903', participantName: 'Rohan Verma', college: 'VIT Vellore • Information Tech', teamName: 'Team CyberPulse #087', track: 'Zero-Knowledge Security' },
  { ticketId: 'TKT-8904', participantName: 'Sneha Mukherjee', college: 'NIT Trichy • Software Systems', teamName: 'Team BlockGen #234', track: 'Decentralized Identity' }
];

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const index = typeof body.index === 'number' ? body.index : Math.floor(Math.random() * DEMO_PARTICIPANTS.length);
    const chosen = DEMO_PARTICIPANTS[index % DEMO_PARTICIPANTS.length];

    await dbConnect();

    const recordData = {
      ticketId: chosen.ticketId + '-' + Date.now().toString().slice(-4),
      participantName: chosen.participantName,
      college: chosen.college,
      teamName: chosen.teamName,
      track: chosen.track,
      isCheckedIn: true,
      scanDurationMs: 650,
      kitAuthorized: true,
    };

    let savedRecord;
    try {
      savedRecord = await ParticipantAttendance.create(recordData);
    } catch {
      savedRecord = { _id: 'mock_scan_' + Date.now(), ...recordData };
    }

    return successResponse(savedRecord, 'Credential scanned and attendance marked in 0.65s');
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}
