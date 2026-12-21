import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";
import "dotenv/config";

const groqClient = createGroq({
  apiKey: process.env.Groq_Api_key,
});

const { text } = await generateText({
  model: groqClient("openai/gpt-oss-20b"),
  prompt: "Write a vegetarian lasagna recipe for 4 people.",
});

console.log(text);
