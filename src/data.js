const modules = import.meta.glob('./assets/images/*', { eager: true, query: '?url', import: 'default' })

export function img(name) {
  const key = `./assets/images/${name}`
  return modules[key] || ''
}

export const company = {
  phone: '+86 15632050383',
  mobile: '+86 15632050383',
  fax: '+86 15632050383',
  phoneLink: '+8615632050383',
  contact: '李经理',
  contactName: {
    zh: '李经理',
    en: 'Manager Li',
    ru: 'менеджер Ли'
  },
  postcode: '057350',
  address: {
    zh: '河北省邯郸市鸡泽县城隍村西300米',
    en: '300 m west of Chenghuang Village, Jize County, Handan City, Hebei Province, China',
    ru: '300 м к западу от деревни Чэнхуан, уезд Цзицзэ, г. Ханьдань, пров. Хэбэй, Китай'
  },
  mapUrl: 'https://map.baidu.com/search/%E9%82%AF%E9%83%B8%E5%B8%82%E7%94%B0%E6%98%9F%E6%B0%B4%E6%B3%B5%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8'
}

export const categories = [
  { id: 'all', name: { zh: '全部产品', en: 'All Products', ru: 'Все продукты' } },
  { id: 'pump', name: { zh: '潜水电泵', en: 'Submersible Pumps', ru: 'Погружные насосы' } },
  { id: 'control', name: { zh: '控制设备', en: 'Control Equipment', ru: 'Оборудование управления' } },
  { id: 'fertilizer', name: { zh: '智能水肥一体机', en: 'Fertigation Machines', ru: 'Агромашины для фертигации' } },
  { id: 'pipe', name: { zh: '管材', en: 'Pipes', ru: 'Трубы' } },
  { id: 'fitting', name: { zh: '管件', en: 'Fittings', ru: 'Фитинги' } },
  { id: 'valve', name: { zh: '阀门', en: 'Valves', ru: 'Клапаны' } },
  { id: 'cable', name: { zh: '电缆', en: 'Cables', ru: 'Кабели' } }
]

