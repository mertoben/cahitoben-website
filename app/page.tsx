import Navbar from '../components/navbar'
import Footer from '../components/footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="hero" className="border-b border-zinc-200/60">
        <div className="mx-auto max-w-6xl px-0">
          <div className="relative">
            <img src="/assets/portrait.jpg" alt="Cahit Oben"
              className="h-[48vh] w-full object-cover object-center md:h-[64vh]" />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute bottom-6 left-4 right-4 mx-auto max-w-6xl">
              <h1 className="text-4xl font-extrabold md:text-6xl text-white drop-shadow">CAHİT OBEN</h1>
              <p className="mt-2 max-w-xl text-sm md:text-base text-white/90">
                Türk pop/rock arşivinden dijitale: kayıtlar, hikâyeler ve resim çalışmaları.
              </p>
            </div>
          </div>
        </div>
      </section>

      
{/* HAKKINDA */}
<section id="about" className="py-12">
  <div className="mx-auto max-w-3xl px-4">
    <h2 className="text-[22px] font-extrabold tracking-tight mb-3">Hakkında</h2>
    <p className="text-sm leading-relaxed text-muted">
      Cahit Oben (d. 4 Ekim 1946, İstanbul), Türk şarkıcı, besteci ve söz yazarıdır. 1960’ların başında “Sailors” ve 1962’de “Cahit Oben Dörtlüsü” gibi gruplarla sahne aldı. 1965’te Altın Mikrofon’da “Şey” bestesiyle finale yükseldi; 1966’da “Her Gün Kavga” ile yarışmada yer aldı. 1973 yapımı “Canım Kardeşim” film müziğiyle Adana Altın Koza’da “En İyi Film Müziği” ödülünü kazandı; 1983’te “En Büyük Şaban” filmi için de müzik yaptı. Arşiv kayıtları, film müzikleri ve nadir plaklar bugün dijital platformlara titizlikle taşınırken, sanatçı tuval üzerinde akrilik/yağlıboya çalışmalarını da sürdürmektedir.
    </p>
  </div>
</section>


      {/* DİNLE */}
      <section id="listen" className="border-y border-zinc-200/60 bg-card py-10">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-[15px] font-semibold tracking-wide uppercase text-muted">Dinlemek için</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white" href="https://open.spotify.com/intl-tr/artist/2O8jY0TevDFs7R9tzkh4SH?si=kLt0yIoPQQ2FkZ9TJZ3VLQ" target="_blank">Spotify</a>
            <a className="rounded bg-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white" href="https://www.youtube.com/channel/UCWiOnChcc4l8peYF7e0XXfw" target="_blank">YouTube</a>
            <a className="rounded border px-4 py-2 text-sm" href="https://music.apple.com/tr/artist/cahit-oben/95145871" target="_blank">Apple Music</a>
          </div>
        </div>
      </section>

      
{/* ALBÜMLER / DİSKOGRAFİ */}
<section id="discography" className="py-16">
  <div className="mx-auto max-w-6xl px-4">
    <h2 className="text-[22px] font-extrabold tracking-tight">Diskografi</h2>
    <p className="mt-1 text-sm text-muted">Öne çıkan 45’likler ve albümler</p>
    <ul className="mt-4 list-disc list-inside text-sm text-muted space-y-1">
      <li>Makaram Sarı Bağlar / Halime (1965) — 45’lik</li>
      <li>Silifke’nin Yoğurdu / Hereke (1965) — 45’lik</li>
      <li>I Wanna Be Your Man / 36 24 36 (1965) — 45’lik</li>
      <li>Her Gün Kavga Var / Şey (1966) — 45’lik</li>
      <li>Zaman Geçiyor / Çekilmez (1974) — 45’lik</li>
      <li>Özlenen Sevgi / Aşkımız Bitmesin (1975) — 45’lik</li>
      <li>Musical Souvenirs From Turkey (1973) — LP</li>
      <li>TRT Ara Müzikleri 2 (1976) — LP</li>
      <li>Altın Mikrofon 1965–1966 (2020) — Derleme</li>
      <li>Bak Bir Varmış Bir Yokmuş 4 & 5 (2006–2007) — Derleme</li>
      <li>Bir Zamanlar Özel 3: Zaman Geçiyor (2012) — Derleme</li>
    </ul>

    {/* İstersen kart grid de kalsın: */}
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article className="overflow-hidden rounded-xl bg-card border border-zinc-200">
        <div className="relative">
          <img src="/assets/album1.jpg" alt="Arşiv Seçkisi • Vol.1" className="aspect-square w-full object-cover" />
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold">Arşiv Seçkisi • Vol.1</h3>
          <p className="text-xs text-muted">2025 • Dijital remaster</p>
        </div>
      </article>
      <article className="overflow-hidden rounded-xl bg-card border border-zinc-200">
        <div className="relative">
          <img src="/assets/album1.jpg" alt="Seçme Şarkılar (70’ler)" className="aspect-square w-full object-cover" />
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold">Seçme Şarkılar (70’ler)</h3>
          <p className="text-xs text-muted">Derleme</p>
        </div>
      </article>
      <article className="overflow-hidden rounded-xl bg-card border border-zinc-200">
        <div className="relative">
          <img src="/assets/album1.jpg" alt="Tekli: Örnek Şarkı" className="aspect-square w-full object-cover" />
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold">Tekli: Örnek Şarkı</h3>
          <p className="text-xs text-muted">45’lik / Dijital</p>
        </div>
      </article>
    </div>
  </div>
</section>


      {/* HİKAYELER */}
      <section id="news" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-[22px] font-extrabold tracking-tight">Hikâyeler</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl bg-card border border-zinc-200 p-4">
              <h3 className="text-base font-semibold">Arşiv Seçkisi • Vol.1 dijitalde</h3>
              <p className="text-[11px] text-muted">15.09.2025</p>
              <p className="mt-2 text-sm text-muted">Remaster edilmiş kayıtlar dijital platformlarda yayında.</p>
            </article>
            <article className="rounded-xl bg-card border border-zinc-200 p-4">
              <h3 className="text-base font-semibold">Lyric video serisi</h3>
              <p className="text-[11px] text-muted">28.10.2025</p>
              <p className="mt-2 text-sm text-muted">Seçili şarkılar için sade lyric videolar YouTube kanalında.</p>
            </article>
            <article className="rounded-xl bg-card border border-zinc-200 p-4">
              <h3 className="text-base font-semibold">Resim serisinden yeni eserler</h3>
              <p className="text-[11px] text-muted">12.11.2025</p>
              <p className="mt-2 text-sm text-muted">Soyut/peyzaj serilerinden seçkiler güncellendi.</p>
            </article>
          </div>
        </div>
      </section>

      <Footer />

      {/* SEO: Schema.org Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Cahit Oben",
          "url": "https://cahitoben.com",
          "sameAs": [
            "https://open.spotify.com/intl-tr/artist/2O8jY0TevDFs7R9tzkh4SH?si=kLt0yIoPQQ2FkZ9TJZ3VLQ",
            "https://www.youtube.com/channel/UCWiOnChcc4l8peYF7e0XXfw",
            "https://www.facebook.com/FAN_SAYFASI"
          ],
          "jobTitle": "Müzisyen • Ressam",
          "description": "Türk pop/rock arşivinden dijitale taşınan kayıtlar ve resim çalışmaları.", "birthDate": "1946-10-04", "award": ["Altın Koza En İyi Film Müziği (1973)"]})}}
      />
    </main>
  )
}
