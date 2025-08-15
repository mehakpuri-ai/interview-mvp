export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/landing.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content overlay */}
      <section className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Practice PM interviews with AI feedback — get results in minutes
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/80">
            Timed video questions, instant insights, zero fluff.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/start"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-medium bg-[#E83F6F] hover:opacity-90 transition"
            >
              Start Practice
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-medium bg-white/10 hover:bg-white/20 transition"
            >
              How it works
            </a>
          </div>
        </div>
      </section>

      {/* Bottom gradient hint (optional) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
    </main>
  );
}
