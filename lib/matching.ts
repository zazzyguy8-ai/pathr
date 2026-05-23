import type { OnboardingAnswers, Career } from "./types";
import { careers as rawCareers } from "./mock-data";

const careerTraits: Record<string, {
  workTypes: string[];
  personality: string[];
  remote: string[];
  lifestyle: string[];
  salaryTier: string[];
  social: string[];
  study: string[];
}> = {
  "drone-inspector": { workTypes: ["technical", "hands-on"], personality: ["introvert", "ambivert"], remote: ["sometimes", "office"], lifestyle: ["travel", "nature"], salaryTier: ["2000-5000"], social: ["solo", "small-team"], study: ["months", "1-2-years"] },
  "luxury-car-sales": { workTypes: ["people"], personality: ["extrovert", "ambivert"], remote: ["office"], lifestyle: ["city", "stable"], salaryTier: ["2000-5000", "5000+"], social: ["public", "small-team"], study: ["months"] },
  "ai-automation": { workTypes: ["technical", "creative"], personality: ["introvert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["travel", "city"], salaryTier: ["2000-5000", "5000+"], social: ["solo", "small-team"], study: ["months", "1-2-years"] },
  "mri-technician": { workTypes: ["technical", "people"], personality: ["ambivert", "introvert"], remote: ["office"], lifestyle: ["stable"], salaryTier: ["2000-5000"], social: ["small-team"], study: ["1-2-years", "unlimited"] },
  "creative-strategist": { workTypes: ["creative", "people"], personality: ["extrovert", "ambivert"], remote: ["mostly-remote", "sometimes"], lifestyle: ["city", "travel"], salaryTier: ["2000-5000", "5000+"], social: ["small-team", "big-team"], study: ["months", "1-2-years"] },
  "ux-designer": { workTypes: ["creative", "technical"], personality: ["introvert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["travel", "city", "stable"], salaryTier: ["2000-5000", "5000+"], social: ["solo", "small-team"], study: ["months", "1-2-years"] },
  "freelance-videographer": { workTypes: ["creative", "hands-on"], personality: ["ambivert", "extrovert"], remote: ["sometimes", "mostly-remote"], lifestyle: ["travel", "city"], salaryTier: ["1000-2000", "2000-5000"], social: ["solo", "small-team"], study: ["months"] },
  "data-analyst": { workTypes: ["technical"], personality: ["introvert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["stable", "city"], salaryTier: ["2000-5000"], social: ["solo", "small-team"], study: ["months", "1-2-years"] },
  "personal-trainer": { workTypes: ["people", "hands-on"], personality: ["extrovert", "ambivert"], remote: ["sometimes", "office"], lifestyle: ["city", "stable"], salaryTier: ["1000-2000", "2000-5000"], social: ["public", "small-team"], study: ["months"] },
  "cybersecurity": { workTypes: ["technical"], personality: ["introvert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["stable", "city"], salaryTier: ["2000-5000", "5000+"], social: ["solo", "small-team"], study: ["1-2-years", "unlimited"] },
  "interior-designer": { workTypes: ["creative", "people"], personality: ["ambivert", "extrovert"], remote: ["sometimes", "mostly-remote"], lifestyle: ["city", "stable"], salaryTier: ["2000-5000"], social: ["solo", "small-team"], study: ["1-2-years"] },
  "ecommerce-brand": { workTypes: ["creative", "technical"], personality: ["introvert", "ambivert", "extrovert"], remote: ["fully-remote"], lifestyle: ["travel", "city"], salaryTier: ["2000-5000", "5000+"], social: ["solo"], study: ["months"] },
  "music-producer": { workTypes: ["creative"], personality: ["introvert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["city", "travel"], salaryTier: ["1000-2000", "2000-5000", "5000+"], social: ["solo"], study: ["months", "1-2-years"] },
  "electrician": { workTypes: ["hands-on", "technical"], personality: ["introvert", "ambivert"], remote: ["office"], lifestyle: ["stable", "nature"], salaryTier: ["2000-5000"], social: ["small-team"], study: ["1-2-years", "unlimited"] },
  "social-media-manager": { workTypes: ["creative", "people"], personality: ["extrovert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["travel", "city"], salaryTier: ["1000-2000", "2000-5000"], social: ["solo", "small-team"], study: ["months", "none"] },
  "physiotherapist": { workTypes: ["people", "hands-on"], personality: ["ambivert", "extrovert"], remote: ["office"], lifestyle: ["stable"], salaryTier: ["2000-5000"], social: ["small-team"], study: ["unlimited", "1-2-years"] },
  "copywriter": { workTypes: ["creative"], personality: ["introvert", "ambivert"], remote: ["fully-remote", "mostly-remote"], lifestyle: ["travel", "city", "nature"], salaryTier: ["1000-2000", "2000-5000", "5000+"], social: ["solo"], study: ["months", "none"] },
  "renewable-energy": { workTypes: ["hands-on", "technical"], personality: ["ambivert", "introvert"], remote: ["office"], lifestyle: ["stable", "nature"], salaryTier: ["2000-5000"], social: ["small-team", "big-team"], study: ["months", "1-2-years"] },
  "product-manager": { workTypes: ["technical", "people", "creative"], personality: ["extrovert", "ambivert"], remote: ["mostly-remote", "sometimes"], lifestyle: ["city", "stable"], salaryTier: ["2000-5000", "5000+"], social: ["big-team", "small-team"], study: ["1-2-years"] },
  "tattoo-artist": { workTypes: ["creative", "hands-on"], personality: ["introvert", "ambivert"], remote: ["office"], lifestyle: ["city", "travel"], salaryTier: ["1000-2000", "2000-5000"], social: ["solo"], study: ["1-2-years", "unlimited"] },
};

function scoreCareer(career: Career, answers: Partial<OnboardingAnswers>): number {
  const traits = careerTraits[career.id];
  if (!traits) return 50;

  let score = 0;
  let maxScore = 0;

  if (answers.workType) {
    maxScore += 30;
    if (traits.workTypes.includes(answers.workType)) score += 30;
    else if (traits.workTypes.length > 1) score += 10;
  }

  if (answers.personality) {
    maxScore += 20;
    if (traits.personality.includes(answers.personality)) score += 20;
  }

  if (answers.remotePreference) {
    maxScore += 20;
    if (traits.remote.includes(answers.remotePreference)) score += 20;
    else if (traits.remote.includes("sometimes") || answers.remotePreference === "sometimes") score += 10;
  }

  if (answers.dreamLifestyle) {
    maxScore += 15;
    if (traits.lifestyle.includes(answers.dreamLifestyle)) score += 15;
  }

  if (answers.salaryGoal) {
    maxScore += 15;
    if (traits.salaryTier.includes(answers.salaryGoal)) score += 15;
  }

  if (answers.socialComfort) {
    maxScore += 10;
    if (traits.social.includes(answers.socialComfort)) score += 10;
  }

  if (answers.willingnessToStudy) {
    maxScore += 10;
    if (traits.study.includes(answers.willingnessToStudy)) score += 10;
  }

  if (maxScore === 0) return 70;

  const raw = (score / maxScore) * 100;
  return Math.round(Math.max(45, Math.min(98, raw * 0.55 + 40)));
}

export function getMatchedCareers(answers: Partial<OnboardingAnswers>): Career[] {
  const scored = rawCareers.map((career) => ({
    ...career,
    matchPercent: scoreCareer(career, answers),
  }));

  scored.sort((a, b) => b.matchPercent - a.matchPercent);
  return scored;
}
