/**
 * MC Rubber (เอ็ม ซี รับเบอร์) — E-Commerce Storefront Catalog Data (shop.html)
 * 18 realistic MC Rubber SKUs across all 6 product categories, 3 pillars,
 * 6 material groups, 4 standards (ISO, SAE, JIS, AS568), and 8 real brands.
 * Global namespace: window.MCRubberShopData
 */
(function (global) {
  'use strict';

  var config = {
    brandName: 'MC Rubber Shop',
    lineId: '@610leywa',
    lineUrl: 'https://lin.ee/ODkqSsG',
    phone: '02-9700-613',
    shopeeUrl: 'https://shopee.co.th/gapgab?categoryId=100636&entryPoint=ShopByPDP&itemId=57170034542',
    lazadaUrl: 'https://www.lazada.co.th/shop/nbg-corporate/?spm=a2o4m.pdp_revamp.seller.1.75f82230OE9Nxb&itemId=16340491312&channelSource=pdp',
    priceDisclaimer: 'ราคาที่แสดงเป็นราคาอ้างอิงเบื้องต้น ราคาจริงขึ้นอยู่กับขนาด จำนวนสั่งซื้อ และเกรดวัสดุ กรุณายืนยันสเปกกับทีมงานก่อนสั่งซื้อ'
  };

  var categoryLabels = {
    all: 'สินค้าทั้งหมด',
    hose: 'ท่อยาง',
    'door-seal': 'ซีลยางประตู',
    oring: 'โอริง',
    'rubber-sheet': 'แผ่นยาง',
    'rubber-parts': 'ลูกยาง',
    fitting: 'ข้อต่อลม & ฟิตติ้ง',
    conveyor: 'สายพาน',
    other: 'อื่นๆ'
  };

  var pillarLabels = {
    automotive: 'ยานยนต์',
    industrial: 'อุตสาหกรรม',
    construction: 'ก่อสร้าง / รับเหมา'
  };

  var priceLabels = {
    'under-100': 'ต่ำกว่า ฿100',
    '100-500': '฿100 – ฿500',
    'over-500': '฿500 ขึ้นไป'
  };

  var skus = [
    /* ─── 1. HOSE (3 SKUs) ─── */
    {
      id: 'hose-ncr-epdm-coolant',
      sku: 'MCR-HS-EPDM01',
      title: 'ท่อยางหม้อน้ำและท่อน้ำหล่อเย็น EPDM เสริมใยผ้า NCR (ทนร้อน-น้ำหล่อเย็น)',
      category: 'hose',
      quoteProduct: 'ท่อยาง',
      pillars: ['automotive', 'industrial'],
      material: 'EPDM',
      standards: ['SAE', 'ISO'],
      brand: 'NCR',
      image: 'images/hose.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 75,
      unit: 'เมตร',
      popularity: 98,
      salesRank: 96,
      sizeRange: 'ID 6 – 25 มม.',
      tempRange: 'ประมาณ −40°C ถึง +125°C',
      stockNote: 'มีสต็อกพร้อมตัดแบ่งหน้าร้านแจ้งวัฒนะ (แจ้งขนาด ID และความยาวเพื่อยืนยัน)',
      variants: [
        { code: 'MCR-HS-EPDM-06', label: 'ID 6 มม. (2 หุน)', price: 65 },
        { code: 'MCR-HS-EPDM-10', label: 'ID 10 มม. (3 หุน)', price: 75 },
        { code: 'MCR-HS-EPDM-12', label: 'ID 12.7 มม. (4 หุน)', price: 95 },
        { code: 'MCR-HS-EPDM-16', label: 'ID 16 มม. (5 หุน)', price: 120 }
      ],
      specs: {
        material: 'EPDM เสริมชั้นใยผ้าถัก (Braided)',
        standard: 'อ้างอิงกลุ่ม SAE J20 / ISO',
        tempRange: 'ประมาณ −40°C ถึง +125°C (ขึ้นอยู่กับรุ่นและแรงดัน)',
        application: 'ท่อน้ำหล่อเย็นรถยนต์, ท่อฮีตเตอร์, ท่อน้ำร้อน/น้ำเย็นในงานเครื่องจักร',
        caution: 'ไม่เหมาะกับน้ำมันเครื่องหรือน้ำมันเชื้อเพลิง กรุณาวัด ID ปลายท่อก่อนสั่งซื้อ'
      },
      keywords: 'ท่อยาง หม้อน้ำ น้ำหล่อเย็น สายยางน้ำ EPDM NCR SAE J20 ID 6 10 12 16 2 หุน 3 หุน 4 หุน ยานยนต์'
    },
    {
      id: 'hose-takara-nbr-fuel',
      sku: 'MCR-HS-NBR02',
      title: 'ท่อยางน้ำมันเชื้อเพลิงและไฮดรอลิก NBR เสริมใยผ้า TAKARA ทนน้ำมันดีเยี่ยม',
      category: 'hose',
      quoteProduct: 'ท่อยาง',
      pillars: ['automotive', 'industrial'],
      material: 'NBR',
      standards: ['SAE', 'JIS'],
      brand: 'TAKARA',
      image: 'images/hose.png',
      badge: { text: 'ยอดนิยม', tone: 'hot' },
      price: 95,
      unit: 'เมตร',
      popularity: 95,
      salesRank: 94,
      sizeRange: 'ID 6 – 19 มม.',
      tempRange: 'ประมาณ −30°C ถึง +100°C',
      stockNote: 'สต็อกพร้อมส่ง (ระบุชนิดน้ำมัน/เชื้อเพลิงที่ใช้งานเพื่อให้ทีมช่วยเช็กเกรด)',
      variants: [
        { code: 'MCR-HS-NBR-06', label: 'ID 6 มม. (1/4")', price: 85 },
        { code: 'MCR-HS-NBR-08', label: 'ID 8 มม. (5/16")', price: 95 },
        { code: 'MCR-HS-NBR-10', label: 'ID 10 มม. (3/8")', price: 115 },
        { code: 'MCR-HS-NBR-12', label: 'ID 12.7 มม. (1/2")', price: 145 }
      ],
      specs: {
        material: 'NBR (Nitrile) เสริมชั้นใยผ้าทนแรงดัน',
        standard: 'อ้างอิงกลุ่ม SAE J30 / JIS',
        tempRange: 'ประมาณ −30°C ถึง +100°C',
        application: 'ท่อน้ำมันเครื่อง, ท่อน้ำมันดีเซล/เบนซินทั่วไป, ระบบน้ำมันในอู่รถและโรงงาน',
        caution: 'หากใช้กับเชื้อเพลิงผสมแอลกอฮอล์สูงหรือแรงดันเฉพาะ กรุณาแจ้งชนิดน้ำมันให้ทีมช่วยตรวจรุ่นก่อนสั่ง'
      },
      keywords: 'ท่อยางน้ำมัน ท่อเชื้อเพลิง ท่อเบนซิน ท่อดีเซล NBR TAKARA SAE JIS ID 6 8 10 12 รถยนต์ โรงงาน'
    },
    {
      id: 'hose-oem-silicone-turbo',
      sku: 'MCR-HS-SIL03',
      title: 'ท่อยางซิลิโคนทนความร้อนสูง เสริมผ้าใบ 4 ชั้น (ท่อเทอร์โบ / อินเตอร์คูลเลอร์)',
      category: 'hose',
      quoteProduct: 'ท่อยาง',
      pillars: ['automotive', 'industrial'],
      material: 'Silicone',
      standards: ['ISO', 'SAE'],
      brand: 'OEM',
      image: 'images/hose.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 320,
      unit: 'เมตร',
      popularity: 84,
      salesRank: 80,
      sizeRange: 'ID 25 – 76 มม.',
      tempRange: 'ประมาณ −50°C ถึง +200°C',
      stockNote: 'มีหลายขนาดให้เลือก สอบถามสต็อกสีและความยาวตัดแบ่งก่อนสั่งได้',
      variants: [
        { code: 'MCR-HS-SIL-25', label: 'ID 25 มม. (1 นิ้ว)', price: 280 },
        { code: 'MCR-HS-SIL-38', label: 'ID 38 มม. (1.5 นิ้ว)', price: 320 },
        { code: 'MCR-HS-SIL-51', label: 'ID 51 มม. (2 นิ้ว)', price: 420 },
        { code: 'MCR-HS-SIL-63', label: 'ID 63 มม. (2.5 นิ้ว)', price: 490 }
      ],
      specs: {
        material: 'Silicone (VMQ) เสริมผ้าใบโพลีเอสเตอร์หลายชั้น',
        standard: 'ISO / SAE อ้างอิงงานท่ออากาศร้อน',
        tempRange: 'ประมาณ −50°C ถึง +200°C',
        application: 'ท่อลมเทอร์โบ, ท่ออินเตอร์คูลเลอร์, ท่ออากาศร้อนและน้ำหล่อเย็นอุณหภูมิสูง',
        caution: 'ไม่เหมาะกับน้ำมันเชื้อเพลิงหรือน้ำมันเครื่องไหลผ่านโดยตรง ควรเช็กแรงดันบูสต์และขนาด ID ก่อนสั่ง'
      },
      keywords: 'ท่อซิลิโคน ท่อเทอร์โบ อินเตอร์คูลเลอร์ ทนความร้อน Silicone OEM 1 นิ้ว 2 นิ้ว 2.5 นิ้ว'
    },

    /* ─── 2. O-RING (3 SKUs) ─── */
    {
      id: 'oring-the-nbr-as568',
      sku: 'MCR-OR-NBR01',
      title: 'โอริงยางไนไตรล์ NBR 70 Shore A มาตรฐาน AS568 (งานไฮดรอลิก/นิวเมติก) THE',
      category: 'oring',
      quoteProduct: 'โอริง',
      pillars: ['industrial', 'automotive'],
      material: 'NBR',
      standards: ['AS568', 'ISO'],
      brand: 'THE',
      image: 'images/oring.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 15,
      unit: 'ชิ้น',
      popularity: 97,
      salesRank: 99,
      sizeRange: 'AS568-012 ถึง -325',
      tempRange: 'ประมาณ −30°C ถึง +110°C',
      stockNote: 'มีขนาดมาตรฐานหลายเบอร์ พร้อมออกใบเสนอราคาจำนวนมากสำหรับโรงงาน',
      variants: [
        { code: 'AS568-012-NBR', label: 'AS568-012 (ID 9.25 × CS 1.78 มม.)', price: 12 },
        { code: 'AS568-114-NBR', label: 'AS568-114 (ID 15.54 × CS 2.62 มม.)', price: 15 },
        { code: 'AS568-214-NBR', label: 'AS568-214 (ID 24.99 × CS 3.53 มม.)', price: 22 },
        { code: 'AS568-325-NBR', label: 'AS568-325 (ID 37.47 × CS 5.33 มม.)', price: 38 }
      ],
      specs: {
        material: 'NBR (Nitrile) 70 Shore A',
        standard: 'AS568 / ISO 3601 อ้างอิง',
        tempRange: 'ประมาณ −30°C ถึง +110°C',
        application: 'ซีลกระบอกไฮดรอลิก, วาล์วนิวเมติก, ปั๊มน้ำมัน และงานซ่อมเครื่องจักรทั่วไป',
        caution: 'ควรวัดทั้ง ID และความหนาเส้น (CS) ด้วยเวอร์เนียร์หรือส่งรหัส AS568 มาตรวจก่อนสั่ง'
      },
      keywords: 'โอริง O-Ring NBR AS568 THE ไฮดรอลิก นิวเมติก ซีลน้ำมัน 70 Shore A โรงงาน'
    },
    {
      id: 'oring-denso-epdm-jis',
      sku: 'MCR-OR-EPDM02',
      title: 'โอริง EPDM ทนน้ำร้อนและระบบแอร์/หล่อเย็น มาตรฐาน JIS (P/G Series) DENSO',
      category: 'oring',
      quoteProduct: 'โอริง',
      pillars: ['automotive', 'industrial'],
      material: 'EPDM',
      standards: ['JIS', 'ISO'],
      brand: 'DENSO',
      image: 'images/oring.png',
      badge: { text: 'แบรนด์แท้', tone: 'brand' },
      price: 22,
      unit: 'ชิ้น',
      popularity: 90,
      salesRank: 88,
      sizeRange: 'JIS P-10 ถึง G-50',
      tempRange: 'ประมาณ −40°C ถึง +130°C',
      stockNote: 'เหมาะสำหรับงานซ่อมรถญี่ปุ่น ปั๊มน้ำ และระบบหล่อเย็น (เทียบเบอร์ได้ทาง LINE)',
      variants: [
        { code: 'JIS-P10-EPDM', label: 'JIS P-10 (ID 9.8 × CS 1.9 มม.)', price: 18 },
        { code: 'JIS-P20-EPDM', label: 'JIS P-20 (ID 19.8 × CS 2.4 มม.)', price: 22 },
        { code: 'JIS-G30-EPDM', label: 'JIS G-30 (ID 29.4 × CS 3.1 มม.)', price: 28 },
        { code: 'JIS-G50-EPDM', label: 'JIS G-50 (ID 49.4 × CS 3.1 มม.)', price: 36 }
      ],
      specs: {
        material: 'EPDM ทนน้ำร้อน ไอน้ำ และโอโซน',
        standard: 'JIS B 2401 (P / G Series)',
        tempRange: 'ประมาณ −40°C ถึง +130°C',
        application: 'ปั๊มน้ำรถยนต์, ระบบหล่อเย็น, วาล์วน้ำ และงานซีลที่สัมผัสน้ำและแดดฝน',
        caution: 'ห้ามใช้งานกับน้ำมันเครื่องหรือน้ำมันไฮดรอลิกปิโตรเลียม กรุณายืนยันรหัส JIS ก่อนสั่ง'
      },
      keywords: 'โอริง EPDM JIS P20 G30 G50 DENSO ปั๊มน้ำ แอร์รถยนต์ หล่อเย็น ซีลน้ำ'
    },
    {
      id: 'oring-the-viton-chem',
      sku: 'MCR-OR-FKM03',
      title: 'โอริงไวตัน Viton (FKM) ทนน้ำมันความร้อนสูงและสารเคมี เกรดวิศวกรรม THE',
      category: 'oring',
      quoteProduct: 'โอริง',
      pillars: ['industrial', 'automotive'],
      material: 'Viton',
      standards: ['AS568', 'JIS'],
      brand: 'THE',
      image: 'images/oring.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 145,
      unit: 'ชิ้น',
      popularity: 92,
      salesRank: 85,
      sizeRange: 'AS568 / JIS หลายขนาด',
      tempRange: 'ประมาณ −20°C ถึง +200°C+',
      stockNote: 'พร้อมออกใบเสนอราคาและใบกำกับภาษี สำหรับงานปั๊มเคมีและซ่อมบำรุงโรงงาน',
      variants: [
        { code: 'FKM-AS568-114', label: 'AS568-114 (ID 15.54 × CS 2.62 มม.)', price: 110 },
        { code: 'FKM-AS568-214', label: 'AS568-214 (ID 24.99 × CS 3.53 มม.)', price: 145 },
        { code: 'FKM-JIS-P24', label: 'JIS P-24 (ID 23.7 × CS 3.5 มม.)', price: 155 },
        { code: 'FKM-JIS-G45', label: 'JIS G-45 (ID 44.4 × CS 3.1 มม.)', price: 195 }
      ],
      specs: {
        material: 'Viton (FKM / Fluoroelastomer)',
        standard: 'AS568 / JIS B 2401',
        tempRange: 'ประมาณ −20°C ถึง +200°C+',
        application: 'ปั๊มสารเคมี, ซีลน้ำมันร้อนจัดในเครื่องยนต์และโรงงาน, ระบบเชื้อเพลิงแรงดันสูง',
        caution: 'สารเคมีแต่ละกลุ่มมีปฏิกิริยาต่างกัน กรุณาแจ้งชื่อสารเคมีและความเข้มข้นเพื่อตรวจสอบก่อนสั่งซื้อ'
      },
      keywords: 'โอริง ไวตัน Viton FKM ทนสารเคมี ทนความร้อน ทนน้ำมันร้อน AS568 JIS THE โรงงาน B2B'
    },

    /* ─── 3. DOOR SEAL (3 SKUs) ─── */
    {
      id: 'door-3m-epdm-dshape',
      sku: 'MCR-DS-EPDM01',
      title: 'ยางขอบประตูหน้าตัด D-Shape EPDM พร้อมเทปกาว 3M กันเสียง-กันฝุ่น-กันน้ำ',
      category: 'door-seal',
      quoteProduct: 'ซีลยางประตู',
      pillars: ['automotive', 'construction'],
      material: 'EPDM',
      standards: ['ISO', 'JIS'],
      brand: '3M',
      image: 'images/door-seal.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 85,
      unit: 'เมตร',
      popularity: 96,
      salesRank: 95,
      sizeRange: 'หน้าตัด D 9×6 ถึง 14×12 มม.',
      tempRange: 'ประมาณ −40°C ถึง +120°C',
      stockNote: 'ติดตั้งเองได้ง่าย (DIY) เหมาะทั้งประตูรถยนต์และประตู-หน้าต่างอาคาร',
      variants: [
        { code: 'DS-3M-D09', label: 'D-Shape เล็ก (9 × 6 มม.)', price: 65 },
        { code: 'DS-3M-D12', label: 'D-Shape กลาง (12 × 10 มม.)', price: 85 },
        { code: 'DS-3M-D14', label: 'D-Shape ใหญ่ (14 × 12 มม.)', price: 105 }
      ],
      specs: {
        material: 'Sponge EPDM ทนแดดฝน พร้อมเทปกาว 3M',
        standard: 'ISO / JIS อ้างอิงงานซีลขอบประตู',
        tempRange: 'ประมาณ −40°C ถึง +120°C',
        application: 'ลดเสียงลมขอบประตูรถยนต์, กันฝุ่นและกันแอร์ออกประตูบ้าน/คอนโด/ตู้ไฟ',
        caution: 'ควรทำความสะอาดพื้นผิวให้ปราศจากฝุ่นและคราบมันก่อนติด และวัดช่องว่างประตูให้พอดีกับความสูงหน้าตัด'
      },
      keywords: 'ยางขอบประตู ยางกันเสียง กันฝุ่น D-Shape EPDM 3M รถยนต์ อาคาร DIY ก่อสร้าง'
    },
    {
      id: 'door-oem-epdm-clip',
      sku: 'MCR-DS-CLIP02',
      title: 'ยางกระดูกงูขอบประตูรถยนต์และตู้คอนโทรล เสริมไส้เหล็ก EPDM (แบบหนีบขอบ)',
      category: 'door-seal',
      quoteProduct: 'ซีลยางประตู',
      pillars: ['automotive', 'construction', 'industrial'],
      material: 'EPDM',
      standards: ['ISO', 'JIS'],
      brand: 'OEM',
      image: 'images/door-seal.png',
      badge: { text: 'ยอดนิยม', tone: 'hot' },
      price: 135,
      unit: 'เมตร',
      popularity: 91,
      salesRank: 90,
      sizeRange: 'สันขอบเหล็ก 1 – 4 มม.',
      tempRange: 'ประมาณ −40°C ถึง +125°C',
      stockNote: 'ถ่ายรูปหน้าตัดยางเดิมเทียบไม้บรรทัดส่งเช็กทาง LINE @610leywa ก่อนสั่งได้',
      variants: [
        { code: 'DS-CLIP-TOP', label: 'นวมด้านบน (Top Bulb) สัน 1–3 มม.', price: 135 },
        { code: 'DS-CLIP-SIDE', label: 'นวมด้านข้าง (Side Bulb) สัน 1–3 มม.', price: 135 },
        { code: 'DS-CLIP-U4', label: 'ยางขอบเหล็ก U-Channel สัน 2–4 มม.', price: 115 }
      ],
      specs: {
        material: 'EPDM แท้ + โครงเหล็กหนีบภายใน + นวมฟองน้ำ EPDM',
        standard: 'ISO / JIS อ้างอิง',
        tempRange: 'ประมาณ −40°C ถึง +125°C',
        application: 'ยางขอบประตูรถยนต์, ฝาท้าย, ตู้ไฟฟ้าคอนโทรล, เครื่องจักร และประตูเหล็กงานก่อสร้าง',
        caution: 'ความหนาของสันขอบเหล็กมีผลต่อแรงหนีบ กรุณาวัดความหนาขอบเหล็กก่อนเลือกหน้าตัด'
      },
      keywords: 'ยางกระดูกงู ยางขอบประตู ยางหนีบขอบ ตู้ไฟ รถยนต์ EPDM OEM ก่อสร้าง'
    },
    {
      id: 'door-oem-silicone-oven',
      sku: 'MCR-DS-SIL03',
      title: 'ยางซีลขอบประตูตู้อบและห้องสะอาด ซิลิโคนทนความร้อนสูง หน้าตัด E / P-Shape',
      category: 'door-seal',
      quoteProduct: 'ซีลยางประตู',
      pillars: ['industrial', 'construction'],
      material: 'Silicone',
      standards: ['ISO'],
      brand: 'OEM',
      image: 'images/door-seal.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 240,
      unit: 'เมตร',
      popularity: 80,
      salesRank: 76,
      sizeRange: 'E-Shape / P-Shape / สี่เหลี่ยม',
      tempRange: 'ประมาณ −50°C ถึง +200°C',
      stockNote: 'เหมาะสำหรับโรงงานอาหาร ตู้อบ ห้องคลีนรูม และห้องเย็น',
      variants: [
        { code: 'DS-SIL-E15', label: 'หน้าตัด E-Shape (กว้าง 15 มม.)', price: 220 },
        { code: 'DS-SIL-P20', label: 'หน้าตัด P-Shape (กว้าง 20 มม.)', price: 240 },
        { code: 'DS-SIL-SQ12', label: 'เส้นสี่เหลี่ยมตัน (12 × 12 มม.)', price: 260 }
      ],
      specs: {
        material: 'Silicone (VMQ) เกรดทนความร้อนสูง',
        standard: 'ISO อ้างอิงงานซีลอุตสาหกรรม',
        tempRange: 'ประมาณ −50°C ถึง +200°C',
        application: 'ซีลขอบประตูเตาอบ, ตู้อบลมร้อน, ห้องสะอาด (Cleanroom) และห้องเย็น',
        caution: 'กรุณาส่งรูปหน้าตัดและระบุอุณหภูมิตู้อบจริง เพื่อให้ทีมงานแนะนำหน้าตัดและเกรดที่รองรับ'
      },
      keywords: 'ยางซีลตู้อบ ยางซิลิโคน ขอบประตู เตาอบ ห้องสะอาด Silicone E-Shape P-Shape OEM โรงงาน'
    },

    /* ─── 4. RUBBER SHEET (3 SKUs) ─── */
    {
      id: 'sheet-oem-nr-antivib',
      sku: 'MCR-RS-NR01',
      title: 'แผ่นยางธรรมชาติ NR กันสั่นและรองฐานเครื่องจักร ผิวเรียบ (ขนาด 1 × 1 เมตร)',
      category: 'rubber-sheet',
      quoteProduct: 'แผ่นยาง',
      pillars: ['industrial', 'construction'],
      material: 'NR',
      standards: ['ISO', 'JIS'],
      brand: 'OEM',
      image: 'images/rubber-sheet.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 380,
      unit: 'แผ่น (1×1 ม.)',
      popularity: 93,
      salesRank: 92,
      sizeRange: 'หนา 3 – 10 มม.',
      tempRange: 'ประมาณ −30°C ถึง +70°C',
      stockNote: 'มีทั้งแบบแผ่นตัดแบ่งและยกม้วน รองรับงานตัดขนาดตามแบบหน้างาน',
      variants: [
        { code: 'RS-NR-3MM', label: 'หนา 3 มม. (1 × 1 ม.)', price: 290 },
        { code: 'RS-NR-5MM', label: 'หนา 5 มม. (1 × 1 ม.)', price: 380 },
        { code: 'RS-NR-8MM', label: 'หนา 8 มม. (1 × 1 ม.)', price: 590 },
        { code: 'RS-NR-10MM', label: 'หนา 10 มม. (1 × 1 ม.)', price: 720 }
      ],
      specs: {
        material: 'NR (Natural Rubber) ยืดหยุ่นสูง ซับแรงสั่นสะเทือนดี',
        standard: 'ISO / JIS อ้างอิง',
        tempRange: 'ประมาณ −30°C ถึง +70°C',
        application: 'รองฐานเครื่องจักร, ปั๊มลม, แผ่นกันกระแทกพื้นโรงงาน และงานปูรองในร่ม',
        caution: 'ไม่เหมาะกับพื้นที่ที่มีน้ำมันหยดหรือโดนแดดจัดกลางแจ้งต่อเนื่อง ควรแจ้งน้ำหนักเครื่องจักรเพื่อเลือกความหนา'
      },
      keywords: 'แผ่นยาง แผ่นยางกันสั่น รองเครื่องจักร ยางธรรมชาติ NR OEM หนา 3 มม 5 มม 10 มม ก่อสร้าง โรงงาน'
    },
    {
      id: 'sheet-ncr-epdm-weather',
      sku: 'MCR-RS-EPDM02',
      title: 'แผ่นยางเรียบ EPDM ทนแดดฝน โอโซน และน้ำ สำหรับตัดปะเก็นและซีลรอยต่อ NCR',
      category: 'rubber-sheet',
      quoteProduct: 'แผ่นยาง',
      pillars: ['construction', 'industrial'],
      material: 'EPDM',
      standards: ['ISO'],
      brand: 'NCR',
      image: 'images/rubber-sheet.png',
      badge: { text: 'แบรนด์แท้', tone: 'brand' },
      price: 540,
      unit: 'แผ่น (1×1 ม.)',
      popularity: 87,
      salesRank: 84,
      sizeRange: 'หนา 2 – 10 มม.',
      tempRange: 'ประมาณ −40°C ถึง +130°C',
      stockNote: 'รองรับการสั่งเป็นล็อตโครงการพร้อมใบเสนอราคาสำหรับผู้รับเหมา',
      variants: [
        { code: 'RS-EPDM-2MM', label: 'หนา 2 มม. (1 × 1 ม.)', price: 420 },
        { code: 'RS-EPDM-3MM', label: 'หนา 3 มม. (1 × 1 ม.)', price: 540 },
        { code: 'RS-EPDM-5MM', label: 'หนา 5 มม. (1 × 1 ม.)', price: 790 },
        { code: 'RS-EPDM-10MM', label: 'หนา 10 มม. (1 × 1 ม.)', price: 1420 }
      ],
      specs: {
        material: 'EPDM แผ่นเรียบ ทนรังสี UV โอโซน และน้ำร้อน',
        standard: 'ISO อ้างอิงงานแผ่นยางอุตสาหกรรม',
        tempRange: 'ประมาณ −40°C ถึง +130°C',
        application: 'ตัดปะเก็นหน้าแปลนท่อน้ำ, แผ่นยางซีลรอยต่ออาคาร, งานกันซึมและงานกลางแจ้ง',
        caution: 'ไม่เหมาะกับงานที่สัมผัสน้ำมันปิโตรเลียมหรือสารละลายไฮโดรคาร์บอน'
      },
      keywords: 'แผ่นยาง EPDM NCR ทนแดด ปะเก็นท่อน้ำ ซีลรอยต่อ ก่อสร้าง รับเหมา หนา 2 มม 3 มม 5 มม'
    },
    {
      id: 'sheet-oem-viton-gasket',
      sku: 'MCR-RS-FKM03',
      title: 'แผ่นยางไวตัน Viton (FKM) สำหรับตัดปะเก็นทนสารเคมี น้ำมันร้อน และความร้อนสูง',
      category: 'rubber-sheet',
      quoteProduct: 'แผ่นยาง',
      pillars: ['industrial'],
      material: 'Viton',
      standards: ['ISO'],
      brand: 'OEM',
      image: 'images/rubber-sheet.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 1250,
      unit: 'แผ่น (0.5×1 ม.)',
      popularity: 82,
      salesRank: 75,
      sizeRange: 'หนา 1 – 5 มม.',
      tempRange: 'ประมาณ −20°C ถึง +200°C+',
      stockNote: 'สั่งตัดแบ่งขนาดตามหน้าแปลนหรือส่ง Drawing มาประเมินราคาได้',
      variants: [
        { code: 'RS-FKM-1MM', label: 'หนา 1 มม. (0.5 × 1 ม.)', price: 950 },
        { code: 'RS-FKM-2MM', label: 'หนา 2 มม. (0.5 × 1 ม.)', price: 1250 },
        { code: 'RS-FKM-3MM', label: 'หนา 3 มม. (0.5 × 1 ม.)', price: 1750 }
      ],
      specs: {
        material: 'Viton (FKM) เกรดวิศวกรรมอุตสาหกรรม',
        standard: 'ISO อ้างอิงงานปะเก็นเคมี',
        tempRange: 'ประมาณ −20°C ถึง +200°C+',
        application: 'ตัดปะเก็นหน้าแปลนท่อเคมี, ปะเก็นปั๊มน้ำมันร้อน และงานซ่อมบำรุงโรงงานปิโตรเคมี/เคมี',
        caution: 'กรุณาระบุชื่อสารเคมี อุณหภูมิ และแรงดันหน้าแปลนเพื่อให้ทีมช่วยยืนยันความเหมาะสม'
      },
      keywords: 'แผ่นยางไวตัน Viton FKM ปะเก็นเคมี ทนความร้อน น้ำมันร้อน โรงงาน B2B OEM'
    },

    /* ─── 5. RUBBER PARTS / ลูกยาง (3 SKUs) ─── */
    {
      id: 'rubber-parts-brake-pedal-pickup',
      sku: 'MCR-RP-BP01',
      title: 'ยางแป้นเบรค / ยางแป้นคลัตช์ รถกระบะ (Brake Pedal Rubber) ลายกันลื่น OEM ผลิตในไทย',
      category: 'rubber-parts',
      quoteProduct: 'ลูกยาง',
      pillars: ['automotive'],
      material: 'NR',
      standards: ['JIS', 'ISO'],
      brand: 'OEM',
      image: 'images/ลูกยาง.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 45,
      unit: 'ชิ้น',
      popularity: 94,
      salesRank: 95,
      sizeRange: 'รุ่นรถกระบะยอดนิยม (Toyota / Isuzu / Nissan / Mitsubishi)',
      tempRange: 'ประมาณ −20°C ถึง +70°C',
      stockNote: 'มีสต็อกหลายรุ่น รับทั้งปลีกและส่ง ไม่มีขั้นต่ำ (ส่งรูปรุ่นรถหรือแป้นเดิมเทียบได้)',
      variants: [
        { code: 'RP-BP-TYT', label: 'รุ่นรถกระบะ Toyota (Vigo / Revo / Mighty-X)', price: 45 },
        { code: 'RP-BP-ISZ', label: 'รุ่นรถกระบะ Isuzu (D-Max / TFR)', price: 45 },
        { code: 'RP-BP-MTS', label: 'รุ่นรถกระบะ Mitsubishi / Nissan', price: 50 }
      ],
      specs: {
        material: 'ยางธรรมชาติเกรดยานยนต์ (NR/SBR) ผิวลายกันลื่น ทนการสึกหรอจากการเหยียบซ้ำ',
        standard: 'อ้างอิงขนาดสวมแป้นเบรค OEM รถกระบะ',
        tempRange: 'ประมาณ −20°C ถึง +70°C',
        application: 'สวมแป้นเบรคและแป้นคลัตช์รถกระบะ ป้องกันเท้าลื่น เพิ่มความกระชับขณะขับขี่',
        caution: 'กรุณาแจ้งยี่ห้อ รุ่น ปีรถ หรือวัดขนาด กว้าง × ยาว ของแป้นเหล็กเดิมก่อนสั่งซื้อ'
      },
      keywords: 'ลูกยาง ยางแป้นเบรค ยางแป้นคลัตช์ รถกระบะ Brake Pedal Rubber Pick Up อะไหล่รถยนต์ OEM NR'
    },
    {
      id: 'rubber-parts-anti-vibration-mount',
      sku: 'MCR-RP-AV02',
      title: 'ลูกยางรองแท่นเครื่อง / ลูกยางกันสั่นแบบน็อตเกลียว (Rubber Mount) รับแรงกระแทก OEM',
      category: 'rubber-parts',
      quoteProduct: 'ลูกยาง',
      pillars: ['industrial', 'automotive', 'construction'],
      material: 'NR',
      standards: ['ISO', 'JIS'],
      brand: 'OEM',
      image: 'images/ลูกยาง.png',
      badge: { text: 'ยอดนิยม', tone: 'hot' },
      price: 85,
      unit: 'ตัว',
      popularity: 90,
      salesRank: 88,
      sizeRange: 'เส้นผ่านศูนย์กลาง 25 – 75 มม. · เกลียว M6 – M12',
      tempRange: 'ประมาณ −20°C ถึง +75°C',
      stockNote: 'รองรับทั้งแบบน็อตตัวผู้ 2 ด้าน และตัวผู้-ตัวเมีย (ส่งขนาดเกลียวและน้ำหนักเครื่องเพื่อช่วยเลือก)',
      variants: [
        { code: 'RP-AV-30M8', label: 'ขนาด 30×30 มม. เกลียว M8', price: 65 },
        { code: 'RP-AV-40M10', label: 'ขนาด 40×40 มม. เกลียว M10', price: 85 },
        { code: 'RP-AV-50M10', label: 'ขนาด 50×50 มม. เกลียว M10', price: 120 },
        { code: 'RP-AV-75M12', label: 'ขนาด 75×50 มม. เกลียว M12', price: 210 }
      ],
      specs: {
        material: 'ยางธรรมชาติเกรดรับแรงสั่นสะเทือน (NR ~60–65 Shore A) ยึดติดแกนเหล็กชุบซิงค์',
        standard: 'ISO เมตริก (เกลียว M6 / M8 / M10 / M12)',
        tempRange: 'ประมาณ −20°C ถึง +75°C',
        application: 'รองฐานปั๊มลม, มอเตอร์, เครื่องปั่นไฟ, คอมเพรสเซอร์แอร์ และเครื่องจักรโรงงาน',
        caution: 'ไม่เหมาะกับจุดที่แช่น้ำมันเครื่องต่อเนื่อง (หากโดนน้ำมันแนะนำปรึกษาเกรด NBR)'
      },
      keywords: 'ลูกยาง ลูกยางรองแท่นเครื่อง ลูกยางกันสั่น Rubber Mount เกลียว M8 M10 M12 ปั๊มลม มอเตอร์ โรงงาน NR OEM'
    },
    {
      id: 'rubber-parts-bumper-bushing-epdm',
      sku: 'MCR-RP-BM03',
      title: 'ลูกยางกันกระแทก ลูกยางสวมขา และบูชยางขึ้นรูป (EPDM / NBR) สำหรับงานรถและงานช่าง',
      category: 'rubber-parts',
      quoteProduct: 'ลูกยาง',
      pillars: ['automotive', 'industrial', 'construction'],
      material: 'EPDM',
      standards: ['ISO'],
      brand: 'OEM',
      image: 'images/ลูกยาง.png',
      badge: { text: 'รับปลีก-ส่ง', tone: 'b2b' },
      price: 55,
      unit: 'ชิ้น',
      popularity: 85,
      salesRank: 84,
      sizeRange: 'หลายทรงและขนาด (เทียบจากตัวอย่างเดิมได้)',
      tempRange: 'ประมาณ −35°C ถึง +120°C',
      stockNote: 'สามารถส่งรูปชิ้นงานเดิมวางคู่ไม้บรรทัดทาง LINE @610leywa เพื่อช่วยเทียบขนาด',
      variants: [
        { code: 'RP-BM-S', label: 'ลูกยางกันกระแทก / สวมขาขนาดเล็ก (20–30 มม.)', price: 35 },
        { code: 'RP-BM-M', label: 'ลูกยางกันกระแทก / บูชยางขนาดกลาง (35–50 มม.)', price: 55 },
        { code: 'RP-BM-L', label: 'ลูกยางกันกระแทกขนาดใหญ่ / งานหนัก (60+ มม.)', price: 110 }
      ],
      specs: {
        material: 'EPDM ทนแดดฝนและโอโซน (มีทางเลือก NBR สำหรับจุดสัมผัสน้ำมัน)',
        standard: 'อ้างอิงขนาดมาตรฐานอุตสาหกรรม / OEM',
        tempRange: 'ประมาณ −35°C ถึง +120°C (EPDM)',
        application: 'ลูกยางกันกระแทกประตู-ฝาท้าย, ยางสวมขาโต๊ะ/โครงเหล็ก, บูชยางและลูกยางรองจุดยึดทั่วไป',
        caution: 'กรุณาวัดขนาดภายนอก ขนาดรูใน และความสูง หรือส่งรูปตัวอย่างเดิมให้ทีมงานช่วยยืนยันก่อนสั่ง'
      },
      keywords: 'ลูกยาง ลูกยางกันกระแทก บูชยาง ลูกยางสวมขา ขาโต๊ะ EPDM NBR ยานยนต์ ก่อสร้าง โรงงาน OEM'
    },

    /* ─── 5. CONVEYOR BELT (3 SKUs) ─── */
    {
      id: 'conveyor-bando-ep-black',
      sku: 'MCR-CV-EP01',
      title: 'สายพานลำเลียงยางดำเสริมผ้าใบ EP (3–4 ชั้นผ้า) BANDO งานลำเลียงโรงงาน',
      category: 'conveyor',
      quoteProduct: 'สายพาน',
      pillars: ['industrial'],
      material: 'NR',
      standards: ['ISO', 'JIS'],
      brand: 'BANDO',
      image: 'images/conveyor.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 1450,
      unit: 'เมตร',
      popularity: 89,
      salesRank: 86,
      sizeRange: 'หน้ากว้าง 400 – 1,000 มม.',
      tempRange: 'ประมาณ −20°C ถึง +70°C',
      stockNote: 'รองรับการตัดตามหน้ากว้างและความยาว พร้อมใบเสนอราคา/ใบกำกับภาษี',
      variants: [
        { code: 'CV-EP-400-3P', label: 'กว้าง 400 มม. · 3 Ply (หนา ~8 มม.)', price: 1180 },
        { code: 'CV-EP-500-3P', label: 'กว้าง 500 มม. · 3 Ply (หนา ~8 มม.)', price: 1450 },
        { code: 'CV-EP-600-4P', label: 'กว้าง 600 มม. · 4 Ply (หนา ~10 มม.)', price: 1890 },
        { code: 'CV-EP-800-4P', label: 'กว้าง 800 มม. · 4 Ply (หนา ~10 มม.)', price: 2450 }
      ],
      specs: {
        material: 'ยางดำทนสึก (NR/SBR Compound) เสริมผ้าใบ EP',
        standard: 'JIS K 6322 / ISO อ้างอิง',
        tempRange: 'ประมาณ −20°C ถึง +70°C',
        application: 'ไลน์ลำเลียงวัสดุโรงงาน, โกดังสินค้า, งานเกษตรอุตสาหกรรม และงานลำเลียงทั่วไป',
        caution: 'กรุณาระบุหน้ากว้าง ความยาวรวม จำนวนชั้นผ้าใบ และลักษณะการต่อปลาย (ปลายเปิด/ต่อกลม/ติดกิ๊บ) ก่อนสั่ง'
      },
      keywords: 'สายพานลำเลียง Conveyor Belt EP ยางดำ BANDO JIS ISO โรงงาน 3 Ply 4 Ply'
    },
    {
      id: 'conveyor-bando-vbelt',
      sku: 'MCR-CV-VB02',
      title: 'สายพานส่งกำลัง V-Belt ร่อง A / B / C ทนน้ำมันและแรงดึง BANDO',
      category: 'conveyor',
      quoteProduct: 'สายพาน',
      pillars: ['industrial', 'automotive'],
      material: 'NBR',
      standards: ['JIS', 'ISO'],
      brand: 'BANDO',
      image: 'images/conveyor.png',
      badge: { text: 'แบรนด์แท้', tone: 'brand' },
      price: 185,
      unit: 'เส้น',
      popularity: 91,
      salesRank: 91,
      sizeRange: 'ร่อง A / B / C หลายความยาว',
      tempRange: 'ประมาณ −25°C ถึง +90°C',
      stockNote: 'มีเบอร์มาตรฐานยอดนิยมพร้อมเช็กสต็อก แจ้งรหัสบนสายพานเดิมได้เลย',
      variants: [
        { code: 'VB-A40-BANDO', label: 'ร่อง A (เช่น A-40 / A-45)', price: 145 },
        { code: 'VB-B50-BANDO', label: 'ร่อง B (เช่น B-50 / B-55)', price: 185 },
        { code: 'VB-B68-BANDO', label: 'ร่อง B ยาว (เช่น B-68 / B-75)', price: 240 },
        { code: 'VB-C80-BANDO', label: 'ร่อง C งานหนัก (เช่น C-80)', price: 390 }
      ],
      specs: {
        material: 'ยางสังเคราะห์ทนน้ำมันและแรงดึง (NBR/CR Compound) เสริมเชือกโพลีเอสเตอร์',
        standard: 'JIS / ISO มาตรฐานสายพานส่งกำลัง',
        tempRange: 'ประมาณ −25°C ถึง +90°C',
        application: 'มอเตอร์ปั๊มลม, พัดลมโรงงาน, เครื่องจักรส่งกำลัง และเครื่องยนต์/งานช่างทั่วไป',
        caution: 'กรุณาถ่ายรูปรหัสที่พิมพ์บนสายพานเดิมหรือวัดความยาวรอบวงก่อนสั่ง เพื่อให้ลงร่องพูลเลย์พอดี'
      },
      keywords: 'สายพาน V-Belt ร่อง A ร่อง B ร่อง C BANDO สายพานมอเตอร์ ปั๊มลม NBR JIS โรงงาน ยานยนต์'
    },
    {
      id: 'conveyor-oem-heat-epdm',
      sku: 'MCR-CV-HT03',
      title: 'สายพานลำเลียงทนความร้อน EPDM สำหรับไลน์อบและชิ้นงานอุณหภูมิสูง (OEM ไทย)',
      category: 'conveyor',
      quoteProduct: 'สายพาน',
      pillars: ['industrial'],
      material: 'EPDM',
      standards: ['ISO'],
      brand: 'OEM',
      image: 'images/conveyor.png',
      badge: { text: 'B2B Ready', tone: 'b2b' },
      price: 1680,
      unit: 'เมตร',
      popularity: 78,
      salesRank: 74,
      sizeRange: 'หน้ากว้าง 400 – 800 มม.',
      tempRange: 'ประมาณ −20°C ถึง +150°C (ขึ้นกับรุ่น)',
      stockNote: 'สั่งตัดและต่อปลายตามแบบไลน์ผลิต พร้อมจัดทำใบเสนอราคา B2B',
      variants: [
        { code: 'CV-HT-400', label: 'กว้าง 400 มม. · 3 Ply ทนความร้อน', price: 1420 },
        { code: 'CV-HT-500', label: 'กว้าง 500 มม. · 3 Ply ทนความร้อน', price: 1680 },
        { code: 'CV-HT-650', label: 'กว้าง 650 มม. · 4 Ply ทนความร้อน', price: 2150 }
      ],
      specs: {
        material: 'EPDM Heat-Resistant Cover + ผ้าใบ EP',
        standard: 'ISO อ้างอิงสายพานทนความร้อน',
        tempRange: 'ประมาณ −20°C ถึง +150°C (ขึ้นอยู่กับอุณหภูมิชิ้นงานและเวลาสัมผัส)',
        application: 'ไลน์ลำเลียงชิ้นงานร้อน, เตาอบอุตสาหกรรม, โรงหล่อและโรงงานวัสดุก่อสร้าง',
        caution: 'กรุณาระบุอุณหภูมิผิวชิ้นงานที่สัมผัสสายพานจริงและตรวจว่าไม่มีคราบน้ำมันปนเปื้อน'
      },
      keywords: 'สายพานทนความร้อน สายพานลำเลียง EPDM OEM โรงงาน B2B ไลน์อบ'
    },

    /* ─── 6. FITTING & AIR TUBING (3 SKUs) ─── */
    {
      id: 'fitting-takara-pu-tube',
      sku: 'MCR-PN-PU01',
      title: 'สายลมโพลียูรีเทน PU ยืดหยุ่นสูง (OD 6 / 8 / 10 / 12 มม.) สำหรับข้อต่อ Push-in TAKARA',
      category: 'fitting',
      quoteProduct: 'ข้อต่อลม & ฟิตติ้ง',
      pillars: ['industrial', 'automotive'],
      material: 'PU/PE/Nylon',
      standards: ['ISO', 'JIS'],
      brand: 'TAKARA',
      image: 'images/fitting.png',
      badge: { text: 'ขายดี', tone: 'hot' },
      price: 35,
      unit: 'เมตร',
      popularity: 96,
      salesRank: 97,
      sizeRange: 'OD 4 – 12 มม.',
      tempRange: 'ประมาณ −20°C ถึง +60°C',
      stockNote: 'มีแบ่งขายเป็นเมตรและยกม้วน (100 เมตร) สต็อกพร้อมส่งหน้าร้านแจ้งวัฒนะ',
      variants: [
        { code: 'PU-6X4-TAK', label: '6 × 4 มม. (OD 6 มม.)', price: 25 },
        { code: 'PU-8X5-TAK', label: '8 × 5 มม. (OD 8 มม.)', price: 35 },
        { code: 'PU-10X65-TAK', label: '10 × 6.5 มม. (OD 10 มม.)', price: 48 },
        { code: 'PU-12X8-TAK', label: '12 × 8 มม. (OD 12 มม.)', price: 65 }
      ],
      specs: {
        material: 'Polyurethane (PU) โค้งงอง่าย ไม่พับหัก คืนตัวดี',
        standard: 'ISO / JIS ขนาด OD มาตรฐานนิวเมติก',
        tempRange: 'ประมาณ −20°C ถึง +60°C (แรงดันใช้งานลดลงเมื่ออุณหภูมิสูง)',
        application: 'ระบบลมอัดโรงงาน, เครื่องจักรนิวเมติก, ปั๊มลมและบล็อกลมในอู่ซ่อมรถ',
        caution: 'ข้อต่อสวมเร็ว (Push-in) ยึดขนาดตาม OD ของสาย กรุณาเช็กขนาด OD สายเดิมก่อนสั่ง'
      },
      keywords: 'สายลม PU TAKARA 6x4 8x5 10x6.5 12x8 นิวเมติก Push-in อู่รถ โรงงาน'
    },
    {
      id: 'fitting-leon-nylon-tube',
      sku: 'MCR-PN-PA02',
      title: 'สายลมไนลอน (Nylon PA) ทนแรงดันและอุณหภูมิสูง งานอุตสาหกรรมและลมเบรก LEON',
      category: 'fitting',
      quoteProduct: 'ข้อต่อลม & ฟิตติ้ง',
      pillars: ['industrial', 'automotive'],
      material: 'PU/PE/Nylon',
      standards: ['ISO', 'SAE'],
      brand: 'LEON',
      image: 'images/fitting.png',
      badge: { text: 'แบรนด์แท้', tone: 'brand' },
      price: 58,
      unit: 'เมตร',
      popularity: 86,
      salesRank: 83,
      sizeRange: 'OD 6 – 12 มม.',
      tempRange: 'ประมาณ −30°C ถึง +100°C',
      stockNote: 'เหมาะกับจุดที่สาย PU รับแรงดันหรือความร้อนไม่ไหว (เช็กแรงดันใช้งานก่อนสั่ง)',
      variants: [
        { code: 'PA-6X4-LEON', label: '6 × 4 มม. (OD 6 มม.)', price: 45 },
        { code: 'PA-8X6-LEON', label: '8 × 6 มม. (OD 8 มม.)', price: 58 },
        { code: 'PA-10X8-LEON', label: '10 × 8 มม. (OD 10 มม.)', price: 78 },
        { code: 'PA-12X9-LEON', label: '12 × 9 มม. (OD 12 มม.)', price: 98 }
      ],
      specs: {
        material: 'Nylon (PA12 / PA11) แข็งแรง ทนแรงดันและเสียดสีสูงกว่า PU/PE',
        standard: 'ISO / SAE อ้างอิงงานสายลมแรงดัน',
        tempRange: 'ประมาณ −30°C ถึง +100°C',
        application: 'ระบบลมอัดแรงดันสูงในโรงงาน, สายลมเบรกรถบรรทุก/เครื่องจักร และท่อลำเลียงเคมีบางชนิด',
        caution: 'สายไนลอนแข็งกว่าสาย PU ควรเช็กรัศมีการดัดโค้งและชนิดข้อต่อที่ใช้งานร่วมกัน'
      },
      keywords: 'สายลมไนลอน Nylon PA PE LEON SAE ISO แรงดันสูง ลมเบรก โรงงาน ยานยนต์'
    },
    {
      id: 'fitting-leon-pushin-kit',
      sku: 'MCR-PN-FT03',
      title: 'ชุดข้อต่อลมสวมเร็ว Push-in ทองเหลืองชุบนิเกิล เกลียว PT/BSP (ซีล NBR) LEON',
      category: 'fitting',
      quoteProduct: 'ข้อต่อลม & ฟิตติ้ง',
      pillars: ['industrial', 'automotive'],
      material: 'PU/PE/Nylon',
      standards: ['JIS', 'ISO'],
      brand: 'LEON',
      image: 'images/fitting.png',
      badge: { text: 'ยอดนิยม', tone: 'hot' },
      price: 160,
      unit: 'ชุด (5 ตัว)',
      popularity: 93,
      salesRank: 90,
      sizeRange: 'สาย OD 6–12 มม. · เกลียว 1/8"–1/2"',
      tempRange: 'ประมาณ 0°C ถึง +60°C',
      stockNote: 'มีทั้งข้อต่อตรง (PC), ข้องอ (PL), สามทาง (PE/PB) — ส่งรูปเทียบเกลียวได้ทาง LINE',
      variants: [
        { code: 'PC-6-01-SET5', label: 'สาย OD 6 มม. × เกลียว 1/8" (5 ตัว)', price: 140 },
        { code: 'PC-8-02-SET5', label: 'สาย OD 8 มม. × เกลียว 1/4" (5 ตัว)', price: 160 },
        { code: 'PC-10-03-SET5', label: 'สาย OD 10 มม. × เกลียว 3/8" (5 ตัว)', price: 195 },
        { code: 'PC-12-04-SET5', label: 'สาย OD 12 มม. × เกลียว 1/2" (5 ตัว)', price: 245 }
      ],
      specs: {
        material: 'ตัวเรือนทองเหลืองชุบนิเกิล/เรซิน + ซีลโอริง NBR ใช้ร่วมกับสาย PU/PE/Nylon',
        standard: 'เกลียว JIS PT / BSPT / Metric',
        tempRange: 'ประมาณ 0°C ถึง +60°C (แรงดันใช้งานทั่วไป 0–10 Bar)',
        application: 'ต่อสายลมนิวเมติกเข้ากับโซลินอยด์วาล์ว, กระบอกลม, ชุดกรองลม และปั๊มลมในโรงงาน/อู่รถ',
        caution: 'ควรตรวจขนาด OD สายลมและชนิดเกลียว (PT/BSP/NPT/Metric) ให้ตรงก่อนสั่งเพื่อลดปัญหาลมรั่ว'
      },
      keywords: 'ข้อต่อลม ข้อต่อสวมเร็ว Push-in ฟิตติ้ง นิวเมติก เกลียว 1/4 3/8 1/2 PT BSP LEON PU PE Nylon'
    }
  ];

  global.MCRubberShopData = {
    config: config,
    categoryLabels: categoryLabels,
    pillarLabels: pillarLabels,
    priceLabels: priceLabels,
    skus: skus
  };
})(window);
