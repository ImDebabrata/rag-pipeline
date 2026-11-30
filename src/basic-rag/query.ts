import { createEmbeddings } from "./createEmbeddings.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
import { buildContext } from "./buildContext.ts";
import { generateResponse } from "./generateResponse.ts";
const query = "When and where sam altman was born?";

const [embedding] = await createEmbeddings([query]);

const relevantChunks = await retrieveChunks(embedding);

// console.log("Relevant Chunks:",relevantChunks);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log("Response:", response);