export const products = [
  {
    id: 'qj-200',
    category: 'pump',
    image: '20220414144427383.jpg',
    name: { zh: '200型11KW32吨78米', en: 'QJ 200 Series 11 kW 32 t/h 78 m', ru: 'Серия QJ 200, 11 кВт, 32 т/ч, 78 м' },
    short: { zh: '200QJ井用潜水电泵，11千瓦，流量32吨/小时，扬程78米。', en: '200QJ deep well submersible pump, 11 kW, 32 t/h flow, 78 m head.', ru: 'Скважинный насос 200QJ, 11 кВт, расход 32 т/ч, напор 78 м.' },
    spec: {
      zh: '型号：200QJ32-78/6；功率：11kW；流量：32m³/h；扬程：78m；电压：380V；材质：铸铁/不锈钢可选。',
      en: 'Model: 200QJ32-78/6; Power: 11 kW; Flow: 32 m³/h; Head: 78 m; Voltage: 380 V; Material: cast iron / stainless steel optional.',
      ru: 'Модель: 200QJ32-78/6; Мощность: 11 кВт; Расход: 32 м³/ч; Напор: 78 м; Напряжение: 380 В; Материал: чугун / нержавеющая сталь.'
    }
  },
  {
    id: 'wq-sewage',
    category: 'pump',
    image: '20210723103822932.jpg',
    name: { zh: '污水污物潜水电泵', en: 'WQ Sewage Submersible Pump', ru: 'Погружной канализационный насос WQ' },
    short: { zh: 'WQ系列污水污物潜水电泵，抗堵塞、通过能力强。', en: 'WQ series sewage submersible pump with strong anti-clogging performance.', ru: 'Погружной насос серии WQ для сточных вод с высокой стойкостью к засорам.' },
    spec: {
      zh: '流量：10-800m³/h；扬程：5-60m；功率：1.5-110kW；适用：市政排污、工厂废水、农田排灌。',
      en: 'Flow: 10-800 m³/h; Head: 5-60 m; Power: 1.5-110 kW; Application: municipal drainage, industrial wastewater, irrigation.',
      ru: 'Расход: 10-800 м³/ч; Напор: 5-60 м; Мощность: 1,5-110 кВт; Применение: городская канализация, промышленные стоки, орошение.'
    }
  },
  {
    id: 'sp-stainless',
    category: 'pump',
    image: '20210723092412585.jpg',
    name: { zh: 'SP不锈钢潜水电泵', en: 'SP Stainless Steel Submersible Pump', ru: 'Погружной насос SP из нержавеющей стали' },
    short: { zh: '全不锈钢材质，耐腐蚀，适用于深井提水与食品加工。', en: 'All-stainless construction, corrosion resistant, ideal for deep wells and food processing.', ru: 'Полностью нержавеющий корпус, стойкость к коррозии, для глубоких скважин и пищевой промышленности.' },
    spec: {
      zh: '材质：304/316不锈钢；流量：2-200m³/h；扬程：10-300m；介质温度：≤90℃。',
      en: 'Material: 304/316 stainless steel; Flow: 2-200 m³/h; Head: 10-300 m; Medium temperature: ≤90 °C.',
      ru: 'Материал: нержавеющая сталь 304/316; Расход: 2-200 м³/ч; Напор: 10-300 м; Температура среды: ≤90 °C.'
    }
  },
  {
    id: 'vfd-cabinet',
    category: 'control',
    image: '20210723103941161.jpg',
    name: { zh: '变频恒压控制柜', en: 'Variable Frequency Constant Pressure Cabinet', ru: 'Шкаф частотного регулирования' },
    short: { zh: '自动恒压供水，节能降耗，保护电机安全运行。', en: 'Automatic constant-pressure water supply, energy saving and motor protection.', ru: 'Автоматическая подача с постоянным давлением, энергосбережение и защита двигателя.' },
    spec: {
      zh: '功率范围：1.5-250kW；控制方式：变频恒压；保护：过压、欠压、过载、缺相、短路。',
      en: 'Power range: 1.5-250 kW; Control mode: VFD constant pressure; Protection: over/under voltage, overload, phase loss, short circuit.',
      ru: 'Диапазон мощности: 1,5-250 кВт; Режим: частотное регулирование; Защита: перенапряжение, перегрузка, обрыв фазы, КЗ.'
    }
  },
  {
    id: 'double-suction',
    category: 'pump',
    image: '20210723092440329.jpg',
    name: { zh: '双吸泵', en: 'Double Suction Pump', ru: 'Насос двустороннего всасывания' },
    short: { zh: '大流量双吸离心泵，运行平稳，广泛用于供水与循环系统。', en: 'Large-flow double suction centrifugal pump for water supply and circulation systems.', ru: 'Высокорасходный центробежный насос для водоснабжения и циркуляционных систем.' },
    spec: {
      zh: '流量：100-3000m³/h；扬程：10-120m；功率：15-500kW；安装：卧式。',
      en: 'Flow: 100-3000 m³/h; Head: 10-120 m; Power: 15-500 kW; Installation: horizontal.',
      ru: 'Расход: 100-3000 м³/ч; Напор: 10-120 м; Мощность: 15-500 кВт; Установка: горизонтальная.'
    }
  },
  {
    id: 'is-centrifugal',
    category: 'pump',
    image: '20210723103540812.jpg',
    name: { zh: '离心泵', en: 'IS Centrifugal Pump', ru: 'Центробежный насос IS' },
    short: { zh: 'IS系列单级单吸离心泵，结构简单，维修方便。', en: 'IS series single-stage centrifugal pump, simple structure and easy maintenance.', ru: 'Одноступенчатый центробежный насос серии IS, простая конструкция и удобное обслуживание.' },
    spec: {
      zh: '流量：6.3-400m³/h；扬程：5-125m；功率：0.55-110kW；介质：清水及类似液体。',
      en: 'Flow: 6.3-400 m³/h; Head: 5-125 m; Power: 0.55-110 kW; Medium: clean water and similar liquids.',
      ru: 'Расход: 6,3-400 м³/ч; Напор: 5-125 м; Мощность: 0,55-110 кВт; Среда: чистая вода и аналогичные жидкости.'
    }
  },
  {
    id: 'wq-sewage-2',
    category: 'pump',
    image: '20210723103903388.jpg',
    name: { zh: '污水污物潜水电泵（切割式）', en: 'Cutter Sewage Submersible Pump', ru: 'Канализационный насос с измельчителем' },
    short: { zh: '带切割装置，可处理含纤维、杂质的污水，不易堵塞。', en: 'Built-in cutter handles fibrous and solid waste without clogging.', ru: 'Встроенный измельчитель перерабатывает волокнистые и твёрдые включения без засоров.' },
    spec: {
      zh: '流量：5-100m³/h；扬程：5-40m；功率：1.5-22kW；通过颗粒：≤35mm。',
      en: 'Flow: 5-100 m³/h; Head: 5-40 m; Power: 1.5-22 kW; Solid passage: ≤35 mm.',
      ru: 'Расход: 5-100 м³/ч; Напор: 5-40 м; Мощность: 1,5-22 кВт; Проход частиц: ≤35 мм.'
    }
  },
  {
    id: 'vfd-cabinet-2',
    category: 'control',
    image: '2021072310371687.jpg',
    name: { zh: '变频恒压控制柜（智能型）', en: 'Smart Variable Frequency Cabinet', ru: 'Интеллектуальный частотный шкаф' },
    short: { zh: '智能控制，多泵联动，支持远程监控与故障报警。', en: 'Intelligent control, multi-pump linkage, remote monitoring and fault alarms.', ru: 'Интеллектуальное управление, связка насосов, удалённый мониторинг и аварийная сигнализация.' },
    spec: {
      zh: '控制泵组：1-6台；通讯：RS485/4G可选；显示：触摸屏；防护等级：IP54。',
      en: 'Pumps controlled: 1-6; Communication: RS485/4G optional; Display: touch screen; Protection: IP54.',
      ru: 'Число насосов: 1-6; Связь: RS485/4G опционально; Дисплей: сенсорный; Защита: IP54.'
    }
  },
  {
    id: 'pipe-riser',
    category: 'pipe',
    image: '20261123161256951.jpg',
    name: { zh: '管材（扬水管 / LDPE软管）', en: 'Riser Pipe / LDPE Hose', ru: 'Водоподъёмная труба / шланг LDPE' },
    short: { zh: '高强度扬水管与LDPE软管，耐压耐腐蚀，连接可靠。', en: 'High-strength riser pipe and LDPE hose, pressure and corrosion resistant.', ru: 'Высокопрочная водоподъёмная труба и шланг LDPE, стойкие к давлению и коррозии.' },
    spec: {
      zh: '规格：DN25-DN200；材质：镀锌钢管/不锈钢/LDPE；压力等级：0.6-2.5MPa。',
      en: 'Size: DN25-DN200; Material: galvanized steel / stainless steel / LDPE; Pressure: 0.6-2.5 MPa.',
      ru: 'Размер: DN25-DN200; Материал: оцинкованная сталь / нержавеющая сталь / LDPE; Давление: 0,6-2,5 МПа.'
    }
  },
  {
    id: 'cable-jhs',
    category: 'cable',
    image: '2026112316114263.jpg',
    name: { zh: 'JHS潜水电泵电缆', en: 'JHS Submersible Pump Cable', ru: 'Кабель JHS для погружных насосов' },
    short: { zh: '防水橡套电缆，柔软耐磨，专为潜水电泵配套。', en: 'Waterproof rubber cable, flexible and wear resistant, designed for submersible pumps.', ru: 'Водонепроницаемый резиновый кабель, гибкий и износостойкий, для погружных насосов.' },
    spec: {
      zh: '芯数：3芯/4芯；截面：1.5-95mm²；额定电压：450/750V；防水等级：IP68。',
      en: 'Cores: 3/4; Cross-section: 1.5-95 mm²; Rated voltage: 450/750 V; Waterproof: IP68.',
      ru: 'Жилы: 3/4; Сечение: 1,5-95 мм²; Напряжение: 450/750 В; Влагозащита: IP68.'
    }
  },
  {
    id: 'valve-ball',
    category: 'valve',
    image: '20261123161134508.jpg',
    name: { zh: '球阀', en: 'Ball Valve', ru: 'Шаровой кран' },
    short: { zh: '全通径球阀，启闭迅速，密封可靠，适用于水泵管路。', en: 'Full-bore ball valve with fast operation and reliable sealing for pump pipelines.', ru: 'Полнопроходный шаровой кран с быстрым открытием и надёжным уплотнением.' },
    spec: {
      zh: '规格：DN15-DN300；材质：黄铜/不锈钢/铸铁；压力：PN10-PN40；连接：螺纹/法兰。',
      en: 'Size: DN15-DN300; Material: brass / stainless steel / cast iron; Pressure: PN10-PN40; Connection: thread / flange.',
      ru: 'Размер: DN15-DN300; Материал: латунь / нерж. сталь / чугун; Давление: PN10-PN40; Соединение: резьба / фланец.'
    }
  },
  {
    id: 'fitting-tee',
    category: 'fitting',
    image: '20261123161054466.jpg',
    name: { zh: '管件（承插三通 / 变径短节）', en: 'Fittings (Socket Tee / Reducer)', ru: 'Фитинги (тройник / переходник)' },
    short: { zh: '承插式三通、变径短节等管道配件，规格齐全。', en: 'Socket tees, reducers and other pipe fittings in complete specifications.', ru: 'Тройники, переходники и другие фитинги в полном ассортименте.' },
    spec: {
      zh: '规格：DN15-DN300；材质：PP-R/PVC/不锈钢；连接方式：承插/螺纹/法兰。',
      en: 'Size: DN15-DN300; Material: PP-R / PVC / stainless steel; Connection: socket / thread / flange.',
      ru: 'Размер: DN15-DN300; Материал: PP-R / ПВХ / нерж. сталь; Соединение: раструб / резьба / фланец.'
    }
  },
  {
    id: 'fertigation',
    category: 'fertilizer',
    image: '20261201112127576.jpg',
    name: { zh: '智能水肥一体机', en: 'Smart Water-Fertilizer Integrated Machine', ru: 'Умная машина для полива и внесения удобрений' },
    short: { zh: '水肥精准配比，自动灌溉，助力现代农业提质增效。', en: 'Precise water-fertilizer mixing and automatic irrigation for modern agriculture.', ru: 'Точное смешивание воды и удобрений, автоматический полив для современного земледелия.' },
    spec: {
      zh: '控制面积：10-500亩；通道：3-8路；施肥精度：±2%；支持：手机APP/云平台。',
      en: 'Coverage: 10-500 mu; Channels: 3-8; Fertilizer accuracy: ±2%; Support: mobile APP / cloud platform.',
      ru: 'Площадь: 10-500 му; Каналы: 3-8; Точность: ±2%; Поддержка: мобильное приложение / облако.'
    }
  }
]

