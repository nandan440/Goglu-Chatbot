import * as dotenv from 'dotenv';
dotenv.config();

import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';


async function indexDocument() {
  // 1️⃣ Load text file
  const loader = new TextLoader("data.txt");
  const rawDocs = await loader.load();


  // 2️⃣ Clean WhatsApp-style noise
  rawDocs[0].pageContent = rawDocs[0].pageContent
    // remove timestamps like: 02/05/25, 4:27 pm -
    .replace(/^\d{2}\/\d{2}\/\d{2},.*?-\s*/gm, "")
    // remove encryption info line
    .replace(/^Messages and calls are end-to-end encrypted.*$/gm, "");

  // 3️⃣ Chat-optimized text splitter
  const taextSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 400,
    chunkOverlap: 50,
    separators: ["\n\n", "\n", ": ", " - "],
  });

  // 4️⃣ Split into chunks
  const chunkedDocs = await textSplitter.splitDocuments(rawDocs);

  console.log(chunkedDocs.length);

   //vector embedding model
  const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model: 'text-embedding-004',
  });

  //database config
  //initialise pinecone client
  const pinecone = new Pinecone();
  const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);
   
  //langchain(chunkedDocs, embeddings,storing),
   await PineconeStore.fromDocuments(chunkedDocs, embeddings, {
    pineconeIndex,
    maxConcurrency: 5,
  });

  console.log("HO gaya")
 
}

indexDocument();
