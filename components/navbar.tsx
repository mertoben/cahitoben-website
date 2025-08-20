'use client'
import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-center px-4">
        <nav className="flex items-center gap-6 text-[13px] tracking-wider uppercase text-muted">
          <Link href="#hero" className="hover:text-ink">Ana Sayfa</Link>
          <Link href="#about" className="hover:text-ink">Hakkında</Link>
          <Link href="#discography" className="hover:text-ink">Albümler</Link>
          <Link href="#news" className="hover:text-ink">Hikayeler</Link>
          <Link href="#listen" className="hover:text-ink">Dinle</Link>
          <Link href="#contact" className="hover:text-ink">İletişim</Link>
        </nav>
      </div>
    </header>
  )
}
