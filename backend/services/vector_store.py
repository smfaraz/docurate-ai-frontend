from pinecone import Pinecone, ServerlessSpec
from core.config import PINECONE_API_KEY, PINECONE_INDEX_NAME
from typing import List

pc = Pinecone(api_key=PINECONE_API_KEY)

def get_or_create_index():
    """Checks if the Pinecone index exists, and creates it with the correct dimension for Gemini."""
    if PINECONE_INDEX_NAME not in pc.list_indexes().names():
        print(f"Creating new Pinecone index: {PINECONE_INDEX_NAME} with dimension 768")
        pc.create_index(
            name=PINECONE_INDEX_NAME,
            dimension=768,  # CRITICAL: Dimension for Gemini's text-embedding-004
            metric='cosine',
            spec=ServerlessSpec(cloud='aws', region='us-east-1')
        )
    return pc.Index(PINECONE_INDEX_NAME)

def upsert_chunks(index, chunks: List[str], embeddings: List[List[float]], namespace: str):
    # ... (function content is the same)
    vectors_to_upsert = []
    for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
        vectors_to_upsert.append({"id": f"chunk_{i}", "values": embedding, "metadata": {"text": chunk}})
    
    batch_size = 100
    for i in range(0, len(vectors_to_upsert), batch_size):
        batch = vectors_to_upsert[i:i + batch_size]
        index.upsert(vectors=batch, namespace=namespace)

def query_index(index, query_embedding: List[float], namespace: str, top_k: int = 5) -> str:
    # ... (function content is the same)
    query_result = index.query(namespace=namespace, vector=query_embedding, top_k=top_k, include_metadata=True)
    context = "\n---\n".join([match['metadata']['text'] for match in query_result['matches']])
    return context

def delete_namespace(index, namespace: str):
    # ... (function content is the same)
    try:
        index.delete(delete_all=True, namespace=namespace)
        print("--- [CLEANUP] Namespace successfully deleted. ---")
    except Exception as e:
        print(f"Warning: Could not clean up namespace {namespace}: {e}")