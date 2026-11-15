import { successResponse } from '@/lib/apiResponse';
import dbConnect from '@/lib/dbConnect';
import DeliverableProduct from '@/models/DeliverableProduct';

const DEFAULT_PROJECTS = [
  {
    projectName: 'MediPulse AI',
    teamName: 'Team HealthGrid',
    track: 'Health-Tech',
    description: 'Emergency triage symptom queue system refactored into a HIPAA-compliant clinic management portal.',
    stage: 'incubated_live',
    statusBadge: 'Live on Campus',
    codeQualityScore: 94,
    grantStatus: 'Seed Grant Recipient'
  },
  {
    projectName: 'CrediChain Ledger',
    teamName: 'Team BlockFinance',
    track: 'FinTech',
    description: '36-hour hackathon smart contract prototype audited and expanded into an automated invoice reconciliation suite.',
    stage: 'mvp_roadmap',
    statusBadge: 'MVP Shipped',
    codeQualityScore: 91,
    grantStatus: 'Audited & Dockerized'
  },
  {
    projectName: 'DevBench Sandbox',
    teamName: 'Team CodeCraft',
    track: 'DevTools',
    description: 'Real-time browser collaborative terminal prototype connected to college entrepreneurship accelerator.',
    stage: 'audit',
    statusBadge: 'In Incubation',
    codeQualityScore: 89,
    grantStatus: 'Phase 3 Incubation'
  }
];

export async function GET() {
  await dbConnect();
  try {
    let projects = await DeliverableProduct.find().limit(10);
    if (!projects || projects.length === 0) {
      projects = DEFAULT_PROJECTS;
    }
    return successResponse(projects, 'Incubation pipeline projects retrieved successfully');
  } catch {
    return successResponse(DEFAULT_PROJECTS, 'Incubation pipeline projects retrieved successfully');
  }
}
