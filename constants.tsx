
import { PanssQuestion, CategoryKey } from './types';

export const CATEGORIES: { key: CategoryKey; label: string; color: string }[] = [
  { key: 'P', label: 'Pozitif Belirtiler (P)', color: 'text-blue-400' },
  { key: 'N', label: 'Negatif Belirtiler (N)', color: 'text-emerald-400' },
  { key: 'G', label: 'Genel Psikopatoloji (G)', color: 'text-amber-400' },
];

export const SCORE_LABELS: Record<number, string> = {
  1: 'YOK',
  2: 'ÇOK HAFİF',
  3: 'HAFİF',
  4: 'ORTA',
  5: 'ORTA/AĞIR',
  6: 'AĞIR',
  7: 'ÇOK AĞIR',
};

// Simplified standard descriptions for options to save space, but keeping the requested structure
const getStandardOptions = (questionTitle: string) => [
  { value: 1, label: 'YOK', description: `Tanımla ilgili bir özellik yoktur.` },
  { value: 2, label: 'ÇOK HAFİF', description: `Bozukluğun varlığı şüphelidir; normal sınırları zorlayabilir.` },
  { value: 3, label: 'HAFİF', description: `Belirtiler billurlaşmamış veya hafif düzeydedir.` },
  { value: 4, label: 'ORTA', description: `Belirtiler belirgindir ancak işlevselliği arasıra etkiler.` },
  { value: 5, label: 'ORTA/AĞIR', description: `Belirtiler kuvvetlidir ve işlevselliği sıkça etkiler.` },
  { value: 6, label: 'AĞIR', description: `Belirtiler çok belirgindir ve işlevselliği açıkça bozar.` },
  { value: 7, label: 'ÇOK AĞIR', description: `Belirtiler hastanın yaşamını ve güvenliğini ciddi derecede etkiler.` },
];

