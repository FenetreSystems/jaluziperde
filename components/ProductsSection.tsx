const mainProducts = [
  {
    slug: 'jaluzi-perde',
    name: 'Jaluzi Perde',
    desc: 'Yatay lamellerden oluşan klasik perde sistemi. Lamel açısı ayarlanarak ışık ve mahremiyet tam kontrol altına alınır. Her mekâna uyum sağlayan çok yönlü çözüm.',
    features: ['Ayarlanabilir ışık kontrolü', 'Kolay temizleme', 'Uzun ömür'],
    color: '#83bd81',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="10" width="48" height="6" rx="2" fill="#83bd81"/>
        <rect x="8" y="20" width="48" height="6" rx="2" fill="#83bd81" opacity="0.85"/>
        <rect x="8" y="30" width="48" height="6" rx="2" fill="#83bd81" opacity="0.70"/>
        <rect x="8" y="40" width="48" height="6" rx="2" fill="#83bd81" opacity="0.55"/>
        <rect x="8" y="50" width="48" height="6" rx="2" fill="#83bd81" opacity="0.40"/>
        <line x1="32" y1="8" x2="32" y2="58" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
      </svg>
    ),
  },
  {
    slug: 'ahsap-jaluzi-perde',
    name: 'Ahşap Jaluzi Perde',
    desc: 'Doğal basswood veya bambu lamellerden üretilir. Mekâna organik sıcaklık ve doğallık katar. Özellikle yatak odaları ve salon uygulamalarında tercih edilir.',
    features: ['Doğal malzeme', 'Isı yalıtımı', 'Estetik görünüm'],
    color: '#8B6914',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <defs>
          <linearGradient id="woodGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A0722A"/>
            <stop offset="40%" stopColor="#C4923C"/>
            <stop offset="70%" stopColor="#A0722A"/>
            <stop offset="100%" stopColor="#8B6914"/>
          </linearGradient>
          <linearGradient id="woodGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C4923C"/>
            <stop offset="50%" stopColor="#D4A44C"/>
            <stop offset="100%" stopColor="#C4923C"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        <rect x="8" y="18" width="48" height="6" rx="2" fill="url(#woodGrad1)"/>
        <line x1="16" y1="18" x2="16" y2="24" stroke="#8B6914" strokeWidth="0.5" opacity="0.5"/>
        <line x1="28" y1="18" x2="32" y2="24" stroke="#8B6914" strokeWidth="0.5" opacity="0.5"/>
        <rect x="8" y="28" width="48" height="6" rx="2" fill="url(#woodGrad2)"/>
        <line x1="20" y1="28" x2="24" y2="34" stroke="#A0722A" strokeWidth="0.5" opacity="0.5"/>
        <rect x="8" y="38" width="48" height="6" rx="2" fill="url(#woodGrad1)"/>
        <rect x="8" y="48" width="48" height="6" rx="2" fill="url(#woodGrad2)"/>
        <line x1="32" y1="8" x2="32" y2="56" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'aluminyum-jaluzi-perde',
    name: 'Aluminyum Jaluzi Perde',
    desc: 'Hafif, dayanıklı ve korozyona karşı dirençli alüminyum lamellerden üretilir. Ofis, fabrika ve ticari alanlarda standart çözüm. 16mm, 25mm ve 50mm lamel seçeneği.',
    features: ['Nem ve korozyon direnci', 'Antibakteriyel yüzey', '200+ renk seçeneği'],
    color: '#6B7B8A',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <defs>
          <linearGradient id="alGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C8D8E8"/>
            <stop offset="50%" stopColor="#8090A0"/>
            <stop offset="100%" stopColor="#9AAABA"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 26, 34, 42, 50].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="5" rx="1.5" fill="url(#alGrad)" opacity={1 - i * 0.1}/>
            <rect x="8" y={y} width="48" height="1.5" rx="0.75" fill="white" opacity="0.4"/>
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="57" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'plastik-jaluzi-perde',
    name: 'Plastik Jaluzi Perde',
    desc: 'Ekonomik ve pratik PVC bazlı lamel yapısıyla öne çıkar. Neme karşı tam direnç gösterir. Çocuk odaları, mutfak ve banyolarda güvenli kullanım imkânı sunar.',
    features: ['Ekonomik seçenek', 'Suya tam dayanım', 'Hafif yapı'],
    color: '#5BA0D0',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 26, 34, 42, 50].map((y, i) => (
          <rect key={y} x="8" y={y} width="48" height="5" rx="2" fill="#5BA0D0" opacity={1 - i * 0.1}/>
        ))}
        <line x1="32" y1="8" x2="32" y2="57" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
        <circle cx="32" cy="57" r="2.5" fill="#404e5e" opacity="0.6"/>
      </svg>
    ),
  },
  {
    slug: 'pvc-jaluzi-perde',
    name: 'PVC Jaluzi Perde',
    desc: 'Yüksek yoğunluklu PVC bileşiminden üretilen lamellerle uzun ömürlü kullanım sağlar. Nem, kimyasal ve UV ışınlarına karşı üstün direnç gösterir.',
    features: ['UV dayanımlı', 'Kimyasal direnci', 'Steril ortam uyumu'],
    color: '#4A90C0',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 27, 36, 45].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="6" rx="2" fill="#4A90C0" opacity={1 - i * 0.12}/>
            <rect x="10" y={y + 1} width="12" height="2" rx="1" fill="white" opacity="0.3"/>
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="57" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'polywood-jaluzi-perde',
    name: 'Polywood Jaluzi Perde',
    desc: 'Amerika\'da "faux wood", İngiltere\'de "polywood" olarak bilinen ahşap görünümlü PVC lamel sistemi. Ahşabın estetiğini PVC\'nin dayanıklılığıyla buluşturur.',
    features: ['Ahşap görünüm', 'PVC dayanıklılığı', 'Alev almaz'],
    color: '#7B9B6A',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <defs>
          <linearGradient id="polyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7B9B6A"/>
            <stop offset="50%" stopColor="#90B07F"/>
            <stop offset="100%" stopColor="#7B9B6A"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 26, 34, 42, 50].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="5" rx="2" fill="url(#polyGrad)" opacity={1 - i * 0.1}/>
            <line x1="18" y1={y + 1} x2="22" y2={y + 4} stroke="#5B7B4A" strokeWidth="0.5" opacity="0.4"/>
            <line x1="35" y1={y} x2="40" y2={y + 5} stroke="#5B7B4A" strokeWidth="0.5" opacity="0.4"/>
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="57" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'dikey-jaluzi-perde',
    name: 'Dikey Jaluzi Perde',
    desc: 'Geniş cam yüzeyler, kapı önleri ve balkonlar için ideal dikey lamel sistemi. Lamel genişliği 89mm veya 127mm seçenekleriyle sunulur. Panoramik görünümü korur.',
    features: ['Geniş pencere uyumu', '89–127mm lamel', 'Kaydırmalı mekanizma'],
    color: '#9B6A83',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="5" rx="2" fill="#404e5e"/>
        {[14, 22, 30, 38, 46].map((x, i) => (
          <rect key={x} x={x} y="14" width="6" height="44" rx="2" fill="#9B6A83" opacity={1 - i * 0.1}/>
        ))}
        <rect x="8" y="58" width="48" height="3" rx="1.5" fill="#404e5e" opacity="0.3"/>
      </svg>
    ),
  },
  {
    slug: 'metal-jaluzi-perde',
    name: 'Metal Jaluzi Perde',
    desc: 'Endüstriyel alanlar, depo, fabrika ve güvenlik gerektiren mekânlar için güçlendirilmiş metal lamel yapısı. Deformasyona ve fiziksel darbelere karşı maksimum direnç.',
    features: ['Endüstriyel dayanıklılık', 'Güvenlik uyumu', 'Ağır hizmet tipi'],
    color: '#5A6A7A',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A0B0C0"/>
            <stop offset="50%" stopColor="#607080"/>
            <stop offset="100%" stopColor="#8090A0"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="48" height="8" rx="2" fill="#404e5e"/>
        {[20, 29, 38, 47].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="7" rx="1.5" fill="url(#metalGrad)" opacity={1 - i * 0.08}/>
            <rect x="8" y={y} width="48" height="2" rx="0.75" fill="white" opacity="0.15"/>
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="56" stroke="#404e5e" strokeWidth="2" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'motorlu-jaluzi-perde',
    name: 'Motorlu Jaluzi Perde',
    desc: 'Uzaktan kumanda veya akıllı ev sistemleriyle kontrol edilen elektrikli perde mekanizması. Ulaşılması zor pencereler ve çok sayıda pencere için en ergonomik çözüm.',
    features: ['Uzaktan kumanda', 'Akıllı ev entegrasyonu', 'Sessize yakın motor'],
    color: '#7060A0',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="7" rx="3" fill="#404e5e"/>
        <circle cx="48" cy="11.5" r="3" fill="#83bd81"/>
        {[19, 27, 35, 43, 51].map((y, i) => (
          <rect key={y} x="8" y={y} width="48" height="5" rx="1.5" fill="#7060A0" opacity={1 - i * 0.1}/>
        ))}
        <line x1="32" y1="8" x2="32" y2="58" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
        <rect x="40" y="48" width="16" height="10" rx="3" fill="#404e5e"/>
        <circle cx="44" cy="53" r="1.5" fill="#83bd81"/>
        <circle cx="48" cy="53" r="1.5" fill="white" opacity="0.5"/>
        <circle cx="52" cy="53" r="1.5" fill="white" opacity="0.3"/>
      </svg>
    ),
  },
  {
    slug: 'perfore-jaluzi-perde',
    name: 'Perfore (Delikli) Jaluzi Perde',
    desc: 'Lamel yüzeyindeki mikro delikler sayesinde ışığı filtreler, manzarayı kesintisiz korur. Ofis cepheleri ve görsel açıklık gerektiren alanlar için ideal seçim.',
    features: ['Manzara korunur', 'Gün ışığı filtresi', 'Güneş kontrolü'],
    color: '#D0A030',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 27, 36, 45].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="6" rx="2" fill="#D0A030" opacity={1 - i * 0.12}/>
            {[12, 18, 24, 30, 36, 42, 48].map((x) => (
              <circle key={x} cx={x} cy={y + 3} r="1.2" fill="white" opacity="0.5"/>
            ))}
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="53" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
  {
    slug: 'mikro-jaluzi-perde',
    name: 'Mikro Jaluzi Perde',
    desc: 'Yalnızca 16mm lamel genişliğiyle zarif ve kompakt görünüm sunar. Küçük pencereler, vitrinler ve mimari çözümler için hassas ölçü toleranslarıyla üretilir.',
    features: ['16mm ince lamel', 'Zarif profil', 'Dar çerçeve uyumu'],
    color: '#409080',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="5" rx="2" fill="#404e5e"/>
        {[15,19,23,27,31,35,39,43,47,51].map((y, i) => (
          <rect key={y} x="8" y={y} width="48" height="2.5" rx="1" fill="#409080" opacity={1 - i * 0.07}/>
        ))}
        <line x1="32" y1="8" x2="32" y2="55" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,3"/>
      </svg>
    ),
  },
  {
    slug: 'baskili-jaluzi-perde',
    name: 'Baskılı Jaluzi Perde',
    desc: 'Lamel yüzeylerine özel desen, logo veya görsel baskı uygulanarak kişiselleştirilen perde sistemi. Mağaza, otel lobi ve kurumsal ofislerde marka kimliğini yansıtır.',
    features: ['Özel desen baskı', 'Kurumsal kimlik', 'Sınırsız renk'],
    color: '#C05080',
    svgPath: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full">
        <rect x="8" y="8" width="48" height="6" rx="2" fill="#404e5e"/>
        {[18, 27, 36, 45].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="48" height="6" rx="2" fill="#C05080" opacity={0.8 - i * 0.1}/>
            <path d={`M ${14 + i * 4} ${y + 1} Q ${22 + i * 2} ${y + 5} ${30} ${y + 2} Q ${40} ${y + 6} ${50} ${y + 1}`} stroke="white" strokeWidth="1" fill="none" opacity="0.4"/>
          </g>
        ))}
        <line x1="32" y1="8" x2="32" y2="53" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="2,4"/>
      </svg>
    ),
  },
];

