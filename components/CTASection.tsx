export default function CTASection() {
  return (
    <section id="iletisim" className="py-20 bg-brand-navy relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Background slat decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(131,189,129,0.06) 14px, rgba(131,189,129,0.06) 16px)',
        }}
      />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(131,189,129,0.15) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/20 border border-brand-green/30 rounded-full mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" aria-hidden="true" />
          <span className="text-sm font-semibold text-brand-green">Hemen Teklif Alın</span>
        </div>

        <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
          Pencerenizi Dönüştürmeye
          <br />
          <span className="text-brand-green">Bugün Başlayın</span>
        </h2>

        <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Ücretsiz ölçüm, kişisel danışmanlık ve Fenetre Systems kalitesiyle
          <a href="/" className="text-brand-green font-semibold hover:underline mx-1">jaluzi perde</a>
          siparişinizi oluşturmak için bize ulaşın. Türkiye geneli ve
          <a href="/" className="text-brand-green font-semibold hover:underline mx-1">mikro jaluzi perde</a>
          dahil tüm Avrupa teslimatları için 24 saat içinde geri dönüyoruz.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20jaluzi%20perde%20teklif%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-brand-green text-white font-bold text-base rounded-xl hover:bg-brand-green-dark transition-all duration-200 shadow-lg shadow-brand-green/30"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp ile Teklif Al
          </a>
          <a
            href="tel:+905403363873"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 text-white font-bold text-base rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            0540 336 38 73
          </a>
          <a
            href="mailto:info@fenetresystems.com"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 text-white font-bold text-base rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            E-posta Gönder
          </a>
        </div>

        {/* Contact info chips */}
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { icon: '📍', text: 'Gebze / Kocaeli – Fabrika' },
            { icon: '⏰', text: 'Hft 08:00–18:00 / Cmt 09:00–16:00' },
            { icon: '✈', text: "Avrupa'ya 4–10 Günde Teslimat" },
            { icon: '🛡', text: '2 Yıl Ürün Garantisi' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-white/80">
              <span aria-hidden="true">{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
