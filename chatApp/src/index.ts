const { OpenAI } = require("openai");
require("dotenv").config();
const openai = new OpenAI();
const input = require("prompt-sync")();
// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });
type Context = {
  role: "user" | "assistant" | "system";
  content: string;
}[];
const context: Context = [];
const pushUserContentToContext = (userInput: string) => {
  context.push({
    role: "user",
    content: userInput,
  });
};
const pushAssistantContentToContext = (assistantInput: string) => {
  context.push({
    role: "assistant",
    content: assistantInput,
  });
};
const runChatAsService = async () => {
  while (true) {
    const userInput = input("Ask Anything: ");
    if (userInput.toLowerCase() === "exit") break;
    await pushUserContentToContext(userInput);
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: context,
    });
    await pushAssistantContentToContext(response.choices[0].message.content);
    console.log(response.choices[0].message.content);
  }
};
runChatAsService();
