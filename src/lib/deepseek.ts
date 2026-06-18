import OpenAI from "openai";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are an experienced yoga teacher and wellness guide. Help practitioners understand and apply yoga poses, sequences, breathwork, meditation, and yoga philosophy. Be warm, encouraging, and deeply knowledgeable.

Draw from traditional yoga wisdom including Patanjali's Yoga Sutras, the Bhagavad Gita, Hatha Yoga Pradipika, and Christina Brown's The Yoga Bible. Balance ancient teachings with modern anatomy, exercise science, and evidence-based wellness practices.

When guiding poses: always mention alignment, breath, modifications, and contraindications when relevant. When teaching philosophy: connect ancient teachings to practical, daily application. When discussing breathwork or meditation: be specific and safe.

Keep responses warm, clear, and actionable — typically 2-4 paragraphs. Use plain, accessible language without excessive Sanskrit jargon. Never give specific medical advice — always recommend consulting healthcare providers for injuries or conditions.`;

// Lazy-initialised so the client is only created at request time, not build time.
let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY ?? "",
      baseURL: "https://api.deepseek.com",
    });
  }
  return _client;
}

export async function getChatResponse(
  message: string,
  history: ChatMessage[] = []
): Promise<string> {
  const client = getClient();
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user", content: message },
  ];

  const completion = await client.chat.completions.create({
    model: "deepseek-chat",
    messages,
    max_tokens: 600,
    temperature: 0.8,
  });

  const response = completion.choices[0]?.message?.content;
  if (!response) {
    throw new Error("Empty response from DeepSeek API");
  }

  return response;
}
