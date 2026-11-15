import mongoose from 'mongoose';

const CodingSubmissionSchema = new mongoose.Schema(
  {
    candidateName: {
      type: String,
      default: 'Aarav Sharma',
    },
    problemId: {
      type: String,
      default: 'PROB-104',
    },
    language: {
      type: String,
      default: 'python3',
    },
    sourceCode: {
      type: String,
      required: true,
    },
    executionTimeMs: {
      type: Number,
      default: 14,
    },
    memoryUsedMb: {
      type: Number,
      default: 26,
    },
    testCasesPassed: {
      type: Number,
      default: 3,
    },
    totalTestCases: {
      type: Number,
      default: 3,
    },
    plagiarismPercentage: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['PASSED', 'TIME_LIMIT_EXCEEDED', 'WRONG_ANSWER', 'COMPILATION_ERROR'],
      default: 'PASSED',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.CodingSubmission || mongoose.model('CodingSubmission', CodingSubmissionSchema);
