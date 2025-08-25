import OpenAI from "openai";
import { InferenceClient } from "@huggingface/inference";
import { Ollama } from "ollama";

import summarizePrompt from "./prompts/summarize-review.txt";

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);

const openAIClient = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

const ollamaClient = new Ollama();
type GenerateTextOptions = {
   model?: string;
   prompt: string;
   temperature?: number;
   maxTokens?: number;
   instructions?: string;
   previousResponseId?: string;
};

type GenerateTextResult = {
   id: string;
   message: string;
};

export const llmClient = {
   async generateText({
      model = "gpt-4.1",
      prompt,
      instructions,
      temperature = 0.2,
      maxTokens = 300,
      previousResponseId,
   }: GenerateTextOptions): Promise<GenerateTextResult> {
      const response = await openAIClient.responses.create({
         model,
         input: prompt,
         instructions,
         temperature,
         max_output_tokens: maxTokens,
         previous_response_id: previousResponseId,
      });

      return { id: response.id, message: response.output_text };
   },

   async summarizeReview(reviews: string) {
      const chatCompletion = await inferenceClient.chatCompletion({
         provider: "fireworks-ai",
         model: "meta-llama/Llama-3.1-8B-Instruct",
         messages: [
            {
               role: "system",
               content: summarizePrompt,
            },
            {
               role: "user",
               content: reviews,
            },
         ],
      });
      return chatCompletion.choices[0]?.message.content || "";
   },
   async summarizeReviewWithOllama(reviews: string) {
      const response = await ollamaClient.chat({
         model: "tinnyllama",
         messages: [
            {
               role: "system",
               content: summarizePrompt,
            },
            {
               role: "user",
               content: reviews,
            },
         ],
      });
      return response.message.content || "";
   },
};
