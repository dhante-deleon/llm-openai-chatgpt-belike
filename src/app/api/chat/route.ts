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

    // OpenAI configuration
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    try {
      // Call OpenAI API
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: messages,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error("OpenAI API error:", error);
        return NextResponse.json(
          {
            error: `OpenAI API error: ${error.error?.message || "Unknown error"}`,
          },
          { status: response.status }
        );
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      return NextResponse.json({ message: assistantMessage });
    } catch (apiError) {
      console.error("OpenAI connection error:", apiError);
      return NextResponse.json(
        {
          error: "Could not connect to OpenAI. Please check your API key and try again.",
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
