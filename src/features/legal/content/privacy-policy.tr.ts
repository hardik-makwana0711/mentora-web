import type { LegalSection } from '@/features/legal/components/LegalPageLayout';

// Turkish version of privacy-policy.ts. Keep both files in step when the policy changes.

export const privacyPolicyLastUpdatedTr = '18 Aralık 2026';

export const privacyPolicyIntroTr = [
  'Bu Gizlilik Politikası, Aurion Ventures LLC’nin ("Aurion Ventures", "Mentora", "biz" veya "bizim") Mentora mobil uygulamasını, web sitesini ve ilgili hizmetleri kullandığınızda bilgileri nasıl topladığını, kullandığını, sakladığını ve koruduğunu açıklar.',
  'Mentora’yı kullanarak bilgilerin bu Gizlilik Politikasında açıklandığı şekilde toplanmasını ve kullanılmasını kabul etmiş olursunuz.',
];

export const privacyPolicySectionsTr: LegalSection[] = [
  {
    title: 'Biz Kimiz',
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
    title: 'Mentora’yı Kimler Kullanabilir',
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
        text: 'Mentora 13 yaşından küçük çocuklar için tasarlanmamıştır. 13 yaşından küçük çocukların hesap oluşturmasına veya hizmeti kullanmasına bilerek izin vermeyiz. 13 yaşından küçük bir çocuktan gerekli izin olmadan kişisel bilgi topladığımızı öğrenirsek, bu bilgileri silmek için makul adımları atarız.',
      },
    ],
  },
  {
    title: 'Topladığımız Bilgiler',
    blocks: [
      {
        type: 'p',
        text: 'Mentora’yı nasıl kullandığınıza bağlı olarak aşağıdaki bilgi türlerini toplayabiliriz.',
      },
      { type: 'h3', text: 'Hesap Bilgileri' },
      {
        type: 'ul',
        items: [
          'Ad ve soyad',
          'E-posta adresi',
          'Telefon numarası',
          'Şifre veya kimlik doğrulama bilgileri',
          'Veli, öğrenci, mentor veya yönetici gibi kullanıcı rolü',
        ],
      },
      { type: 'h3', text: 'Veli ve Öğrenci Bilgileri' },
      {
        type: 'ul',
        items: [
          'Veli veya vasi profil bilgileri',
          'Bir veli veya vasi tarafından oluşturulan ya da yönetilen öğrenci profil bilgileri',
          'Eğitim seviyesi, sınıf, dersler, öğrenme tercihleri ve derslerle ilgili bilgiler',
          'Ders geçmişi, rezervasyonlar ve öğrenme ilerlemesi bilgileri',
        ],
      },
      { type: 'h3', text: 'Mentor Bilgileri' },
      {
        type: 'ul',
        items: [
          'Mentor profil bilgileri',
          'Eğitim geçmişi',
          'Verilen dersler',
          'Müsaitlik durumu',
          'Ders ilanları',
          'Deneyim, biyografi ve profil ayrıntıları',
          'Mentorun sunduğu hizmetlere ilişkin bilgiler',
        ],
      },
      { type: 'h3', text: 'Ders ve Rezervasyon Bilgileri' },
      {
        type: 'ul',
        items: [
          'Ders talepleri',
          'Ders tarihleri ve saatleri',
          'Ders durumu',
          'Mentor-öğrenci eşleştirme bilgileri',
          'Oturum ayrıntıları',
          'Dersler için kullanılıyorsa Google Meet veya benzeri toplantı bağlantıları',
        ],
      },
      { type: 'h3', text: 'İletişim Bilgileri' },
      {
        type: 'ul',
        items: [
          'Uygulama üzerinden gönderilen mesajlar',
          'Derslerle ilgili notlar',
          'Destek talepleri',
          'Raporlar, şikâyetler veya güvenlikle ilgili mesajlar',
          'E-posta ve hizmet bildirimi kayıtları',
        ],
      },
      { type: 'h3', text: 'Yapay Zekâ ve Öğrenme Bilgileri' },
      {
        type: 'p',
        text: 'Mentora; ders özetleri, quizler, öğrenme desteği, öneriler veya eğitimle ilgili içgörüler oluşturmaya yardımcı olmak için yapay zekâ destekli özellikler kullanabilir.',
      },
      { type: 'p', text: 'Bu özellikler için Mentora şunları işleyebilir:' },
      {
        type: 'ul',
        items: [
          'Derslerle ilgili içerikler',
          'Varsa ders dökümleri',
          'Notlar',
          'Kullanıcıların sağladığı eğitim materyalleri',
          'Kullanıcı istemleri veya öğrenmeyle ilgili girdiler',
          'Yapay zekâ tarafından oluşturulan özetler, quizler veya çıktılar',
        ],
      },
      {
        type: 'p',
        text: 'Yapay zekâ tarafından oluşturulan içerik her zaman doğru veya eksiksiz olmayabilir. Kullanıcılar önemli eğitim bilgilerini incelemeli ve kendi değerlendirmelerini kullanmalıdır.',
      },
      { type: 'h3', text: 'Teknik Bilgiler' },
      { type: 'p', text: 'Aşağıdakiler gibi teknik bilgiler toplayabiliriz:' },
      {
        type: 'ul',
        items: [
          'Cihaz türü',
          'İşletim sistemi',
          'Uygulama sürümü',
          'IP adresi',
          'Kayıt (log) verileri',
          'Çökme verileri',
          'Performans verileri',
          'Güvenlik ve kimlik doğrulama kayıtları',
        ],
      },
      { type: 'h3', text: 'Ödeme Bilgileri' },
      { type: 'p', text: 'Mentora şu anda kredi kartı bilgilerinin tamamını saklamaz.' },
      {
        type: 'p',
        text: 'Ödeme özellikleri eklenirse ödemeler üçüncü taraf ödeme sağlayıcıları tarafından işlenebilir. Bu durumda ödeme sağlayıcıları ödemeyle ilgili bilgileri kendi gizlilik politikaları ve güvenlik standartları doğrultusunda işleyebilir.',
      },
    ],
  },
  {
    title: 'Bilgileri Nasıl Kullanırız',
    blocks: [
      { type: 'p', text: 'Bilgileri şu amaçlarla kullanırız:' },
      {
        type: 'ul',
        items: [
          'Kullanıcı hesaplarını oluşturmak ve yönetmek',
          'Veli, öğrenci ve mentor özelliklerini sunmak',
          'Ders rezervasyonlarını ve derslerle ilgili işlemleri yönetmek',
          'Kullanıcılar arasında iletişimi sağlamak',
          'Müşteri desteği sunmak',
          'Hizmetle ilgili e-postalar ve bildirimler göndermek',
          'Yapay zekâ destekli özetler, quizler ve öğrenme desteği oluşturmak',
          'Uygulama performansını ve kullanıcı deneyimini iyileştirmek',
          'Dolandırıcılığı, kötüye kullanımı, güvenlik sorunlarını veya yetkisiz erişimi tespit etmek, önlemek ve araştırmak',
          'Kullanım Şartlarımızı uygulamak',
          'Yasal yükümlülüklere uymak',
        ],
      },
    ],
  },
  {
    title: 'Kullandığımız Hizmet Sağlayıcılar',
    blocks: [
      {
        type: 'p',
        text: 'Mentora’yı işletmek ve geliştirmek için güvenilir üçüncü taraf hizmet sağlayıcılardan yararlanabiliriz.',
      },
      { type: 'p', text: 'Bunlar şunları içerebilir:' },
      {
        type: 'ul',
        items: [
          'Barındırma ve bulut altyapısı için Amazon Web Services (AWS)',
          'İşlem e-postaları ve hizmet bildirimleri için Amazon Simple Email Service (Amazon SES)',
          'Ders bağlantıları için Google Meet veya benzeri görüntülü görüşme araçları',
          'Ders özetleri ve quizler gibi yapay zekâ destekli öğrenme özellikleri için Google Gemini API',
          'İsteğe bağlı ders not alıcısı için Recall.ai; ders özetine yönelik transkript oluşturmak üzere Google Meet dersine katılır',
          'Analiz, hata raporlama, güvenlik veya operasyon araçları',
          'Ödeme özellikleri eklenirse ileride kullanılacak ödeme kuruluşları',
        ],
      },
      {
        type: 'p',
        text: 'Bu sağlayıcılar bilgileri yalnızca Mentora’ya hizmet sunmak için gerektiği ölçüde işleyebilir.',
      },
    ],
  },
  {
    title: 'Google Kullanıcı Verileri',
    blocks: [
      {
        type: 'p',
        text: 'Mentora isteğe bağlı iki Google özelliği sunar: Google ile giriş yapma ve dersleri Google Meet bağlantısıyla takvime eklemek için bir Google Takvim bağlama. Bu bölüm hangi Google verilerine eriştiğimizi ve bunları nasıl kullandığımızı açıklar.',
      },
      { type: 'h3', text: 'Eriştiğimiz Veriler' },
      {
        type: 'ul',
        items: [
          'Google ile giriş (openid, email): adınız, Google hesabı e-posta adresiniz ve Google hesap kimliğiniz; yalnızca Mentora hesabınızı oluşturmak ve giriş yapmanızı sağlamak için kullanılır.',
          'Google Takvim (calendar.events): takvim etkinlikleri oluşturma, güncelleme ve silme izni. Mentora bunu yalnızca Mentora’nın kendisinin oluşturduğu ders etkinlikleri için kullanır.',
        ],
      },
      { type: 'h3', text: 'Nasıl Kullanırız' },
      {
        type: 'ul',
        items: [
          'Bir ders rezerve edildiğinde Mentora, bağlı takvimde o ders için Google Meet bağlantılı bir etkinlik oluşturur ve ders katılımcılarını davet eder.',
          'Bir dersin zamanı değiştirildiğinde Mentora o etkinliği yeni saate taşır. Bir ders iptal edildiğinde Mentora o etkinliği siler.',
          'Mentora takviminizdeki diğer etkinlikleri okumaz, listelemez veya değiştirmez.',
        ],
      },
      { type: 'h3', text: 'Saklama, Paylaşma ve Silme' },
      {
        type: 'ul',
        items: [
          'Bağlı Google e-posta adresini ve şifrelenmiş bir erişim belirtecini saklarız. Belirteç şifrelenmiş olarak saklanır ve yalnızca sunucularımız tarafından ders etkinliklerini yönetmek için kullanılır.',
          'Google kullanıcı verilerini satmayız, reklam için kullanmayız ve bu özellikleri sunmak için gerekli olmadıkça ya da yasa gerektirmedikçe üçüncü taraflarla paylaşmayız.',
          'Mentora çalışanları Google kullanıcı verilerini; sizin izniniz olmadan, güvenlik amaçları dışında veya yasa gerektirmedikçe okumaz.',
          'Google Takvim bağlantısını Mentora profilinizden istediğiniz zaman kaldırabilirsiniz. Bu durumda Mentora’nın Google erişimini iptal eder ve saklanan belirteci sileriz. Erişimi https://myaccount.google.com/permissions adresinden de kaldırabilir veya verilerinizin silinmesi için info@mentoratr.com adresine yazabilirsiniz.',
        ],
      },
      { type: 'h3', text: 'Google Kullanıcı Verileri ve Yapay Zekâ' },
      {
        type: 'ul',
        items: [
          'Google API’leri aracılığıyla alınan Google kullanıcı verileri (Google ile giriş bilgileriniz ve Mentora’nın Google Takvim’de yönettiği ders etkinlikleri), Google Gemini ve Recall.ai dahil hiçbir yapay zekâ veya makine öğrenimi hizmetine gönderilmez.',
          'Google kullanıcı verileri, bize veya üçüncü bir tarafa ait hiçbir yapay zekâ veya makine öğrenimi modelini geliştirmek, iyileştirmek ya da eğitmek için kullanılmaz.',
          'Mentora’nın yapay zekâ özellikleri yalnızca Mentora içindeki ders içerikleri (ders transkriptleri, notlar ve materyaller) üzerinde çalışır; Google API’lerinden alınan veriler üzerinde çalışmaz.',
        ],
      },
      {
        type: 'p',
        text: 'Google Workspace API’lerinden alınan ham veya türetilmiş kullanıcı verilerinin kullanımı, Sınırlı Kullanım gereklilikleri dahil olmak üzere Google Kullanıcı Verileri Politikasına uygun olacaktır.',
      },
      {
        type: 'p',
        text: 'Mentora’nın Google API’lerinden aldığı bilgileri kullanması ve başka bir uygulamaya aktarması, Sınırlı Kullanım gereklilikleri dahil olmak üzere Google API Hizmetleri Kullanıcı Verileri Politikasına (https://developers.google.com/terms/api-services-user-data-policy) uygun olacaktır.',
      },
    ],
  },
  {
    title: 'Bilgilerin Paylaşılması',
    blocks: [
      { type: 'p', text: 'Kullanıcıların kişisel bilgilerini satmayız.' },
      { type: 'p', text: 'Bilgileri yalnızca gerektiğinde şu taraflarla paylaşabiliriz:' },
      {
        type: 'ul',
        items: [
          'Mentora’yı işletmemize yardımcı olan hizmet sağlayıcılar',
          'Hizmeti sunmak için gerektiğinde veliler, öğrenciler ve mentorlar',
          'Ödeme özellikleri eklenirse ödeme kuruluşları',
          'Bulut barındırma, e-posta, iletişim, yapay zekâ, analiz veya destek sağlayıcıları',
          'Yasa gerektiriyorsa yetkili makamlar',
          'Hukuki, muhasebe, uyum veya ticari amaçlarla gerekirse profesyonel danışmanlar',
        ],
      },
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
        text: 'Aşağıdaki amaçlar için gerekli olduğunda içerikleri, mesajları veya hesapları inceleyebilir, kısıtlayabilir, kaldırabilir veya araştırabiliriz:',
      },
      {
        type: 'ul',
        items: [
          'Kullanıcıları korumak',
          'Güvenlik endişelerine yanıt vermek',
          'Kötüye kullanımı veya suistimali önlemek',
          'Kullanım Şartlarımızı uygulamak',
          'Yasal yükümlülüklere uymak',
        ],
      },
      {
        type: 'p',
        text: 'Kullanıcılar uygunsuz içerikleri, kötü niyetli davranışları, güvenlik endişelerini veya yapay zekâ içeriğiyle ilgili sorunları, varsa uygulama içi bildirim özellikleriyle ya da info@mentoratr.com adresine yazarak bildirebilir.',
      },
    ],
  },
  {
    title: 'Bildirimler ve E-postalar',
    blocks: [
      {
        type: 'p',
        text: 'Mentora aşağıdaki konularda hizmetle ilgili e-postalar veya bildirimler gönderebilir:',
      },
      {
        type: 'ul',
        items: [
          'Hesap etkinliği',
          'Ders rezervasyonları',
          'Ders hatırlatmaları',
          'Mesajlar',
          'Destek talepleri',
          'Güvenlik uyarıları',
          'Önemli hizmet güncellemeleri',
        ],
      },
      {
        type: 'p',
        text: 'Kullanıcılar cihaz bildirimlerini, uygun olduğu durumlarda cihaz ayarlarından yönetebilir.',
      },
    ],
  },
  {
    title: 'Veri Saklama ve Güvenlik',
    blocks: [
      {
        type: 'p',
        text: 'Kullanıcı bilgilerini korumak için makul teknik ve idari önlemler kullanırız.',
      },
      {
        type: 'p',
        text: 'Ancak internet üzerinden hiçbir iletim veya saklama yöntemi tamamen güvenli değildir. Mutlak güvenliği garanti edemeyiz, ancak kullanıcı verilerini sorumlu bir şekilde korumaya çalışırız.',
      },
    ],
  },
  {
    title: 'Veri Saklama Süresi',
    blocks: [
      {
        type: 'p',
        text: 'Kişisel bilgileri yalnızca şu amaçlar için gerektiği süre boyunca saklarız:',
      },
      {
        type: 'ul',
        items: [
          'Mentora hizmetlerini sunmak',
          'Kullanıcı hesaplarını sürdürmek',
          'Anlaşmazlıkları çözmek',
          'Dolandırıcılığı veya kötüye kullanımı önlemek',
          'Yasal yükümlülüklere uymak',
          'Sözleşmelerimizi uygulamak',
        ],
      },
      {
        type: 'p',
        text: 'Bilgilere artık ihtiyaç duyulmadığında bunları silebilir veya anonim hâle getirebiliriz.',
      },
    ],
  },
  {
    title: 'Hesap ve Veri Silme',
    blocks: [
      {
        type: 'p',
        text: 'Kullanıcılar hesaplarının silinmesini istedikleri zaman talep edebilir.',
      },
      {
        type: 'p',
        text: 'Uygulama içinde hesap silme özelliği varsa kullanıcılar hesaplarını hesap ayarlarından veya ilgili silme sayfasından silebilir.',
      },
      {
        type: 'p',
        text: 'Kullanıcılar silme talebini info@mentoratr.com adresine yazarak da iletebilir.',
      },
      {
        type: 'p',
        text: 'Bir silme talebi aldıktan sonra; hukuki, güvenlik, dolandırıcılığı önleme, ödeme, uyuşmazlık çözümü veya uyum amaçlarıyla belirli bilgileri saklamamız gerekmedikçe ya da buna izin verilmedikçe kişisel bilgileri siler veya anonim hâle getiririz.',
      },
    ],
  },
  {
    title: 'Kullanıcı Hakları',
    blocks: [
      { type: 'p', text: 'Bulunduğunuz yere bağlı olarak şu haklara sahip olabilirsiniz:' },
      {
        type: 'ul',
        items: [
          'Kişisel bilgilerinize erişmek',
          'Hatalı bilgileri düzelttirmek',
          'Bilgilerinizin silinmesini talep etmek',
          'Belirli işlemelere itiraz etmek',
          'Uygun olduğu durumlarda onayınızı geri çekmek',
          'Bilgilerinizin bir kopyasını talep etmek',
        ],
      },
      { type: 'p', text: 'Gizlilikle ilgili bir talep için info@mentoratr.com adresine yazın.' },
    ],
  },
  {
    title: 'Uluslararası Veri İşleme',
    blocks: [
      {
        type: 'p',
        text: 'Bilgileriniz kendi ülkeniz dışındaki ülkelerde işlenebilir ve saklanabilir.',
      },
      {
        type: 'p',
        text: 'Bilgileri bu Gizlilik Politikasına ve yürürlükteki mevzuata uygun şekilde korumak için makul adımları atarız.',
      },
    ],
  },
  {
    title: 'Bu Gizlilik Politikasındaki Değişiklikler',
    blocks: [
      { type: 'p', text: 'Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz.' },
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
    title: 'Bize Ulaşın',
    blocks: [
      {
        type: 'p',
        text: 'Bu Gizlilik Politikası veya kişisel bilgilerinizle ilgili sorularınız için bize ulaşın:',
      },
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
