import OpenAI from "openai";
import { conversationRepository } from "../repository/conversation.repository";
import template from "../llm/prompts/chatbot.txt";
import fs from "fs";
import path from "path";
import { llmClient } from "../llm/client";
//Implementation detail
const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

const parkInfo = fs.readFileSync(
   path.join(__dirname, "..", "llm", "prompts", "WonderWorld.md"),
   "utf-8"
);
const instructions = template.replace("{{parkInfo", parkInfo);

type ChatResponse = {
   id: string;
   message: string;
};
//Public interface
//leak astration
export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatResponse> {
      const response = await llmClient.generateText({
         model: "gpt-4o-mini",
         instructions,
         prompt,
         temperature: 0.2,
         maxTokens: 100,
         previousResponseId:
            conversationRepository.getLastConversatiionId(conversationId),
      });
      conversationRepository.setLastConversatiionId(
         conversationId,
         response.id
      );
      return {
         id: response.id,
         message: response.message,
      };
   },
};
