import { chunkDocument } from "./chunkDocument.ts";
import { createEmbeddings } from "./createEmbeddings.ts";
import { loadDocument } from "./loadDocument.ts";
import { storeEmbeddings } from "./storeEmbeddings.ts";

const filePath = "./src/docs/sam.txt";

const data = await loadDocument(filePath);

const chunks = chunkDocument(data);

const embeddings = await createEmbeddings(chunks);


if(!embeddings) {
    throw new Error("Embeddings not created");
}


const res= await storeEmbeddings(filePath,chunks,embeddings);

console.log(embeddings);
console.log("Embeddings stored successfully");
console.log(res);