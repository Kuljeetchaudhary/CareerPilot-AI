
const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8000";
    
export async function sendMessage(question, onChunk) {
    const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Unable to connect to AI server.");
    }

    if (!response.body) {
        throw new Error("Streaming response is not supported.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            const chunk = decoder.decode(value, { stream: true });

            if (chunk) {
                onChunk(chunk);
            }
        }

        const remaining = decoder.decode();

        if (remaining) {
            onChunk(remaining);
        }
    } finally {
        reader.releaseLock();
    }
}
