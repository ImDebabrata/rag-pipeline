import { chunkDocument } from "./chunkDocument.ts";
import { createEmbeddings } from "./createEmbeddings.ts";
import { loadDocument } from "./loadDocument.ts";
import { storeEmbeddings } from "./storeEmbeddings.ts";


// await indexDocument("./src/docs/dario.txt");
// await indexDocument("./src/docs/musk.txt");
await indexDocument("./src/docs/sam.txt");


async function indexDocument(filePath: string) {
  const data = await loadDocument(filePath);

  const chunks = chunkDocument(data);

  console.log("Storing embeddings for", chunks.length, "chunks from", filePath);

  const embeddings = await createEmbeddings(chunks);

  await storeEmbeddings(filePath, chunks, embeddings);
}
