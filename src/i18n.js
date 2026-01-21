import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  // --- ESPAÑOL ---
  es: {
    translation: {
      nav: { home: "Inicio", about: "Sobre Mí", contact: "Contacto", blog: "Blog", manager: "Gestor", login: "Entrar", logout: "Salir" },
      filters: { all: "Todos", ecommerce: "eCommerce", scheduling: "Gestión", enterprise: "Empresarial" },
      home: {
        welcome: "Bienvenido a mi Portafolio",
        subtitle: "Desarrollador Full Stack | React & Python"
      },
      about: {
        title: "Ingeniería, Estrategia y Código",
        bio: "Soy Desarrollador Full Stack y estudiante del Grado en Ingeniería Informática en la UNED (España). Combino mi base académica con habilidades prácticas en React, Python, SEO y despliegue de aplicaciones. Aplico la disciplina y estrategia de mi etapa como Teniente (Retirado) del Ejército de Colombia a la gestión de proyectos ágiles con SCRUM. Me enfoco en el 'Deep Work' para resolver lógica compleja, asegurando productos optimizados y listos para el mercado."
      },
      contact: {
        title: "¡Hablemos! 🚀",
        subtitle: "¿Buscas un desarrollador comprometido?",
        phone: "Teléfono",
        location: "Ubicación",
        form_title: "Envíame un mensaje directo",
        name: "Tu Nombre",
        email: "Tu Email",
        msg: "Cuéntame sobre tu proyecto...",
        send: "Enviar Mensaje"
      }
    }
  },

  // --- INGLÉS ---
  en: {
    translation: {
      nav: { home: "Home", about: "About Me", contact: "Contact", blog: "Blog", manager: "Manager", login: "Sign In", logout: "Sign Out" },
      filters: { all: "All", ecommerce: "eCommerce", scheduling: "Scheduling", enterprise: "Enterprise" },
      home: {
        welcome: "Welcome to my Portfolio",
        subtitle: "Full Stack Developer | React & Python"
      },
      about: {
        title: "Engineering, Strategy, and Code",
        bio: "I am a Full Stack Developer and Computer Engineering student at UNED (Spain). I combine academic foundations with practical skills in React, Python, SEO, and app deployment. I apply the discipline and strategy from my background as a Lieutenant (Retired) of the Colombian Army to Agile project management with SCRUM. I focus on 'Deep Work' to solve complex logic, ensuring optimized, market-ready products."
      },
      contact: {
        title: "Let's Talk! 🚀",
        subtitle: "Looking for a committed developer?",
        phone: "Phone",
        location: "Location",
        form_title: "Send me a direct message",
        name: "Your Name",
        email: "Your Email",
        msg: "Tell me about your project...",
        send: "Send Message"
      }
    }
  },

  // --- FRANCÉS ---
  fr: {
    translation: {
      nav: { home: "Accueil", about: "À Propos", contact: "Contact", blog: "Blog", manager: "Gestion", login: "Connexion", logout: "Déconnexion" },
      filters: { all: "Tous", ecommerce: "e-Commerce", scheduling: "Planification", enterprise: "Entreprise" },
      home: {
        welcome: "Bienvenue sur mon Portfolio",
        subtitle: "Développeur Full Stack | React & Python"
      },
      about: {
        title: "Ingénierie, Stratégie et Code",
        bio: "Je suis développeur Full Stack et étudiant en Génie Informatique à l'UNED (Espagne). J'associe des bases académiques à des compétences pratiques en React, Python, SEO et déploiement. J'applique la discipline et la stratégie de mon passé de Lieutenant (retraité) de l'armée colombienne à la gestion de projets agiles avec SCRUM. Je me concentre sur le travail de fond pour livrer des produits optimisés."
      },
      contact: {
        title: "Parlons-en!",
        subtitle: "Vous cherchez un développeur engagé?",
        phone: "Téléphone",
        location: "Localisation",
        form_title: "Message direct",
        name: "Nom",
        email: "Email",
        msg: "Message...",
        send: "Envoyer"
      }
    }
  },

  // --- ALEMÁN ---
  de: {
    translation: {
      nav: { home: "Startseite", about: "Über Mich", contact: "Kontakt", blog: "Blog", manager: "Manager", login: "Anmelden", logout: "Abmelden" },
      filters: { all: "Alle", ecommerce: "E-Commerce", scheduling: "Terminplanung", enterprise: "Unternehmens" },
      home: {
        welcome: "Willkommen in meinem Portfolio",
        subtitle: "Full Stack Entwickler | React & Python"
      },
      about: {
        title: "Engineering, Strategie und Code",
        bio: "Ich bin Full Stack Entwickler und Informatikstudent an der UNED (Spanien). Ich kombiniere akademische Grundlagen mit praktischen Fähigkeiten in React, Python, SEO und Deployment. Ich wende die Disziplin und Strategie aus meiner Zeit als Leutnant (a.D.) der kolumbianischen Armee auf das agile Projektmanagement mit SCRUM an. Mein Fokus liegt auf der Entwicklung optimierter, marktreifer Produkte."
      },
      contact: {
        title: "Lass uns reden!",
        subtitle: "Suchen Sie einen engagierten Entwickler?",
        phone: "Telefon",
        location: "Standort",
        form_title: "Direktnachricht",
        name: "Name",
        email: "E-Mail",
        msg: "Nachricht...",
        send: "Senden"
      }
    }
  },

  // --- ITALIANO ---
  it: {
    translation: {
      nav: { home: "Home", about: "Chi Sono", contact: "Contatti", blog: "Blog", manager: "Manager", login: "Accedi", logout: "Esci" },
      filters: { all: "Tutti", ecommerce: "eCommerce", scheduling: "Pianificazione", enterprise: "Aziendale" },
      home: {
        welcome: "Benvenuto nel mio Portfolio",
        subtitle: "Sviluppatore Full Stack | React & Python"
      },
      about: {
        title: "Ingegneria, Strategia e Codice",
        bio: "Sono sviluppatore Full Stack e studente di Ingegneria Informatica all'UNED (Spagna). Unisco le basi accademiche a competenze pratiche in React, Python, SEO e deployment. Applico la disciplina e la strategia del mio passato da Tenente (in congedo) dell'Esercito Colombiano alla gestione agile dei progetti con SCRUM. Mi concentro sulla creazione di prodotti ottimizzati."
      },
      contact: {
        title: "Parliamone! 🚀",
        subtitle: "Cerchi uno sviluppatore impegnato?",
        phone: "Telefono",
        location: "Posizione",
        form_title: "Messaggio diretto",
        name: "Nome",
        email: "Email",
        msg: "Messaggio...",
        send: "Invia"
      }
    }
  },

  // --- CHINO ---
  zh: {
    translation: {
      nav: { home: "首页", about: "关于我", contact: "联系方式", blog: "博客", manager: "管理", login: "登录", logout: "注销" },
      filters: { all: "全部", ecommerce: "电子商务", scheduling: "调度", enterprise: "企业级" },
      home: {
        welcome: "欢迎来到我的作品集",
        subtitle: "全栈开发人员 | React & Python"
      },
      about: {
        title: "工程、战略与代码",
        bio: "我是一名全栈开发人员，也是 UNED (西班牙) 的计算机工程专业学生。我将学术基础与 React、Python、SEO 和应用程序部署等实践技能相结合。我将作为哥伦比亚陆军中尉（退役）时获得的纪律和策略应用于 SCRUM 敏捷项目管理。我专注于解决复杂逻辑，确保交付优化且适合市场的产品。"
      },
      contact: {
        title: "让我们谈谈！🚀",
        subtitle: "寻找一位敬业的开发人员？",
        phone: "电话",
        location: "位置",
        form_title: "私信",
        name: "姓名",
        email: "电子邮件",
        msg: "信息...",
        send: "发送"
      }
    }
  },

  // --- HINDI ---
  hi: {
    translation: {
      nav: { home: "घर", about: "मेरे बारे में", contact: "संपर्क करें", blog: "ब्लॉग", manager: "प्रबंधक", login: "साइन इन", logout: "साइन आउट" },
      filters: { all: "सभी", ecommerce: "ई-कॉमर्स", scheduling: "समय-सारणी", enterprise: "उद्यम" },
      home: {
        welcome: "मेरे पोर्टफोलियो में आपका स्वागत है",
        subtitle: "फुल स्टैक डेवलपर | React & Python"
      },
      about: {
        title: "इंजीनियरिंग, रणनीति और कोड",
        bio: "मैं एक फुल स्टैक डेवलपर और UNED (स्पेन) में कंप्यूटर इंजीनियरिंग का छात्र हूं। मैं React, Python, SEO और ऐप परिनियोजन में व्यावहारिक कौशल के साथ शैक्षणिक नींव को जोड़ता हूं। मैं कोलंबियाई सेना के लेफ्टिनेंट (सेवानिवृत्त) के रूप में अपने अनुशासन और रणनीति को SCRUM के साथ प्रोजेक्ट प्रबंधन में लागू करता हूं। मेरा ध्यान बाजार के लिए तैयार उत्पादों को वितरित करने पर है।"
      },
      contact: {
        title: "चलो बात करते हैं! 🚀",
        subtitle: "क्या आप एक प्रतिबद्ध डेवलपर की तलाश में हैं?",
        phone: "फ़ोन",
        location: "स्थान",
        form_title: "सीधा संदेश",
        name: "नाम",
        email: "ईमेल",
        msg: "संदेश...",
        send: "भेजें"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "es",
    interpolation: { escapeValue: false }
  });

export default i18n;