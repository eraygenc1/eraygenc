import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Eray Genç — Mobile & Web Developer",
  author: "Eray Genç",
  description:
    "Software Engineer based in San Francisco, USA. I specialize in UI design, web and mobile application development and maintenance.",
  lang: "en",
  siteLogo: "/alejandro-small.png",
  navLinks: [
    { text: "Deneyim", href: "#experience" },
    { text: "Projelerim", href: "#projects" },
    { text: "Hakkımda", href: "#about" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/eraygnc/" },
    { text: "Github", href: "https://github.com/eraygenc1" },

  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Eray GENÇ",
    specialty: "Mobile & Web Developer",
    summary:
      "Merhaba, ben Eray Genç (25) İstanbul'luyum, \n ReactJS, .NET Core API ve React Native kullanarak Web ve Mobil platformlara ön ve arka uçta FullStack olarak yazılım geliştirmekteyim.",
    email: "eraygnc.is@gmail.com",
  },
  experience: [
    {
      company: "Acıbadem LABMED",
      position: "Application Support Specialist",
      startDate: "Şubat 2024",
      endDate: "Devam Ediyor",
      summary: [
        "LIS (Laboratuvar Bilgi Sistemi) tarafında uygulama destek süreçlerinde aktif görev aldım.",
        "LIS ile HIS  arası XML veri aktarımı, kullanıcı yetkilendirmeleri ve LIS arayüzlerindeki güncellemeler tarafımın desteğiyle gerçekleştirildi.",
        "Raporlama ve veri analiz süreçlerinde Oracle SQL kullanarak sorgular ve optimizasyon çalışmaları yaptım."
      ],
    },
    {
      company: "KMC Software",
      position: "Front-End Developer",
      startDate: "Mart 2023",
      endDate: "Ocak 2024",
      summary: [
        "Web arayüz geliştirme süreçlerinde HTML, CSS, JavaScript, Bootstrap ve Three.js kütüphanelerini aktif olarak kullandım.",
        "Modern, responsive ve kullanıcı dostu arayüzler tasarlayarak projelerin ön yüz geliştirmelerini yürüttüm."
      ],
    },
    {
      company: "Atamedya Reklam Bilgi İşlem",
      position: "IT Uzmanı",
      startDate: "Temmuz 2022",
      endDate: "Mart 2023",
      summary: [
        "Kilsan, Ecovis Değer gibi büyük firmaların web sitelerine panel üzerinden yazılım ve içerik desteği sağladım; gerektiğinde kodlama müdahaleleri yaptım.",
        "Outsource sistem destek hizmeti kapsamında Firewall, VPN, Active Directory (AD/DC), file server yönetimi ve kablo sonlandırma işlemlerinde görev aldım."
      ],
    },
  ],

  projects: [
    {
      name: "Cretivo Sosyal Medya Ajansı ",
      summary: "Bu projem şahıs girşimimdir aşağıdaki linklerden kaynak kodlarına veya canlı siteye ulaşabilirsiniz.",
      linkPreview: "https://www.cretivo.com.tr",
      linkSource: "https://github.com/eraygenc1/cretivo-react-coreapi",
      image: "/cretivo-project.jpg",
    },
    {
      name: "Kilo Takip App",
      summary: "React Native kullanarak cross-platform olarak IOS ve Androidle aynı anda entegre çalışan projem. GitHub koduna aşağıdan ulaşabilirsiniz.",
      linkPreview: "https://github.com/eraygenc1/kilo-takip-app",

      image: "/shopify-clon.png",
    },
    {
      name: "Seyahat Tur Websitesi",
      summary: "HTML, CSS, JS, Bootstrap kullanarak geliştirdiğim ön yüz tasarımı. GitHub koduna aşağıdan ulaşabilirsiniz.",
      linkPreview: "https://github.com/eraygenc1/SeyahatAcente",

      image: "/clone-ig.png",
    },
  ],
  about: {
    description: `
    Merhaba, ben Eray Genç — yazılıma tutkuyla bağlı, yaratıcı bir geliştiriciyim. 
    Front-End ve Mobil tarafında özellikle ReactJS ve React Native teknolojileriyle kullanıcı deneyimini ön planda tutan modern uygulamalar geliştirmeyi seviyorum.

    Kod yazarken tasarım kalıplarına ve temiz mimariye özen gösteririm; işlevselliği estetikle birleştirmeyi hedeflerim. 
    Yeni teknolojiler öğrenmekten, projelerde sorumluluk almaktan ve takım arkadaşlarımla fikir alışverişi yaparak ortak bir vizyon oluşturmak benim için büyük bir motivasyon kaynağı.

    Her satır kodun bir değer yaratması gerektiğine inanıyor, her projede bir öncekinin üstüne koymaya çalışıyorum.
  `,
    image: "/eraygenc-big.jpg",
  },

};

// #5755ff