export const news = [
  {
    id: 20,
    image: '20210721201542141.jpg',
    date: '2019-05-06',
    title: {
      zh: '用途广泛的深井热水泵',
      en: 'Widely Used Deep Well Hot Water Pump',
      ru: 'Широко применяемый глубинный насос для горячей воды'
    },
    excerpt: {
      zh: '热水深井泵在耐热性与耐腐蚀性方面表现出色，广泛应用于农业灌溉、工厂排水、矿山抢险和深井作业等领域。',
      en: 'Hot water deep well pumps offer excellent heat and corrosion resistance, and are widely used in irrigation, factory drainage, mine rescue and deep well operations.',
      ru: 'Глубинные насосы для горячей воды отличаются стойкостью к нагреву и коррозии и применяются в орошении, водоотливе, горноспасательных работах и на глубоких скважинах.'
    },
    content: {
      zh: [
        '热水深井泵是专业化的一种表现，田星热水深井泵无论是耐热性、耐腐蚀性都是不错的。热水潜水泵被广泛应用于农业灌溉、工厂电厂的排水、矿山抢险以及深井作业等领域，具有很大的使用价值和独特的优势。',
        '热水泵能够承受高于普通潜水泵约一倍的高温，在高温环境下也能照常工作，电压稳定、噪音较低，能够为工作人员创造健康的工作环境，高品质的耐高温潜水泵甚至可以达到完全静音的效果。',
        '将自来水加热后再使用不仅成本高，而且浪费资源。使用热水潜水泵直接抽取地下热水，成本和造价非常低，能够为用户节约资金并带来便利。只要注重日常保养、按规则操作，普通热水潜水泵的使用年限可达十五年以上，高品质产品可达二十年左右。',
        '安装注意事项：1. 选择正确的位置，保证使用效率；2. 在确保安全的情况下尽量靠近水源和陡坡，缩短管路；3. 安装位置距水面垂直高度应满足最大吸水扬程要求；4. 地基应坚固干燥，避免震动下陷和电机受潮；5. 安装结束后进行测试，确保安全有效。'
      ],
      en: [
        'Hot water deep well pumps represent a professional solution. Tianxing hot water deep well pumps perform well in both heat resistance and corrosion resistance, and are widely used in agricultural irrigation, power plant drainage, mine rescue and deep well operations.',
        'The pump can withstand temperatures about twice as high as ordinary submersible pumps and still work normally. Voltage stays stable and noise is low, creating a healthy working environment; high-end models can even operate almost silently.',
        'Heating tap water is costly and wastes resources. Drawing groundwater directly with a hot water submersible pump is far more economical. With proper maintenance and correct operation, an ordinary unit can last more than 15 years, while high-quality models can reach about 20 years.',
        'Installation notes: 1. Choose the right position; 2. Keep close to the water source and slope while ensuring safety; 3. The vertical height above water must meet the maximum suction head; 4. The foundation must be solid and dry; 5. Test the unit after installation.'
      ],
      ru: [
        'Глубинные насосы для горячей воды — профессиональное решение. Насосы Tianxing хорошо противостоят нагреву и коррозии и широко применяются в сельском хозяйстве, на электростанциях, при аварийных работах в шахтах и на глубоких скважинах.',
        'Насос выдерживает температуру примерно вдвое выше, чем обычные погружные насосы, сохраняя стабильное напряжение и низкий уровень шума. Качественные модели работают практически бесшумно.',
        'Нагрев водопроводной воды дорог и расточителен. Прямой забор подземной горячей воды намного экономичнее. При правильном обслуживании обычный насос служит более 15 лет, а качественный — около 20 лет.',
        'При монтаже: 1. Выберите правильное место; 2. Расположите насос ближе к источнику воды; 3. Соблюдайте максимальную высоту всасывания; 4. Основание должно быть прочным и сухим; 5. После монтажа проведите испытания.'
      ]
    }
  },
  {
    id: 22,
    image: '20210721202801796.jpg',
    date: '2019-05-06',
    title: {
      zh: '不锈钢潜水泵主要特点',
      en: 'Main Features of Stainless Steel Submersible Pumps',
      ru: 'Основные особенности погружных насосов из нержавеющей стали'
    },
    excerpt: {
      zh: '耐腐蚀、环保、扬程高、流量大，采用充油式电机，经久耐用，适用于矿山、工厂、深井提水、化工液体和食品加工等应用。',
      en: 'Corrosion resistant, eco-friendly, high head and large flow, oil-filled motor and long service life. Suitable for mines, factories, deep wells, chemicals and food processing.',
      ru: 'Стойкость к коррозии, экологичность, высокий напор и большой расход, маслозаполненный двигатель и долгий срок службы. Для шахт, заводов, скважин, химии и пищевой промышленности.'
    },
    content: {
      zh: [
        '不锈钢潜水泵主要特点：耐腐蚀、环保、扬程高、流量大、采用充油式电机、经久耐用。',
        '适用范围：适用于矿山、工厂、修建楼宇、深井提水、化工液体、食品加工等应用。',
        '安装方法：不锈钢潜水泵通常选用PE管连接，接头用法兰或者弯头相连。安装时应保证泵体垂直，电缆固定牢靠，避免运行中磨损。启动前检查电源电压与转向，严禁无水空转。',
        '日常维护：定期检查密封件与电缆绝缘，长期停用时清洗泵体并置于干燥通风处，可有效延长使用寿命。'
      ],
      en: [
        'Main features: corrosion resistance, environmental protection, high head, large flow, oil-filled motor and durable construction.',
        'Applications: mining, factories, building construction, deep well water lifting, chemical liquids and food processing.',
        'Installation: stainless steel submersible pumps are usually connected with PE pipes, using flanges or elbows. Keep the pump vertical, secure the cable and avoid abrasion. Check voltage and rotation before starting; never run dry.',
        'Maintenance: regularly inspect seals and cable insulation. For long-term storage, clean the pump and keep it dry and ventilated to extend service life.'
      ],
      ru: [
        'Основные особенности: стойкость к коррозии, экологичность, высокий напор, большой расход, маслозаполненный двигатель и долговечность.',
        'Применение: шахты, заводы, строительство, подъём воды из скважин, химические жидкости и пищевая промышленность.',
        'Монтаж: обычно используется соединение с трубами PE через фланцы или угольники. Насос должен стоять вертикально, кабель надёжно закреплён. Перед пуском проверьте напряжение и направление вращения; работа без воды запрещена.',
        'Обслуживание: регулярно проверяйте уплотнения и изоляцию кабеля. При длительном хранении очистите насос и храните его в сухом проветриваемом месте.'
      ]
    }
  },
  {
    id: 17,
    image: '20210721202552790.jpg',
    date: '2019-05-06',
    title: {
      zh: '井用潜水泵的工作原理',
      en: 'Working Principle of Deep Well Submersible Pumps',
      ru: 'Принцип работы скважинных погружных насосов'
    },
    excerpt: {
      zh: '采用离心式叶轮，在泵内充满液体的情况下，叶轮旋转产生离心力，液体连续被吸入和排出。',
      en: 'Centrifugal impellers generate centrifugal force while the pump is filled with liquid, continuously drawing in and discharging water.',
      ru: 'Центробежные рабочие колёса создают центробежную силу, непрерывно всасывая и подавая воду.'
    },
    content: {
      zh: [
        '井用潜水泵的工作原理：采用离心式叶轮，在泵内充满液体的情况下，叶轮旋转产生离心力，叶轮流道中的液体在离心力的作用下甩向外侧流入泵壳。',
        '在叶轮进口形成低压区，与外侧液体产生压差，液体被吸进叶轮进口。依靠叶轮的连续转动，液体便连续地被吸入和排出。',
        '经过多级泵壳和叶轮的连续工作，水流逐级增压，最终达到所需的扬程。多级结构使井用潜水泵能够在较小流量下实现较高扬程，特别适合深井取水。'
      ],
      en: [
        'Working principle: centrifugal impellers rotate inside a liquid-filled pump. The centrifugal force drives liquid in the impeller passages outward into the pump casing.',
        'A low-pressure zone forms at the impeller inlet, creating a pressure difference that draws liquid in. Continuous rotation results in continuous suction and discharge.',
        'Multiple stages of casings and impellers increase pressure step by step to reach the required head. This multistage design delivers high head at moderate flow, ideal for deep wells.'
      ],
      ru: [
        'Принцип работы: центробежные рабочие колёса вращаются в заполненном жидкостью насосе. Центробежная сила отбрасывает жидкость из каналов колеса в корпус.',
        'На входе колеса создаётся зона низкого давления, и за счёт перепада жидкость всасывается. Непрерывное вращение обеспечивает непрерывный всасывание и подачу.',
        'Несколько ступеней корпусов и колёс повышают давление ступенчато до требуемого напора. Многоступенчатая конструкция даёт высокий напор при умеренном расходе, что идеально для глубоких скважин.'
      ]
    }
  },
  {
    id: 21,
    image: '20210721201904830.jpg',
    date: '2019-05-06',
    title: {
      zh: '流量不足或不出水时，如何进行潜水轴流泵故障分析？',
      en: 'Troubleshooting a Submersible Axial Flow Pump with Low or No Flow',
      ru: 'Диагностика осевого погружного насоса при недостаточном расходе'
    },
    excerpt: {
      zh: '潜水排污泵常见故障之一是排水问题。当流量不足或者不出水时，需要从叶轮、管路、密封和电源等方面逐项排查。',
      en: 'Poor drainage is a common fault of submersible sewage pumps. Check the impeller, pipeline, seals and power supply step by step.',
      ru: 'Слабый водоотвод — частая неисправность. Проверьте рабочее колесо, трубопровод, уплотнения и питание.'
    },
    content: {
      zh: [
        '潜水排污泵常见故障之一是排水问题。当流量不足或者不出水时，应首先检查电源电压是否正常、三相是否缺相、电机转向是否正确。',
        '其次检查叶轮是否被杂物缠绕或磨损，泵体流道是否堵塞；如有异物应及时清理，磨损严重的叶轮应更换。',
        '第三，检查出水管路是否漏水、阀门是否开启、管路是否过长或弯头过多造成扬程损失。最后检查密封是否进水、机械密封是否损坏，必要时进行拆检和更换。'
      ],
      en: [
        'Poor drainage is a common fault. First check the supply voltage, phase loss and motor rotation direction.',
        'Next inspect the impeller for debris or wear and check whether the pump passages are blocked. Clean debris promptly and replace badly worn impellers.',
        'Then check the discharge pipe for leaks, confirm valves are open, and review pipe length and bends for head loss. Finally inspect the seals for water ingress and replace mechanical seals if necessary.'
      ],
      ru: [
        'Слабый водоотвод — частая неисправность. Сначала проверьте напряжение, обрыв фазы и направление вращения двигателя.',
        'Затем осмотрите рабочее колесо на наличие мусора и износа, проверьте проходы насоса. Очистите их и замените сильно изношенное колесо.',
        'Далее проверьте напорную трубу на утечки, открытие клапанов и потери напора из-за длины и изгибов. В конце проверьте уплотнения на попадание воды и при необходимости замените торцевое уплотнение.'
      ]
    }
  },
  {
    id: 19,
    image: '20210721202257862.jpg',
    date: '2019-05-06',
    title: {
      zh: '排污泵的工作原理及特性',
      en: 'Working Principle and Features of Sewage Pumps',
      ru: 'Принцип работы и особенности канализационных насосов'
    },
    excerpt: {
      zh: '叶轮与压水室是污水泵的两个核心要素，其设计直接决定泵的抗堵塞性能与运行效率。',
      en: 'The impeller and volute are the two core elements of a sewage pump, determining anti-clogging performance and efficiency.',
      ru: 'Рабочее колесо и спиральная камера — два ключевых элемента, определяющих стойкость к засорам и эффективность.'
    },
    content: {
      zh: [
        '污水排污泵的叶轮、压水室是污水泵的两个核心要素，其表现方式的利弊也就代表泵的性能优劣。污水排污泵的抗堵塞性能主要取决于叶轮形式和流道设计。',
        '常见叶轮形式包括流道式、切割式和旋流式。流道式通过能力强，切割式适合含纤维杂质，旋流式则适合含大颗粒的污水。',
        '选型时应根据介质含固量、颗粒大小、流量和扬程综合确定，并配置合适的控制柜与保护装置，确保泵组长期稳定运行。'
      ],
      en: [
        'The impeller and volute are the two core elements of a sewage pump, and their design determines performance. Anti-clogging ability depends mainly on impeller type and passage design.',
        'Common impeller types include channel, cutter and vortex. Channel impellers handle large solids, cutter impellers suit fibrous waste, and vortex impellers are ideal for large particles.',
        'Select the pump according to solid content, particle size, flow and head, and equip it with a suitable control cabinet and protection devices for stable long-term operation.'
      ],
      ru: [
        'Рабочее колесо и спиральная камера — два ключевых элемента канализационного насоса. Стойкость к засорам зависит от типа колеса и конструкции проходов.',
        'Основные типы колёс: канальные, с измельчителем и вихревые. Канальные пропускают крупные включения, с измельчителем подходят для волокон, вихревые — для крупных частиц.',
        'Насос выбирают по содержанию твёрдых частиц, их размеру, расходу и напору, а также комплектуют шкафом управления и защитой для стабильной работы.'
      ]
    }
  },
  {
    id: 18,
    image: '20210721202359728.jpg',
    date: '2019-05-06',
    title: {
      zh: '潜水泵选型步骤',
      en: 'Steps for Selecting a Submersible Pump',
      ru: 'Этапы подбора погружного насоса'
    },
    excerpt: {
      zh: '确定流量、扬程、介质特性和使用环境，再选择合适的水泵型号、材质与配套电机。',
      en: 'Determine flow, head, medium properties and operating environment, then choose the right model, material and motor.',
      ru: 'Определите расход, напор, свойства среды и условия эксплуатации, затем выберите модель, материал и двигатель.'
    },
    content: {
      zh: [
        '第一步，确定实际所需流量。根据用水量、灌溉面积或排水量计算小时流量，并预留适当余量。',
        '第二步，计算所需扬程。扬程包括实际提升高度、管路损失和出口压力，选型时应留有5%-10%的余量。',
        '第三步，确认介质特性。清水、污水、热水或腐蚀性液体对应不同材质与结构，温度、含砂量和pH值都需要说明。',
        '第四步，选择电机与配套设备。根据电源条件选择电压与功率，配置电缆、控制柜、保护装置和管件，确保整套系统匹配可靠。'
      ],
      en: [
        'Step 1: determine the required flow based on water demand, irrigation area or drainage volume, with an appropriate margin.',
        'Step 2: calculate the required head, including lifting height, pipe losses and outlet pressure. Allow a 5%-10% margin.',
        'Step 3: confirm medium properties. Clean water, sewage, hot water and corrosive liquids require different materials and structures; specify temperature, sand content and pH.',
        'Step 4: select the motor and accessories. Choose voltage and power according to the power supply, and match cables, control cabinets, protection devices and fittings.'
      ],
      ru: [
        'Шаг 1: определите требуемый расход по водопотреблению, площади орошения или объёму водоотлива с необходимым запасом.',
        'Шаг 2: рассчитайте напор с учётом высоты подъёма, потерь в трубах и давления на выходе. Заложите запас 5–10%.',
        'Шаг 3: уточните свойства среды. Для чистой воды, стоков, горячей воды и агрессивных жидкостей нужны разные материалы; укажите температуру, содержание песка и pH.',
        'Шаг 4: подберите двигатель и комплектующие. Выберите напряжение и мощность по сети, подберите кабель, шкаф управления, защиту и фитинги.'
      ]
    }
  }
]

