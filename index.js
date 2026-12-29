import OpenAI from "openai";
import "dotenv/config";
import readLineSync from "readline-sync";

const client = new OpenAI({
  apiKey: process.env.Groq_Api_key,
  baseURL: "https://api.groq.com/openai/v1",
});

// Tools
function getWeatherDetails(city = "") {
  const c = city.trim().toLowerCase();
  if (c === "delhi") return "10C";
  if (c === "mumbai") return "25C";
  if (c === "pune") return "18C";
  if (c === "himachal") return "4C";
  return "weather data is not available";
}

const tools = {
  getWeatherDetails,
};

const SYSTEM_PROMPT = `
You are an AI Assistant with START, PLAN, ACTION, Observation and Output State.
Wait for the user prompt and first Plan using available tools.
After Planning, take the action with appropriate tools and wait for Observation based on Action.
Once you get the Observation, return the AI response based on START prompt and observation.

Strictly follow JSON output format as in Examples. Output ONLY ONE JSON object per turn.

Available Tools:
- function getWeatherDetails(city: string): string
  getWeatherDetails is a function that accepts city name as string and returns the weather details

Example:
START
{ "type": "user", "user": "What is the sum of weather of Delhi and Mumbai?" }
{ "type": "plan", "plan": "I will call getWeatherDetails for Delhi" }
{ "type": "action", "function": "getWeatherDetails", "input": "Delhi" }
{ "type": "observation", "observation": "10C" }
{ "type": "plan", "plan": "I will call getWeatherDetails for Mumbai" }
{ "type": "action", "function": "getWeatherDetails", "input": "Mumbai" }
{ "type": "observation", "observation": "25C" }
{ "type": "output", "output": "The sum of weather of Delhi and Mumbai is 35C" }
`;

const messages = [{ role: "system", content: SYSTEM_PROMPT }];

while (true) {
  const query = readLineSync.question(">> ");

  const q = {
    type: "user",
    user: query,
  };
  messages.push({ role: "user", content: JSON.stringify(q) });

  while (true) {
    const chat = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages,
      reasoning_format: "hidden",
      response_format: { type: "json_object" },
    });

    const result = chat.choices[0].message.content;

    console.log("----------------Ai START--------------");
    console.log(result);
    console.log("----------------Ai End--------------");
    messages.push({ role: "assistant", content: result });

    const call = JSON.parse(result);

    if (call.type === "output") {
      console.log(`🤖: ${call.output}`);
      break;
    } else if (call.type === "action") {
      const fn = tools[call.function];
      const observation = fn(call.input);
      const obs = { type: "observation", observation };
      messages.push({ role: "user", content: JSON.stringify(obs) });
    }
  }
}
