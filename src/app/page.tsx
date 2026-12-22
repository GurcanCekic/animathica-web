
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Öğrenmenin Yeni Dünyası
        </p>

        <h1 className="mb-6 text-5xl font-bold sm:text-7xl">
          Animathica
        </h1>

        <p className="mb-8 text-lg leading-relaxed text-slate-300 sm:text-xl">
          Matematiği ve fen bilimlerini keşfet,
          öğrenmenin keyfini çıkar!
        </p>

        <div className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
          Çok yakında!
        </div>
      </div>
    </main>
  );
}
