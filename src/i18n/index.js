import { computed, reactive } from 'vue'

export const languages = [
  { code: 'zh', label: '中文', short: 'CN' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' }
]

const messages = {
  zh: {
    siteName: '邯郸市田星水泵有限公司',
    siteNameShort: '田星水泵',
    metaTitle: '井用潜水泵-不锈钢潜水泵-深井-热水-潜水泵-污水潜水泵-邯郸田星水泵有限公司',
    top: {
      welcome: '欢迎访问邯郸市田星水泵有限公司官网',
      hotline: '服务热线：',
      langLabel: '语言'
    },
    nav: {
      home: '网站首页',
      about: '走进田星',
      products: '产品中心',
      honors: '资质荣誉',
      news: '公司新闻',
      jobs: '人力资源',
      contact: '联系我们'
    },
    common: {
      more: '查看更多',
      morePlus: '查看更多+',
      detail: '查看详细',
      home: '首页',
      breadcrumb: '当前位置',
      all: '全部',
      back: '返回',
      prev: '上一篇',
      next: '下一篇',
      readMore: '阅读全文',
      close: '关闭',
      callNow: '立即咨询',
      learnMore: '了解更多'
    },
    hero: [
      {
        badge: '邯郸市田星水泵有限公司',
        title: '卓越质量 信赖价格',
        subtitle: '规格全，质量优，满足不同工况的需求',
        features: ['质量可靠', '安装便捷', '纯铜电机', '节能环保']
      },
      {
        badge: '专业潜水电泵制造商',
        title: '田星水泵',
        subtitle: '稳固耐用 · 应用范围广',
        features: ['优质选材', '售后保障', '一对一服务', '厂家直供']
      },
      {
        badge: '十余年行业经验',
        title: '专业潜水电泵制造',
        subtitle: '产品远销海内外，为全球客户提供可靠水泵解决方案',
        features: ['规格齐全', '性能稳定', '交期准时', '支持定制']
      }
    ],
    home: {
      aboutTitle: '走进田星水泵',
      aboutSub: '专业生产潜水电泵，污水污物电泵，不锈钢电泵',
      aboutHeading: '邯郸市田星水泵有限公司',
      aboutText: '邯郸市田星水泵有限公司成立于2011年，位于河北省邯郸市鸡泽县，拥有10年专业生产潜水电泵的历史，并可根据用户需求设计生产不同规格的产品。主要产品包括100、125、150、175、200、250、300、350、400QJ全系列井用潜水电泵，6″8″不锈钢电机，QY、QS、QDX小型潜水泵，WQ系列污水潜水电泵，IS系列离心泵，JC系列深井泵，功率1.1－410KW，流量2-800m³/h，扬程2-800m。',
      stat1: '公司成立于2011年',
      stat2: '占地面积33350平方米',
      stat3: '现有固定资产1500万元',
      gallery: '厂房厂景',
      productsTitle: '田星水泵产品展示',
      productsSub: '专业生产潜水电泵厂家，污水污物潜水电泵，不锈钢潜水电泵',
      ctaTitle: '生产潜水电泵我们更专业',
      ctaSub: '紧跟时代步伐，专业生产潜水电泵厂家，污水污物潜水电泵，不锈钢潜水电泵',
      ctaLabel: '服务热线',
      newsTitle: '新闻动态',
      newsSub: '紧跟时代步伐，专业生产潜水电泵厂家，污水污物潜水电泵，不锈钢潜水电泵',
      contactTitle: '联系我们/contact',
      contactSub: '田星水泵专业潜水电泵生产厂家',
      honorTitle: '资质荣誉/HONOR',
      honorSub: '用心去开发！潜水电泵生产我们更专业',
      links: '友情链接',
      linksList: ['百度', '国讯网络']
    },
    pages: {
      about: {
        title: '走进田星',
        banner: '走进田星',
        introTitle: '十余年专注潜水电泵制造',
        p1: '邯郸市田星水泵有限公司成立于2011年，拥有10年专业生产潜水电泵的历史。公司位于河北省邯郸市鸡泽县，交通便利，产业配套完善。',
        p2: '主要产品包括100、125、150、175、200、250、300、350、400QJ全系列井用潜水电泵，6″8″不锈钢电机，QY、QS、QDX小型潜水泵，WQ系列污水潜水电泵，IS系列离心泵，JC系列深井泵，功率1.1－410KW，流量2-800m³/h，扬程2-800m，年产量6万台以上。',
        p3: '公司以“以人为本，永远让顾客满意”为目标，建立了完备的客户服务体系。产品储备库环保型及自动除尘，竭力为各地用户提供优质、及时、周到的服务。',
        p4: '自公司成立以来，视诚信为生命，建立诚信档案，引进诚信评价管理机制。在要求客户讲信用的同时，强调自己首先讲信用，保证对客户和社会的每一项承诺得到履行。',
        values: [
          { title: '品质为本', text: '从原材料到成品，层层检验，确保每一台水泵可靠耐用。' },
          { title: '技术创新', text: '持续投入研发，优化水力模型与制造工艺，提升产品效率。' },
          { title: '客户至上', text: '完善的售前、售中、售后服务体系，快速响应客户需求。' }
        ]
      },
      products: {
        title: '产品中心',
        banner: '产品中心',
        intro: '公司生产全系列井用潜水电泵及配套产品，功率覆盖1.1-410kW，可满足不同流量、扬程与工况需求。',
        empty: '该分类暂无产品'
      },
      productDetail: {
        title: '产品详情',
        specs: '产品参数',
        inquiry: '咨询该产品',
        related: '相关产品',
        note: '以上参数为标准配置，具体选型请咨询销售人员，我们可根据工况定制。'
      },
      honors: {
        title: '资质荣誉',
        banner: '资质荣誉',
        intro: '公司通过多项管理体系认证，以严格的质量管理赢得客户信赖。',
        view: '查看证书'
      },
      news: {
        title: '公司新闻',
        banner: '公司新闻',
        intro: '分享行业资讯、产品知识与公司动态。',
        read: '阅读全文',
        empty: '暂无新闻'
      },
      newsDetail: {
        title: '新闻详情',
        source: '来源',
        views: '点击数',
        backList: '返回新闻列表'
      },
      jobs: {
        title: '人力资源',
        banner: '人力资源',
        intro: '人才是企业发展的根本。我们欢迎有责任心、有专业能力的你加入田星水泵。',
        empty: '暂无招聘。',
        whyTitle: '为什么加入我们',
        why: [
          { title: '稳定平台', text: '十余年制造经验，业务持续增长，为员工提供稳定的发展平台。' },
          { title: '成长空间', text: '完善的培训与晋升机制，帮助每一位员工发挥所长。' },
          { title: '团队氛围', text: '务实、协作、互助的团队文化，让工作更有温度。' }
        ],
        contactTitle: '简历投递',
        contactText: '请将简历发送至公司，或致电联系我们。'
      },
      contact: {
        title: '联系我们',
        banner: '联系我们',
        intro: '欢迎来电咨询产品选型、报价与售后服务，我们将竭诚为您服务。',
        address: '公司地址',
        phone: '服务热线',
        mobile: '手机',
        fax: '传真',
        postcode: '邮编',
        contactPerson: '联系人',
        mapTitle: '公司位置',
        mapHint: '点击查看地图导航',
        formTitle: '在线留言',
        formName: '您的姓名',
        formPhone: '联系电话',
        formMessage: '需求内容',
        formSubmit: '提交留言',
        formNote: '留言功能为演示，正式上线可对接邮件或后端接口。',
        submitted: '感谢您的留言，我们会尽快与您联系！'
      }
    },
    footer: {
      contact: '联系人：李经理　电话：+86 15632050383',
      address: '公司地址：邯郸市鸡泽县城隍村西　邮编：057350',
      copyright: 'Copyright © 2021 邯郸市田星水泵有限公司  All rights reserved.',
      icp: '冀ICP备2021017968号-1',
      tech: '技术支持：',
      techName: '国讯网络'
    }
  },
  en: {
    siteName: 'Handan Tianxing Water Pump Co., Ltd.',
    siteNameShort: 'Tianxing Pumps',
    metaTitle: 'Submersible Pumps, Stainless Steel Pumps, Deep Well & Sewage Pumps - Tianxing',
    top: {
      welcome: 'Welcome to the official website of Handan Tianxing Water Pump Co., Ltd.',
      hotline: 'Hotline: ',
      langLabel: 'Language'
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      honors: 'Honors',
      news: 'News',
      jobs: 'Careers',
      contact: 'Contact'
    },
    common: {
      more: 'View More',
      morePlus: 'View More +',
      detail: 'View Details',
      home: 'Home',
      breadcrumb: 'You are here',
      all: 'All',
      back: 'Back',
      prev: 'Previous',
      next: 'Next',
      readMore: 'Read More',
      close: 'Close',
      callNow: 'Inquire Now',
      learnMore: 'Learn More'
    },
    hero: [
      {
        badge: 'Handan Tianxing Water Pump Co., Ltd.',
        title: 'Excellent Quality, Trusted Price',
        subtitle: 'Complete specifications and reliable quality for every working condition',
        features: ['Reliable Quality', 'Easy Installation', 'Copper Motor', 'Energy Saving']
      },
      {
        badge: 'Professional Submersible Pump Manufacturer',
        title: 'Tianxing Pumps',
        subtitle: 'Stable, Durable and Widely Applicable',
        features: ['Premium Materials', 'After-Sales Support', 'One-to-One Service', 'Factory Direct']
      },
      {
        badge: 'Over 10 Years of Experience',
        title: 'Professional Submersible Pump Maker',
        subtitle: 'Products exported worldwide with reliable pumping solutions',
        features: ['Full Range', 'Stable Performance', 'On-Time Delivery', 'Customization']
      }
    ],
    home: {
      aboutTitle: 'About Tianxing Pumps',
      aboutSub: 'Professional manufacturer of submersible pumps, sewage pumps and stainless steel pumps',
      aboutHeading: 'Handan Tianxing Water Pump Co., Ltd.',
      aboutText: 'Founded in 2011 in Jize County, Handan City, Hebei Province, Handan Tianxing Water Pump Co., Ltd. has more than 10 years of experience in manufacturing submersible pumps and can design products to customer requirements. Our main products include the full 100, 125, 150, 175, 200, 250, 300, 350 and 400QJ deep well submersible pump series, 6″ and 8″ stainless steel motors, QY, QS and QDX small submersible pumps, WQ sewage submersible pumps, IS centrifugal pumps and JC deep well pumps, with power from 1.1 to 410 kW, flow from 2 to 800 m³/h and head from 2 to 800 m.',
      stat1: 'Founded in 2011',
      stat2: '33,350 m² plant area',
      stat3: '15 million RMB fixed assets',
      gallery: 'Factory View',
      productsTitle: 'Tianxing Pump Products',
      productsSub: 'Professional manufacturer of submersible pumps, sewage pumps and stainless steel pumps',
      ctaTitle: 'We Are the Submersible Pump Experts',
      ctaSub: 'Keeping pace with the times, specializing in submersible, sewage and stainless steel pumps',
      ctaLabel: 'Hotline',
      newsTitle: 'News & Updates',
      newsSub: 'Industry news, product knowledge and company updates',
      contactTitle: 'Contact Us',
      contactSub: 'A professional submersible pump manufacturer',
      honorTitle: 'Honors & Certificates',
      honorSub: 'Developed with dedication. We are the submersible pump experts.',
      links: 'Links',
      linksList: ['Baidu', 'Guoxun Network']
    },
    pages: {
      about: {
        title: 'About Us',
        banner: 'About Us',
        introTitle: 'Over 10 Years Focused on Submersible Pump Manufacturing',
        p1: 'Handan Tianxing Water Pump Co., Ltd. was founded in 2011 and has over 10 years of professional experience in manufacturing submersible pumps. Located in Jize County, Handan City, Hebei Province, the company enjoys convenient transportation and a complete industrial supply chain.',
        p2: 'Main products include the full 100, 125, 150, 175, 200, 250, 300, 350 and 400QJ deep well submersible pump series, 6″ and 8″ stainless steel motors, QY, QS and QDX small submersible pumps, WQ sewage submersible pumps, IS centrifugal pumps and JC deep well pumps. Power ranges from 1.1 to 410 kW, flow from 2 to 800 m³/h, head from 2 to 800 m, with an annual output of more than 60,000 units.',
        p3: 'Guided by the principle of “people first and customer satisfaction”, the company has built a complete customer service system. Our warehouse is environmentally designed with automatic dust removal, and we strive to provide customers with high-quality, timely and thoughtful service.',
        p4: 'Since its establishment, the company has regarded integrity as its lifeblood, established integrity files and introduced an integrity evaluation mechanism. While expecting customers to keep their word, we always keep ours first and fulfill every commitment to customers and society.',
        values: [
          { title: 'Quality First', text: 'Strict inspection from raw materials to finished products ensures every pump is reliable and durable.' },
          { title: 'Innovation', text: 'Continuous R&D investment in hydraulic models and manufacturing processes improves efficiency.' },
          { title: 'Customer Focus', text: 'A complete pre-sales, in-sales and after-sales service system responds quickly to customer needs.' }
        ]
      },
      products: {
        title: 'Products',
        banner: 'Products',
        intro: 'We manufacture a full range of deep well submersible pumps and accessories, with power from 1.1 to 410 kW, meeting different flow, head and working conditions.',
        empty: 'No products in this category'
      },
      productDetail: {
        title: 'Product Details',
        specs: 'Specifications',
        inquiry: 'Inquire About This Product',
        related: 'Related Products',
        note: 'The above specifications are standard configurations. Please contact our sales team for selection; customized solutions are available.'
      },
      honors: {
        title: 'Honors & Certificates',
        banner: 'Honors & Certificates',
        intro: 'The company has passed multiple management system certifications and earned customer trust through strict quality management.',
        view: 'View Certificate'
      },
      news: {
        title: 'News',
        banner: 'News',
        intro: 'Industry news, product knowledge and company updates.',
        read: 'Read More',
        empty: 'No news yet'
      },
      newsDetail: {
        title: 'News Details',
        source: 'Source',
        views: 'Views',
        backList: 'Back to News'
      },
      jobs: {
        title: 'Careers',
        banner: 'Careers',
        intro: 'Talent is the foundation of our development. We welcome responsible and professional people to join Tianxing Pumps.',
        empty: 'No open positions at present.',
        whyTitle: 'Why Join Us',
        why: [
          { title: 'Stable Platform', text: 'Over 10 years of manufacturing experience and continuous growth provide a stable platform.' },
          { title: 'Room to Grow', text: 'Complete training and promotion mechanisms help every employee develop their strengths.' },
          { title: 'Team Culture', text: 'A pragmatic, collaborative and supportive culture makes work more enjoyable.' }
        ],
        contactTitle: 'Send Your Resume',
        contactText: 'Please send your resume to the company or call us for more information.'
      },
      contact: {
        title: 'Contact Us',
        banner: 'Contact Us',
        intro: 'Call us for product selection, quotations and after-sales service. We are glad to help.',
        address: 'Address',
        phone: 'Hotline',
        mobile: 'Mobile',
        fax: 'Fax',
        postcode: 'Postcode',
        contactPerson: 'Contact',
        mapTitle: 'Our Location',
        mapHint: 'Click to open map navigation',
        formTitle: 'Online Message',
        formName: 'Your Name',
        formPhone: 'Phone Number',
        formMessage: 'Your Requirements',
        formSubmit: 'Submit',
        formNote: 'This form is a demo. Connect it to email or a backend API for production.',
        submitted: 'Thank you for your message. We will contact you soon!'
      }
    },
    footer: {
      contact: 'Contact: Manager Li　Tel: +86 15632050383',
      address: 'Address: West of Chenghuang Village, Jize County, Handan City　Postcode: 057350',
      copyright: 'Copyright © 2021 Handan Tianxing Water Pump Co., Ltd. All rights reserved.',
      icp: '冀ICP备2021017968号-1',
      tech: 'Technical Support: ',
      techName: 'Guoxun Network'
    }
  },
  ru: {
    siteName: 'ООО «Ханьданьский завод водяных насосов Тяньсин»',
    siteNameShort: 'Насосы Тяньсин',
    metaTitle: 'Погружные насосы, насосы из нержавеющей стали, глубинные и канализационные насосы - Тяньсин',
    top: {
      welcome: 'Добро пожаловать на официальный сайт ООО «Ханьданьский завод водяных насосов Тяньсин»',
      hotline: 'Горячая линия: ',
      langLabel: 'Язык'
    },
    nav: {
      home: 'Главная',
      about: 'О компании',
      products: 'Продукция',
      honors: 'Сертификаты',
      news: 'Новости',
      jobs: 'Вакансии',
      contact: 'Контакты'
    },
    common: {
      more: 'Смотреть ещё',
      morePlus: 'Смотреть ещё +',
      detail: 'Подробнее',
      home: 'Главная',
      breadcrumb: 'Вы здесь',
      all: 'Все',
      back: 'Назад',
      prev: 'Предыдущая',
      next: 'Следующая',
      readMore: 'Читать далее',
      close: 'Закрыть',
      callNow: 'Связаться',
      learnMore: 'Узнать больше'
    },
    hero: [
      {
        badge: 'ООО «Ханьданьский завод водяных насосов Тяньсин»',
        title: 'Отличное качество, надёжная цена',
        subtitle: 'Полный ассортимент и высокое качество для любых условий эксплуатации',
        features: ['Надёжность', 'Простой монтаж', 'Медный двигатель', 'Энергосбережение']
      },
      {
        badge: 'Профессиональный производитель погружных насосов',
        title: 'Насосы Тяньсин',
        subtitle: 'Надёжность, долговечность и широкое применение',
        features: ['Качественные материалы', 'Гарантия', 'Индивидуальный подход', 'От производителя']
      },
      {
        badge: 'Более 10 лет опыта',
        title: 'Профессиональное производство насосов',
        subtitle: 'Продукция поставляется по всему миру и обеспечивает надёжную подачу воды',
        features: ['Полный ассортимент', 'Стабильная работа', 'Сроки поставки', 'Изготовление на заказ']
      }
    ],
    home: {
      aboutTitle: 'О компании Тяньсин',
      aboutSub: 'Производство погружных, канализационных насосов и насосов из нержавеющей стали',
      aboutHeading: 'ООО «Ханьданьский завод водяных насосов Тяньсин»',
      aboutText: 'Компания основана в 2011 году в уезде Цзицзэ города Ханьдань провинции Хэбэй и более 10 лет профессионально производит погружные насосы, а также разрабатывает изделия по требованиям заказчиков. Основная продукция: полные серии скважинных насосов 100, 125, 150, 175, 200, 250, 300, 350 и 400QJ, двигатели из нержавеющей стали 6″ и 8″, малые погружные насосы QY, QS и QDX, канализационные насосы WQ, центробежные насосы IS и глубинные насосы JC. Мощность от 1,1 до 410 кВт, расход от 2 до 800 м³/ч, напор от 2 до 800 м.',
      stat1: 'Основана в 2011 году',
      stat2: 'Площадь 33 350 м²',
      stat3: 'Основные фонды 15 млн юаней',
      gallery: 'Производство',
      productsTitle: 'Продукция Тяньсин',
      productsSub: 'Профессиональное производство погружных, канализационных насосов и насосов из нержавеющей стали',
      ctaTitle: 'Мы — эксперты в производстве погружных насосов',
      ctaSub: 'Идём в ногу со временем: погружные, канализационные насосы и насосы из нержавеющей стали',
      ctaLabel: 'Горячая линия',
      newsTitle: 'Новости',
      newsSub: 'Новости отрасли, знания о продукции и события компании',
      contactTitle: 'Связаться с нами',
      contactSub: 'Профессиональный производитель погружных насосов',
      honorTitle: 'Сертификаты и награды',
      honorSub: 'Разрабатываем с душой! Мы — эксперты в производстве погружных насосов',
      links: 'Полезные ссылки',
      linksList: ['Baidu', 'Guoxun Network']
    },
    pages: {
      about: {
        title: 'О компании',
        banner: 'О компании',
        introTitle: 'Более 10 лет специализации на погружных насосах',
        p1: 'Компания «Ханьданьский завод водяных насосов Тяньсин» основана в 2011 году и имеет более 10 лет опыта производства погружных насосов. Предприятие расположено в уезде Цзицзэ города Ханьдань провинции Хэбэй, отличается удобным транспортным сообщением и развитой промышленной базой.',
        p2: 'Основная продукция: полные серии скважинных насосов 100, 125, 150, 175, 200, 250, 300, 350 и 400QJ, двигатели из нержавеющей стали 6″ и 8″, малые погружные насосы QY, QS и QDX, канализационные насосы WQ, центробежные насосы IS и глубинные насосы JC. Мощность 1,1–410 кВт, расход 2–800 м³/ч, напор 2–800 м, годовой выпуск более 60 000 единиц.',
        p3: 'Следуя принципу «человек прежде всего, клиент всегда прав», компания создала полноценную систему обслуживания клиентов. Склад оснащён экологичным оборудованием и автоматической очисткой от пыли; мы стремимся предоставлять качественный, своевременный и внимательный сервис.',
        p4: 'С момента основания компания считает честность основой своей деятельности: ведёт архив добросовестности и внедрила механизм её оценки. Мы требуем честности от клиентов и прежде всего сами выполняем каждое обязательство перед клиентами и обществом.',
        values: [
          { title: 'Качество прежде всего', text: 'Поэтапный контроль от сырья до готовой продукции гарантирует надёжность каждого насоса.' },
          { title: 'Инновации', text: 'Постоянные инвестиции в гидравлические модели и технологии повышают эффективность продукции.' },
          { title: 'Клиент в центре', text: 'Полная система продаж и сервиса оперативно реагирует на запросы клиентов.' }
        ]
      },
      products: {
        title: 'Продукция',
        banner: 'Продукция',
        intro: 'Мы производим полный ассортимент скважинных погружных насосов и комплектующих мощностью от 1,1 до 410 кВт для различных расходов, напоров и условий эксплуатации.',
        empty: 'В этой категории пока нет продукции'
      },
      productDetail: {
        title: 'Информация о продукте',
        specs: 'Характеристики',
        inquiry: 'Запросить этот продукт',
        related: 'Похожая продукция',
        note: 'Указанные параметры являются стандартными. Для подбора свяжитесь с отделом продаж — возможно изготовление под ваши условия.'
      },
      honors: {
        title: 'Сертификаты и награды',
        banner: 'Сертификаты и награды',
        intro: 'Компания прошла сертификацию по нескольким системам менеджмента и заслужила доверие клиентов строгим контролем качества.',
        view: 'Посмотреть сертификат'
      },
      news: {
        title: 'Новости',
        banner: 'Новости',
        intro: 'Новости отрасли, знания о продукции и события компании.',
        read: 'Читать далее',
        empty: 'Новостей пока нет'
      },
      newsDetail: {
        title: 'Новость',
        source: 'Источник',
        views: 'Просмотры',
        backList: 'К списку новостей'
      },
      jobs: {
        title: 'Вакансии',
        banner: 'Вакансии',
        intro: 'Люди — основа развития компании. Мы приглашаем ответственных и профессиональных специалистов присоединиться к команде Тяньсин.',
        empty: 'В настоящее время вакансий нет.',
        whyTitle: 'Почему стоит работать у нас',
        why: [
          { title: 'Стабильная платформа', text: 'Более 10 лет производства и постоянный рост обеспечивают стабильные возможности.' },
          { title: 'Профессиональный рост', text: 'Обучение и прозрачная система повышения помогают раскрыть потенциал каждого сотрудника.' },
          { title: 'Командная культура', text: 'Практичность, сотрудничество и взаимопомощь делают работу комфортнее.' }
        ],
        contactTitle: 'Отправить резюме',
        contactText: 'Отправьте резюме в компанию или позвоните нам для получения информации.'
      },
      contact: {
        title: 'Контакты',
        banner: 'Контакты',
        intro: 'Звоните нам по вопросам подбора продукции, цен и сервисного обслуживания. Мы всегда рады помочь.',
        address: 'Адрес',
        phone: 'Горячая линия',
        mobile: 'Мобильный',
        fax: 'Факс',
        postcode: 'Индекс',
        contactPerson: 'Контактное лицо',
        mapTitle: 'Наше расположение',
        mapHint: 'Нажмите, чтобы открыть карту',
        formTitle: 'Онлайн-сообщение',
        formName: 'Ваше имя',
        formPhone: 'Телефон',
        formMessage: 'Ваш запрос',
        formSubmit: 'Отправить',
        formNote: 'Форма является демонстрационной. Для работы подключите почту или серверный API.',
        submitted: 'Спасибо за сообщение! Мы скоро свяжемся с вами.'
      }
    },
    footer: {
      contact: 'Контакт: менеджер Ли　Тел.: +86 15632050383',
      address: 'Адрес: запад деревни Чэнхуан, уезд Цзицзэ, г. Ханьдань　Индекс: 057350',
      copyright: 'Copyright © 2021 ООО «Ханьданьский завод водяных насосов Тяньсин». Все права защищены.',
      icp: '冀ICP备2021017968号-1',
      tech: 'Техническая поддержка: ',
      techName: 'Guoxun Network'
    }
  }
}

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('tx-locale') : null
const state = reactive({ locale: ['zh', 'en', 'ru'].includes(saved) ? saved : 'zh' })

if (typeof document !== 'undefined') {
  document.documentElement.lang = state.locale === 'zh' ? 'zh-CN' : state.locale
  document.title = messages[state.locale].metaTitle
}

function lookup(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
}

export function useI18n() {
  const t = (path) => {
    const value = lookup(messages[state.locale], path)
    return value === undefined ? path : value
  }
  const pick = (obj) => (obj && obj[state.locale]) || ''
  const setLocale = (code) => {
    if (!messages[code]) return
    state.locale = code
    localStorage.setItem('tx-locale', code)
    document.documentElement.lang = code === 'zh' ? 'zh-CN' : code
    document.title = messages[code].metaTitle
  }
  return {
    locale: computed(() => state.locale),
    t,
    pick,
    setLocale,
    langLabel: computed(() => languages.find((l) => l.code === state.locale)?.label || '中文')
  }
}
