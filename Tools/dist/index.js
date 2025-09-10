import { OpenAI } from "openai";
import "dotenv/config";
const openai = new OpenAI();
// creating tool to get time in NewYork
const getTimeOfNewYork = () => {
    return new Date().toLocaleString("en-US", {
        timeZone: "America/New_York",
    });
};
const context = [
    {
        role: "system",
        content: "you are a pro AI agent ",
    },
    {
        role: "user",
        content: `what is current time in NewYork? `,
    },
];
const callOpenAITool = async () => {
    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: context,
        tools: [
            {
                type: "function",
                function: {
                    name: "getTimeOfNewYork",
                    description: "this for get real time access functionality to openAi ",
                },
            },
        ],
        tool_choice: "auto",
    });
    //   decide tool to use or not
    const willInvokeTheTool = response.choices[0].finish_reason === "tool_calls";
    const toolCall = response.choices[0].message.tool_calls?.[0];
    if (willInvokeTheTool) {
        const toolName = toolCall?.function.name;
        if (toolName === "getTimeOfNewYork") {
            const getTime = getTimeOfNewYork();
            context.push(response.choices[0].message);
            context.push({
                role: "tool",
                content: getTime,
                tool_call_id: toolCall?.id ?? "",
            });
        }
    }
    const secondResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: context,
    });
    console.log(secondResponse.choices[0].message);
};
callOpenAITool();
