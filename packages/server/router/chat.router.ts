import express, { type Request, type Response } from "express";
import { chatController } from "../controllers/chat.controller";
import { reviewController } from "../controllers/review.controller";
const router = express.Router();

router.get("/", (req: Request, res: Response) => {
   return res.send("Is OK");
});

router.get("/api/hello", (req: Request, res: Response) => {
   return res.json({ message: "Hello world" });
});

router.post("/api/chat", chatController.sendMessage);

router.get("/api/products/:id/reviews", reviewController.getReviews);
router.post(
   "/api/products/:id/reviews/summarize",
   reviewController.summarizReview
);

export default router;
