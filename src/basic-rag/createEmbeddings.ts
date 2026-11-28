import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY || "",
});

export async function createEmbeddings(chunks: string[]):Promise<number[][]> {

    const response = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: chunks.map((chunk)=>({
            role: "user",
            parts: [{text:chunk}]
        })),
        config:{
            outputDimensionality: 1536,
        },
    });

    const vectors = (response?.embeddings ?? []).map((embedding)=>embedding.values).filter((value): value is number[] => Array.isArray(value));

    return vectors;
}