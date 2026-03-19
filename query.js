import * as dotenv from 'dotenv';
dotenv.config();

import readlineSync from 'readline-sync';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const History = []

async function chatting(question){
    //convert this question in vector
    const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model: 'text-embedding-004',
    });
 
 const queryVector = await embeddings.embedQuery(question);  

 const pinecone = new Pinecone();
 const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

 const searchResults = await pineconeIndex.query({
    topK: 20,
    vector: queryVector,
    includeMetadata: true,
    });
   // console.log(searchResults);
    
 const context = searchResults.matches
                    .map(match => match.metadata.text)
                    .join("\n\n---\n\n");

  //Gemini
  History.push({
    role:'user',
    parts:[{text:question}]
    })              

    const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
    config: {
      systemInstruction: `
             Act like person 1 provided in the context, be like him/her, behave like him/her. 
            
             read everything from context and reply accordingly..

      
      Context: ${context}
      `,
    },
   });
   History.push({
    role:'model',
    parts:[{text:response.text}]
  })

  console.log("\n");
  console.log(`person 1-> ${response.text}`);


}

async function main(){
   const userProblem = readlineSync.question("you--> ");
   await chatting(userProblem);
   main();
}

main();


