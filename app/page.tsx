import Link from "next/link";

const designs = [
  { id: "professional", name: "Professional", label: "Clear and classic", tone: "bg-slate-950", canvas: "bg-slate-100" },
  { id: "modern", name: "Modern", label: "A little more expressive", tone: "bg-blue-600", canvas: "bg-blue-50" },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f9fb] text-slate-950">
      <header className="relative z-10 border-b border-slate-200/80 bg-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="CV Studio home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-xs font-bold text-white">CV</span>
            <span className="text-base font-semibold tracking-tight">CV Studio</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex" aria-label="Main navigation">
            <a href="#how-it-works" className="hover:text-slate-950">How it works</a>
            <a href="#templates" className="hover:text-slate-950">Templates</a>
            <a href="#privacy" className="hover:text-slate-950">Privacy</a>
          </nav>
          <Link href="/workspace" className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">Open workspace</Link>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-24">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
            A better space for your next move
          </div>
          <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            Your experience deserves a clearer story.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Create a thoughtful CV, keep versions for different opportunities, and export a clean PDF. Start right away; your documents stay in this browser.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/workspace" className="rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/15 transition hover:bg-blue-800">Build your CV <span aria-hidden="true">→</span></Link>
            <a href="#templates" className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">Explore the designs</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <span>✓ No account</span><span>✓ Autosaved locally</span><span>✓ Print or save as PDF</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -right-12 -top-8 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-violet-200/40 blur-3xl"></div>
          <div className="relative rotate-[1.5deg] rounded-[2rem] border border-slate-200/80 bg-white/70 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur sm:p-6">
            <div className="mb-4 flex items-center justify-between px-1">
              <div><p className="text-xs font-semibold text-slate-950">Live CV preview</p><p className="mt-1 text-[10px] text-slate-400">A4 · Professional</p></div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Saved locally</span>
            </div>
            <div className="mx-auto min-h-[460px] max-w-[360px] bg-white px-8 py-9 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:px-10">
              <div className="border-b border-slate-200 pb-5">
                <div className="h-4 w-36 rounded-sm bg-slate-900"></div><div className="mt-2 h-2 w-28 rounded-sm bg-blue-600"></div>
                <div className="mt-4 flex gap-3"><div className="h-1.5 w-20 rounded bg-slate-200"></div><div className="h-1.5 w-24 rounded bg-slate-200"></div><div className="h-1.5 w-16 rounded bg-slate-200"></div></div>
              </div>
              <div className="mt-6"><div className="h-2 w-20 rounded bg-blue-600"></div><div className="mt-3 h-1.5 w-full rounded bg-slate-200"></div><div className="mt-2 h-1.5 w-full rounded bg-slate-100"></div><div className="mt-2 h-1.5 w-5/6 rounded bg-slate-100"></div></div>
              <div className="mt-7"><div className="h-2 w-24 rounded bg-blue-600"></div><div className="mt-4 flex justify-between"><div className="h-2 w-28 rounded bg-slate-700"></div><div className="h-1.5 w-12 rounded bg-slate-200"></div></div><div className="mt-2 h-1.5 w-32 rounded bg-slate-300"></div><div className="mt-3 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-4/5 rounded bg-slate-100"></div></div></div>
              <div className="mt-7"><div className="h-2 w-20 rounded bg-blue-600"></div><div className="mt-3 h-1.5 w-36 rounded bg-slate-300"></div><div className="mt-2 h-1.5 w-32 rounded bg-slate-100"></div></div>
              <div className="mt-7 flex flex-wrap gap-2"><div className="h-5 w-16 rounded-full bg-slate-100"></div><div className="h-5 w-20 rounded-full bg-slate-100"></div><div className="h-5 w-14 rounded-full bg-slate-100"></div><div className="h-5 w-24 rounded-full bg-slate-100"></div></div>
            </div>
            <div className="absolute -bottom-4 -right-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:-right-7">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700">✓</span><div><p className="text-xs font-semibold text-slate-900">Ready when you are</p><p className="mt-1 text-[10px] text-slate-500">No signup or setup</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-3"><span className="text-lg text-blue-700">01</span><div><p className="text-sm font-semibold">Write with focus</p><p className="mt-1 text-xs text-slate-500">Structured sections keep it simple</p></div></div>
          <div className="flex items-center gap-3"><span className="text-lg text-blue-700">02</span><div><p className="text-sm font-semibold">Make useful versions</p><p className="mt-1 text-xs text-slate-500">Keep a CV for every direction</p></div></div>
          <div className="flex items-center gap-3"><span className="text-lg text-blue-700">03</span><div><p className="text-sm font-semibold">Keep control</p><p className="mt-1 text-xs text-slate-500">Your content stays in your browser</p></div></div>
        </div>
      </section>

      <section id="templates" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Start with a design</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A strong layout, ready for your story.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">Both designs keep the focus on your experience and stay readable on screen and on paper.</p></div>
          <Link href="/workspace?view=templates" className="text-sm font-semibold text-blue-700 hover:text-blue-900">Browse all templates <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {designs.map((design) => <article key={design.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className={design.canvas + " p-7 sm:p-10"}>
              <div className="mx-auto min-h-[300px] max-w-xs bg-white p-8 shadow-xl shadow-slate-900/10">
                <div className={design.tone + " h-3 w-28 rounded"}></div><div className="mt-3 h-2 w-20 rounded bg-slate-300"></div>
                <div className="mt-8 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-5/6 rounded bg-slate-100"></div><div className="h-1.5 w-4/6 rounded bg-slate-100"></div></div>
                <div className="mt-7 h-2 w-16 rounded bg-slate-400"></div><div className="mt-3 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-5/6 rounded bg-slate-100"></div><div className="h-1.5 w-11/12 rounded bg-slate-100"></div></div>
                <div className="mt-7 h-2 w-20 rounded bg-slate-400"></div><div className="mt-3 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-3/4 rounded bg-slate-100"></div></div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6"><div><h3 className="font-semibold">{design.name}</h3><p className="mt-1 text-sm text-slate-500">{design.label}</p></div><Link href={"/workspace?template=" + design.id} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Use design</Link></div>
          </article>)}
        </div>
      </section>

      <section id="how-it-works" className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">A clear path from draft to PDF</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">The tools you need. None of the account setup.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="border-t border-white/15 pt-5"><p className="text-sm font-semibold">Create your workspace</p><p className="mt-2 text-sm leading-6 text-slate-400">Open the editor, choose a layout, and start adding your experience.</p></div>
            <div className="border-t border-white/15 pt-5"><p className="text-sm font-semibold">Shape every version</p><p className="mt-2 text-sm leading-6 text-slate-400">Organize sections, keep several CVs, and tailor each one for a direction.</p></div>
            <div className="border-t border-white/15 pt-5"><p className="text-sm font-semibold">Export when ready</p><p className="mt-2 text-sm leading-6 text-slate-400">Print or save a PDF, and export a backup you can move between devices.</p></div>
          </div>
        </div>
      </section>

      <section id="privacy" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Your data, your call</p><h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Your CV stays in this browser.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">No account and no cloud CV storage. Your browser can be cleared or shared, so export a backup and avoid leaving your CV on a public device.</p></div>
          <Link href="/workspace" className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white hover:bg-blue-800">Open CV Studio <span className="ml-2" aria-hidden="true">→</span></Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-xs text-slate-500 lg:px-8"><span>© {new Date().getFullYear()} CV Studio</span><span>Make a clear case for your next opportunity.</span><Link href="/workspace" className="font-semibold text-slate-700 hover:text-slate-950">Open workspace</Link></div>
      </footer>
    </main>
  );
}
