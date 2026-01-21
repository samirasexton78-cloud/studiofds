'use server';

import { getTravelRecommendation } from '@/ai/flows/chat-interface-travel-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  query: z.string().min(1, "Message cannot be empty."),
});

export type ChatState = {
  userMessage: string | null;
  aiMessage: string | null;
  error: string | null;
  timestamp: number;
};

export async function getAiRecommendation(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const validatedFields = formSchema.safeParse({
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    return {
      userMessage: null,
      aiMessage: "Invalid query.",
      error: validatedFields.error.flatten().fieldErrors.query?.[0] || "An error occurred.",
      timestamp: Date.now(),
    };
  }

  try {
    const response = await getTravelRecommendation({ query: validatedFields.data.query });
    return {
      userMessage: validatedFields.data.query,
      aiMessage: response.recommendation,
      error: null,
      timestamp: Date.now(),
    };
  } catch (error) {
    return {
      userMessage: validatedFields.data.query,
      aiMessage: null,
      error: 'Error: Could not get recommendation from AI.',
      timestamp: Date.now(),
    };
  }
}
