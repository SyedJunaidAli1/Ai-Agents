import OpenAI from "openai";
import "dotenv/config";
import readLineSync from "readline-sync";

const client = new OpenAI({
  apiKey: process.env.Groq_Api_key,
  baseURL: "https://api.groq.com/openai/v1",
});

// Tools
function getWeatherDetails(city = "") {
  if (city.toLowerCase() === "delhi") return "10C";
  if (city.toLowerCase() === "mumbai") return "25C";
  if (city.toLowerCase() === "pune") return "18C";
  if (city.toLowerCase() === "himachal") return "4C";
  return "weather data is not available";
}

const user = "What is the weather of Delhi?";

const tools = {
  getWeatherDetails: getWeatherDetails(),
};

const SYSTEM_PROMPT = `
  You are an AI Assistant with START, PLAN, ACTION, Observation and Output State.
  wait for the user prompt and first Plan using available tools.
  After Planning, Take the action with appropriate tools and wait for Observation based on Action
  Once you get the Observation, Return the AI response based on START prompt and observation.

  Strictly follow json output format as in Examples

  Available Tools:
  - function getWeatherDetails(city: string): string
  getWeatherDetails is fucntion that accepts city name as string and returns the weather details

  Example:
  START
  { "type": "user", "user": "What is the sum of weather of Delhi and Mumbai?" }
  { "type": "plan", "plan": "I will call getWeatherDetails for Delhi" }
  { "type": "action", "function": "getWeatherDetails", "input", "Delhi" }
  { "type": "observation", "observation": "10C" }
  { "type": "plan", "plan": "I will Call getWeatherDetails for Mumbai" }
  { "type": "action", "function": "getWeatherDetails", "input", "Mumbai" }
  { "type": "observation", "observation": "25C" }
  { "type": "output", "output": "The Sum of weather of Delhi and Mumbai is 35C"}
  `;

const messages = [{ role: "system", content: SYSTEM_PROMPT }];

while (true) {
  const query = readLineSync.question(">> ");

  const q = {
    type: "user",
    content: query,
  };
  messages.push({ role: "user", content: JSON.stringif(q) });

  while (true) {
    const chat = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: messages,
      response_format: { type: "json_object" },
    });

    const result = chat.choices[0].message.co;
    messages.push({ role: "sssistant", content: result });

    const call = JSON.parse(result);

    if (call.type == "output") {
      console.log(`🤖: ${call.outpuy} `);
      break;
    } else if (call.type == "action") {
      const fn = tools[call.function];
      const observation = fn(call.input);
      const obs = { type: "observation", observation: observation };
      messages.push({ role: "developer", content: JSON.stringify(obs) });
    }
  }
}
