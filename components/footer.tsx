export default function Footer(){
  return (
    <>
      <section className="border-t border-zinc-200 bg-card" id="contact">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="text-base font-semibold">Güncellemeleri al</h3>
            <p className="text-sm text-muted">Yeni albüm ve sergi haberleri e-postana gelsin.</p>
          </div>
          <form action="https://formspree.io/f/FORM_ID" method="POST" className="flex w-full max-w-md gap-2">
            <input name="email" required type="email" placeholder="e-posta adresi"
                   className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm" />
            <button className="h-10 rounded-lg bg-ink px-4 text-sm font-semibold text-white">Abone ol</button>
          </form>
        </div>
      </section>
      <footer className="border-t border-zinc-200 py-8 text-sm text-muted">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <p>© {new Date().getFullYear()} Cahit Oben</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="underline">Sitemap</a>
            <a href="/rss.xml" className="underline">RSS</a>
          </div>
        </div>
      </footer>
    </>
  )
}
