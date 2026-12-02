import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import {randomUUID} from "node:crypto";

const qdrant = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

const {exists} = await qdrant.collectionExists("people");

if(!exists) {
await qdrant.createCollection("people", {
  vectors: { size: 1536, distance: "Cosine" },
});
}

export async function storeEmbeddings(filePath: string, chunks: string[], embeddings: number[][]) {
    const points = chunks?.map((chunk, index) => {
        return {
            id: randomUUID(),
        vector: embeddings?.[index],
        payload: {
            text: chunk,
            filePath,
            paragraphIndex: index+1,
        },
        }
    });

    await qdrant.upsert("people", {points});
}