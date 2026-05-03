export default function MaterialSection() {
  return (
    <section id="malzeme" className="py-20 bg-white" aria-labelledby="material-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="material-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Malzeme Kalitesi ve Teknik Özellikler
          </h2>
          <p className="text-brand-muted text-base leading-relaxed">
            Üretimde kullandığımız her hammadde, tedarikçi sertifikasyonu ve giriş kalite kontrolünden geçer.
            Türk Standartları Enstitüsü normlarının yanı sıra Avrupa EN standartlarını da karşılaması zorunludur.
          </p>
        </div>

        {/* Material cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Aluminyum */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background: 'linear-gradient(135deg, #c8d8e8, #8090a0)'}}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-brand-navy">Alüminyum Lamel</h3>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed mb-4">
              EN AW-5052 sertifikaları malzeme standartlarımızın temelini oluşturur.
              Yüzeyler elektrostatik toz boya veya anodik oksidasyon işlemiyle kaplanır.
              Tuz spreyi testinde 500 saatin üzerinde korozyon direnci sergiler.
              Bükülme dayanımı ve ısıl genleşme katsayıları Avrupa standartlarıyla doğrulanmıştır.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />Hafif: 2.7 g/cm³ yoğunluk</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />200+ RAL renk seçeneği</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />Antibakteriyel yüzey kaplama</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />16mm / 25mm / 50mm lamel</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />UV ve nem dayanımı yüksek</li>
            </ul>
          </div>

          {/* PVC / Plastik */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-100">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-brand-navy">PVC / Plastik Lamel</h3>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed mb-4">
              Yüksek yoğunluklu PVC bileşimiyle üretilir; ısı ve kimyasal direnci alüminyuma kıyasla daha yüksektir.
              Nem emilimi sıfıra yakın olduğundan banyo ve havuz kenarında güvenle kullanılabilir.
              İnce lamel profili, küçük pencere ve vitrinler için kompakt çözüm sunar.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" aria-hidden="true" />Su emilimi: %0.01 altı</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" aria-hidden="true" />Kimyasal dezenfektanlara dayanıklı</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" aria-hidden="true" />Hafif ve kırılmaz yapı</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" aria-hidden="true" />-20°C ile +60°C arası kullanım</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" aria-hidden="true" />Geniş renk paleti</li>
            </ul>
          </div>

          {/* Ahşap / Polywood */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-100">
                <svg className="w-5 h-5 text-amber-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-brand-navy">Ahşap / Polywood Lamel</h3>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed mb-4">
              Gerçek basswood kullanılan ahşap lamellerimiz, sürdürülebilir ormancılık sertifikalı kaynaklardan temin edilir.
              Polywood (faux wood) modellerde ise PVC-polyester karışımı, ahşabın görsel sıcaklığını dayanıklılıkla buluşturur.
              Her iki seçenek, UV kararmasına karşı lak kaplıdır.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />Sürdürülebilir kaynak sertifikası</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />50mm geniş lamel seçeneği</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />Alev almaz (polywood)</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />Doğal ve lake renk seçenekleri</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />Isı yalıtımına katkı sağlar</li>
            </ul>
          </div>
        </div>

        {/* Comparison table */}
        <div className="overflow-x-auto">
          <h3 className="text-xl font-bold text-brand-navy mb-6 text-center">Malzeme Karşılaştırma Tablosu</h3>
          <table className="brand-table w-full">
            <thead>
              <tr>
                <th>Özellik</th>
                <th>Alüminyum</th>
                <th>PVC / Plastik</th>
                <th>Ahşap</th>
                <th>Polywood</th>
                <th>Metal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nem Direnci</strong></td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
              </tr>
              <tr>
                <td><strong>Estetik Değer</strong></td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐</td>
              </tr>
              <tr>
                <td><strong>Dayanıklılık</strong></td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
              </tr>
              <tr>
                <td><strong>Hijyen</strong></td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
              </tr>
              <tr>
                <td><strong>Isı Yalıtımı</strong></td>
                <td>⭐⭐</td>
                <td>⭐⭐</td>
                <td>⭐⭐⭐⭐⭐</td>
                <td>⭐⭐⭐⭐</td>
                <td>⭐</td>
              </tr>
              <tr>
                <td><strong>Ideal Mekân</strong></td>
                <td>Ofis, mutfak, hastane</td>
                <td>Banyo, çocuk odası</td>
                <td>Salon, yatak odası</td>
                <td>Her mekân</td>
                <td>Fabrika, depo</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
