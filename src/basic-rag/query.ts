import { createEmbeddings } from "./createEmbeddings.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
import { buildContext } from "./buildContext.ts";
import { generateResponse } from "./generateResponse.ts";
const query = "Who built anthropic and were co founders?";

const [embedding] = await createEmbeddings([query]);

const relevantChunks = await retrieveChunks(embedding);

// console.log("Relevant Chunks:",relevantChunks);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log("Response:", response);

