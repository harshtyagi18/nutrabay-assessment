import { NextResponse } from "next/server";
import { extractTextFromPDF, extractTextFromDOCX } from "@/lib/pdfParser";
import { processSOPWithAI } from "@/lib/aiProcessor";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const text = formData.get("text");

    let sopText = "";

    if (file && file.size > 0) {

      const buffer = Buffer.from(await file.arrayBuffer());

      if (file.type === "application/pdf") {
        sopText = await extractTextFromPDF(buffer);
      } else if (
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        file.name.endsWith(".docx")
      ) {
        sopText = await extractTextFromDOCX(buffer);
      } else {

        sopText = buffer.toString("utf-8");
      }
    } else if (text) {
      sopText = text;
    } else {
      return NextResponse.json(
        { error: "No SOP content provided. Please upload a file or paste text." },
        { status: 400 }
      );
    }


    console.log("Extracted SOP Text (first 200 chars):", sopText.substring(0, 200));

    if (sopText.trim().length < 50) {
      return NextResponse.json(
        { error: "SOP content is too short. Please provide a more detailed document." },
        { status: 400 }
      );
    }


    const result = await processSOPWithAI(sopText);

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("SOP processing error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process SOP document." },
      { status: 500 }
    );
  }
}
