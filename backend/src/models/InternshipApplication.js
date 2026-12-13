import mongoose from 'mongoose';

const InternshipApplicationSchema = new mongoose.Schema(
  {
    applicationType: {
      type: String,
      enum: ['student', 'nomination'],
      default: 'student',
    },
    // Optional Nominator (Educator / Placement Cell) details when applicationType === 'nomination'
    nominatorName: {
      type: String,
      default: '',
      trim: true,
    },
    nominatorDesignation: {
      type: String,
      default: '',
      trim: true,
    },
    nominatorEmail: {
      type: String,
      default: '',
      lowercase: true,
      trim: true,
    },
    // Student / Candidate details
    fullName: {
      type: String,
      required: [true, 'Student full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    cityState: {
      type: String,
      default: '',
      trim: true,
    },
    college: {
      type: String,
      required: [true, 'College or university name is required'],
      trim: true,
    },
    degree: {
      type: String,
      required: [true, 'Degree is required'],
      default: 'B.E. / B.Tech',
    },
    branch: {
      type: String,
      required: [true, 'Branch or specialisation is required'],
      trim: true,
    },
    currentYear: {
      type: String,
      required: [true, 'Current year is required'],
      default: '1st year',
    },
    graduationYear: {
      type: String,
      required: [true, 'Year of graduation is required'],
      trim: true,
    },
    cgpa: {
      type: String,
      default: '',
      trim: true,
    },
    // Internship Preferences
    preferredTrack: {
      type: String,
      required: [true, 'Preferred track is required'],
      default: 'Full-Stack Development',
    },
    secondChoice: {
      type: String,
      default: 'No preference',
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      default: '4 weeks',
    },
    earliestStartDate: {
      type: String,
      required: [true, 'Earliest start date is required'],
    },
    workMode: {
      type: String,
      required: [true, 'Work mode is required'],
      default: 'Remote',
    },
    preferredLocation: {
      type: String,
      default: '',
      trim: true,
    },
    keySkills: {
      type: String,
      required: [true, 'Key skills are required'],
      trim: true,
    },
    // Proof of Work
    githubUrl: {
      type: String,
      default: '',
      trim: true,
    },
    linkedinUrl: {
      type: String,
      default: '',
      trim: true,
    },
    hackproId: {
      type: String,
      default: '',
      trim: true,
    },
    resumeFileName: {
      type: String,
      required: [true, 'Resume PDF filename is required'],
    },
    resumeFileSize: {
      type: Number,
      default: 0,
    },
    resumeBase64: {
      type: String,
      default: '',
    },
    motivation: {
      type: String,
      required: [true, 'Please tell us why you want this internship'],
      trim: true,
    },
    consentAgreed: {
      type: Boolean,
      required: true,
      default: false,
    },
    status: {
      type: String,
      enum: ['submitted', 'shortlisted', 'challenge_sent', 'interviewing', 'selected'],
      default: 'submitted',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.InternshipApplication ||
  mongoose.model('InternshipApplication', InternshipApplicationSchema);
