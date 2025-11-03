import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  return NextResponse.json(
    { success: true, data: "THANK YOU" },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  const { selectedLanguage, sourceText } = await request.json();

  try {
    const { text: translatedText } = await generateText({
      model: google("gemini-2.0-flash-001"),
      prompt: `
                You will be provided with a sentence. This sentence: ${sourceText}.
                Your task are:
                - detect what language the sentence in in.
                - translate the sentece into ${selectedLanguage}
                Return only the translated sentence. Do no return anything other than the translated sentence.
                `,
    });

    return NextResponse.json(
      { success: true, translatedText },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
