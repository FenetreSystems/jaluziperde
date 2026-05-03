const trustStats = [
  { value: '20+', label: 'Yıllık Deneyim', desc: 'Gebze merkezli fabrikamızda kesintisiz üretim' },
  { value: '50.000+', label: 'Teslim Edilen Proje', desc: 'Konuttan kurumsal yapılara geniş referans portföyü' },
  { value: '12', label: 'Ürün Modeli', desc: 'Her ihtiyaca özel tasarlanmış jaluzi perde çeşidi' },
  { value: '9+', label: 'Avrupa Ülkesi', desc: 'Düzenli ihracat gerçekleştirilen Avrupa pazarları' },
];

const certifications = [
  { name: 'CE Sertifikası', desc: 'Avrupa Uygunluk Beyanı' },
  { name: 'EN 13659', desc: 'Güneş Koruma Cihazları Standardı' },
  { name: 'ISO 9001', desc: 'Kalite Yönetim Sistemi' },
  { name: 'TSE Belgesi', desc: 'Türk Standartları Enstitüsü' },
];

const reviews = [
  {
    name: 'Mustafa Y.',
    location: 'İstanbul',
    text: 'Ofisimizin 40 penceresini aluminyum jaluzi perde ile donattık. Hem montaj ekibi hem de ürün kalitesi beklentilerin çok üzerindeydi.',
    rating: 5,
  },
  {
    name: 'Klaus M.',
    location: 'Hamburg, Almanya',
    text: 'Türkiye&#39;den sipariş verdik, 6 günde kapımızdaydı. Paketleme kusursuz, lamel kalitesi şaşırtıcı derecede yüksek.',
    rating: 5,
  },
  {
    name: 'Zeynep A.',
    location: 'Ankara',
    text: 'Yatak odamız için polywood jaluzi perde aldık. Hem ahşap görünümü hem dayanıklılığıyla tam aradığımız üründü.',
    rating: 5,
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-white" aria-labelledby="trust-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Stats */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="trust-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Güveni Kanıtlayan Rakamlar
          </h2>
          <p className="text-brand-muted text-base">
            Yirmi yılı aşan üretim geçmişimiz ve on binleri bulan tamamlanmış proje sayımız;
            sektördeki konumumuzun somut göstergesidir.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {trustStats.map((s) => (
            <div key={s.label} className="bg-brand-bg rounded-2xl p-6 text-center border border-brand-green/10 hover:border-brand-green/30 hover:shadow-md transition-all duration-200">
              <p className="text-4xl font-extrabold text-brand-green mb-2">{s.value}</p>
              <p className="text-sm font-bold text-brand-navy mb-1">{s.label}</p>
              <p className="text-xs text-brand-muted">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-brand-navy rounded-3xl p-8 mb-16">
          <h3 className="text-xl font-bold text-white text-center mb-6">Kalite Belgeleri ve Sertifikalar</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="bg-white/10 rounded-2xl p-4 text-center border border-white/20">
                <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <p className="text-sm font-bold text-white mb-1">{cert.name}</p>
                <p className="text-xs text-white/60">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div>
          <h3 className="text-2xl font-bold text-brand-navy text-center mb-8">Müşteri Değerlendirmeleri</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {reviews.map((review) => (
              <div key={review.name} className="bg-brand-bg rounded-2xl p-6 border border-gray-100">
                <div className="flex gap-0.5 mb-3" aria-label={`${review.rating} yıldız`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-brand-muted leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: review.text }} />
                <div className="flex items-center gap-2 border-t border-gray-200 pt-3">
                  <div className="w-8 h-8 bg-brand-green-light rounded-full flex items-center justify-center">
                    <span className="text-brand-green text-xs font-bold">{review.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-navy">{review.name}</p>
                    <p className="text-xs text-brand-muted">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
