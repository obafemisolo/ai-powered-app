import { reviewRepository } from "../repository/review.repository";
import { llmClient } from "../llm/client";

export const reviewsService = {
   async summarizeReviews(productId: number): Promise<string> {
      const existingSummary = await reviewRepository.getReviewSummary(
         productId
      );
      if (existingSummary) {
         return existingSummary;
      }
      const reviews = await reviewRepository.getReviews(productId, 10);
      const joinedReview = reviews.map((r) => r.content).join("\n\n");
      const summary = await llmClient.summarizeReview(joinedReview);
      // const { message: summary } = await llmClient.generateText({
      //    model: "gpt-4.1",
      //    prompt,
      //    temperature: 0.2,
      //    maxTokens: 500,
      // });

      await reviewRepository.storeReviewSummary(productId, summary);
      return summary;
   },
};
