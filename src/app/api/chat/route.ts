import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    // Ollama configuration
    const ollamaUrl = process.env.OLLAMA_API_URL || "http://localhost:11434";
    const ollamaModel = process.env.OLLAMA_MODEL || "llama2";

    try {
      // Call Ollama API
      const response = await fetch(`${ollamaUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: ollamaModel,
          messages: messages,
          stream: false,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Ollama API error:", error);
        return NextResponse.json(
          {
            message: `Error communicating with Ollama. Make sure Ollama is running on ${ollamaUrl}. Run: ollama serve`,
          },
          { status: 500 }
        );
      }

      const data = await response.json();
      const assistantMessage =
        data.message?.content ||
        "No response from Ollama.";

      return NextResponse.json({ message: assistantMessage });
    } catch (ollamaError) {
      console.error("Ollama connection error:", ollamaError);
      return NextResponse.json(
        {
          message:
            "Could not connect to Ollama. Please make sure:\n1. Ollama is installed from https://ollama.ai\n2. Ollama is running (run 'ollama serve' in terminal)\n3. A model is pulled (run 'ollama pull llama2')\n\nDefault URL: http://localhost:11434",
        },
        { status: 503 }
      );
    }
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
