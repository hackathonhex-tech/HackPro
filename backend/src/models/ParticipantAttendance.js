import mongoose from 'mongoose';

const ParticipantAttendanceSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      required: true,
      unique: true,
    },
    participantName: {
      type: String,
      required: true,
    },
    college: {
      type: String,
      required: true,
    },
    teamName: {
      type: String,
      required: true,
    },
    track: {
      type: String,
      default: 'FinTech & Smart Contracts',
    },
    isCheckedIn: {
      type: Boolean,
      default: true,
    },
    checkInTimestamp: {
      type: Date,
      default: Date.now,
    },
    scanDurationMs: {
      type: Number,
      default: 800,
    },
    kitAuthorized: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ParticipantAttendance || mongoose.model('ParticipantAttendance', ParticipantAttendanceSchema);
