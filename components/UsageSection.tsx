const areas = [
  {
    title: 'Ofis ve İş Yerleri',
    desc: 'Kurumsal alanların vazgeçilmez yansıması olan jaluzi perdeler, bilgisayar ekranlarındaki yansımaları bertaraf eder. Toplantı odaları, açık ofis alanları ve çalışma köşelerinde ışık dengesi hassas biçimde ayarlanır. Gün içinde değişen güneş açısına göre lamelleri birkaç saniyede döndürerek en verimli çalışma ortamını yaratırsınız.',
    products: ['Aluminyum Jaluzi Perde', 'Motorlu Jaluzi Perde', 'Perfore Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    title: 'Konutlar ve Daireler',
    desc: 'Özellikle mutfakta yağ ve nem kirliliğine karşı aluminyum yüzey üstün performans gösterir. Çocuk odalarında güvenlik mekanizmalı modeller tercih edilir. Salon ve yatak odalarında ahşap veya polywood lamel sıcak bir atmosfer yaratır; banyo ve lavabolarda ise PVC lamel su buharına tam dirençle uzun ömür sağlar.',
    products: ['Ahşap Jaluzi Perde', 'PVC Jaluzi Perde', 'Aluminyum Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    title: 'Otel ve Misafirhane',
    desc: 'Misafir odalarında gün ışığını tam kontrol altında tutan perde sistemi, uyku kalitesini doğrudan etkiler. Restoran ve lobi alanlarında baskılı jaluzilerle marka kimliği mekâna yansıtılır. Motorlu seçenekler ise butik otel konseptine kusursuz estetik sunar.',
    products: ['Baskılı Jaluzi Perde', 'Motorlu Jaluzi Perde', 'Polywood Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/>
      </svg>
    ),
  },
  {
    title: 'Hastane ve Klinikler',
    desc: 'Sağlık tesislerinde hijyen, standart bir tercih değil yasal bir zorunluluktur. Antibakteriyel yüzey kaplamalı aluminyum lamellerimiz, dezenfektan çözeltilere karşı dayanıklı yapısıyla steril ortamı destekler. Hasta odalarındaki mahremiyet ihtiyacı, lamellerin tam kapatma özelliğiyle karşılanır.',
    products: ['Aluminyum Jaluzi Perde', 'PVC Jaluzi Perde', 'Mikro Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
      </svg>
    ),
  },
  {
    title: 'Okul ve Eğitim Kurumları',
    desc: 'Sınıf ortamında projeksiyon kalitesini doğrudan etkileyen ışık kontrolü, lamellerin anlık açı ayarıyla sağlanır. Koridor ve yönetici odalarında metal lamel güçlü yapısıyla yıllarca sorunsuz hizmet verir. Çocuk güvenliği için kordon yerine zincir veya iple çalışan özel mekanizmalar tercih edilir.',
    products: ['Metal Jaluzi Perde', 'Aluminyum Jaluzi Perde', 'Dikey Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
      </svg>
    ),
  },
  {
    title: 'Fabrika ve Endüstriyel Alanlar',
    desc: 'Yüksek sıcaklık, nem ve kimyasal buhar içeren üretim ortamlarında metal ve PVC lamel sistemleri uzun ömürlüdür. Geniş fabrika pencerelerine montajlanan dikey jaluzi perdeler ışığı kontrol ederken bölüm gizliliğini de sağlar. Büyük açıklıklar için motorlu sistemler pratik çözüm sunar.',
    products: ['Metal Jaluzi Perde', 'Dikey Jaluzi Perde', 'Motorlu Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    title: 'Mağaza ve Vitrinler',
    desc: 'Ürünleri güneş ışığının soldurucu etkisinden koruyan perfore jaluziler, dışarıdan mağazanın içinin izlenmesine imkân tanır. Baskılı lamel seçeneğiyle mağaza kimliği tüm pencerelere taşınır. Mikro jaluziler dar çerçeveli vitrinlerde fazladan alan kaplamadan estetik çözüm üretir.',
    products: ['Perfore Jaluzi Perde', 'Baskılı Jaluzi Perde', 'Mikro Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
      </svg>
    ),
  },
  {
    title: 'Restoranlar ve Kafeler',
    desc: 'Güneşin belirli saatlerde teras veya vitrin bölümüne doğrudan vurduğu mekânlarda jaluzi perde müşteri konforunu ölçülü biçimde iyileştirir. Ahşap veya polywood lamel, ahşap masa-sandalye kombinasyonuyla bütünsel sıcak atmosfer oluşturur. Kaydırmalı dikey modeller ise teras geçişleri için fonksiyoneldir.',
    products: ['Ahşap Jaluzi Perde', 'Dikey Jaluzi Perde', 'Polywood Jaluzi Perde'],
    icon: (
      <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
    ),
  },
];

export default function UsageSection() {
  return (
    <section id="kullanim-alanlari" className="py-20 bg-white" aria-labelledby="usage-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="usage-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            <a href="/" className="hover:text-brand-green transition-colors duration-200">Jaluzi Perde</a> Kullanım Alanları
          </h2>
          <p className="text-brand-muted text-base leading-relaxed">
            Ofisten hastaneye, fabrikadan mağazaya geniş bir yelpazeyi kapsayan ürün gamımız; her mekânın özgün ihtiyacına yanıt verir.
            <a href="/" className="text-brand-green font-semibold hover:underline"> Metal jaluzi perde</a>'den{' '}
            <a href="/" className="text-brand-green font-semibold hover:underline">baskılı jaluzi perde</a>'ye kadar doğru ürünü doğru yerde kullanmak, hem estetik hem de işlevsel faydayı katlar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {areas.map((area) => (
            <article
              key={area.title}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-brand-green/30 hover:shadow-lg transition-all duration-200 group"
            >
              <div className="w-16 h-16 bg-brand-green-light rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-green/20 transition-colors">
                {area.icon}
              </div>
              <h3 className="text-base font-bold text-brand-navy mb-2">{area.title}</h3>
              <p className="text-xs text-brand-muted leading-relaxed mb-3">{area.desc}</p>
              <div className="border-t border-gray-100 pt-3 space-y-1">
                {area.products.map((p) => (
                  <div key={p} className="flex items-center gap-1.5 text-xs text-brand-green font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" aria-hidden="true" />
                    {p}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Detay tablo */}
        <div className="mt-16 overflow-x-auto">
          <h3 className="text-xl font-bold text-brand-navy mb-5 text-center">Mekâna Göre Ürün Karşılaştırması</h3>
          <table className="brand-table w-full text-sm">
            <thead>
              <tr>
                <th>Mekân</th>
                <th>Önerilen Model</th>
                <th>Öncelikli Özellik</th>
                <th>Lamel Seçeneği</th>
                <th>Mekanizma</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Ofis</td><td>Aluminyum / Perfore</td><td>Ekran yansıması engeli</td><td>25mm</td><td>Manuel / Motorlu</td></tr>
              <tr><td>Mutfak</td><td>Aluminyum</td><td>Yağ ve neme direnç</td><td>25mm</td><td>Manuel zincir</td></tr>
              <tr><td>Banyo</td><td>PVC / Aluminyum</td><td>Su buharı dayanımı</td><td>25mm</td><td>Manuel ip</td></tr>
              <tr><td>Yatak Odası</td><td>Ahşap / Polywood</td><td>Karartma + estetik</td><td>50mm</td><td>Manuel / Motorlu</td></tr>
              <tr><td>Hastane</td><td>Aluminyum</td><td>Antibakteriyel yüzey</td><td>25mm</td><td>Manuel</td></tr>
              <tr><td>Okul</td><td>Metal / Aluminyum</td><td>Dayanıklılık</td><td>25mm</td><td>Manuel zincir</td></tr>
              <tr><td>Fabrika</td><td>Metal / Dikey</td><td>Endüstriyel dayanım</td><td>50–89mm</td><td>Manuel / Motorlu</td></tr>
              <tr><td>Mağaza</td><td>Perfore / Baskılı</td><td>Manzara + marka</td><td>25mm</td><td>Manuel</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
