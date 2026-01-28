import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  // --- ESPAÑOL (ES) ---
  es: {
    translation: {
      nav: { home: "Inicio", about: "Sobre Mí", contact: "Contacto", blog: "Blog", manager: "Gestor", login: "Entrar", logout: "Salir" },
      filters: { all: "Todos", ecommerce: "eCommerce", scheduling: "Gestión", enterprise: "Empresarial" },
      home: {
        welcome: "Bienvenido a mi Portafolio",
        subtitle: "Desarrollador Full Stack | React & Python",
        portfolio_title: "Mis Proyectos",
        cta_card_title: "Tu Proyecto Aquí",
        cta_card_subtitle: "Convirtamos tu idea en realidad. ¡Contáctame!"
      },
      about: {
        title: "Ingeniería, Estrategia y Código",
        bio_p1: "Soy Desarrollador Full Stack y estudiante del Grado en Ingeniería Informática en la UNED. Mi enfoque va más allá de la teoría: me motiva la ejecución y <strong>ver mis desarrollos funcionando en producción</strong>.",
        bio_p2: "Como <strong>Teniente (Retirado)</strong> del Ejército de Colombia, poseo una <strong>capacidad de adaptación inmediata</strong> a entornos nuevos y complejos. Esta experiencia operativa me permite <strong>aprender y dominar nuevas tecnologías con rapidez</strong>, coordinar equipos y cumplir con <strong>deadlines ajustados</strong> bajo presión.",
        bio_p3: "Combino esta mentalidad estratégica con habilidades técnicas en React, Python y metodologías ágiles (SCRUM), garantizando soluciones robustas y entregas precisas."
      },
      contact: {
        title: "¿Tienes una idea o un proyecto? ¡Hablemos!", 
        subtitle: "Llevo tus ideas y proyectos a producción con código limpio y eficiente.",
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

  // --- INGLÉS (EN) ---
  en: {
    translation: {
      nav: { home: "Home", about: "About Me", contact: "Contact", blog: "Blog", manager: "Manager", login: "Sign In", logout: "Sign Out" },
      filters: { all: "All", ecommerce: "eCommerce", scheduling: "Scheduling", enterprise: "Enterprise" },
      home: {
        welcome: "Welcome to my Portfolio",
        subtitle: "Full Stack Developer | React & Python",
        portfolio_title: "My Projects",
        cta_card_title: "Your Project Here",
        cta_card_subtitle: "Let's turn your idea into reality. Contact me!"
      },
      about: {
        title: "Engineering, Strategy, and Code",
        bio_p1: "I am a Full Stack Developer and Computer Engineering student at UNED (Spain). My focus goes beyond theory: I am driven by execution and <strong>seeing my developments running in production</strong>.",
        bio_p2: "As a <strong>Lieutenant (Retired)</strong> of the Colombian Army, I possess an <strong>immediate adaptability</strong> to new and complex environments. This operational experience allows me to <strong>quickly learn and master new technologies</strong>, coordinate teams, and meet <strong>tight deadlines</strong> under pressure.",
        bio_p3: "I combine this strategic mindset with technical skills in React, Python, and agile methodologies (SCRUM), ensuring robust solutions and precise deliveries."
      },
      contact: {
        title: "Have an idea or a project? Let's talk!",
        subtitle: "I bring your ideas and projects to production with clean, efficient code.",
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

  // --- FRANCÉS (FR) ---
  fr: {
    translation: {
      nav: { home: "Accueil", about: "À Propos", contact: "Contact", blog: "Blog", manager: "Gestion", login: "Connexion", logout: "Déconnexion" },
      filters: { all: "Tous", ecommerce: "e-Commerce", scheduling: "Planification", enterprise: "Entreprise" },
      home: {
        welcome: "Bienvenue sur mon Portfolio",
        subtitle: "Développeur Full Stack | React & Python",
        portfolio_title: "Mes Projets",
        cta_card_title: "Votre Projet Ici",
        cta_card_subtitle: "Réalisons votre idée. Contactez-moi !"
      },
      about: {
        title: "Ingénierie, Stratégie et Code",
        bio_p1: "Je suis développeur Full Stack et étudiant en Génie Informatique à l'UNED. Au-delà de la théorie, je suis motivé par l'exécution et le fait de <strong>voir mes développements fonctionner en production</strong>.",
        bio_p2: "En tant que <strong>Lieutenant (Retraité)</strong> de l'armée colombienne, je possède une <strong>capacité d'adaptation immédiate</strong> aux environnements complexes. Cette expérience me permet d'<strong>apprendre rapidement de nouvelles technologies</strong>, de coordonner des équipes et de respecter des <strong>délais serrés</strong> sous pression.",
        bio_p3: "Je combine cet esprit stratégique avec des compétences techniques en React, Python et SCRUM pour garantir des solutions robustes."
      },
      contact: {
        title: "Vous avez une idée ou un projet ? Parlons-en !",
        subtitle: "Je mène vos idées et projets en production avec un code propre et efficace.",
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

  // --- ALEMÁN (DE) ---
  de: {
    translation: {
      nav: { home: "Startseite", about: "Über Mich", contact: "Kontakt", blog: "Blog", manager: "Manager", login: "Anmelden", logout: "Abmelden" },
      filters: { all: "Alle", ecommerce: "E-Commerce", scheduling: "Terminplanung", enterprise: "Unternehmens" },
      home: {
        welcome: "Willkommen in meinem Portfolio",
        subtitle: "Full Stack Entwickler | React & Python",
        portfolio_title: "Meine Projekte",
        cta_card_title: "Ihr Projekt Hier",
        cta_card_subtitle: "Lassen Sie uns Ihre Idee verwirklichen. Kontaktieren Sie mich!"
      },
      about: {
        title: "Engineering, Strategie und Code",
        bio_p1: "Ich bin Full Stack Entwickler und Informatikstudent an der UNED. Mein Fokus liegt auf der Ausführung: Mich motiviert es, <strong>meine Entwicklungen in Produktion laufen zu sehen</strong>.",
        bio_p2: "Als <strong>Leutnant (a.D.)</strong> der kolumbianischen Armee besitze ich eine <strong>sofortige Anpassungsfähigkeit</strong> an komplexe Umgebungen. Diese Erfahrung ermöglicht es mir, <strong>neue Technologien schnell zu erlernen</strong>, Teams zu koordinieren und <strong>knappe Fristen</strong> unter Druck einzuhalten.",
        bio_p3: "Ich kombiniere diese strategische Denkweise mit Fähigkeiten in React, Python und SCRUM, um robuste Lösungen zu garantieren."
      },
      contact: {
        title: "Haben Sie eine Idee oder ein Projekt? Lassen Sie uns reden!",
        subtitle: "Ich bringe Ihre Ideen und Projekte mit sauberem und effizientem Code in die Produktion.",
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

  // --- ITALIANO (IT) ---
  it: {
    translation: {
      nav: { home: "Home", about: "Chi Sono", contact: "Contatti", blog: "Blog", manager: "Manager", login: "Accedi", logout: "Esci" },
      filters: { all: "Tutti", ecommerce: "eCommerce", scheduling: "Pianificazione", enterprise: "Aziendale" },
      home: {
        welcome: "Benvenuto nel mio Portfolio",
        subtitle: "Sviluppatore Full Stack | React & Python",
        portfolio_title: "I Miei Progetti",
        cta_card_title: "Il Tuo Progetto Qui",
        cta_card_subtitle: "Realizziamo la tua idea. Contattami!"
      },
      about: {
        title: "Ingegneria, Strategia e Codice",
        bio_p1: "Sono sviluppatore Full Stack e studente di Ingegneria Informatica all'UNED. Mi motiva l'esecuzione e il <strong>vedere i miei sviluppi funzionanti in produzione</strong>.",
        bio_p2: "Come <strong>Tenente (in congedo)</strong> dell'Esercito Colombiano, possiedo una <strong>capacità di adattamento immediata</strong>. Questa esperienza operativa mi permette di <strong>apprendere rapidamente nuove tecnologie</strong>, coordinare team e rispettare <strong>scadenze strette</strong> sotto pressione.",
        bio_p3: "Unisco questa mentalità strategica con competenze in React, Python e SCRUM, garantendo soluzioni robuste e consegne precise."
      },
      contact: {
        title: "Hai un'idea o un progetto? Parliamone!",
        subtitle: "Porto le tue idee e progetti in produzione con codice pulito ed efficiente.",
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

  // --- CHINO (ZH) ---
  zh: {
    translation: {
      nav: { home: "首页", about: "关于我", contact: "联系方式", blog: "博客", manager: "管理", login: "登录", logout: "注销" },
      filters: { all: "全部", ecommerce: "电子商务", scheduling: "调度", enterprise: "企业级" },
      home: {
        welcome: "欢迎来到我的作品集",
        subtitle: "全栈开发人员 | React & Python",
        portfolio_title: "我的项目",
        cta_card_title: "您的项目在这里",
        cta_card_subtitle: "让我们把您的想法变为现实。联系我！"
      },
      about: {
        title: "工程、战略与代码",
        bio_p1: "我是一名全栈开发人员，也是 UNED 的计算机工程专业学生。我的动力来自于执行力以及<strong>看到我的开发成果在生产环境中运行</strong>。",
        bio_p2: "作为前哥伦比亚陆军<strong>中尉（退役）</strong>，我具备对新环境的<strong>立即适应能力</strong>。这种经验让我能够<strong>快速掌握新技术</strong>，协调团队，并在压力下按时完成<strong>紧迫的截止日期</strong>。",
        bio_p3: "我将这种战略思维与 React、Python 和 SCRUM 技能相结合，确保交付稳健的解决方案。"
      },
      contact: {
        title: "有一个想法或项目？让我们谈谈！",
        subtitle: "我用整洁高效的代码将您的想法和项目带入生产环境。",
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

  // --- HINDI (HI) ---
  hi: {
    translation: {
      nav: { home: "घर", about: "मेरे बारे में", contact: "संपर्क करें", blog: "ब्लॉग", manager: "प्रबंधक", login: "साइन इन", logout: "साइन आउट" },
      filters: { all: "सभी", ecommerce: "ई-कॉमर्स", scheduling: "समय-सारणी", enterprise: "उद्यम" },
      home: {
        welcome: "मेरे पोर्टफोलियो में आपका स्वागत है",
        subtitle: "फुल स्टैक डेवलपर | React & Python",
        portfolio_title: "मेरे प्रोजेक्ट",
        cta_card_title: "आपका प्रोजेक्ट यहाँ",
        cta_card_subtitle: "आइए आपके विचार को हकीकत में बदलें। मुझसे संपर्क करें!"
      },
      about: {
        title: "इंजीनियरिंग, रणनीति और कोड",
        bio_p1: "मैं एक फुल स्टैक डेवलपर और UNED में कंप्यूटर इंजीनियरिंग का छात्र हूं। मेरा ध्यान सिद्धांत से परे है: मैं निष्पादन और <strong>अपने विकास कार्यों को उत्पादन में चलते देखने</strong> से प्रेरित हूं।",
        bio_p2: "कोलंबियाई सेना के <strong>लेफ्टिनेंट (सेवानिवृत्त)</strong> के रूप में, मेरे पास <strong>तत्काल अनुकूलन क्षमता</strong> है। यह परिचालन अनुभव मुझे <strong>नई तकनीकों को जल्दी सीखने</strong>, टीमों का समन्वय करने और दबाव में <strong>सख्त समय सीमा</strong> को पूरा करने की अनुमति देता है।",
        bio_p3: "मैं इस रणनीतिक मानसिकता को React, Python और SCRUM कौशल के साथ जोड़ता हूं, जिससे मजबूत समाधान सुनिश्चित होते हैं।"
      },
      contact: {
        title: "क्या आपके पास कोई विचार या प्रोजेक्ट है? चलो बात करते हैं!",
        subtitle: "मैं आपके विचारों और प्रोजेक्ट्स को स्वच्छ और कुशल कोड के साथ उत्पादन में लाता हूँ।",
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