import { createGroq } from "@ai-sdk/groq";
import { generateText, tool } from "ai";
import "dotenv/config";

const client = createGroq({
  apiKey: process.env.Groq_Api_key,
});

// const { text } = await generateText({
//   model: groqClient("openai/gpt-oss-20b"),
//   prompt: "Write a vegetarian lasagna recipe for 4 people.",
// });
//
// console.log(text);

// Tools
function getWeatherDetails(city = "") {
  if (city.toLowerCase() === "Delhi") return "10C";
  if (city.toLowerCase() === "Mumbai") return "25C";
  if (city.toLowerCase() === "Pune") return "18C";
  if (city.toLowerCase() === "Himachal") return "4C";
}

const user = "What is the weather of Delhi?";

const { text } = await generateText({
  model: client("openai/gpt-oss-20b"),
  prompt: user,
});

console.log(text);
