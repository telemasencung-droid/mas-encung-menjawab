# Mas Encung Menjawab — Versi Bahtsul Masail

Website tanya jawab fiqih berbahasa Indonesia dengan pencarian kitab turats melalui Aljam3 MCP dan OpenAI Responses API.

## Menjalankan lokal
1. Gunakan Node.js 20 atau lebih baru.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env.local`.
4. Isi `OPENAI_API_KEY` di `.env.local`. Jangan menaruh API key di frontend atau membagikannya.
5. Jalankan `npm run dev`, lalu buka http://localhost:3000.

## Deploy melalui Vercel dari Android
1. Masuk ke https://vercel.com lalu pilih Add New → Project.
2. Import repository GitHub `telemasencung-droid/mas-encung-menjawab`.
3. Pilih framework Next.js.
4. Tambahkan Environment Variable `OPENAI_API_KEY` dengan API key admin. Opsional: `OPENAI_MODEL` untuk mengganti model (default `gpt-6`).
5. Tekan Deploy dan buka URL yang diberikan Vercel.

Aljam3 MCP menggunakan endpoint publik read-only `https://aljam3.com/mcp`. Akses koleksi bergantung pada ketersediaan dan izin buku publik Aljam3.

## Catatan
Jawaban AI adalah bahan kajian awal, bukan fatwa. Rujukan, kutipan, dan kesimpulan harus diperiksa ahli serta ditashih melalui forum Bahtsul Masail. API key disimpan sebagai environment variable server-side.
