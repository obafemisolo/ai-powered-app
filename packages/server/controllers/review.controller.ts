import type { Request, Response } from "express";
import { reviewsService } from "../services/review.server";
import { productRepository } from "../repository/product.repository";
import { reviewRepository } from "../repository/review.repository";

export const reviewController = {
   async getReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);
      if (isNaN(productId)) {
         return res
            .status(400)
            .json({ success: false, error: "Invalid Product Id " });
      }
      const product = await productRepository.getProduct(productId);
      if (!product)
         return res
            .status(400)
            .json({ success: false, error: "Product does not exist" });
      const reviews = await reviewRepository.getReviews(productId);
      const summary = await reviewRepository.getReviewSummary(productId);

      return res.status(200).json({ sucess: true, reviews, summary });
   },
   async summarizReview(req: Request, res: Response) {
      const productId = Number(req.params.id);
      if (isNaN(productId)) {
         return res
            .status(400)
            .json({ success: false, error: "Invalid Product Id " });
      }
      const product = await productRepository.getProduct(productId);
      if (!product) {
         return res
            .status(400)
            .json({ success: false, error: "Invalide Product" });
      }

      const review = await reviewRepository.getReviews(productId, 1);
      if (!review.length) {
         return res
            .status(400)
            .json({ success: false, error: "No review for this product" });
      }
      const summary = await reviewsService.summarizeReviews(productId);
      res.status(200).json({ success: true, summary });
   },
};
