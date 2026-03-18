"use client";
import { useState } from "react";
import toolsData from "../../content/tools.json";

type Tool = { name: string; description: string; category: string; rating: number; pricing: string; url: string; tags: string[] };

const categories = ["All", "Coding", "Design", "Marketing", "Video", "Audio", "Productivity", "Business", "Writing"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [submitEmail, setSubmitEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [toolSubmitted, setToolSubmitted] = useState(false);

  const tools: Tool[] = toolsData as Tool[];
  const filtered = tools.filter((t) => {
    const matchCategory = category === "All" || t.category === category;
    const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const stars = (r: number) => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "");
  const categoryColors: Record<string, string> = { Coding: "bg-blue-500/10 text-blue-400", Design: "bg-pink-500/10 text-pink-400", Marketing: "bg-green-500/10 text-green-400", Video: "bg-purple-500/10 text-purple-400", Audio: "bg-amber-500/10 text-amber-400", Productivity: "bg-cyan-500/10 text-cyan-400", Business: "bg-orange-500/10 text-orange-400", Writing: "bg-emerald-500/10 text-emerald-400" };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try { await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, product: "aitoolsrank-newsletter" }) }); setSubmitted(true); } catch { alert("Error"); }
  };

  const handleToolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitEmail) return;
    try { await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: submitEmail, product: "aitoolsrank-submit" }) }); setToolSubmitted(true); } catch { alert("Error"); }
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-transparent to-pink-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm font-medium">🔍 {tools.length} tools ranked and reviewed</div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Find the Right AI Tool.<br /><span className="gradient-text-rose">Stop Guessing.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The most comprehensive AI tools directory, ranked by real users. No sponsored rankings.</p>
          <div className="max-w-lg mx-auto relative">
            <input type="text" placeholder="Search tools..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full px-6 py-4 pl-12 rounded-2xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500 text-white placeholder-gray-500 text-lg" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl">🔍</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-6 pb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${category === c ? "bg-rose-600 text-white" : "bg-gray-900 text-gray-400 hover:bg-gray-800"}`}>
              {c} {c !== "All" && <span className="text-xs opacity-60">({tools.filter(t => t.category === c).length})</span>}
            </button>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <p className="text-sm text-gray-500 mb-6">{filtered.length} tools found</p>
        <div className="grid md:grid-cols-3 gap-4">
          {filtered.map((t) => (
            <div key={t.name} className="p-5 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-rose-500/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 flex items-center justify-center text-lg font-bold mb-3">{t.name.charAt(0)}</div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{t.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded ${categoryColors[t.category] || "bg-gray-800 text-gray-400"}`}>{t.category}</span>
              </div>
              <p className="text-sm text-gray-400 mb-3 line-clamp-2">{t.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-400">{stars(t.rating)} <span className="text-gray-600 ml-1">{t.rating}</span></span>
                <span className="text-xs text-gray-600">{t.pricing}</span>
              </div>
              <a href={t.url} target="_blank" rel="noopener noreferrer" className="block mt-3 text-center text-sm py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition">Visit →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Submit Tool */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Built an AI Tool?</h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">Submit it for review and get listed. Featured listings available.</p>
        {!toolSubmitted ? (
          <form onSubmit={handleToolSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" value={submitEmail} onChange={(e) => setSubmitEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none text-white placeholder-gray-500" />
            <button type="submit" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 font-semibold transition whitespace-nowrap">Submit Tool</button>
          </form>
        ) : (
          <div className="px-6 py-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 max-w-md mx-auto">✅ We&apos;ll reach out within 48 hours!</div>
        )}
      </section>

      {/* Newsletter */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Weekly AI Tools Newsletter</h2>
          <p className="text-gray-400 mb-8">New tools, reviews, and trends. Every Tuesday.</p>
          {!submitted ? (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none text-white placeholder-gray-500" />
              <button type="submit" className="px-8 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 font-semibold transition">Subscribe</button>
            </form>
          ) : (
            <div className="px-6 py-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 max-w-md mx-auto">✅ Subscribed!</div>
          )}
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-sm">© 2026 AIToolsRank</div>
      </footer>
    </main>
  );
}
