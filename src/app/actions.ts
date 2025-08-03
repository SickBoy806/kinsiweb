'use server';

import { moderateReview } from '@/ai/flows/review-moderation';
import type { ModerateReviewInput } from '@/ai/flows/review-moderation';
import { safariEventRecommendations } from '@/ai/flows/safari-event-recommendations';
import type { SafariEventRecommendationsInput } from '@/ai/flows/safari-event-recommendations';


export async function getAIRecommendations(
  input: SafariEventRecommendationsInput
) {
  try {
    const result = await safariEventRecommendations(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get recommendations.' };
  }
}

export async function moderateSubmittedReview(input: ModerateReviewInput) {
  try {
    const result = await moderateReview(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to moderate review.' };
  }
}
