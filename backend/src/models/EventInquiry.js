import mongoose from 'mongoose';

const EventInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
    },
    institution: {
      type: String,
      required: [true, 'Please provide your institution or company name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an official email address'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Please provide a contact phone number'],
    },
    eventType: {
      type: String,
      default: 'On-Campus Collegiate Hackathon (24h/36h)',
    },
    targetDate: {
      type: String,
      default: 'Upcoming',
    },
    expectedParticipants: {
      type: Number,
      default: 500,
    },
    selectedModules: {
      type: [String],
      default: [
        'Registration & Team Formation',
        'On-Site QR Attendance Desk',
        'Synchronized Problem Statements',
        'Deliverables & Product Incubation'
      ],
    },
    specificRequirements: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'proposal_sent', 'contract_signed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.EventInquiry || mongoose.model('EventInquiry', EventInquirySchema);