export const PANSS_DATA: PanssQuestion[] = [
  // POZİTİF BELİRTİLER (P)
  {
    id: 'P1',
    category: 'P',
    title: 'Sanrılar',
    definition: 'Temeli olmayan, gerçekdışı, alışılmamış ve garip inançlardır. Değerlendirmede temel alınacak veriler, görüşmede hastanın kendisinin ifade ettiği düşüncelerin içeriği ve bu düşüncelerin tedavi ekibi veya ailenin aktardığı üzere sosyal ilişkiler üzerindeki etkisidir.',
    options: getStandardOptions('Sanrılar'),
  },
  {
    id: 'P2',
    category: 'P',
    title: 'Düşünce Dağınıklığı',
    definition: 'Hedefe yönelik işleyişin bozulduğu dağınık düşünce süreci ile karakterizedir; ör: çevresellik, teğetsellik, çağrışımlarda kopukluk, sonuca bağlanamama.',
    options: getStandardOptions('Düşünce Dağınıklığı'),
  },
  {
    id: 'P3',
    category: 'P',
    title: 'Varsanılar',
    definition: 'Dış uyaranlarla oluşturulmayan algıların varlığının sözel olarak bildirilmesi veya davranışlarla ortaya konmasıdır. İşitme, görme, koku veya bedensel olabilir.',
    options: getStandardOptions('Varsanılar'),
  },
  {
    id: 'P4',
    category: 'P',
    title: 'Taşkınlık',
    definition: 'Hareketler ve davranışlarda hızlanma, çevresel uyaranlara karşı tepkilerde artma ve duygudurumda hızlı değişmeler ile kendini gösteren aşırı hareketlilik durumudur.',
    options: getStandardOptions('Taşkınlık'),
  },
  {
    id: 'P5',
    category: 'P',
    title: 'Büyüklük Duyguları',
    definition: 'Olağanüstü yeteneklere, servete, bilgiye veya güce sahip olma gibi abartılmış şekilde kendini algılama ve gerçekdışı üstünlük duygusudur.',
    options: getStandardOptions('Büyüklük Duyguları'),
  },
  {
    id: 'P6',
    category: 'P',
    title: 'Şüphecilik / Kötülük Görme',
    definition: 'Savunuculuk, güvensiz tutum, kuşkular nedeniyle tetikte olma veya birilerinin kendisine zarar vermeye çalıştığına dair bariz sanrılar olmasıdır.',
    options: getStandardOptions('Şüphecilik'),
  },
  {
    id: 'P7',
    category: 'P',
    title: 'Düşmanca Tutum',
    definition: 'İğneleyici konuşma, pasif agresif davranış, sözel saldırı veya saldırganlık gibi sözel veya sözel olmayan öfke ve küskünlük ifadeleridir.',
    options: getStandardOptions('Düşmanca Tutum'),
  },

  // NEGATİF BELİRTİLER (N)
  {
    id: 'N1',
    category: 'N',
    title: 'Duygulanımda Küntleşme',
    definition: 'Duygusal yanıttaki azalma yüz ifadesinde, duyguların ayarlanmasında ve iletişim kurmada kullanılan el kol hareketlerinde azalma ile kendini gösterir.',
    options: getStandardOptions('Duygulanımda Küntleşme'),
  },
  {
    id: 'N2',
    category: 'N',
    title: 'Duygusal İçeçekilme',
    definition: 'Gündelik olaylara karşı ilgi eksikliğinin olması ve duygusal katılmanın olmamasıdır.',
    options: getStandardOptions('Duygusal İçeçekilme'),
  },
  {
    id: 'N3',
    category: 'N',
    title: 'İlişki Kurmada Güçlük',
    definition: 'Hastanın başkalarına empati yapamaması, görüşme sırasında açık olamaması, görüşmeciyle yakınlık kuramaması ve bu kişiye ilgisiz kalmasıdır.',
    options: getStandardOptions('İlişki Kurmada Güçlük'),
  },
  {
    id: 'N4',
    category: 'N',
    title: 'Pasif/Kayıtsız Biçimde Toplumdan Çekme',
    definition: 'Pasiflik ve kayıtsızlık, enerji azalması ve irade kullanamama nedeniyle toplumsal etkileşimlerde ilgi ve girişimlerin azalmasıdır.',
    options: getStandardOptions('Pasif Çekilme'),
  },
  {
    id: 'N5',
    category: 'N',
    title: 'Soyut Düşünme Güçlüğü',
    definition: 'Soyut ve simgesel düşünmedeki bozulmadır; sınıflandırma, genelleme ve problem çözme süreçlerinde güçlük çekilmesidir.',
    options: getStandardOptions('Soyut Düşünme Güçlüğü'),
  },
  {
    id: 'N6',
    category: 'N',
    title: 'Konuşmanın Kendiliğindenliği ve Akıcılığının Kaybı',
    definition: 'İrade kullanamama veya savunuculuktan dolayı konuşmanın akışındaki yavaşlamadır. Sözel etkileşimde akıcılık ve üretkenlik azalır.',
    options: getStandardOptions('Konuşma Kaybı'),
  },
  {
    id: 'N7',
    category: 'N',
    title: 'Stereotipik Düşünme',
    definition: 'Düşünmenin akıcılığı azalmıştır, değişmez, tekrarlayıcı veya sığ düşünce içeriği ile kendini gösterir.',
    options: getStandardOptions('Stereotipik Düşünme'),
  },

  // GENEL PSİKOPATOLOJİ (G)
  {
    id: 'G1',
    category: 'G',
    title: 'Bedensel Kaygı',
    definition: 'Bedensel yakınmalar veya bedensel bir hastalık veya işlev bozukluğu olduğuna dair inançlar olmasıdır.',
    options: getStandardOptions('Bedensel Kaygı'),
  },
  {
    id: 'G2',
    category: 'G',
    title: 'Anksiyete',
    definition: 'Şimdiki durum veya gelecekle ilgili aşırı kaygıdan panik duygusuna kadar değişen derecelerde sinirlilik ve endişe durumudur.',
    options: getStandardOptions('Anksiyete'),
  },
  {
    id: 'G3',
    category: 'G',
    title: 'Suçluluk Duyguları',
    definition: 'Geçmişteki gerçek veya hayali hatalardan dolayı vicdan azabı veya kendini suçlama hissidir.',
    options: getStandardOptions('Suçluluk Duyguları'),
  },
  {
    id: 'G4',
    category: 'G',
    title: 'Gerginlik',
    definition: 'Vücudun sertleşmesi, tremor, belirgin terleme ve huzursuzlukla kendini gösteren korku ve anksiyete durumudur.',
    options: getStandardOptions('Gerginlik'),
  },
  {
    id: 'G5',
    category: 'G',
    title: 'Manyerizm ve Vücut Duruşu',
    definition: 'Garip, tutuk, uyumsuz veya acayip görünümlü doğal olmayan hareketler veya vücut duruşudur.',
    options: getStandardOptions('Manyerizm'),
  },
  {
    id: 'G6',
    category: 'G',
    title: 'Depresyon',
    definition: 'Üzüntü, kendine güvenememe, çaresizlik ve kötümserlik duygularının olmasıdır.',
    options: getStandardOptions('Depresyon'),
  },
  {
    id: 'G7',
    category: 'G',
    title: 'Motor Yavaşlama',
    definition: 'Hareketlerin ve konuşmanın yavaşlaması ve azalması, uyaranlara verilen yanıtta azalma olmasıdır.',
    options: getStandardOptions('Motor Yavaşlama'),
  },
  {
    id: 'G8',
    category: 'G',
    title: 'İşbirliği Kuramama',
    definition: 'Güvensizlik, savunuculuk veya inatçılık nedeniyle tedavi ekibi veya görüşmeciyle uyum sağlamayı aktif olarak reddetmedir.',
    options: getStandardOptions('İşbirliği Kuramama'),
  },
  {
    id: 'G9',
    category: 'G',
    title: 'Olağandışı Düşünce İçeriği',
    definition: 'Yabancı veya alışılmadık olan düşüncelerden çarpıtılmış, mantıkdışı ve saçma düşüncelere kadar değişen garip düşünceler olmasıdır.',
    options: getStandardOptions('Düşünce İçeriği'),
  },
  {
    id: 'G10',
    category: 'G',
    title: 'Yönelim Bozukluğu',
    definition: 'Kişinin kişi, zaman ve yer yöneliminin bozulması, çevresiyle olan ilişkisinde konfüzyon yaşamasıdır.',
    options: getStandardOptions('Yönelim Bozukluğu'),
  },
  {
    id: 'G11',
    category: 'G',
    title: 'Dikkat Azalması',
    definition: 'Dikkatin odaklanmasında azalma, dikkatte iç ve dış uyaranlar nedeniyle dağılma olmasıdır.',
    options: getStandardOptions('Dikkat Azalması'),
  },
  {
    id: 'G12',
    category: 'G',
    title: 'Yargılama ve İçgörü Eksikliği',
    definition: 'Kişinin kendi psikiyatrik rahatsızlığının ve içinde bulunduğu durumun farkında olması veya bunları anlamasındaki eksikliktir.',
    options: getStandardOptions('Yargılama'),
  },
  {
    id: 'G13',
    category: 'G',
    title: 'İrade Bozukluğu',
    definition: 'Düşüncelerin, davranışın, hareketlerin ve konuşmanın iradi olarak başlatılması ve kontrol edilmesindeki bozukluktur.',
    options: getStandardOptions('İrade Bozukluğu'),
  },
  {
    id: 'G14',
    category: 'G',
    title: 'Dürtü Kontrolsüzlüğü',
    definition: 'Davranışların düzenlenmesinin bozulması sonucunda dürtülere bağlı ani, ayarlanmamış veya yanlış yönlendirilmiş tepkilerdir.',
    options: getStandardOptions('Dürtü Kontrolsüzlüğü'),
  },
  {
    id: 'G15',
    category: 'G',
    title: 'Zihinsel Aşırı Uğraş',
    definition: 'Gerçeklerle olan bağlantının azalması ve otistik yaşantılar, içten gelen duygu ve düşüncelere kendini kaptırmadır.',
    options: getStandardOptions('Zihinsel Uğraş'),
  },
  {
    id: 'G16',
    category: 'G',
    title: 'Aktif Biçimde Sosyal Kaçınma',
    definition: 'Temelsiz korku, düşmanlık duygusu veya güvensizlik nedeniyle sosyal ilişkilerin aktif olarak azalmasıdır.',
    options: getStandardOptions('Sosyal Kaçınma'),
  },
];
