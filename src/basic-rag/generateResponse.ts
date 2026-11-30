import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({
    apiKey: process.env.AI_API_KEY,
    baseURL: process.env.AI_BASE_URL,
});

export async function generateResponse(userQuery: string, context: string): Promise<any> {

    const response = await openai.responses.create({
        model: "antigravity/gemini-3.8-flash-high",
        instructions: `You are a helpful assistant. Use the context to answer the user query. If the context does not contain relevant information, respond with 'I don't know.'
        DO NOT EVER ANSWER OUT OF CONTEXT.
        Always give information about the file and peragraph where the answer exist, use this information is available in the context.
        `,
        input:`Question: ${userQuery}? Context: ${context}`,
    })

    return response.output_text;
}