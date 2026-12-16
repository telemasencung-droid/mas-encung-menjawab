import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 90;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Layanan AI belum dikonfigurasi. Admin perlu mengisi OPENAI_API_KEY di pengaturan hosting." }, { status: 503 });

    const body = await request.json();
    const question = typeof body.question === "string" ? body.question.trim() : "";
    const history: ChatMessage[] = Array.isArray(body.history) ? body.history
      .filter((m: unknown): m is ChatMessage => !!m && typeof m === "object" &&
        ["user", "assistant"].includes(String((m as ChatMessage).role)) &&
        typeof (m as ChatMessage).content === "string")
      .slice(-8) : [];
    if (!question || question.length > 5000) return NextResponse.json({ error: "Pertanyaan wajib diisi dan maksimal 5.000 karakter." }, { status: 400 });

    const input = [...history, { role: "user" as const, content: question }].map(m => ({ role: m.role, content: m.content }));
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(85000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6",
        instructions: `Anda adalah asisten kajian fiqih untuk Mas Encung Menjawab, berorientasi Bahtsul Masail. Jawab dalam bahasa Indonesia yang santun, teliti, dan tidak mengarang. Untuk pertanyaan hukum, telusuri Aljam3 terlebih dahulu: cari kitab dan teks relevan, baca halaman terkait serta konteks sekitarnya. Utamakan kitab mu'tabar dan jelaskan mazhab/pendapat yang sedang dikutip. Bedakan nash kitab, ringkasan, analisis, dan kesimpulan. Sertakan nama kitab, pengarang, jilid/halaman jika tersedia, serta tautan sumber yang dikembalikan. Jika tidak menemukan rujukan, katakan terus terang. Jangan mengarang kutipan, nomor halaman, atau ijma. Jelaskan bila ada khilaf dan syarat penerapan. Akhiri dengan catatan bahwa jawaban AI adalah bahan kajian awal yang perlu ditashih oleh ahli dan forum Bahtsul Masail. Jangan mengklaim sebagai mufti.`,
        input,
        tools: [{
          type: "mcp",
          server_label: "aljam3",
          server_description: "Perpustakaan kitab turats untuk menelusuri sumber fiqih klasik.",
          server_url: "https://aljam3.com/mcp",
          require_approval: "never",
          allowed_tools: ["search", "get_book", "get_page", "list_books", "list_authors", "list_categories", "list_libraries"]
        }],
        max_output_tokens: 2600,
        store: false
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      const message = typeof data?.error?.message === "string" ? data.error.message : "Penyedia AI belum dapat memproses permintaan.";
      return NextResponse.json({ error: message }, { status: upstream.status >= 500 ? 502 : 400 });
    }
    const answer = typeof data.output_text === "string" ? data.output_text : "";
    if (!answer) return NextResponse.json({ error: "AI belum menghasilkan jawaban. Silakan coba lagi." }, { status: 502 });
    return NextResponse.json({ answer });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError" ? "Pencarian kitab terlalu lama. Silakan coba kembali." : "Terjadi gangguan saat menghubungi layanan AI.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}