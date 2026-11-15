import mongoose from 'mongoose';

const DeliverableProductSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
      trim: true,
    },
    teamName: {
      type: String,
      required: true,
    },
    track: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    stage: {
      type: String,
      enum: ['intake', 'audit', 'mvp_roadmap', 'incubated_live'],
      default: 'audit',
    },
    statusBadge: {
      type: String,
      default: 'In Incubation',
    },
    codeQualityScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 88,
    },
    githubRepoUrl: {
      type: String,
      default: '',
    },
    demoUrl: {
      type: String,
      default: '',
    },
    grantStatus: {
      type: String,
      default: 'Pre-Seed Evaluation',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.DeliverableProduct || mongoose.model('DeliverableProduct', DeliverableProductSchema);