const otherProducts = [
  {
    name: 'Sineklik',
    desc: 'Sabit çerçeve sineklik sistemleri. Tüm pencere tiplerine uyum.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="#404e5e" strokeWidth="2" fill="none"/>
        {[10,14,18,22,26,30,34,38].map((x) => <line key={x} x1={x} y1="6" x2={x} y2="42" stroke="#83bd81" strokeWidth="0.8" opacity="0.7"/>)}
        {[10,14,18,22,26,30,34,38].map((y) => <line key={y} x1="6" y1={y} x2="42" y2={y} stroke="#83bd81" strokeWidth="0.8" opacity="0.7"/>)}
      </svg>
    ),
  },
  {
    name: 'Plise Sineklik',
    desc: 'Kapılar için katlanır bezayağı örgülü sineklik. Kolay geçiş imkânı.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="#404e5e" strokeWidth="2" fill="none"/>
        {[8,12,16,20,24,28,32,36,40].map((x) => <line key={x} x1={x} y1="6" x2={x} y2="42" stroke="#83bd81" strokeWidth="0.6" opacity="0.6"/>)}
        {[10,14,18,22,26,30,34,38].map((y) => <line key={y} x1="6" y1={y} x2="42" y2={y} stroke="#404e5e" strokeWidth="0.6" opacity="0.4"/>)}
        <path d="M6 24 L42 24" stroke="#404e5e" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    name: 'Plise Perde',
    desc: 'Tek veya çift katmanlı akordeon tipi perde. Minimum yer kaplar.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="4" y="6" width="40" height="5" rx="2" fill="#404e5e"/>
        {[[8,16],[16,24],[24,16],[32,24],[40,16]].map(([x1,x2], i) => (
          <path key={i} d={`M ${x1} 11 L ${x2} 42`} stroke="#83bd81" strokeWidth="2.5" opacity={0.9 - i * 0.1}/>
        ))}
        <rect x="4" y="38" width="40" height="4" rx="2" fill="#404e5e" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: 'Düet Perde',
    desc: 'Yarı şeffaf ve opak şeritler. Günışığını dengede yönetir.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="8" y="6" width="32" height="4" rx="2" fill="#404e5e"/>
        {[13,19,25,31,37].map((y, i) => (
          <rect key={y} x="8" y={y} width="32" height={i % 2 === 0 ? 4 : 2} rx="1" fill={i % 2 === 0 ? '#83bd81' : '#404e5e'} opacity={i % 2 === 0 ? 0.9 : 0.3}/>
        ))}
        <rect x="8" y="43" width="32" height="3" rx="1.5" fill="#404e5e" opacity="0.4"/>
      </svg>
    ),
  },
  {
    name: 'Honeycomb Plise Perde',
    desc: 'Hücresel yapısıyla üstün ısı ve ses yalıtımı sağlar. Enerji tasarruflu.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="4" y="6" width="40" height="4" rx="2" fill="#404e5e"/>
        {[0,1,2,3].map((row) => (
          [0,1,2].map((col) => (
            <path key={`${row}-${col}`} d={`M ${8 + col * 14} ${12 + row * 8} l 7 -4 l 7 4 l 0 6 l -7 4 l -7 -4 z`} fill="#83bd81" opacity={0.7 - row * 0.1} stroke="white" strokeWidth="0.5"/>
          ))
        ))}
        <rect x="4" y="44" width="40" height="3" rx="1.5" fill="#404e5e" opacity="0.4"/>
      </svg>
    ),
  },
  {
    name: 'Zip Perde',
    desc: 'Fermuarlı ray sistemi. Rüzgar ve böceklere karşı hermetik kapanma.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="4" stroke="#404e5e" strokeWidth="2" fill="#f0f7ef"/>
        <rect x="4" y="4" width="5" height="40" rx="4" fill="#404e5e" opacity="0.7"/>
        <rect x="39" y="4" width="5" height="40" rx="4" fill="#404e5e" opacity="0.7"/>
        {[10,18,26,34].map((y) => <line key={y} x1="9" y1={y} x2="39" y2={y} stroke="#83bd81" strokeWidth="1.5" opacity="0.7"/>)}
        <circle cx="24" cy="42" r="3" fill="#404e5e"/>
      </svg>
    ),
  },
];

function SlatIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
      {children}
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section id="urunler" className="py-20 bg-white" aria-labelledby="products-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="section-slat justify-center mb-4">
            <span className="s1" />
            <span className="s2" />
            <span className="s3" />
          </div>
          <h2 id="products-heading" className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-5">
            <a href="/" className="hover:text-brand-green transition-colors duration-200">Jaluzi Perde</a> Modellerimiz
          </h2>
          <p className="text-brand-muted text-lg leading-relaxed">
            Fenetre Systems bünyesinde üretilen her model, Avrupa kalite standartlarına uygun hammadde seçimiyle başlayan titiz bir süreçten geçer.
            <strong className="text-brand-navy"> Aluminyum jaluzi perde</strong>'den{' '}
            <strong className="text-brand-navy">motorlu jaluzi perde</strong>'ye kadar 12 farklı ürün grubunda, mekânınızın gerçek ihtiyacına özel çözümler sunuyoruz.
          </p>
        </div>

        {/* Main Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-20">
          {mainProducts.map((product) => (
            <article
              key={product.slug}
              className="product-card bg-white rounded-2xl border border-gray-100 p-6 flex flex-col relative overflow-hidden group"
              style={{ borderTop: `3px solid ${product.color}` }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-24 opacity-5 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top, ${product.color}, transparent)` }}
                aria-hidden="true"
              />
              <div className="w-16 h-16 mx-auto mb-4">
                {product.svgPath}
              </div>
              <h3 className="text-base font-bold text-brand-navy text-center mb-2">
                <a href="/" className="hover:text-brand-green transition-colors duration-200">
                  {product.name}
                </a>
              </h3>
              <p className="text-brand-muted text-sm text-center leading-relaxed mb-4 flex-1">{product.desc}</p>
              <ul className="space-y-1.5">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-brand-muted">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: product.color }} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Other Products */}
        <div className="border-t border-gray-100 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3">Diğer Ürünlerimiz</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              <a href="/" className="text-brand-green font-semibold hover:underline">Jaluzi perde</a> sistemlerinin yanı sıra, mekânınızı tamamlayan geniş ürün ailemizle hizmetinizdeyiz.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherProducts.map((product) => (
              <div
                key={product.name}
                className="bg-brand-bg rounded-2xl p-5 text-center hover:shadow-md transition-shadow duration-200 border border-brand-green/10"
              >
                <div className="flex justify-center mb-3">{product.icon}</div>
                <h3 className="text-sm font-bold text-brand-navy mb-1">{product.name}</h3>
                <p className="text-xs text-brand-muted leading-snug">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
