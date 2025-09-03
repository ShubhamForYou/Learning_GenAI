"use strict";
const { OpenAI } = require("openai");
require("dotenv").config();
const openai = new OpenAI();
const input = require("prompt-sync")();
const context = [];
const pushUserContentToContext = (userInput) => {
    context.push({
        role: "user",
        content: userInput,
    });
};
const pushAssistantContentToContext = (assistantInput) => {
    context.push({
        role: "assistant",
        content: assistantInput,
    });
};
const runChatAsService = async () => {
    while (true) {
        const userInput = input("Ask Anything: ");
        if (userInput.toLowerCase() === "exit")
            break;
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
