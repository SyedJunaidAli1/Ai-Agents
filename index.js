import OpenAI from "openai";
import "dotenv/config";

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

const SYSTEM_PROMPT = `
  You are an AI Assistant with START, PLAN, ACTION, Observation and Output State.
  wait for the user prompt and first Plan using available tools.
  After Planning, Take the action with appropriate tools and wait for Observation based on Action
  Once you get the Observation, Return the AI response based on START prompt and observation.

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

console.log(text);
