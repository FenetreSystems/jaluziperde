const europeCountries = [
  { name: 'Almanya', flag: '🇩🇪', city: 'Berlin, Hamburg, Münih', delivery: '5–7 gün' },
  { name: 'Hollanda', flag: '🇳🇱', city: 'Amsterdam, Rotterdam', delivery: '4–6 gün' },
  { name: 'Belçika', flag: '🇧🇪', city: 'Brüksel, Anvers', delivery: '5–7 gün' },
  { name: 'Fransa', flag: '🇫🇷', city: 'Paris, Lyon, Marsilya', delivery: '6–8 gün' },
  { name: 'Avusturya', flag: '🇦🇹', city: 'Viyana, Graz, Salzburg', delivery: '5–7 gün' },
  { name: 'İsviçre', flag: '🇨🇭', city: 'Zürih, Basel, Cenevre', delivery: '6–8 gün' },
  { name: 'İsveç', flag: '🇸🇪', city: 'Stockholm, Göteborg', delivery: '7–9 gün' },
  { name: 'Danimarka', flag: '🇩🇰', city: 'Kopenhag, Aarhus', delivery: '7–9 gün' },
  { name: 'Norveç', flag: '🇳🇴', city: 'Oslo, Bergen', delivery: '8–10 gün' },
  { name: 'Finlandiya', flag: '🇫🇮', city: 'Helsinki, Tampere', delivery: '8–10 gün' },
  { name: 'İspanya', flag: '🇪🇸', city: 'Madrid, Barselona', delivery: '7–9 gün' },
  { name: 'İtalya', flag: '🇮🇹', city: 'Roma, Milano', delivery: '6–8 gün' },
];

const turkeyRegions = [
  { region: 'İstanbul', desc: 'Anadolu ve Avrupa yakası, tüm ilçeler' },
  { region: 'Ankara', desc: 'Başkent ve çevre iller' },
  { region: 'İzmir', desc: 'Ege bölgesi, ada dahil' },
  { region: 'Bursa', desc: 'Marmara bölgesi komşu iller' },
  { region: 'Antalya', desc: 'Akdeniz kıyı şeridi' },
  { region: 'Tüm Türkiye', desc: '81 il, tüm ilçeler ve beldeler' },
];

export default function RegionsSection() {
  return (
    <section id="bolgeler" className="py-20 bg-brand-bg" aria-labelledby="regions-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="regions-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Hizmet Bölgelerimiz
          </h2>
          <p className="text-brand-muted text-base leading-relaxed">
            Fenetre Systems olarak Türkiye'nin 81 iline ve Avrupa'nın önde gelen ülkelerine kesintisiz hizmet sunuyoruz.
            <a href="/" className="text-brand-green font-semibold hover:underline"> Jaluzi perde</a> siparişiniz,
            Gebze fabrikamızdan çıkarak güvenli paketlemeyle adresinize ulaşır.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Turkey */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl" aria-hidden="true">🇹🇷</span>
              <div>
                <h3 className="text-lg font-bold text-brand-navy">Türkiye Geneli</h3>
                <p className="text-sm text-brand-muted">Montajlı, demonte kapıya teslimat</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {turkeyRegions.map((r) => (
                <div key={r.region} className="bg-white rounded-xl p-4 border border-gray-100 hover:border-brand-green/30 transition-colors">
                  <p className="text-sm font-bold text-brand-navy mb-1">{r.region}</p>
                  <p className="text-xs text-brand-muted">{r.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-brand-green-light rounded-2xl p-5 border border-brand-green/20">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-navy mb-1">Fabrika Adresi</p>
                  <p className="text-xs text-brand-muted">Cumhuriyet Mah. 2233 Sok. No:4/A Gebze / Kocaeli</p>
                  <p className="text-xs text-brand-green font-semibold mt-1">Showroom ziyareti için randevu alın</p>
                </div>
              </div>
            </div>
          </div>

          {/* Europe */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl" aria-hidden="true">🌍</span>
              <div>
                <h3 className="text-lg font-bold text-brand-navy">Avrupa Teslimatı</h3>
                <p className="text-sm text-brand-muted">Adrese teslim, taşıma sigortalı</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {europeCountries.map((c) => (
                <div key={c.name} className="bg-white rounded-xl p-3 border border-gray-100 hover:border-brand-green/30 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-lg" aria-hidden="true">{c.flag}</span>
                    <p className="text-sm font-bold text-brand-navy">{c.name}</p>
                  </div>
                  <p className="text-xs text-brand-muted mb-1">{c.city}</p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-green-light text-brand-green text-xs font-semibold rounded-full">
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    {c.delivery}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shipping info */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: '📦', title: 'Güvenli Paketleme', desc: 'Köpük + karton + naylon kombinasyonuyla hasar riski sıfıra yakın.' },
            { icon: '📍', title: 'Takip Numarası', desc: 'Her kargo, anlık takip linki ile e-posta ve WhatsApp üzerinden paylaşılır.' },
            { icon: '🛡', title: 'Taşıma Sigortası', desc: "Avrupa'ya gönderilen tüm siparişler nakliye sigortası kapsamındadır." },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-5 flex items-start gap-3 border border-gray-100">
              <span className="text-2xl flex-shrink-0" aria-hidden="true">{item.icon}</span>
              <div>
                <p className="text-sm font-bold text-brand-navy mb-1">{item.title}</p>
                <p className="text-xs text-brand-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
