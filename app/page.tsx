"use client";
import { useState } from "react";

const categories = [
  { name: "Coding", icon: "💻", count: 48 },
  { name: "Writing", icon: "✍️", count: 35 },
  { name: "Design", icon: "🎨", count: 29 },
  { name: "Marketing", icon: "📈", count: 41 },
  { name: "Productivity", icon: "⚡", count: 33 },
  { name: "Video", icon: "🎬", count: 22 },
  { name: "Audio", icon: "🎵", count: 18 },
  { name: "Business", icon: "💼", count: 37 },
];

const featuredTools = [
  { name: "Cursor", desc: "AI-first code editor. Write, edit, and debug with AI that understands your codebase.", category: "Coding", rating: 4.8 },
  { name: "Midjourney", desc: "Generate stunning images from text prompts. The gold standard for AI art.", category: "Design", rating: 4.7 },
  { name: "Jasper", desc: "AI marketing copy that converts. Blog posts, ads, emails in seconds.", category: "Marketing", rating: 4.5 },
  { name: "Descript", desc: "Edit video by editing text. AI-powered transcription, screen recording, and publishing.", category: "Video", rating: 4.6 },
  { name: "Notion AI", desc: "AI writing and organization inside your workspace. Summarize, brainstorm, draft.", category: "Productivity", rating: 4.4 },
  { name: "ElevenLabs", desc: "Ultra-realistic AI voices. Text-to-speech, voice cloning, and dubbing.", category: "Audio", rating: 4.7 },
];

const faqs = [
  { q: "How do you rank tools?", a: "Community ratings, feature analysis, pricing value, and real user reviews. No pay-to-play rankings." },
  { q: "How do I submit my tool?", a: "Fill out the submission form below. We review every submission within 48 hours." },
  { q: "What does a featured listing cost?", a: "Featured spots start at $99/month. You get a highlighted card, priority placement, and a detailed review." },
  { q: "Is the directory free to browse?", a: "Always free. We make money from featured listings and affiliate partnerships, not users." },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitEmail, setSubmitEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [toolSubmitted, setToolSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, product: "aitoolsrank-newsletter" }) });
      setSubmitted(true);
    } catch { alert("Something went wrong."); }
    setLoading(false);
  };

  const handleToolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitEmail) return;
    try {
      await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: submitEmail, product: "aitoolsrank-submit" }) });
      setToolSubmitted(true);
    } catch { alert("Something went wrong."); }
  };

  const stars = (rating: number) => "★".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "½" : "");

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-transparent to-pink-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-24 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm font-medium">🔍 263 tools ranked and reviewed</div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Find the Right AI Tool.<br /><span className="gradient-text-rose">Stop Guessing.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The most comprehensive AI tools directory, ranked by real users. No sponsored rankings. No BS.</p>
          {/* Search bar (cosmetic) */}
          <div className="max-w-lg mx-auto relative">
            <input type="text" placeholder="Search AI tools..." className="w-full px-6 py-4 pl-12 rounded-2xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500 text-white placeholder-gray-500 text-lg" readOnly />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl">🔍</span>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-600 bg-gray-800 px-2 py-1 rounded">Coming soon</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-16">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c) => (
            <div key={c.name} className="p-5 rounded-2xl bg-gray-900/50 border border-rose-500/20 hover:border-rose-500/40 transition-colors text-center cursor-pointer">
              <div className="text-2xl mb-2">{c.icon}</div>
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-xs text-gray-500">{c.count} tools</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tools */}
      <section className="border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-bold text-center mb-4">Featured Tools</h2>
          <p className="text-gray-400 text-center mb-16">Top-rated across all categories</p>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredTools.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-rose-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 flex items-center justify-center text-xl mb-4">
                  {t.name.charAt(0)}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-lg">{t.name}</h3>
                  <span className="text-xs bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded">{t.category}</span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{t.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 text-sm">{stars(t.rating)} <span className="text-gray-500 ml-1">{t.rating}</span></span>
                  <button className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">Visit →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Tool */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Built an AI Tool?</h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">Submit it for review and get listed in front of thousands of potential users.</p>
        {!toolSubmitted ? (
          <form onSubmit={handleToolSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" value={submitEmail} onChange={(e) => setSubmitEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none text-white placeholder-gray-500" />
            <button type="submit" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 font-semibold transition-all whitespace-nowrap">Submit Your Tool</button>
          </form>
        ) : (
          <div className="px-6 py-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 max-w-md mx-auto">✅ We&apos;ll reach out within 48 hours!</div>
        )}
      </section>

      {/* Newsletter */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">Weekly AI Tools Newsletter</h2>
          <p className="text-gray-400 mb-8">New tools, reviews, and trends. Every Tuesday.</p>
          {!submitted ? (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-rose-500 focus:outline-none text-white placeholder-gray-500" />
              <button type="submit" disabled={loading} className="px-8 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 font-semibold transition-all disabled:opacity-50">Subscribe</button>
            </form>
          ) : (
            <div className="px-6 py-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 max-w-md mx-auto">✅ Subscribed!</div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-bold text-center mb-16">FAQ</h2>
          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                <h3 className="font-semibold mb-2">{f.q}</h3>
                <p className="text-gray-400">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-sm">© 2026 AIToolsRank</div>
      </footer>
    </main>
  );
}
