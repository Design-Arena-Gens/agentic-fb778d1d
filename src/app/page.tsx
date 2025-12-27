import { CopyButton } from "@/components/copy-button";
import { masterPrompt } from "@/lib/prompt";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-50">
      <header className="border-b border-white/10 bg-black/60 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-zinc-400">
              Viral Video Command Center
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl">
              AI Agent — YouTube Shorts Creator
            </h1>
            <p className="mt-4 max-w-2xl text-base text-zinc-300">
              Drop this master prompt into your favorite agent and instantly
              spin up faceless, high-retention YouTube Shorts or TikToks on
              autopilot.
            </p>
          </div>
          <CopyButton text={masterPrompt} className="self-start md:self-center" />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10">
        <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 shadow-xl shadow-black/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
              How it hits
            </h2>
            <ul className="mt-5 space-y-3 text-base text-zinc-200">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                Immersive hook-first pacing engineered for sub-second retention.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                Explicit structure for visuals, looping, and on-screen text so
                faceless tools can execute flawlessly.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-purple-400" />
                Viral trigger checklist keeps every concept absurd, punchy, and
                infinitely rewatchable.
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <article className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6 shadow-lg shadow-emerald-500/20">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
                Primary Objective
              </h3>
              <p className="mt-4 text-lg font-semibold text-emerald-50">
                Generate five ultra-viral Shorts ideas in 5–15 seconds anytime
                you say{" "}
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm uppercase tracking-[0.2em] text-emerald-100">
                  Generate Shorts
                </span>
              </p>
            </article>
            <article className="rounded-3xl border border-zinc-50/10 bg-white/[0.03] p-6 shadow-lg shadow-black/40">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-300">
                Viral Triggers Checklist
              </h3>
              <p className="mt-4 text-sm text-zinc-300">
                Ensure each idea hits at least two:
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white sm:grid-cols-4">
                {[
                  "Absurdity",
                  "Unexpected movement",
                  "Contrast",
                  "Repetition",
                  "Overreaction",
                  "Sudden cut",
                  "Cute aggression",
                  "Visual tension",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-center"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 shadow-xl shadow-black/40">
          <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
            <h2 className="text-2xl font-semibold text-white">Master Prompt</h2>
            <p className="text-sm uppercase tracking-[0.24em] text-zinc-400">
              Copy • Paste • Deploy
            </p>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-6 text-sm leading-relaxed text-zinc-100">
            <pre className="whitespace-pre-wrap break-words font-mono text-[0.85rem] leading-relaxed">
              {masterPrompt}
            </pre>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-sky-500/20 bg-sky-500/10 p-6 shadow-lg shadow-sky-500/25">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">
              Deployment Cheat Sheet
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sky-50">
              <li>Drop into GPT, Claude, or any agent workflow.</li>
              <li>Set temperature high for absurdity or low for clean loops.</li>
              <li>
                Pair with an image/video generator for instant faceless outputs.
              </li>
              <li>Reply “Generate Shorts” whenever you need five new ideas.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-6 shadow-lg shadow-fuchsia-500/25">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-100">
              Customize in Seconds
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-fuchsia-50">
              <li>Swap niches: animals, horror, motivation, memes, and more.</li>
              <li>Adapt for faceless AI video pipelines with direct frame cues.</li>
              <li>Expand into full automation: research → script → video → publish.</li>
              <li>Layer on trending audio cues or platform-specific CTAs.</li>
            </ul>
          </article>
        </section>

        <footer className="border-t border-white/10 pt-8 text-xs uppercase tracking-[0.3em] text-zinc-500">
          Built for instant virality. Keep looping.
        </footer>
      </main>
    </div>
  );
}
