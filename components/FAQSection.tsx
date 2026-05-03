'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Jaluzi perde nedir ve nasıl çalışır?',
    a: 'Jaluzi perde, yatay lamellerden oluşan ve her lamelinın kendi ekseni etrafında döndürülerek ışık açısını ayarlayabilen bir pencere örtü sistemidir. İp veya zincir mekanizması sayesinde lameller hem döndürülür hem de toplu olarak yukarı çekilerek pencere tamamen açılabilir. Alüminyum, PVC, ahşap ve polywood başlıca lamel malzemeleridir.',
  },
  {
    q: 'Hangi malzeme hangi mekâna daha uygundur?',
    a: 'Ofisler ve mutfak için alüminyum lamel önerilir; kolay temizlenir, antibakteriyeldir. Banyo ve havuz kenarı için PVC daha uygundur; neme tam dayanım sağlar. Salon ve yatak odaları için ahşap veya polywood tercih edilebilir; doğal ve sıcak bir atmosfer yaratır. Fabrika ve depo gibi endüstriyel alanlarda metal lamel seçilmelidir.',
  },
  {
    q: 'Türkiye genelinde montaj yapıyor musunuz?',
    a: "Evet. Türkiye'nin 81 iline profesyonel montaj hizmeti veriyoruz. Ürünler demonte halde kargoya verilir; deneyimli montaj ekiplerimiz belirlenen tarihte adresinize gelerek kurulumu tamamlar. Montaj sonrası temizlik yapılır ve kullanım bilgisi verilir.",
  },
  {
    q: "Avrupa'ya teslimat süresi ne kadardır?",
    a: "Almanya, Hollanda, Belçika ve Avusturya'ya ortalama 5-7 iş günü, Fransa ve İsviçre'ye 6-8 iş günü, İskandinav ülkelere ise 7-10 iş günü içinde adrese teslim gerçekleştirilir. Tüm siparişler takip numarası ve nakliye sigortasıyla sevk edilir.",
  },
  {
    q: 'Motorlu jaluzi perde nasıl çalışır?',
    a: 'Motorlu jaluzi perde, sessiz elektrik motoru ve uzaktan kumanda ile kontrol edilir. İsteğe bağlı olarak akıllı ev sistemleri (Zigbee, Z-Wave veya WiFi protokolleri) ile entegre edilebilir. Telefon uygulaması üzerinden zamanlayıcı kurulabilir; güneş açısına göre otomatik ayar da mümkündür.',
  },
  {
    q: 'Jaluzi perde nasıl temizlenir?',
    a: 'Alüminyum ve PVC lamellerimiz nemli bez veya mikrofiber bezle silinerek temizlenir. Derin temizlik için ılık su ve hafif deterjan kullanılabilir; asitli veya aşındırıcı ürünlerden kaçınılmalıdır. Ahşap lamelleride kuru temizleme önerilir; ıslak bez kullanılacaksa derhal kurulanmalıdır. Haftalık toz alımı yeterlidir.',
  },
  {
    q: 'Özel ölçülerde üretim yapıyor musunuz?',
    a: 'Evet, tüm siparişlerimiz müşteriden alınan ölçüye göre üretilir. Standart pencereler dışında kalan geniş cephe sistemleri, eğimli çatı pencereleri ve ark biçimli açıklıklar için de özel çözümler sunuyoruz. Ölçüm kılavuzumuzu veya uzman ekibimizin yerinde ölçümünü talep edebilirsiniz.',
  },
  {
    q: 'Garanti süresi ve kapsamı nedir?',
    a: 'Tüm ürünlerimiz 2 yıl ürün garantisi kapsamındadır. Garanti; malzeme hatası, yüzey kaplaması bozulması, mekanizma arızası ve lamel deformasyonunu kapsar. Kullanım hatası veya kasıtlı hasar garanti dışındadır. Avrupa teslimatlarında garanti için teknik destek e-posta ve WhatsApp üzerinden sağlanır.',
  },
  {
    q: 'Dikey jaluzi perde ile yatay jaluzi perde arasındaki fark nedir?',
    a: 'Yatay jaluzi perde, standart pencereler için yatay lameller kullanır; ışık kontrolü lamel açısıyla ayarlanır. Dikey jaluzi perde ise geniş kapı önleri, panoramik pencereler ve balkon girişleri için tasarlanmış dikey lamellerden oluşur. Dikey modellerde lamellar kayarak veya dönerek hareket eder; 89mm veya 127mm genişlik seçenekleri mevcuttur.',
  },
  {
    q: 'Fiyatları nasıl hesaplanır?',
    a: 'Jaluzi perde fiyatı; lamel malzemesi, lamel genişliği, pencere boyutu ve mekanizma tipine göre değişir. Motorlu modeller manuel modellerden daha yüksek maliyete sahiptir. Baskılı ve özel renk lamel talepleri de fiyatı etkiler. Kesin fiyat için pencere boyutlarınızı paylaşarak WhatsApp veya e-posta yoluyla teklif alabilirsiniz.',
  },
  {
    q: 'Perfore (delikli) jaluzi perde ne işe yarar?',
    a: 'Perfore jamellemlerin yüzeyindeki mikro delikler, dışarıdaki manzarayı korurken doğrudan güneş ışınlarını filtreler. Cam yüzeyindeki yansımaları azaltır, bilgisayar ekranlarını korur. Ofis cephelerinde, mağaza vitrinlerinde ve geniş cam yüzeylerde yaygın olarak tercih edilir.',
  },
  {
    q: 'Avrupa siparişlerinde montaj var mı?',
    a: "Avrupa'ya gönderilen tüm ürünler, ayrıntılı görsel montaj kılavuzu ve tüm montaj aksesuarlarıyla birlikte paketlenir. Kurulum, standart ev alet seti ile 30-60 dakika içinde kolayca tamamlanabilecek niteliktedir. Teknik destek için WhatsApp ve e-posta hattımız her gün hizmet vermektedir.",
  },
  {
    q: 'Polywood jaluzi perde ile ahşap jaluzi perde arasındaki fark nedir?',
    a: "Gerçek ahşap lamel; basswood veya bambu gibi doğal ağaç türlerinden üretilir, mekâna özgün doğallık katar ancak nem oranı yüksek ortamlara uygun değildir. Polywood (faux wood) ise PVC ve polyester karışımından üretilir; ahşabın görünümünü verir, ancak neme, UV ışınlarına ve sıcaklık değişimlerine karşı ahşaptan çok daha dayanıklıdır. Mutfak veya banyoda polywood tercih edilmelidir.",
  },
  {
    q: 'Bayilik başvurusu nasıl yapılır?',
    a: 'WhatsApp hattımız üzerinden bölgenizi ve bayilik talebinizi iletebilirsiniz. Başvurunuz değerlendirildikten sonra fiyat listesi, ürün kataloğu ve bayi anlaşma koşulları paylaşılır. Türkiye genelinde her bölgeden başvuru kabul edilmektedir. Minimum sipariş miktarı ve marja ilişkin detaylar görüşme aşamasında aktarılır.',
  },
  {
    q: 'Mikro jaluzi perde nerelerde kullanılır?',
    a: 'Mikro jaluzi perde, 16mm gibi çok ince lamel genişliğiyle dar çerçeveli pencereler, küçük vitrinler, dolapların cam kapakları ve mimari aksesuarlar için idealdir. Zarif profili sayesinde görünmez bir çerçeve etkisi yaratır. Küçük konut pencerelerinde ve özel tasarım projelerinde tercih edilir.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <section id="sss" className="py-20 bg-brand-bg" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-brand-muted text-base max-w-2xl mx-auto">
            <a href="/" className="text-brand-green font-semibold hover:underline">Jaluzi perde</a> hakkında merak ettiğiniz her soruyu burada yanıtladık.
            Aklınıza takılan başka bir soru varsa WhatsApp hattımızdan bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-brand-green/20 transition-colors"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-brand-green focus:ring-inset"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                aria-expanded={openIndex === idx}
                aria-controls={`faq-answer-${idx}`}
              >
                <span className="text-sm font-bold text-brand-navy pr-4">{faq.q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                    openIndex === idx ? 'bg-brand-green text-white rotate-180' : 'bg-brand-green-light text-brand-green'
                  }`}
                  aria-hidden="true"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                  </svg>
                </span>
              </button>
              {openIndex === idx && (
                <div
                  id={`faq-answer-${idx}`}
                  className="px-6 pb-5"
                  role="region"
                >
                  <p className="text-sm text-brand-muted leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 bg-white rounded-2xl p-6 border border-brand-green/20 text-center">
          <p className="text-sm text-brand-muted mb-3">
            Sorunuzu burada bulamadınız mı? Hemen yanıtlayalım.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20jaluzi%20perde%20hakk%C4%B1nda%20bir%20sorum%20var."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-green text-white text-sm font-bold rounded-xl hover:bg-brand-green-dark transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp ile Sor
          </a>
        </div>
      </div>
    </section>
  );
}
