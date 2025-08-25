import type { Request, Response } from "express";
import z from "zod";
import { chatService } from "../services/chat.service";

const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, "Prompt is require")
      .max(1000, "Prompt is too long, max is 1000 character"),
   conversationId: z.string().uuid(),
});

export const chatController = {
   async sendMessage(req: Request, res: Response) {
      const parseRequest = chatSchema.safeParse(req.body);
      try {
         if (!parseRequest.success) {
            return res.status(400).json(z.treeifyError(parseRequest.error));
         }

         const { prompt, conversationId } = req.body;
         const response = await chatService.sendMessage(prompt, conversationId);
         return res.json({ message: response.message });
      } catch (err) {
         return res
            .status(500)
            .json({ error: "Failed to generate a response" });
      }
   },
};
