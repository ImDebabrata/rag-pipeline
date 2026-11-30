import {retrieveChunks} from "./retrieveChunks.ts";

interface Chunk {
    id:number,
    version:number,
    score:number,
    payload:{
        text:string,
        filePath:string,
        paragraphIndex:number,
    }
}

export function buildContext(chunks:Chunk[]|any){
    return chunks.map((chunk:any)=>{
        const {text, filePath, paragraphIndex} = chunk.payload;
        return `File: ${filePath}, Paragraph: ${paragraphIndex}, - ${text}`;
    }).join("\n\n");
}