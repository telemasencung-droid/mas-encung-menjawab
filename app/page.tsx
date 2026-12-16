"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = question.trim();
    if (!q || loading) return;
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next); setQuestion(""); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/ask", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history: messages.slice(-8) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Terjadi kendala saat memproses pertanyaan.");
      setMessages([...next, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Koneksi bermasalah.");
    } finally { setLoading(false); }
  }

  return <main className="shell">
    <header className="topbar"><div className="brandmark">ME</div><div><strong>MAS ENCUNG MENJAWAB</strong><span>LEMBAGA BAHTSUL MASAIL · LBM</span></div><div className="status">FIQIH AI</div></header>
    <section className="hero">
      <div className="eyebrow">RUANG KAJIAN FIQIH DIGITAL</div>
      <h1>Assalamu’alaikum,<br/><em>semoga Mas Encung bisa menjawab.</em></h1>
      <p>Ajukan persoalan fiqih. Telusuri dalil dan rujukan kitab klasik melalui pendekatan Bahtsul Masail.</p>
      <div className="ornament"><i/> <span>بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span> <i/></div>
    </section>
    <section className="chat">
      {messages.length === 0 ? <div className="welcome"><div className="bookicon">ك</div><h2>Apa yang ingin dikaji hari ini?</h2><p>Mulai dengan menuliskan pertanyaan fiqih secara jelas dan terperinci.</p><div className="examples">{["Apa hukum menyentuh wanita ajnabiyah?","Bagaimana ketentuan wali dalam pernikahan?","Apa hukum jual beli dengan sistem kredit?"].map(x=><button key={x} onClick={()=>setQuestion(x)}>{x}<span>↗</span></button>)}</div></div> : <div className="messages">{messages.map((m,i)=><article className={m.role} key={i}><label>{m.role==="user"?"PERTANYAAN":"MAS ENCUNG · HASIL KAJIAN"}</label><p>{m.content}</p></article>)}</div>}
      {loading && <div className="loading">Sedang menelusuri rujukan dan menyusun jawaban…</div>}
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit} className="composer"><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Tuliskan pertanyaan fiqih Anda…" rows={3}/><div className="composerfoot"><span>Jawaban AI perlu ditashih oleh ahlinya.</span><button disabled={loading || !question.trim()}>{loading?"Memproses…":"Kirim pertanyaan  →"}</button></div></form>
    </section>
    <footer><strong>MAS ENCUNG MENJAWAB</strong><span>Khidmah ilmu · Adab · Tabayyun</span><small>Jawaban merupakan bahan kajian awal, bukan pengganti keputusan ulama atau forum Bahtsul Masail.</small></footer>
  </main>;
}