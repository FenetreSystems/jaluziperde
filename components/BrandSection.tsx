const values = [
  {
    title: 'Türkiye\'de Üretim',
    desc: 'Gebze / Kocaeli merkezli fabrikamızda, Avrupa kalite standartlarına uygun hammaddelerle yerli üretim gerçekleştiriyoruz. Her lamel, Fenetre Systems kalite filtresinden geçer.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    title: 'Avrupa Standartları',
    desc: 'Ürettiğimiz her ürün, Avrupa teknik direktiflerine uygunluk testlerinden geçer. CE sertifikasyonu ve EN 13659 standardı; kalitemizin somut güvencesidir.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
      </svg>
    ),
  },
  {
    title: '2 Yıl Garanti',
    desc: 'Tüm ürün ve mekanizmalarda 2 yıl ürün garantisi sunuyoruz. Hem Türkiye hem de Avrupa\'ya teslimat edilen her siparişi garanti kapsamında değerlendiriyoruz.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    title: 'Özel Üretim',
    desc: 'Standart dışı pencere ölçüleri, mimari projeler ve toplu konut uygulamaları için özel seri üretim yapıyoruz. Minimum toleranslarla milimetrik hassasiyette üretim.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
      </svg>
    ),
  },
  {
    title: 'Demonte Teslimat',
    desc: 'Türkiye genelinde tüm ürünlerimiz demonte halde kargoya verilir; profesyonel montaj ekiplerimizle adresinizde kurulumu tamamlıyoruz. Avrupa\'ya ise montaj kılavuzlu gönderim yapılır.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
      </svg>
    ),
  },
  {
    title: 'Bayilik Ağı',
    desc: 'Türkiye genelinde büyüyen bayilik ağımıza katılın. Ürünlerimizi kendi bölgenizde pazarlayın, rekabetçi fiyatlardan ve teknik destekten yararlanın.',
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
    ),
  },
];

export default function BrandSection() {
  return (
    <section className="py-20 bg-brand-bg" aria-labelledby="brand-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Brand story */}
          <div>
            <div className="section-slat mb-4">
              <span className="s1" />
              <span className="s2" />
              <span className="s3" />
            </div>
            <h2 id="brand-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-6">
              Fenetre Systems: Bir Markanın Arkasındaki Fark
            </h2>

            <p className="text-brand-muted leading-relaxed mb-4 text-base">
              Kocaeli'nin sanayi kalbinde, 20 yılı aşkın bir üretim geçmişiyle ayakta duran <strong className="text-brand-navy">Fenetre Systems</strong>, sektörde yalnızca ürün satan bir firma değil; pencerelerinizin arkasındaki konforu tasarlayan bir mühendislik atölyesidir.
              Her siparişte kullandığımız alüminyum profiller, <em>Almanya ve İtalya kaynaklı</em> birinci sınıf hammaddelerden seçilir.
            </p>

            <p className="text-brand-muted leading-relaxed mb-4 text-base">
              <a href="/" className="text-brand-green font-semibold hover:underline">PVC jaluzi perde</a> üretiminden{' '}
              <a href="/" className="text-brand-green font-semibold hover:underline">polywood jaluzi perde</a> montajına kadar uzanan ürün yelpazesinde, benimsediğimiz tek bir prensip var: <u>maliyetten ödün verilmez, kaliteden taviz verilmez</u>. Fabrikamızdaki her lamel, üretim hattından çıkmadan önce boyut, yüzey ve mekanizma testlerine tabi tutulur.
            </p>

            <p className="text-brand-muted leading-relaxed mb-6 text-base">
              Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre başta olmak üzere Avrupa'nın dokuz ülkesine düzenli ihracat gerçekleştiriyoruz.
              Yurt dışına gönderilen her sipariş, profesyonel <strong className="text-brand-navy">koruyucu ambalajla paketlenir</strong> ve taşıma sigortasıyla güvence altına alınır.
            </p>

            {/* Bayilik CTA */}
            <div className="bg-white rounded-2xl p-5 border border-brand-green/20 flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-green-light rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-brand-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-brand-navy mb-1">Bayilik Fırsatı</p>
                <p className="text-xs text-brand-muted">Bölgenizde perde sektöründe güvenilir bir marka altında büyüyün.</p>
              </div>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-brand-green text-white text-xs font-bold rounded-lg hover:bg-brand-green-dark transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Başvur
              </a>
            </div>
          </div>

          {/* Right: Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-brand-green/30 hover:shadow-md transition-all duration-200">
                <div className="w-12 h-12 bg-brand-green-light rounded-xl flex items-center justify-center mb-3">
                  {v.icon}
                </div>
                <h3 className="text-sm font-bold text-brand-navy mb-1.5">{v.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
