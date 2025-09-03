import OpenAI from "openai";
import "dotenv/config";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const run = async () => {
  const chat = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: "i need to use you as a quiz generate for my app ",
      },
      {
        role: "user",
        content: "can you fetch data from database of my app to ?",
      },
      {
        role: "user",
        content:
          "so what are the solution if i have to do this ? can i use any MCP for that ?",
      },
    ],
  });
  console.log(chat.choices[0].message);
};

run();
