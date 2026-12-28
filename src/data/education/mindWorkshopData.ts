
/**
 * Synthetic demonstration dataset for Zihin Atölyesi.
 *
 * These records support development and verification.
 * They are not the published Animathica challenge catalogue.
 */

import type {
  MindWorkshopData,
} from "./mindWorkshopTypes";


export const mindWorkshopData = {
  categories: [
    {
      id: "demo-mind-category-01",
      slug: "mantik-bulmacalari",
      title: "Mantık Bulmacaları",
      description:
        "İpuçlarını birleştir ve mantıklı çıkarımlar yap.",
      icon: "puzzle",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-category-02",
      slug: "sayi-oyunlari",
      title: "Sayı Oyunları",
      description:
        "Sayılarla düşün, farklı yollar dene ve yeni çözümler keşfet.",
      icon: "numbers",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-category-03",
      slug: "gorsel-dusunme",
      title: "Görsel Düşünme",
      description:
        "Şekiller arasındaki ilişkileri ve görsel ipuçlarını keşfet.",
      icon: "eye",
      order: 3,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-category-04",
      slug: "oruntu-avi",
      title: "Örüntü Avı",
      description:
        "Gizli kuralları bul ve örüntüleri tamamlamanın yollarını düşün.",
      icon: "pattern",
      order: 4,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-category-05",
      slug: "strateji-oyunlari",
      title: "Strateji Oyunları",
      description:
        "Hamlelerini planla ve farklı stratejiler geliştir.",
      icon: "strategy",
      order: 5,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-category-06",
      slug: "zihinsel-meydan-okuma",
      title: "Zihinsel Meydan Okuma",
      description:
        "Yaratıcı düşünme becerilerini farklı zihinsel görevlerle geliştir.",
      icon: "brain",
      order: 6,
      status: "draft",
      isDemo: true,
    },
  ],

  challenges: [
    {
      id: "demo-mind-challenge-01",
      categoryId: "demo-mind-category-01",
      slug: "gizemli-kutular",
      title: "Gizemli Kutular",
      description:
        "Kutulardaki ifadeleri incele ve yıldızın yerini bul.",
      prompt:
        "Üç kutudan yalnızca birinde bir yıldız vardır.\n\n" +
        "A kutusu: Yıldız burada değil.\n" +
        "B kutusu: Yıldız A kutusunda.\n" +
        "C kutusu: Yıldız B kutusunda.\n\n" +
        "Yalnızca bir ifade doğrudur ve B kutusundaki " +
        "ifade yanlıştır.\n\n" +
        "Yıldız hangi kutudadır?",
      hint:
        "Yıldızın her kutuda bulunduğunu ayrı ayrı varsay " +
        "ve doğru ifadeleri say.",
      solution:
        "B kutusundaki ifade yanlış olduğundan yıldız " +
        "A kutusunda değildir.\n\n" +
        "Yıldız B kutusunda olsaydı A ve C kutularındaki " +
        "ifadeler birlikte doğru olurdu.\n\n" +
        "Bu nedenle yıldız C kutusundadır. " +
        "Yalnızca A kutusundaki ifade doğrudur.\n\n" +
        "Cevap: C kutusu.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-02",
      categoryId: "demo-mind-category-01",
      slug: "kim-nerede-oturuyor",
      title: "Kim Nerede Oturuyor?",
      description:
        "Verilen ipuçlarıyla doğru oturma sırasını belirle.",
      prompt:
        "Ada, Deniz ve Ece yan yana üç sandalyede oturuyor.\n\n" +
        "• Ada ortada değildir.\n" +
        "• Deniz, Ada'nın hemen sağındadır.\n" +
        "• Ece en sağdadır.\n\n" +
        "Soldan sağa oturma sırası nedir?",
      hint: null,
      solution:
        "Ece en sağdaki sandalyede oturur.\n\n" +
        "Deniz, Ada'nın hemen sağında olduğundan " +
        "Ada solda, Deniz ortada olmalıdır.\n\n" +
        "Cevap: Ada – Deniz – Ece.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-03",
      categoryId: "demo-mind-category-02",
      slug: "hedef-sayi",
      title: "4 Sayı, 4 İşlem, 1 Hedef",
      description:
        "Dört sayıyı kullanarak hedef sayıya ulaş.",
      prompt:
        "2, 3, 4 ve 5 sayılarını birer kez kullanarak " +
        "24 sayısına ulaşabilir misin?\n\n" +
        "Toplama, çıkarma, çarpma, bölme ve parantez " +
        "kullanabilirsin. Her işlem türünü kullanmak " +
        "zorunda değilsin.",
      hint:
        "Önce üç sayıyı toplayarak 12 elde etmeyi dene.",
      solution:
        "3 + 4 + 5 = 12\n\n" +
        "12 × 2 = 24\n\n" +
        "Bir çözüm: (3 + 4 + 5) × 2 = 24.\n\n" +
        "Dört sayının her biri tam olarak bir kez kullanıldı.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-04",
      categoryId: "demo-mind-category-02",
      slug: "kayip-sayi",
      title: "Kayıp Sayı",
      description:
        "Ardışık sayılar arasındaki ilişkiyi keşfet.",
      prompt:
        "Ardışık üç doğal sayının toplamı 72'dir.\n\n" +
        "Ortadaki sayı kaçtır?",
      hint: null,
      solution:
        "Ortadaki sayı, üç ardışık sayının " +
        "aritmetik ortalamasıdır.\n\n" +
        "72 ÷ 3 = 24\n\n" +
        "Sayılar 23, 24 ve 25'tir.\n\n" +
        "Cevap: 24.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-05",
      categoryId: "demo-mind-category-03",
      slug: "kac-kare-var",
      title: "Kaç Kare Var?",
      description:
        "Farklı büyüklüklerdeki kareleri keşfet.",
      prompt:
        "Bir büyük kare, iki satır ve iki sütun " +
        "oluşturacak şekilde dört eşit küçük kareye " +
        "ayrılmıştır.\n\n" +
        "Oluşan şekilde toplam kaç kare vardır?",
      hint:
        "Küçük karelerin yanı sıra bütün şekli de say.",
      solution:
        "Dört küçük kare vardır.\n\n" +
        "Bu dört kare birlikte bir büyük kare oluşturur.\n\n" +
        "4 + 1 = 5\n\n" +
        "Cevap: 5 kare.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-06",
      categoryId: "demo-mind-category-03",
      slug: "eksik-sekli-bul",
      title: "Eksik Şekli Bul",
      description:
        "Şekiller arasındaki düzeni incele.",
      prompt:
        "Her satırda daire, üçgen ve kare şekillerinin " +
        "her biri tam olarak bir kez bulunmalıdır.\n\n" +
        "○  △  □\n" +
        "△  □  ○\n" +
        "□  ○  ?\n\n" +
        "Eksik şekil nedir?",
      hint: null,
      solution:
        "Üçüncü satırda kare ve daire bulunmaktadır.\n\n" +
        "Bu nedenle eksik şekil üçgendir.\n\n" +
        "Cevap: △",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-07",
      categoryId: "demo-mind-category-04",
      slug: "gizli-kural",
      title: "Gizli Kural",
      description:
        "Sayı örüntüsünün bir sonraki terimini bul.",
      prompt:
        "2, 6, 12, 20, ?\n\n" +
        "Bu örüntüde ardışık terimler arasındaki farklar " +
        "her adımda 2 artmaktadır.\n\n" +
        "Sonraki terim kaçtır?",
      hint:
        "Farklar 4, 6 ve 8 şeklinde ilerliyor.",
      solution:
        "6 − 2 = 4\n" +
        "12 − 6 = 6\n" +
        "20 − 12 = 8\n\n" +
        "Bir sonraki fark 10'dur.\n\n" +
        "20 + 10 = 30\n\n" +
        "Cevap: 30.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-08",
      categoryId: "demo-mind-category-04",
      slug: "sekillerin-dansi",
      title: "Şekillerin Dansı",
      description:
        "Tekrar eden şekil grubunun kuralını kullan.",
      prompt:
        "○  △  △  □\n\n" +
        "Yukarıdaki dört şekilden oluşan grup " +
        "aynı sırayla sürekli tekrar ediyor.\n\n" +
        "Örüntünün 15. şekli hangisidir?",
      hint: null,
      solution:
        "Her grupta dört şekil vardır.\n\n" +
        "15 = 3 × 4 + 3\n\n" +
        "İlk üç tam gruptan sonra dördüncü grubun " +
        "üçüncü şekline ulaşırız.\n\n" +
        "Cevap: Üçgen (△).",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-09",
      categoryId: "demo-mind-category-05",
      slug: "son-tasi-alma",
      title: "Son Taşı Alma",
      description:
        "Kazandıran ilk hamleyi keşfet.",
      prompt:
        "Masada 7 taş vardır. İki oyuncu sırayla " +
        "1 veya 2 taş alır. Son taşı alan kazanır.\n\n" +
        "İlk oyuncu kazanmayı garantilemek için " +
        "ilk hamlede kaç taş almalıdır?",
      hint:
        "Rakibine 3'ün katı kadar taş bırakmayı düşün.",
      solution:
        "İlk oyuncu 1 taş alarak rakibine 6 taş bırakır.\n\n" +
        "Rakibi 1 taş alırsa 2, 2 taş alırsa 1 taş alır.\n\n" +
        "Böylece rakibine önce 3 taş bırakır ve " +
        "son taşı kendisi alır.\n\n" +
        "Cevap: İlk hamlede 1 taş.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-10",
      categoryId: "demo-mind-category-05",
      slug: "en-kisa-yol",
      title: "En Kısa Yol",
      description:
        "Farklı hareket sıralamalarını keşfet.",
      prompt:
        "A noktasından B noktasına ulaşmak için " +
        "tam 3 birim sağa ve 2 birim yukarı " +
        "hareket etmek gerekiyor.\n\n" +
        "Yalnızca sağa veya yukarı birer birim " +
        "ilerleyebiliyorsun.\n\n" +
        "Kaç farklı yol vardır?",
      hint:
        "Beş hamlenin hangi ikisinin yukarı " +
        "olacağını düşün.",
      solution:
        "Toplam beş hamlenin ikisi yukarı, üçü sağadır.\n\n" +
        "İki yukarı hamlenin yerlerini seçmek için " +
        "5 × 4 = 20 sıralı seçim yapılabilir.\n\n" +
        "Aynı iki yerin ters sırayla seçilmesi " +
        "yeni bir yol oluşturmaz.\n\n" +
        "20 ÷ 2 = 10\n\n" +
        "Cevap: 10 farklı yol.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-11",
      categoryId: "demo-mind-category-06",
      slug: "kopruden-gecis",
      title: "Köprüden Geçiş",
      description:
        "Herkesi karşıya geçirmek için en iyi planı oluştur.",
      prompt:
        "Üç kişi bir köprüyü sırasıyla 1, 2 ve 5 " +
        "dakikada geçebiliyor.\n\n" +
        "• Köprüde aynı anda en fazla iki kişi bulunabilir.\n" +
        "• Tek fener vardır ve her geçişte taşınmalıdır.\n" +
        "• İki kişi birlikte geçerken yavaş olanın " +
        "süresi geçerlidir.\n\n" +
        "Herkes en az kaç dakikada karşıya geçebilir?",
      hint:
        "En hızlı kişinin feneri geri getirmesini sağla.",
      solution:
        "1. En hızlı iki kişi birlikte geçer: 2 dakika.\n" +
        "2. En hızlı kişi fenerle geri döner: 1 dakika.\n" +
        "3. En hızlı ve en yavaş kişi geçer: 5 dakika.\n\n" +
        "Toplam: 2 + 1 + 5 = 8 dakika.\n\n" +
        "En az iki ileri geçiş ve bir geri dönüş gerekir. " +
        "İleri geçişlerin toplam süresi en az 7 dakika, " +
        "geri dönüş süresi en az 1 dakikadır.\n\n" +
        "Cevap: 8 dakika.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-mind-challenge-12",
      categoryId: "demo-mind-category-06",
      slug: "dengeyi-bul",
      title: "Dengeyi Bul",
      description:
        "Terazinin dengesinden yararlanarak bilinmeyeni bul.",
      prompt:
        "Bir eşit kollu terazinin bir kefesinde " +
        "3 özdeş kutu ve 2 kg ağırlık, diğer kefesinde " +
        "11 kg ağırlık vardır.\n\n" +
        "Terazi dengededir.\n\n" +
        "Bir kutu kaç kilogramdır?",
      hint: null,
      solution:
        "Her iki kefeden 2 kg çıkarılır.\n\n" +
        "11 − 2 = 9 kg\n\n" +
        "Üç özdeş kutunun toplam kütlesi 9 kg'dır.\n\n" +
        "9 ÷ 3 = 3 kg\n\n" +
        "Cevap: 3 kg.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
  ],
} as const satisfies MindWorkshopData;