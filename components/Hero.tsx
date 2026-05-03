import Link from 'next/link';

const stats = [
  { value: '20+', label: 'Yıllık Üretim Deneyimi' },
  { value: '50.000+', label: 'Tamamlanan Proje' },
  { value: '6', label: 'Avrupa Ülkesine Teslimat' },
  { value: '%100', label: 'Müşteri Memnuniyeti' },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Slat shadow background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(131,189,129,0.06) 14px, rgba(131,189,129,0.06) 16px)',
        }}
      />

      {/* Right gradient blob */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 40%, rgba(131,189,129,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green-light border border-brand-green/30 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" aria-hidden="true" />
              <span className="text-sm font-semibold text-brand-navy">Türkiye'nin Lider Jaluzi Perde Üreticisi</span>
            </div>

            {/* H1 */}
            <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-navy leading-tight tracking-tight mb-6">
              Işığı{' '}
              <span className="relative text-brand-green">
                Ustaca
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="6"
                  viewBox="0 0 200 6"
                  fill="none"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="#83bd81" strokeWidth="3" strokeLinecap="round" fill="none"/>
                </svg>
              </span>{' '}
              Kontrol Eden{' '}
              <br className="hidden sm:block" />
              <a href="/" className="text-brand-navy hover:text-brand-green transition-colors duration-200">
                Jaluzi Perde
              </a>{' '}
              Markası
            </h1>

            <p className="text-lg text-brand-muted leading-relaxed mb-4 max-w-xl">
              <strong className="text-brand-navy">Fenetre Systems</strong> çatısı altında üretilen{' '}
              <a href="/" className="text-brand-green font-semibold hover:underline">aluminyum jaluzi perde</a>{' '}
              modellerinden{' '}
              <a href="/" className="text-brand-green font-semibold hover:underline">ahşap jaluzi perde</a>'ye,{' '}
              <a href="/" className="text-brand-green font-semibold hover:underline">motorlu jaluzi perde</a>'den{' '}
              <a href="/" className="text-brand-green font-semibold hover:underline">dikey jaluzi perde</a>'ye kadar her çözüm tek çatı altında.
            </p>

            <p className="text-base text-brand-muted leading-relaxed mb-8 max-w-xl">
              Türkiye genelinde <strong>demonte ve montajlı</strong> teslimat. Almanya, Hollanda, Belçika,
              Fransa, Avusturya, İsviçre ve tüm Avrupa'ya <strong>4–10 iş günü</strong> içinde kapınıza ulaşıyor.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20jaluzi%20perde%20teklif%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand-green text-white font-bold rounded-xl hover:bg-brand-green-dark transition-all duration-200 shadow-lg shadow-brand-green/30 text-base"
                aria-label="WhatsApp ile ücretsiz teklif alın"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Ücretsiz Teklif Al
              </a>
              <a
                href="tel:+905403363873"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-brand-navy font-bold rounded-xl border-2 border-brand-navy hover:bg-brand-navy-light transition-all duration-200 text-base"
                aria-label="Telefon ile ara"
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                0540 336 38 73
              </a>
            </div>

            {/* Trust chips */}
            <div className="flex flex-wrap gap-2">
              {['Avrupa Standartları', '2 Yıl Garanti', 'Ücretsiz Ölçüm', 'Montaj Dahil', 'Kapıya Teslim'].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-green-light text-brand-navy text-xs font-semibold rounded-full"
                >
                  <svg className="w-3 h-3 text-brand-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right: SVG Illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              {/* Decorative circle */}
              <div
                className="absolute inset-8 rounded-full"
                aria-hidden="true"
                style={{ background: 'radial-gradient(circle, rgba(131,189,129,0.15) 0%, transparent 70%)' }}
              />
              {/* Main venetian blind SVG */}
              <svg
                viewBox="0 0 480 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto drop-shadow-2xl"
                aria-label="Jaluzi perde görseli"
                role="img"
              >
                {/* Window frame outer */}
                <rect x="40" y="30" width="400" height="460" rx="16" fill="#f0f7ef" stroke="#d1e8d0" strokeWidth="2"/>
                {/* Window frame inner */}
                <rect x="60" y="60" width="360" height="420" rx="10" fill="white" stroke="#e2ebf0" strokeWidth="1.5"/>
                {/* Light rays from outside */}
                <defs>
                  <linearGradient id="lightRay1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fff7e6" stopOpacity="0"/>
                    <stop offset="50%" stopColor="#fff7e6" stopOpacity="0.6"/>
                    <stop offset="100%" stopColor="#fff7e6" stopOpacity="0"/>
                  </linearGradient>
                  <linearGradient id="slatGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#83bd81"/>
                    <stop offset="100%" stopColor="#6aad68"/>
                  </linearGradient>
                  <linearGradient id="slatShadow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#404e5e" stopOpacity="0.08"/>
                    <stop offset="100%" stopColor="#404e5e" stopOpacity="0.02"/>
                  </linearGradient>
                  <clipPath id="windowClip">
                    <rect x="62" y="62" width="356" height="416" rx="9"/>
                  </clipPath>
                </defs>
                {/* Light stripes through slats */}
                <g clipPath="url(#windowClip)">
                  {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => (
                    <rect
                      key={`light-${i}`}
                      x="62"
                      y={62 + i * 34 + 16}
                      width="356"
                      height="14"
                      fill="rgba(255,247,230,0.5)"
                    />
                  ))}
                </g>
                {/* Slats */}
                {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => (
                  <g key={`slat-${i}`}>
                    <rect
                      x="62"
                      y={62 + i * 34}
                      width="356"
                      height="14"
                      rx="2"
                      fill={i % 3 === 0 ? '#83bd81' : i % 3 === 1 ? '#6aad68' : '#5a9d58'}
                    />
                    <rect
                      x="62"
                      y={62 + i * 34 + 10}
                      width="356"
                      height="4"
                      fill="url(#slatShadow)"
                    />
                  </g>
                ))}
                {/* Cord */}
                <line x1="240" y1="60" x2="240" y2="476" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="3,6" opacity="0.4"/>
                {/* Cord tassle */}
                <circle cx="240" cy="478" r="5" fill="#404e5e" opacity="0.5"/>
                {/* Bottom bar */}
                <rect x="62" y="462" width="356" height="16" rx="4" fill="#404e5e" opacity="0.8"/>
                {/* Rail */}
                <rect x="62" y="62" width="356" height="16" rx="4" fill="#404e5e"/>
                {/* Light ray overlay */}
                <rect x="62" y="62" width="356" height="416" fill="url(#lightRay1)" opacity="0.4"/>
                {/* Frame highlight */}
                <rect x="40" y="30" width="400" height="460" rx="16" fill="none" stroke="#83bd81" strokeWidth="2" opacity="0.3"/>
              </svg>

              {/* Floating badges */}
              <div
                className="absolute top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-brand-green/20"
                aria-hidden="true"
              >
                <div className="w-8 h-8 bg-brand-green-light rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Avrupa Standartı</p>
                  <p className="text-xs text-brand-muted">CE Sertifikalı</p>
                </div>
              </div>

              <div
                className="absolute bottom-8 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-brand-navy/10"
                aria-hidden="true"
              >
                <div className="w-8 h-8 bg-brand-navy-light rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-navy" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Hızlı Teslimat</p>
                  <p className="text-xs text-brand-muted">4–10 İş Günü</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-green rounded-t-2xl" aria-hidden="true" />
              <p className="text-3xl font-extrabold text-brand-navy mb-1">{stat.value}</p>
              <p className="text-xs font-medium text-brand-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
          <path d="M0 20 Q360 0 720 20 Q1080 40 1440 20 L1440 40 L0 40 Z" fill="#f7fbf7"/>
        </svg>
      </div>
    </section>
  );
}
