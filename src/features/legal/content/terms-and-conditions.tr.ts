import type { LegalSection } from '@/features/legal/components/LegalPageLayout';

// Turkish version of terms-and-conditions.ts. Keep both files in step when the terms change.

export const termsLastUpdatedTr = '22 Eylül 2026';

export const termsIntroTr = [
  'Bu Kullanım Şartları ("Şartlar"), Aurion Ventures LLC ("Aurion Ventures", "Mentora", "biz" veya "bizim") tarafından işletilen Mentora mobil uygulamasını, web sitesini ve ilgili hizmetleri kullanımınızı düzenler.',
  'Mentora’yı kullanarak bu Şartları kabul etmiş olursunuz. Kabul etmiyorsanız lütfen hizmeti kullanmayın.',
];

export const termsSectionsTr: LegalSection[] = [
  {
    title: 'Mentora Hakkında',
    blocks: [
      {
        type: 'p',
        text: 'Mentora; velilerin, öğrencilerin ve mentorların dersleri yönetmesine, iletişim kurmasına ve öğrenmeyle ilgili araçlara erişmesine yardımcı olan bir eğitim platformudur.',
      },
      {
        type: 'ul',
        items: [
          'Şirket: Aurion Ventures LLC',
          'Uygulama: Mentora',
          'Web sitesi: https://mentoratr.com',
          'İletişim: info@mentoratr.com',
        ],
      },
    ],
  },
  {
    title: 'Kimler Kullanabilir',
    blocks: [
      {
        type: 'p',
        text: 'Mentora hesapları; veliler, yasal vasiler, mentorlar veya yetkili kullanıcılar gibi yetişkinler tarafından oluşturulmak ve yönetilmek üzere tasarlanmıştır.',
      },
      {
        type: 'p',
        text: 'Öğrenciler Mentora’yı yalnızca bir velinin veya yasal vasinin izni ve gözetimiyle kullanabilir.',
      },
      {
        type: 'p',
        text: 'Mentora 13 yaşından küçük çocuklar için tasarlanmamıştır. 13 yaşından küçük kullanıcılar hesap oluşturamaz ve hizmeti kullanamaz.',
      },
    ],
  },
  {
    title: 'Kullanıcı Hesapları',
    blocks: [
      { type: 'p', text: 'Bazı özellikleri kullanmak için bir hesap oluşturmanız gerekebilir.' },
      { type: 'p', text: 'Şunları kabul edersiniz:' },
      {
        type: 'ul',
        items: [
          'Doğru ve eksiksiz bilgi vermek',
          'Giriş bilgilerinizi güvende tutmak',
          'Hesabınızı yetkisiz kişilerle paylaşmamak',
          'Hesabınızın ele geçirildiğini düşünürseniz bize bildirmek',
          'Hizmeti yalnızca yasal ve eğitim amaçlarıyla kullanmak',
        ],
      },
      { type: 'p', text: 'Hesabınız üzerinden yapılan işlemlerden siz sorumlusunuz.' },
    ],
  },
  {
    title: 'Kullanıcı Rolleri',
    blocks: [
      { type: 'p', text: 'Mentora’da aşağıdakiler gibi farklı kullanıcı rolleri bulunabilir:' },
      {
        type: 'ul',
        items: ['Veliler veya yasal vasiler', 'Öğrenciler', 'Mentorlar', 'Yöneticiler'],
      },
      { type: 'p', text: 'Özellikler kullanıcı rolüne göre farklılık gösterebilir.' },
    ],
  },
  {
    title: 'Veli ve Vasi Sorumluluğu',
    blocks: [
      {
        type: 'p',
        text: 'Veliler veya yasal vasiler; öğrenci hesaplarından, öğrenci profillerinden, ders rezervasyonlarından ve öğrencinin Mentora kullanımından sorumludur.',
      },
      {
        type: 'p',
        text: 'Bir öğrenci profilini oluşturan veya yöneten veli ya da vasi, bunu yapmaya yasal olarak yetkili olduğunu onaylar.',
      },
    ],
  },
  {
    title: 'Mentor Hizmetleri',
    blocks: [
      {
        type: 'p',
        text: 'Mentorlar; doğru profil bilgilerinden, müsaitlik durumundan, ders ayrıntılarından ve sundukları eğitim hizmetlerinden sorumludur.',
      },
      {
        type: 'p',
        text: 'Mentorlar öğrencilerle, velilerle veya diğer kullanıcılarla iletişim kurarken profesyonel, saygılı ve yasalara uygun davranmayı kabul eder.',
      },
      {
        type: 'p',
        text: 'Mentora, kullanıcıları veya platformu korumak için gerekli olduğunda mentor hesaplarını, profillerini, ilanlarını veya erişimlerini inceleyebilir, onaylayabilir, askıya alabilir, kısıtlayabilir veya kaldırabilir.',
      },
    ],
  },
  {
    title: 'Rezervasyonlar ve Dersler',
    blocks: [
      {
        type: 'p',
        text: 'Kullanıcılar Mentora üzerinden ders rezervasyonu yapabilir, dersleri yönetebilir veya derslere katılabilir.',
      },
      {
        type: 'p',
        text: 'Ders müsaitliği, iptal kuralları, iadeler, krediler ve rezervasyon koşulları; uygulamada sunulan hizmete, mentora veya pakete göre değişebilir.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar derslere saygılı bir şekilde ve zamanında katılmayı kabul eder.',
      },
      {
        type: 'p',
        text: 'Mentora belirli bir akademik sonucu, sınav başarısını, not artışını veya öğrenme çıktısını garanti etmez.',
      },
    ],
  },
  {
    title: 'Ödemeler',
    blocks: [
      { type: 'p', text: 'Mentora şu anda kredi kartı bilgilerinin tamamını saklamaz.' },
      {
        type: 'p',
        text: 'Ödeme özellikleri eklenirse ödemeler üçüncü taraf ödeme sağlayıcıları tarafından işlenebilir.',
      },
      {
        type: 'p',
        text: 'Fiyatlar, krediler, abonelikler, komisyonlar, iadeler veya iptal kuralları uygulama içinde ya da ödeme sırasında gösterilebilir.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar, bir satın alma işlemini tamamlamadan önce ödeme ve iptal ayrıntılarını incelemekten sorumludur.',
      },
    ],
  },
  {
    title: 'Kullanıcı Davranışı',
    blocks: [
      { type: 'p', text: 'Şunları yapmamayı kabul edersiniz:' },
      {
        type: 'ul',
        items: [
          'Mentora’yı yasa dışı, zararlı veya hileli amaçlarla kullanmak',
          'Diğer kullanıcıları taciz etmek, istismar etmek, tehdit etmek, sömürmek veya onlara zarar vermek',
          'Cinsel, ayrımcı, nefret içeren, şiddet içeren, kötüye kullanım niteliğinde, yanıltıcı, yasa dışı veya uygunsuz içerik paylaşmak',
          'Zararlı dosyalar, kötü amaçlı yazılımlar, spam veya izinsiz reklam yüklemek ya da göndermek',
          'Yanlış veya yanıltıcı bilgi paylaşmak',
          'Başka bir kişinin kimliğine bürünmek',
          'Başka bir kullanıcının hesabına erişmeye çalışmak',
          'Uygulamayı kopyalamak, tersine mühendislik uygulamak veya kötüye kullanmak',
          'Hizmetin güvenliğine, işleyişine veya erişilebilirliğine müdahale etmek',
          'Mentora’yı öğrencilere, velilere, mentorlara veya platforma zarar verebilecek şekilde kullanmak',
        ],
      },
      { type: 'p', text: 'Bu Şartları ihlal eden hesapları askıya alabilir veya kapatabiliriz.' },
    ],
  },
  {
    title: 'Kullanıcı İletişimi ve Güvenlik',
    blocks: [
      {
        type: 'p',
        text: 'Mentora, kullanıcıların mesajlar, ders notları, raporlar veya diğer etkileşimli özellikler aracılığıyla iletişim kurmasına olanak tanıyabilir.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar kötüye kullanım niteliğinde, zararlı, cinsel, ayrımcı, tehdit edici, yasa dışı, yanıltıcı veya uygunsuz içerik göndermemelidir.',
      },
      {
        type: 'p',
        text: 'Mentora aşağıdaki amaçlar için gerekli olduğunda içerikleri veya hesapları inceleyebilir, kısıtlayabilir, kaldırabilir, bildirebilir, askıya alabilir veya kapatabilir:',
      },
      {
        type: 'ul',
        items: [
          'Kullanıcıları korumak',
          'Güvenlik endişelerine yanıt vermek',
          'Kötüye kullanımı veya suistimali önlemek',
          'Bu Şartları uygulamak',
          'Yasal yükümlülüklere uymak',
        ],
      },
      {
        type: 'p',
        text: 'Kullanıcılar güvenlik endişelerini, uygunsuz içerikleri, kötü niyetli davranışları veya şüpheli etkinlikleri, varsa uygulama içi bildirim özellikleriyle ya da info@mentoratr.com adresine yazarak bildirebilir.',
      },
      {
        type: 'p',
        text: 'Uygulamada engelleme özellikleri varsa, kullanıcılar istenmeyen iletişimi sınırlamak için bunları kullanabilir.',
      },
    ],
  },
  {
    title: 'İçerik ve Eğitim Materyalleri',
    blocks: [
      {
        type: 'p',
        text: 'Mentora, kullanıcıların veya mentorların eğitim içerikleri, mesajlar, belgeler, notlar, özetler, quizler veya diğer materyalleri yüklemesine, göndermesine, oluşturmasına ya da paylaşmasına olanak tanıyabilir.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar yükledikleri, gönderdikleri veya paylaştıkları içerikten sorumludur.',
      },
      { type: 'p', text: 'İçerik yükleyerek veya paylaşarak şunları onaylarsınız:' },
      {
        type: 'ul',
        items: [
          'İçeriği kullanma ve paylaşma hakkına sahipsiniz',
          'İçerik başka bir kişinin haklarını ihlal etmiyor',
          'İçerik bu Şartları veya yürürlükteki mevzuatı ihlal etmiyor',
        ],
      },
    ],
  },
  {
    title: 'Yapay Zekâ ve Eğitim Özellikleri',
    blocks: [
      {
        type: 'p',
        text: 'Mentora; özetler, quizler, öneriler, ders içgörüleri veya öğrenme desteği gibi yapay zekâ destekli özellikler içerebilir.',
      },
      {
        type: 'p',
        text: 'Mentora bu özellikleri desteklemek için Gemini AI veya benzeri yapay zekâ hizmet sağlayıcılarını kullanabilir.',
      },
      {
        type: 'p',
        text: 'Yapay zekâ tarafından oluşturulan içerik her zaman doğru, eksiksiz veya uygun olmayabilir. Kullanıcılar bu içeriği dikkatle incelemeli ve kendi değerlendirmelerini kullanmalıdır.',
      },
      {
        type: 'p',
        text: 'Mentora, uygunsuz veya zararlı yapay zekâ çıktılarını azaltmak için güvenlik önlemleri ve istem kısıtlamaları kullanır; ancak yapay zekâ tarafından oluşturulan içeriğin her zaman hatasız olacağını garanti edemeyiz.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar hatalı, zararlı, uygunsuz veya rahatsız edici yapay zekâ içeriklerini, varsa uygulama içi bildirim özellikleriyle ya da info@mentoratr.com adresine yazarak bildirebilir.',
      },
      {
        type: 'p',
        text: 'Mentora akademik sonuçları, sınav başarısını, not artışını veya belirli öğrenme çıktılarını garanti etmez.',
      },
    ],
  },
  {
    title: 'Üçüncü Taraf Hizmetler',
    blocks: [
      {
        type: 'p',
        text: 'Mentora, platformu işletmek için aşağıdakiler dahil ancak bunlarla sınırlı olmamak üzere üçüncü taraf hizmetler kullanabilir:',
      },
      {
        type: 'ul',
        items: [
          'AWS gibi bulut barındırma sağlayıcıları',
          'Amazon SES gibi e-posta sağlayıcıları',
          'Google Meet gibi görüntülü görüşme araçları',
          'Gemini AI gibi yapay zekâ sağlayıcıları',
          'Analiz, hata raporlama, güvenlik veya operasyon araçları',
          'Ödeme özellikleri eklenirse ödeme kuruluşları',
        ],
      },
      {
        type: 'p',
        text: 'Üçüncü taraf hizmetlerin kendi kullanım şartları ve gizlilik politikaları olabilir.',
      },
      {
        type: 'p',
        text: 'Mentora, kendi kontrolünde olmayan üçüncü taraf hizmetlerden sorumlu değildir.',
      },
    ],
  },
  {
    title: 'Gizlilik',
    blocks: [
      {
        type: 'p',
        text: 'Mentora’yı kullanımınız ayrıca Gizlilik Politikamıza tabidir: https://mentoratr.com/privacy-policy',
      },
    ],
  },
  {
    title: 'Hizmetin Erişilebilirliği',
    blocks: [
      {
        type: 'p',
        text: 'Mentora’yı erişilebilir ve güvenilir tutmayı hedefleriz; ancak hizmetin her zaman kesintisiz, hatasız, güvenli veya erişilebilir olacağını garanti etmeyiz.',
      },
      {
        type: 'p',
        text: 'Hizmetin bazı bölümlerini herhangi bir zamanda güncelleyebilir, askıya alabilir, değiştirebilir veya sonlandırabiliriz.',
      },
    ],
  },
  {
    title: 'Hesabın Askıya Alınması veya Kapatılması',
    blocks: [
      {
        type: 'p',
        text: 'Aşağıdaki durumlarda Mentora erişimini askıya alabilir veya sonlandırabiliriz:',
      },
      {
        type: 'ul',
        items: [
          'Bu Şartları ihlal etmeniz',
          'Platformu kötüye kullanmanız',
          'Etkinliğinizin diğer kullanıcılara veya hizmete zarar verebilecek olması',
          'Yasa gereği bunu yapmakla yükümlü olmamız',
          'Mentora’nın güvenliğini, bütünlüğünü veya emniyetini korumamız gerekmesi',
        ],
      },
      {
        type: 'p',
        text: 'Kullanıcılar, varsa uygulama üzerinden ya da info@mentoratr.com adresine yazarak hesaplarının silinmesini de talep edebilir.',
      },
    ],
  },
  {
    title: 'Sorumluluk Reddi',
    blocks: [
      { type: 'p', text: 'Mentora "olduğu gibi" ve "mevcut olduğu şekliyle" sunulmaktadır.' },
      {
        type: 'p',
        text: 'Yasaların izin verdiği azami ölçüde Mentora; kesintisiz hizmet, hatasız çalışma, belirli eğitim sonuçları veya yapay zekâ içeriğinin doğruluğu konusunda hiçbir garanti vermez.',
      },
    ],
  },
  {
    title: 'Sorumluluğun Sınırlandırılması',
    blocks: [
      {
        type: 'p',
        text: 'Yasaların izin verdiği azami ölçüde Aurion Ventures LLC ve Mentora, hizmetin kullanımından doğan dolaylı, arızi, özel, sonuç olarak ortaya çıkan veya cezai zararlardan sorumlu değildir.',
      },
      {
        type: 'p',
        text: 'Bu Şartlardaki hiçbir hüküm, yürürlükteki mevzuat uyarınca sınırlandırılamayan hakları sınırlamaz.',
      },
    ],
  },
  {
    title: 'Bu Şartlardaki Değişiklikler',
    blocks: [
      { type: 'p', text: 'Bu Şartları zaman zaman güncelleyebiliriz.' },
      {
        type: 'p',
        text: 'Önemli değişiklikler yaparsak kullanıcıları uygulama, web sitesi veya e-posta yoluyla bilgilendirebiliriz.',
      },
      {
        type: 'p',
        text: 'Güncel sürüm, yeni bir "Son güncelleme" tarihiyle bu sayfada yayımlanır.',
      },
    ],
  },
  {
    title: 'Uygulanacak Hukuk',
    blocks: [
      {
        type: 'p',
        text: 'Yürürlükteki tüketici koruma mevzuatı veya yerel yasalar aksini gerektirmedikçe bu Şartlar, Amerika Birleşik Devletleri, Wyoming Eyaleti yasalarına tabidir.',
      },
    ],
  },
  {
    title: 'Bize Ulaşın',
    blocks: [
      { type: 'p', text: 'Bu Şartlarla ilgili sorularınız için bize ulaşın:' },
      {
        type: 'ul',
        items: [
          'Aurion Ventures LLC',
          'Uygulama: Mentora',
          'E-posta: info@mentoratr.com',
          'Web sitesi: https://mentoratr.com',
        ],
      },
    ],
  },
];