export const honors = [
  { image: '20210729093720721.jpg', name: { zh: 'AAA级信用企业', en: 'AAA Credit Enterprise', ru: 'Предприятие с рейтингом AAA' } },
  { image: '20210729094000500.jpg', name: { zh: '环境管理体系认证', en: 'Environmental Management System Certificate', ru: 'Сертификат системы экологического менеджмента' } },
  { image: '20210729094018798.jpg', name: { zh: '售后服务证书', en: 'After-Sales Service Certificate', ru: 'Сертификат послепродажного обслуживания' } },
  { image: '20210729094045901.jpg', name: { zh: '职业健康管理体系证书', en: 'Occupational Health & Safety Certificate', ru: 'Сертификат охраны труда' } },
  { image: '20210729094105355.jpg', name: { zh: '质量管理体系认证', en: 'Quality Management System Certificate', ru: 'Сертификат системы менеджмента качества' } },
  { image: '20210729100052899.jpg', name: { zh: '高新技术企业', en: 'High-Tech Enterprise', ru: 'Высокотехнологичное предприятие' } },
  { image: '20210729100113836.jpg', name: { zh: '河北科技型中小企业', en: 'Hebei Sci-Tech SME', ru: 'Научно-техническое МСП провинции Хэбэй' } },
  { image: '20210729100311346.jpg', name: { zh: '知名商标', en: 'Well-Known Trademark', ru: 'Известный товарный знак' } }
]

export const factoryImages = [
  'factory1.jpg',
  'hero2.jpg',
  '20261123163329159.jpg'
]
