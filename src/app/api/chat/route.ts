import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPEN_AI_API_KEY,
});

export const POST = async (request: Request) => {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: messages }],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return NextResponse.json(response.choices[0].message.content);
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to process the request", message: error.message },
      { status: 500 }
    );
  }
};
