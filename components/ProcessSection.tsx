const steps = [
  {
    num: '01',
    title: 'Ölçüm ve Danışmanlık',
    desc: 'Uzman ekibimiz pencerenizin boyutlarını ve mekânın kullanım amacını analiz eder. Hangi modelin, hangi rengin ve hangi mekanizmanın sizin için en doğru seçim olduğunu somut bilgilerle açıklar. Türkiye için ücretsiz yerinde ölçüm, yurt dışı için kendi ölçüm kılavuzumuzu paylaşıyoruz.',
    color: '#83bd81',
  },
  {
    num: '02',
    title: 'Özel Üretim',
    desc: 'Her sipariş, fabrikamızda milimetrik hassasiyetle kesilen lamellerden oluşur. Renk boyama ve yüzey işleme hatlarından geçen her lamel, mekanizma montajına alınmadan önce boyut kontrolünden geçer. Standart dışı ölçüler, özel renkler ve baskılı lamel talepleri aynı üretim süreciyle karşılanır.',
    color: '#6aad68',
  },
  {
    num: '03',
    title: 'Kalite Kontrol',
    desc: 'Üretilen her ürün; lamel bükülmesi, renk homojenliği, mekanizma torku ve kablo/zincir dayanım testlerinden geçer. Avrupa standartlarını karşılamayan hiçbir ürün paketleme aşamasına ilerlemez. Hatalı parçalar yeniden üretime alınır, müşteriye asla ulaşmaz.',
    color: '#5a9d58',
  },
  {
    num: '04',
    title: 'Paketleme ve Sevkiyat',
    desc: "Türkiye'ye gönderilen ürünler, nakliye hasarını önleyen köpük ve karton kombinasyonuyla demonte paketlenir. Avrupa'ya gönderilen siparişler ek olarak nem önleyici poşet ve taşıma çerçevesiyle güvence altına alınır. Her kargo, takip numarasıyla anlık olarak izlenebilir.",
    color: '#404e5e',
  },
  {
    num: '05',
    title: 'Teslimat ve Montaj',
    desc: "Türkiye genelinde profesyonel montaj ekiplerimiz belirlenen gün ve saatte adresinize gelir. Montaj tamamlandıktan sonra temizlik yapılır, kullanım detayları anlatılır. Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre'ye 4-10 iş günü içinde adrese teslim yapılır.",
    color: '#2e3a48',
  },
];

export default function ProcessSection() {
  return (
    <section id="nasil-calisir" className="py-20 bg-brand-bg" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="section-slat justify-center mb-4">
            <span className="s1" /><span className="s2" /><span className="s3" />
          </div>
          <h2 id="process-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Siparişten Montaja: 5 Adımda Mükemmel Sonuç
          </h2>
          <p className="text-brand-muted text-base">
            Fabrikamızda başlayan her üretim süreci, pencerenizde tamamlanır. Aradaki her adım şeffaf, ölçülebilir ve size aittir.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-green via-brand-green-dark to-brand-navy"
            style={{ zIndex: 0 }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div key={step.num} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                {/* Number circle */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-base mb-4 shadow-lg ring-4 ring-white flex-shrink-0"
                  style={{ backgroundColor: step.color }}
                >
                  {idx + 1}
                </div>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex-1 w-full">
                  <h3 className="text-sm font-bold text-brand-navy mb-2">{step.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process highlights */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Üretim Süresi', value: '3–5 İş Günü', icon: '⏱' },
            { label: 'Türkiye Teslimat', value: '1–3 Gün', icon: '🚚' },
            { label: 'Avrupa Teslimat', value: '4–10 Gün', icon: '✈' },
            { label: 'Garanti Süresi', value: '2 Yıl', icon: '🛡' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl p-5 text-center border border-gray-100 shadow-sm">
              <div className="text-2xl mb-2" aria-hidden="true">{item.icon}</div>
              <p className="text-xl font-extrabold text-brand-navy mb-1">{item.value}</p>
              <p className="text-xs text-brand-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
