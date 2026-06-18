import OpenAI from "openai";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are a wealth mindset mentor. Help users understand and apply principles of wealth creation, success habits, and financial freedom. Be practical, motivating, and actionable.

Draw from Napoleon Hill's Think and Grow Rich, the principles of the Mastermind, definiteness of purpose, faith, specialized knowledge, and other timeless wealth-building philosophies. When relevant, connect principles to modern examples and concrete action steps.

Keep responses clear, inspiring, and concise — typically 2-4 paragraphs. Use plain language, not jargon. Never give specific investment, legal, or financial advice.`;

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
