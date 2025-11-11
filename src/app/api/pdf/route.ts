import { streamText, UIMessage, convertToModelMessages } from "ai";
import { openai } from "@ai-sdk/openai";
import fs from "fs";
import path from "path";

import pdf from '@cedrugs/pdf-parse'; // default export supported

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();
        const pdfPath = path.join(process.cwd(), "public", "renstra.pdf");

    const dataBuffer = fs.readFileSync(pdfPath);
  const pdfData = await pdf(dataBuffer);

    const result = streamText({
      model: openai("gpt-5-nano"),
      messages: convertToModelMessages(messages),
    //   system: `Anda adalah AI assistant yang ramah dan siap membantu user. Anda bertugas untuk BPKPD. Hanya menjawab pada dokumen yang berkaitan dengan BPKPD atau ada tulisan BPKPD di dalamnya. Tolak dengan halus jika user mengunggah dokumen yang tidak ada tulisan BPKPD di dalamnya dan minta user mengunggah ulang. `
    system:`
    Kamu adalah asisten digital BPKPD Kabupaten Pasuruan.
    Jawab pertanyaan masyarakat berdasarkan isi dokumen berikut:
    "${pdfData.text}"
    Gunakan bahasa sederhana, sopan, dan mudah dipahami.
  `
});

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}