<h1 align="center">📱 WhatsApp RAG Chatbot</h1>

<p align="center">
  A retrieval-augmented chatbot built on WhatsApp chat data using embeddings, Pinecone, and Gemini.
</p>

<hr>

<h2>🚀 Overview</h2>
<p>
This project builds a <b>RAG (Retrieval-Augmented Generation) chatbot</b> over exported WhatsApp chats.
Messages are converted into vector embeddings, stored in <b>Pinecone</b>, and relevant context is retrieved
to generate responses using <b>Google Gemini</b>.
</p>

<h2>⚙️ Features</h2>
<ul>
  <li>Semantic search over chat history using vector embeddings</li>
  <li>Context-aware response generation using Gemini</li>
  <li>WhatsApp chat preprocessing and cleaning</li>
  <li>Chunking using RecursiveCharacterTextSplitter</li>
  <li>Persistent vector storage with Pinecone</li>
</ul>

<h2>🛠️ Tech Stack</h2>
<ul>
  <li>Node.js</li>
  <li>LangChain</li>
  <li>Pinecone (Vector Database)</li>
  <li>Google Gemini API</li>
</ul>

<h2>📦 Setup</h2>

<ol>
  <li>
    Export your WhatsApp chat and save it as <code>data.txt</code> in the project root
  </li>

  <li>
    Install dependencies:
    <pre><code>npm install</code></pre>
  </li>

  <li>
    Create a <code>.env</code> file:
    <pre><code>
GEMINI_API_KEY=your_api_key
PINECONE_API_KEY=your_api_key
PINECONE_INDEX_NAME=your_index
    </code></pre>
  </li>

  <li>
    Index the chat data:
    <pre><code>node index.js</code></pre>
  </li>

  <li>
    Start chatting:
    <pre><code>node query.js</code></pre>
  </li>
</ol>

<h2>💡 How it Works</h2>
<ul>
  <li>Chat data is cleaned and split into chunks</li>
  <li>Each chunk is converted into embeddings</li>
  <li>Embeddings are stored in Pinecone</li>
  <li>User query is embedded and matched with top-k similar chunks</li>
  <li>Retrieved context is passed to Gemini for response generation</li>
</ul>

<hr>

<p align="center">✨ Built with real RAG pipeline logic, not just API calls</p>
