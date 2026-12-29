(function (global) {
  'use strict';

  // --- Image Assets (local + verified HD thumbnails, zero ORB blocks) ---
  var IMG = {
    icedAmericano: './assets/iced-americano.png',
    hotAmericano: 'https://assets.mixkit.co/videos/43941/43941-thumb-720-0.jpg',
    icedManuka: 'https://assets.mixkit.co/videos/3574/3574-thumb-720-0.jpg',
    hotManuka: 'https://assets.mixkit.co/videos/808/808-thumb-720-0.jpg',
    cappuccino: 'https://assets.mixkit.co/videos/41859/41859-thumb-720-0.jpg',
    latte: 'https://assets.mixkit.co/videos/236/236-thumb-720-0.jpg',
    milkFoam: 'https://assets.mixkit.co/videos/3576/3576-thumb-720-0.jpg',
    v60Beans: 'https://assets.mixkit.co/videos/4992/4992-thumb-720-0.jpg',
    pastry: 'https://assets.mixkit.co/videos/29330/29330-thumb-720-0.jpg',
    bakery: 'https://assets.mixkit.co/videos/21927/21927-thumb-720-0.jpg',
    hero: 'https://assets.mixkit.co/videos/4992/4992-thumb-720-0.jpg',
  };

  // --- Tailored 16:9 Landscape Preparation Videos (with Stereo Audio) ---
  var VIDEOS = {
    americano: {
      url: './assets/videos/americano.mp4',
      poster: 'https://assets.mixkit.co/videos/43941/43941-thumb-720-0.jpg',
    },
    hotAmericano: {
      url: './assets/videos/hot-americano.mp4',
      poster: 'https://assets.mixkit.co/videos/808/808-thumb-720-0.jpg',
    },
    latte: {
      url: './assets/videos/latte.mp4',
      poster: 'https://assets.mixkit.co/videos/3574/3574-thumb-720-0.jpg',
    },
    cappuccino: {
      url: './assets/videos/cappuccino.mp4',
      poster: 'https://assets.mixkit.co/videos/41859/41859-thumb-720-0.jpg',
    },
    manualBrew: {
      url: './assets/videos/manual-brew.mp4',
      poster: 'https://assets.mixkit.co/videos/4992/4992-thumb-720-0.jpg',
    },
    signature: {
      url: './assets/videos/signature.mp4',
      poster: 'https://assets.mixkit.co/videos/3572/3572-thumb-720-0.jpg',
    },
    pastry: {
      url: './assets/videos/pastry.mp4',
      poster: 'https://assets.mixkit.co/videos/29330/29330-thumb-720-0.jpg',
    },
    juniorMilk: {
      url: './assets/videos/junior-milk.mp4',
      poster: 'https://assets.mixkit.co/videos/20032/20032-thumb-720-0.jpg',
    },
    blended: {
      url: './assets/videos/blended.mp4',
      poster: 'https://assets.mixkit.co/videos/41858/41858-thumb-720-0.jpg',
    },
    // Backwards-compatible aliases mapped to their exact product preparation video
    espressoPull: {
      url: './assets/videos/americano.mp4',
      poster: 'https://assets.mixkit.co/videos/43941/43941-thumb-720-0.jpg',
    },
    pouringCoffee: {
      url: './assets/videos/hot-americano.mp4',
      poster: 'https://assets.mixkit.co/videos/808/808-thumb-720-0.jpg',
    },
    tampingEspresso: {
      url: './assets/videos/americano.mp4',
      poster: 'https://assets.mixkit.co/videos/3572/3572-thumb-720-0.jpg',
    },
    steamingMug: {
      url: './assets/videos/hot-americano.mp4',
      poster: 'https://assets.mixkit.co/videos/808/808-thumb-720-0.jpg',
    },
    servingBarista: {
      url: './assets/videos/latte.mp4',
      poster: 'https://assets.mixkit.co/videos/3574/3574-thumb-720-0.jpg',
    },
    fillingWhiteCup: {
      url: './assets/videos/latte.mp4',
      poster: 'https://assets.mixkit.co/videos/236/236-thumb-720-0.jpg',
    },
    cappuccinoPour: {
      url: './assets/videos/cappuccino.mp4',
      poster: 'https://assets.mixkit.co/videos/41859/41859-thumb-720-0.jpg',
    },
    frothingMilk: {
      url: './assets/videos/cappuccino.mp4',
      poster: 'https://assets.mixkit.co/videos/3576/3576-thumb-720-0.jpg',
    },
    coffeeBeansCup: {
      url: './assets/videos/manual-brew.mp4',
      poster: 'https://assets.mixkit.co/videos/4992/4992-thumb-720-0.jpg',
    },
    cappuccinoClose: {
      url: './assets/videos/blended.mp4',
      poster: 'https://assets.mixkit.co/videos/41858/41858-thumb-720-0.jpg',
    },
    freshPastry: {
      url: './assets/videos/pastry.mp4',
      poster: 'https://assets.mixkit.co/videos/29330/29330-thumb-720-0.jpg',
    },
    bakeryDisplay: {
      url: './assets/videos/pastry.mp4',
      poster: 'https://assets.mixkit.co/videos/21927/21927-thumb-720-0.jpg',
    },
  };

  var FALLBACK_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
        '<rect width="128" height="128" fill="#F4EDE4"/>' +
        '<path d="M40 42h40l-4 48a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9l-4-48z" fill="#1E4635" opacity="0.18"/>' +
        '<path d="M44 46h32l-3 40a8 8 0 0 1-8 7H55a8 8 0 0 1-8-7l-3-40z" fill="#5C3A21" opacity="0.28"/>' +
        '<circle cx="64" cy="68" r="10" fill="#1E4635" opacity="0.4"/>' +
        '</svg>'
    );

  var ALL_CATEGORY_KEY = '__ALL__';

  var CATEGORIES = [
    'Americano Series',
    'Coffee',
    'Coffee of The Day',
    'Sembilan Arah 1L',
    'Favorite Choice',
    'Sembilan Arah Deli',
    'Sembilan Arah Junior',
    'Sembilan Arah Signature',
    'Ice Blended',
  ];

  var MENU_ITEMS = [
    // Americano Series
    {
      id: 'iced-americano',
      category: 'Americano Series',
      name: 'Iced Americano',
      price: 23000,
      img: IMG.icedAmericano,
      desc: 'Espresso shot yang dicampur dengan segelas air menghadirkan karakter, aroma, dan rasa yang ideal.',
      descEn: 'Signature espresso shot poured over chilled water for a crisp, balanced aroma and clean finish.',
      longDesc:
        'Diekstraksi dari house blend Arabika Nusantara dengan profil medium-dark roast. Double shot espresso dituang perlahan di atas air dingin dan es kristal untuk menjaga crema halus serta kesegaran rasa kopi murni.',
      longDescEn:
        'Extracted from our Nusantara medium-dark Arabica house blend. A fresh double espresso is gently poured over chilled mineral water and crystal ice to preserve delicate crema and crisp clarity.',
      video: VIDEOS.espressoPull,
      brewMethod: 'Double Espresso over Ice',
      brewMethodEn: 'Double Espresso over Ice',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Arabika Aceh Gayo & Toraja',
      originEn: 'Aceh Gayo & Toraja Arabica',
      tastingNotes: ['Dark Cocoa', 'Caramel', 'Clean Finish'],
      tastingNotesEn: ['Dark Cocoa', 'Caramel', 'Clean Finish'],
      steps: [
        { title: 'Giling & Tamp', detail: '18g biji Arabika segar digiling halus dan dipadatkan presisi.' },
        { title: 'Ekstraksi 27 Detik', detail: 'Menghasilkan double espresso dengan crema keemasan.' },
        { title: 'Tuang di Atas Es', detail: 'Disajikan dengan air mineral dingin dan es kristal agar segar.' },
      ],
      stepsEn: [
        { title: 'Grind & Tamp', detail: '18g fresh Arabica finely ground and evenly tamped.' },
        { title: '27-Second Pull', detail: 'Extracted into a rich double shot with golden crema.' },
        { title: 'Pour Over Ice', detail: 'Layered over chilled mineral water and crystal ice.' },
      ],
    },
    {
      id: 'hot-americano',
      category: 'Americano Series',
      name: 'Hot Americano',
      price: 23000,
      img: IMG.hotAmericano,
      desc: 'Espresso shot yang dicampur dengan segelas air menghadirkan karakter, aroma, dan rasa yang ideal.',
      descEn: 'Hot-brewed espresso shot layered with pure hot water, highlighting roasted caramel notes.',
      longDesc:
        'Klasik yang menenangkan untuk mengawali hari. Air panas bersuhu 88°C dipadukan dengan double shot espresso segar sehingga aroma karamel panggang dan cokelat hitam menguar lembut di setiap tegukan.',
      longDescEn:
        'A comforting classic to anchor your day. Pure 88°C hot water meets freshly pulled espresso so roasted caramel and dark cocoa aromatics bloom effortlessly in the cup.',
      video: VIDEOS.pouringCoffee,
      brewMethod: 'Hot Espresso Americano',
      brewMethodEn: 'Hot Espresso Americano',
      servingTemp: 'Panas / Hot',
      servingTempEn: 'Hot',
      origin: 'Arabika Aceh Gayo & Toraja',
      originEn: 'Aceh Gayo & Toraja Arabica',
      tastingNotes: ['Roasted Almond', 'Dark Chocolate', 'Smooth Body'],
      tastingNotesEn: ['Roasted Almond', 'Dark Chocolate', 'Smooth Body'],
      steps: [
        { title: 'Pemanasan Cangkir', detail: 'Cangkir keramik dihangatkan agar suhu seduhan tetap stabil.' },
        { title: 'Air Panas 88°C', detail: 'Dituang lebih dulu untuk menjaga lapisan crema tetap utuh.' },
        { title: 'Finishing Espresso', detail: 'Double shot espresso dituang perlahan di permukaan.' },
      ],
      stepsEn: [
        { title: 'Pre-Warm Cup', detail: 'Ceramic cup is warmed to lock in optimal drinking temperature.' },
        { title: '88°C Hot Water', detail: 'Poured first to preserve a velvety layer of crema.' },
        { title: 'Espresso Float', detail: 'Fresh double shot gently poured right on top.' },
      ],
    },
    {
      id: 'iced-manuka-americano',
      category: 'Americano Series',
      name: 'Iced Manuka Americano',
      price: 29000,
      img: IMG.icedManuka,
      desc: 'Americano dengan madu Manuka yang pas untuk jadi energy booster.',
      descEn: 'Chilled Americano infused with floral Manuka honey for a naturally smooth energy boost.',
      longDesc:
        'Perpaduan menyegarkan antara ketegasan espresso Sembilan Arah dan manis alami madu Manuka murni. Tanpa gula rafinasi, memberikan sensasi floral lembut sekaligus dorongan energi sepanjang hari.',
      longDescEn:
        'A refreshing harmony of bold Sembilan Arah espresso and pure floral Manuka honey. Crafted without refined sugar for a naturally smooth, revitalizing energy lift.',
      video: VIDEOS.tampingEspresso,
      brewMethod: 'Espresso & Manuka Infusion',
      brewMethodEn: 'Espresso & Manuka Infusion',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'House Blend & Madu Manuka',
      originEn: 'House Blend & Manuka Honey',
      tastingNotes: ['Floral Honey', 'Citrus Zest', 'Crisp Espresso'],
      tastingNotesEn: ['Floral Honey', 'Citrus Zest', 'Crisp Espresso'],
      steps: [
        { title: 'Larutkan Madu Manuka', detail: 'Madu Manuka murni dilarutkan dengan sedikit air hangat.' },
        { title: 'Tamping & Ekstraksi', detail: 'Espresso segar ditarik untuk menonjolkan karakter kopi.' },
        { title: 'Aduk & Sajikan Dingin', detail: 'Dipadukan dengan es batu untuk keseimbangan manis dan segar.' },
      ],
      stepsEn: [
        { title: 'Dissolve Manuka', detail: 'Pure Manuka honey gently blended with a splash of warm water.' },
        { title: 'Tamp & Extract', detail: 'Fresh espresso pulled to highlight bright aromatics.' },
        { title: 'Chill & Swirl', detail: 'Combined over crystal ice for a crisp, balanced finish.' },
      ],
    },
    {
      id: 'hot-manuka-americano',
      category: 'Americano Series',
      name: 'Hot Manuka Americano',
      price: 29000,
      img: IMG.hotManuka,
      desc: 'Americano dengan madu Manuka yang pas untuk jadi energy booster.',
      descEn: 'Warm Americano sweetened delicately with Manuka honey for comforting clarity.',
      longDesc:
        'Kehangatan Americano klasik yang diperkaya sentuhan madu Manuka hangat. Cocok dinikmati saat pagi sejuk atau sore hari ketika membutuhkan fokus tanpa rasa pahit yang tajam.',
      longDescEn:
        'Warm classic Americano elevated with delicate Manuka honey. Ideal for cool mornings or focused afternoons when you want smooth warmth without sharp bitterness.',
      video: VIDEOS.steamingMug,
      brewMethod: 'Warm Espresso & Manuka',
      brewMethodEn: 'Warm Espresso & Manuka',
      servingTemp: 'Panas / Hot',
      servingTempEn: 'Hot',
      origin: 'House Blend & Madu Manuka',
      originEn: 'House Blend & Manuka Honey',
      tastingNotes: ['Warm Honey', 'Toasted Nut', 'Velvety Finish'],
      tastingNotesEn: ['Warm Honey', 'Toasted Nut', 'Velvety Finish'],
      steps: [
        { title: 'Madu di Dasar Cangkir', detail: 'Takaran presisi madu Manuka dituang ke cangkir hangat.' },
        { title: 'Ekstraksi Espresso', detail: 'Espresso panas melarutkan madu secara alami.' },
        { title: 'Tuang Air Panas', detail: 'Diaduk perlahan hingga aroma floral dan kopi menyatu.' },
      ],
      stepsEn: [
        { title: 'Honey Base', detail: 'Measured Manuka honey placed into a pre-warmed mug.' },
        { title: 'Hot Espresso Pull', detail: 'Fresh espresso naturally melts and infuses the honey.' },
        { title: 'Top with Hot Water', detail: 'Gently stirred so floral sweetness and roast unite.' },
      ],
    },

    // Coffee
    {
      id: 'kopi-susu-sembilan',
      category: 'Coffee',
      name: 'Kopi Susu Sembilan Arah',
      price: 26000,
      img: IMG.icedManuka,
      desc: 'Perpaduan house blend espresso, susu segar creamy, dan gula aren organik Nusantara.',
      descEn: 'House blend espresso, velvety fresh milk, and organic Indonesian palm sugar.',
      longDesc:
        'Racikan ikonik yang menjadi identitas Sembilan Arah Coffee. Menggunakan sirup gula aren organik yang dimasak perlahan bersama susu segar dingin dan double ristretto untuk tekstur creamy yang pas.',
      longDescEn:
        'Our signature milk coffee that defines Sembilan Arah. Slow-simmered organic palm sugar syrup layered with chilled fresh milk and double ristretto for a balanced, creamy sip.',
      video: VIDEOS.servingBarista,
      brewMethod: 'Double Ristretto & Fresh Milk',
      brewMethodEn: 'Double Ristretto & Fresh Milk',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'House Blend & Aren Organik',
      originEn: 'House Blend & Organic Palm Sugar',
      tastingNotes: ['Palm Sugar', 'Creamy Milk', 'Bold Espresso'],
      tastingNotesEn: ['Palm Sugar', 'Creamy Milk', 'Bold Espresso'],
      steps: [
        { title: 'Sirup Gula Aren', detail: 'Gula aren organik Nusantara dituang sebagai lapisan dasar.' },
        { title: 'Susu Segar & Es', detail: 'Susu segar dingin ditambahkan untuk tekstur lembut.' },
        { title: 'Double Ristretto', detail: 'Ekstraksi ristretto kental dituang di atasnya.' },
      ],
      stepsEn: [
        { title: 'Organic Palm Syrup', detail: 'Slow-cooked Indonesian palm sugar forms the rich base.' },
        { title: 'Fresh Milk & Ice', detail: 'Chilled farm-fresh milk poured over crystal ice.' },
        { title: 'Double Ristretto Top', detail: 'Syrupy double ristretto layered cleanly on top.' },
      ],
    },
    {
      id: 'iced-caffe-latte',
      category: 'Coffee',
      name: 'Iced Caffè Latte',
      price: 28000,
      img: IMG.icedAmericano,
      desc: 'Double shot espresso lembut dengan susu segar dingin tanpa tambahan pemanis.',
      descEn: 'Smooth double espresso balanced with chilled fresh milk and zero added sugar.',
      longDesc:
        'Pilihan tepat bagi pencinta kopi susu murni. Kemanisan alami laktosa dari susu segar dingin berpadu harmonis dengan body medium dari house blend espresso kami.',
      longDescEn:
        'Crafted for purists who love milk-forward coffee. The natural sweetness of chilled fresh milk harmonizes seamlessly with the rounded body of our signature house blend espresso.',
      video: VIDEOS.fillingWhiteCup,
      brewMethod: 'Layered Iced Latte',
      brewMethodEn: 'Layered Iced Latte',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Arabika House Blend & Susu Segar',
      originEn: 'Arabica House Blend & Fresh Milk',
      tastingNotes: ['Milk Chocolate', 'Silky Texture', 'No Sugar'],
      tastingNotesEn: ['Milk Chocolate', 'Silky Texture', 'No Sugar'],
      steps: [
        { title: 'Susu Dingin Presisi', detail: 'Susu segar bersuhu 4°C dituang ke gelas berisi es.' },
        { title: 'Ekstraksi Espresso', detail: 'Double shot espresso ditarik dengan tingkat keasaman rendah.' },
        { title: 'Marbling Layer', detail: 'Espresso dituang perlahan membentuk gradasi warna cantik.' },
      ],
      stepsEn: [
        { title: 'Chilled Fresh Milk', detail: '4°C fresh milk measured cleanly over clear ice.' },
        { title: 'Balanced Espresso', detail: 'Low-acidity double espresso extracted for milky harmony.' },
        { title: 'Layered Pour', detail: 'Slowly poured to create a signature marble cascade.' },
      ],
    },
    {
      id: 'hot-cappuccino',
      category: 'Coffee',
      name: 'Hot Cappuccino',
      price: 28000,
      img: IMG.cappuccino,
      desc: 'Espresso kaya rasa berpadu micro-foam susu hangat yang halus dan seimbang.',
      descEn: 'Rich espresso crowned with silky steamed micro-foam.',
      longDesc:
        'Susu segar di-steam hingga suhu ideal 60°C menghasilkan micro-foam mengilap yang dituang membentuk latte art di atas espresso pekat. Keseimbangan klasik antara intensitas kopi dan kelembutan buih susu.',
      longDescEn:
        'Fresh milk steamed to an ideal 60°C to create glossy micro-foam, free-poured into latte art over rich espresso. A timeless balance of espresso intensity and velvety foam.',
      video: VIDEOS.cappuccinoPour,
      brewMethod: 'Steamed Micro-foam & Latte Art',
      brewMethodEn: 'Steamed Micro-foam & Latte Art',
      servingTemp: 'Panas / Hot',
      servingTempEn: 'Hot',
      origin: 'Arabika House Blend',
      originEn: 'Arabica House Blend',
      tastingNotes: ['Hazelnut', 'Velvety Foam', 'Sweet Cream'],
      tastingNotesEn: ['Hazelnut', 'Velvety Foam', 'Sweet Cream'],
      steps: [
        { title: 'Ekstraksi Espresso', detail: 'Espresso pekat dituang ke cangkir cappuccino hangat.' },
        { title: 'Steaming Susu 60°C', detail: 'Susu di-aerate hingga halus, padat, dan mengilap.' },
        { title: 'Free-Pour Latte Art', detail: 'Barista menuang micro-foam membentuk pola simetris.' },
      ],
      stepsEn: [
        { title: 'Rich Espresso Base', detail: 'Velvety espresso pulled into a pre-heated tulip cup.' },
        { title: '60°C Milk Steaming', detail: 'Textured until glossy, dense, and silky smooth.' },
        { title: 'Latte Art Pour', detail: 'Hand-poured by our barista with balanced foam ratio.' },
      ],
    },
    {
      id: 'caramel-macchiato',
      category: 'Coffee',
      name: 'Iced Caramel Macchiato',
      price: 33000,
      img: IMG.icedManuka,
      desc: 'Susu vanila dingin dengan espresso dan siraman saus karamel buatan sendiri.',
      descEn: 'Chilled vanilla milk layered with espresso and house-made caramel drizzle.',
      longDesc:
        'Lapisan demi lapisan rasa manis yang elegan: susu segar beraroma vanila Madagaskar, espresso segar di bagian atas, dan sentuhan akhir saus butterscotch caramel racikan dapur Sembilan Arah.',
      longDescEn:
        'Layers of indulgent harmony: chilled Madagascar vanilla milk, freshly pulled espresso floating on top, finished with a ribbon of house-crafted butterscotch caramel.',
      video: VIDEOS.frothingMilk,
      brewMethod: 'Layered Espresso & House Caramel',
      brewMethodEn: 'Layered Espresso & House Caramel',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'House Blend & Caramel Rumahan',
      originEn: 'House Blend & House Caramel',
      tastingNotes: ['Butterscotch', 'Madagascar Vanilla', 'Velvet Roast'],
      tastingNotesEn: ['Butterscotch', 'Madagascar Vanilla', 'Velvet Roast'],
      steps: [
        { title: 'Susu Vanila Dingin', detail: 'Sirup vanila dan susu dingin dikocok ringan bersama es.' },
        { title: 'Espresso Float', detail: 'Espresso dituang perlahan agar menandai lapisan atas.' },
        { title: 'Caramel Drizzle', detail: 'Saus karamel rumahan disiram sebagai sentuhan akhir.' },
      ],
      stepsEn: [
        { title: 'Vanilla Milk Base', detail: 'Chilled milk infused with Madagascar vanilla over ice.' },
        { title: 'Espresso Mark', detail: 'Espresso floated slowly over the foam top.' },
        { title: 'Caramel Finish', detail: 'Crowned with warm house-made butterscotch caramel.' },
      ],
    },

    // Coffee of The Day
    {
      id: 'v60-gayo-pantang',
      category: 'Coffee of The Day',
      name: 'Manual Brew V60 Aceh Gayo',
      price: 32000,
      img: IMG.v60Beans,
      desc: 'Seduhan tangan single origin Gayo dengan aroma rempah manis, jeruk, dan body bersih.',
      descEn: 'Hand-poured Aceh Gayo single origin with sweet spice, citrus, and clean body.',
      longDesc:
        'Biji single origin pilihan dari dataran tinggi Aceh Gayo yang disangrai light-medium. Diseduh manual menggunakan teknik pour-over V60 dalam tiga tahap tuangan untuk mengekstrak keasaman buah jeruk dan rempah manis secara jernih.',
      longDescEn:
        'Carefully selected highland Aceh Gayo single origin roasted light-medium. Hand-brewed via V60 pour-over in three controlled pulses to highlight bright citrus acidity and sweet spice.',
      video: VIDEOS.coffeeBeansCup,
      brewMethod: 'Manual Pour-Over V60',
      brewMethodEn: 'Manual Pour-Over V60',
      servingTemp: 'Panas / Hot',
      servingTempEn: 'Hot',
      origin: 'Single Origin Aceh Gayo (1.500 mdpl)',
      originEn: 'Aceh Gayo Single Origin (1,500 masl)',
      tastingNotes: ['Sweet Spice', 'Mandarin Orange', 'Tea-like Body'],
      tastingNotesEn: ['Sweet Spice', 'Mandarin Orange', 'Tea-like Body'],
      steps: [
        { title: 'Blooming 35 Detik', detail: 'Bubuk kopi medium-fine dibasahi air 92°C untuk melepas CO2.' },
        { title: 'Spiral Pouring', detail: 'Tuangan melingkar bertahap dengan rasio 1:15.' },
        { title: 'Swirl & Serve', detail: 'Server diputar perlahan agar temperatur dan rasa merata.' },
      ],
      stepsEn: [
        { title: '35-Second Bloom', detail: 'Medium-fine grounds wetted at 92°C to degas cleanly.' },
        { title: 'Spiral Pouring', detail: 'Three concentric pours at a balanced 1:15 ratio.' },
        { title: 'Swirl & Serve', detail: 'Aerated gently in the glass carafe before serving.' },
      ],
    },
    {
      id: 'cold-brew-flores',
      category: 'Coffee of The Day',
      name: 'Cold Brew Flores Manggarai',
      price: 30000,
      img: IMG.icedAmericano,
      desc: 'Ekstraksi dingin 16 jam menghadirkan cita rasa cokelat hitam dan kacang panggang.',
      descEn: '16-hour cold extraction revealing dark chocolate and roasted hazelnut notes.',
      longDesc:
        'Kopi single origin Flores Manggarai yang direndam perlahan dalam air dingin selama 16 jam penuh, lalu disaring dua kali menggunakan filter kertas untuk menghasilkan karakter lembut, rendah asam, dan manis alami.',
      longDescEn:
        'Flores Manggarai single origin steeped slowly in cold filtered water for 16 full hours, then double paper-filtered for a syrupy, low-acid, naturally sweet cold brew.',
      video: VIDEOS.manualBrew,
      brewMethod: '16-Hour Cold Immersion',
      brewMethodEn: '16-Hour Cold Immersion',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Single Origin Flores Manggarai',
      originEn: 'Flores Manggarai Single Origin',
      tastingNotes: ['Dark Chocolate', 'Roasted Hazelnut', 'Low Acidity'],
      tastingNotesEn: ['Dark Chocolate', 'Roasted Hazelnut', 'Low Acidity'],
      steps: [
        { title: 'Coarse Grinding', detail: 'Biji Flores digiling kasar untuk ekstraksi dingin optimal.' },
        { title: 'Steeping 16 Jam', detail: 'Direndam pada suhu dingin terkontrol selama 16 jam.' },
        { title: 'Double Filtration', detail: 'Disaring dua kali agar hasil jernih dan bebas ampas.' },
      ],
      stepsEn: [
        { title: 'Coarse Grind', detail: 'Flores beans ground coarse for clean slow immersion.' },
        { title: '16-Hour Steep', detail: 'Cold-extracted in temperature-controlled vessels.' },
        { title: 'Double Filter', detail: 'Filtered twice for crystal-clear body and silky finish.' },
      ],
    },

    // Sembilan Arah 1L
    {
      id: 'liter-kopi-susu',
      category: 'Sembilan Arah 1L',
      name: 'Kopi Susu Sembilan Arah 1L',
      price: 95000,
      img: IMG.icedManuka,
      desc: 'Kemasan botol 1 liter untuk dinikmati bersama keluarga atau rekan kerja (5-6 porsi).',
      descEn: '1-liter bottle crafted for sharing with family or office teams (5-6 servings).',
      longDesc:
        'Racikan segar setiap pagi dalam botol kaca higienis ukuran 1 liter. Diracik dengan takaran konsisten espresso house blend, susu segar, dan gula aren organik yang tetap nikmat disimpan dingin hingga 3 hari.',
      longDescEn:
        'Freshly batched every morning in a sealed 1-liter bottle. Balanced ratios of house blend espresso, fresh milk, and organic palm sugar crafted to stay delicious chilled for up to 3 days.',
      video: VIDEOS.servingBarista,
      brewMethod: 'Fresh Morning Batch Blend',
      brewMethodEn: 'Fresh Morning Batch Blend',
      servingTemp: 'Botol Dingin 1L',
      servingTempEn: 'Chilled 1L Bottle',
      origin: 'House Blend & Aren Organik',
      originEn: 'House Blend & Organic Palm Sugar',
      tastingNotes: ['Creamy Palm Sugar', 'Balanced Espresso', '5-6 Porsi'],
      tastingNotesEn: ['Creamy Palm Sugar', 'Balanced Espresso', '5-6 Servings'],
      steps: [
        { title: 'Multi-Shot Espresso', detail: '8 shot espresso ditarik segar dan didinginkan cepat.' },
        { title: 'Pencampuran Homogen', detail: 'Dipadukan dengan susu segar dan sirup aren organik.' },
        { title: 'Bottling & Segel', detail: 'Dikemas steril dalam botol 1L siap tuang kapan saja.' },
      ],
      stepsEn: [
        { title: 'Multi-Shot Pull', detail: '8 fresh espresso shots pulled and flash-chilled.' },
        { title: 'Balanced Blending', detail: 'Combined smoothly with fresh milk and organic palm syrup.' },
        { title: 'Chilled Bottling', detail: 'Sealed fresh in a 1-liter bottle ready to pour over ice.' },
      ],
    },
    {
      id: 'liter-americano',
      category: 'Sembilan Arah 1L',
      name: 'Black Americano 1L',
      price: 78000,
      img: IMG.icedAmericano,
      desc: 'House blend espresso dan air mineral dalam botol 1 liter yang segar hingga 3 hari.',
      descEn: 'House blend black Americano in a 1-liter bottle, fresh for up to 3 days chilled.',
      longDesc:
        'Stok kopi hitam murni untuk menemani produktivitas di rumah maupun kantor. Diekstraksi segar dan didinginkan segera agar aroma panggang tetap bersih saat dituang bersama es batu.',
      longDescEn:
        'Pure black coffee crafted for home and office productivity. Freshly extracted and immediately chilled to lock in crisp roasted aromatics whenever poured over ice.',
      video: VIDEOS.espressoPull,
      brewMethod: 'Flash-Chilled Espresso Batch',
      brewMethodEn: 'Flash-Chilled Espresso Batch',
      servingTemp: 'Botol Dingin 1L',
      servingTempEn: 'Chilled 1L Bottle',
      origin: 'Arabika Aceh Gayo & Toraja',
      originEn: 'Aceh Gayo & Toraja Arabica',
      tastingNotes: ['Pure Black', 'Clean Roast', 'Zero Sugar'],
      tastingNotesEn: ['Pure Black', 'Clean Roast', 'Zero Sugar'],
      steps: [
        { title: 'Ekstraksi Presisi', detail: 'Multi-shot espresso ditarik dari biji sangrai segar.' },
        { title: 'Air Mineral Dingin', detail: 'Dicampur dengan rasio ideal agar body tetap penuh.' },
        { title: 'Penyimpanan Dingin', detail: 'Disegel rapat untuk menjaga aroma tetap segar.' },
      ],
      stepsEn: [
        { title: 'Precision Pull', detail: 'Fresh multi-shot espresso extracted from house roast.' },
        { title: 'Mineral Water Ratio', detail: 'Balanced dilution for full aroma and clean body.' },
        { title: 'Chilled Seal', detail: 'Bottled cold to preserve freshness for up to 3 days.' },
      ],
    },

    // Favorite Choice
    {
      id: 'sea-salt-latte',
      category: 'Favorite Choice',
      name: 'Iced Sea Salt Latte',
      price: 34000,
      img: IMG.icedManuka,
      desc: 'Favorit pelanggan: espresso dengan krim keju sea salt gurih dan manis yang pas.',
      descEn: 'Customer favorite: espresso topped with savory-sweet sea salt cream.',
      longDesc:
        'Menu paling digemari di Sembilan Arah. Lapisan krim kocok dengan garam laut alami memberikan sentuhan gurih lembut yang kontras sempurna dengan manis karamel dan pekatnya espresso.',
      longDescEn:
        'Our most-loved customer creation. A cloud of whipped cream kissed with natural sea salt creates an irresistible savory-sweet contrast over smooth espresso milk.',
      video: VIDEOS.cappuccino,
      brewMethod: 'Espresso & Whipped Sea Salt Foam',
      brewMethodEn: 'Espresso & Whipped Sea Salt Foam',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'House Blend & Sea Salt Cream',
      originEn: 'House Blend & Sea Salt Cream',
      tastingNotes: ['Savory Cream', 'Sweet Espresso', 'Silky Foam'],
      tastingNotesEn: ['Savory Cream', 'Sweet Espresso', 'Silky Foam'],
      steps: [
        { title: 'Racik Iced Latte', detail: 'Dasar susu segar dingin dan espresso manis lembut.' },
        { title: 'Kocok Krim Sea Salt', detail: 'Krim dingin dikocok bersama sea salt hingga mengembang.' },
        { title: 'Crown Foam', detail: 'Dituang tebal di permukaan untuk diminum langsung.' },
      ],
      stepsEn: [
        { title: 'Sweet Latte Base', detail: 'Chilled fresh milk layered with balanced espresso.' },
        { title: 'Whip Sea Salt Cream', detail: 'Cold cream whipped with natural sea salt to soft peaks.' },
        { title: 'Velvet Crown', detail: 'Poured generously on top for a sip-through foam experience.' },
      ],
    },
    {
      id: 'pandan-aren-latte',
      category: 'Favorite Choice',
      name: 'Pandan Aren Latte',
      price: 31000,
      img: IMG.icedAmericano,
      desc: 'Aroma pandan wangi alami bertemu gula aren dan espresso pilihan.',
      descEn: 'Fragrant natural pandan infusion paired with palm sugar and specialty espresso.',
      longDesc:
        'Terinspirasi dari kekayaan rasa tradisional Indonesia. Ekstrak daun pandan wangi segar dipadukan bersama gula aren organik, susu creamy, dan espresso menciptakan harmoni rasa Nusantara modern.',
      longDescEn:
        'Inspired by classic Indonesian flavors. Fresh fragrant pandan leaf infusion meets organic palm sugar, velvety milk, and specialty espresso for a modern Nusantara favorite.',
      video: VIDEOS.latte,
      brewMethod: 'Natural Pandan Infusion Latte',
      brewMethodEn: 'Natural Pandan Infusion Latte',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Daun Pandan Segar & House Blend',
      originEn: 'Fresh Pandan Leaf & House Blend',
      tastingNotes: ['Fragrant Pandan', 'Palm Sugar', 'Creamy Finish'],
      tastingNotesEn: ['Fragrant Pandan', 'Palm Sugar', 'Creamy Finish'],
      steps: [
        { title: 'Ekstrak Pandan & Aren', detail: 'Sirup daun pandan asli dipadukan gula aren di dasar gelas.' },
        { title: 'Susu Segar Dingin', detail: 'Menyatukan aroma pandan dalam tekstur creamy.' },
        { title: 'Espresso Topping', detail: 'Shot espresso segar menyeimbangkan rasa manis.' },
      ],
      stepsEn: [
        { title: 'Pandan & Palm Base', detail: 'Fresh pandan infusion layered with organic palm sugar.' },
        { title: 'Cold Fresh Milk', detail: 'Carries the floral pandan notes with creamy smoothness.' },
        { title: 'Fresh Espresso Top', detail: 'Specialty espresso balances the aromatic sweetness.' },
      ],
    },

    // Sembilan Arah Deli
    {
      id: 'butter-croissant',
      category: 'Sembilan Arah Deli',
      name: 'French Butter Croissant',
      price: 27000,
      img: IMG.pastry,
      desc: 'Croissant berlapis renyah dengan mentega Prancis premium, dipanggang hangat setiap pagi.',
      descEn: 'Flaky laminated croissant crafted with French butter, baked fresh every morning.',
      longDesc:
        'Adonan dilaminasi selama 48 jam bersama mentega Prancis berlemak tinggi, lalu dipanggang setiap pagi hingga kulit luar berwarna keemasan renyah dengan rongga sarang lebah lembut di dalamnya.',
      longDescEn:
        'Laminated over 48 hours with cultured French butter and baked fresh every morning for a shatteringly crisp golden crust and airy honeycomb interior.',
      video: VIDEOS.freshPastry,
      brewMethod: '48-Hour Laminated Baking',
      brewMethodEn: '48-Hour Laminated Baking',
      servingTemp: 'Hangat / Freshly Baked',
      servingTempEn: 'Freshly Baked',
      origin: 'French Cultured Butter & Tepung Artisan',
      originEn: 'French Cultured Butter & Artisan Flour',
      tastingNotes: ['Rich Butter', 'Flaky Crust', 'Soft Honeycomb'],
      tastingNotesEn: ['Rich Butter', 'Flaky Crust', 'Soft Honeycomb'],
      steps: [
        { title: 'Laminasi 27 Lapis', detail: 'Adonan dilipat dingin bersama mentega Prancis murni.' },
        { title: 'Fermentasi Lambat', detail: 'Proofing terkontrol untuk aroma butter yang dalam.' },
        { title: 'Panggang Keemasan', detail: 'Dipanggang pada 200°C hingga renyah merata.' },
      ],
      stepsEn: [
        { title: '27-Layer Lamination', detail: 'Cold-folded dough sheets layered with pure French butter.' },
        { title: 'Slow Proofing', detail: 'Controlled fermentation unlocks deep buttery aroma.' },
        { title: 'Golden Bake', detail: 'Baked at 200°C until crisp, flaky, and fragrant.' },
      ],
    },
    {
      id: 'pain-au-chocolat',
      category: 'Sembilan Arah Deli',
      name: 'Pain au Chocolat',
      price: 30000,
      img: IMG.bakery,
      desc: 'Pastry renyah berisi batang cokelat hitam Belgia yang lumer.',
      descEn: 'Crisp butter pastry filled with rich Belgian dark chocolate batons.',
      longDesc:
        'Pasangan sempurna untuk secangkir Hot Americano atau Cappuccino. Dua batang dark chocolate Belgia 55% terbungkus lapisan croissant butter yang harum dan lumer hangat saat digigit.',
      longDescEn:
        'The ideal companion to a Hot Americano or Cappuccino. Two batons of 55% Belgian dark chocolate folded inside flaky butter pastry that melts warmly with every bite.',
      video: VIDEOS.bakeryDisplay,
      brewMethod: 'Artisan Viennoiserie Baking',
      brewMethodEn: 'Artisan Viennoiserie Baking',
      servingTemp: 'Hangat / Freshly Baked',
      servingTempEn: 'Freshly Baked',
      origin: 'Belgian Dark Chocolate & French Butter',
      originEn: 'Belgian Dark Chocolate & French Butter',
      tastingNotes: ['Belgian Dark Choco', 'Flaky Pastry', 'Warm Melt'],
      tastingNotesEn: ['Belgian Dark Choco', 'Flaky Pastry', 'Warm Melt'],
      steps: [
        { title: 'Isi Cokelat Belgia', detail: 'Dua batang dark chocolate digulung dalam adonan butter.' },
        { title: 'Egg Wash Kilau', detail: 'Dioles lembut sebelum masuk oven untuk warna cokelat keemasan.' },
        { title: 'Sajikan Hangat', detail: 'Cokelat meleleh sempurna di dalam lapisan pastry renyah.' },
      ],
      stepsEn: [
        { title: 'Belgian Baton Fill', detail: 'Two dark chocolate batons tucked inside laminated dough.' },
        { title: 'Golden Glaze', detail: 'Brushed lightly for a rich, glossy bakery crust.' },
        { title: 'Warm Serving', detail: 'Served warm so the dark chocolate stays softly molten.' },
      ],
    },

    // Sembilan Arah Junior
    {
      id: 'junior-choco-milk',
      category: 'Sembilan Arah Junior',
      name: 'Junior Creamy Chocolate',
      price: 22000,
      img: IMG.hotManuka,
      desc: 'Susu cokelat hangat atau dingin bebas kafein dengan rasa manis lembut untuk si kecil.',
      descEn: 'Caffeine-free creamy chocolate milk with gentle sweetness for little ones.',
      longDesc:
        'Dirancang khusus bebas kafein menggunakan bubuk kakao pilihan dan susu segar murni. Teksturnya lembut dengan tingkat manis bersahabat agar nyaman dinikmati anak-anak maupun pencinta cokelat.',
      longDescEn:
        'Specially crafted caffeine-free with fine cocoa and pure fresh milk. Silky texture with gentle sweetness tailored for kids and chocolate lovers alike.',
      video: VIDEOS.juniorMilk,
      brewMethod: 'Velvet Cocoa Whisking',
      brewMethodEn: 'Velvet Cocoa Whisking',
      servingTemp: 'Dingin / Hangat',
      servingTempEn: 'Iced / Warm',
      origin: 'Kakao Pilihan & Susu Segar',
      originEn: 'Fine Cocoa & Fresh Milk',
      tastingNotes: ['Creamy Cocoa', 'Caffeine-Free', 'Gentle Sweet'],
      tastingNotesEn: ['Creamy Cocoa', 'Caffeine-Free', 'Gentle Sweet'],
      steps: [
        { title: 'Pasta Kakao Halus', detail: 'Bubuk kakao murni diaduk rata dengan sedikit air hangat.' },
        { title: 'Padukan Susu Segar', detail: 'Susu segar dicampur hingga teksturnya lembut merata.' },
        { title: 'Sajikan Ramah Anak', detail: 'Disajikan dengan suhu pas dan busa susu lembut.' },
      ],
      stepsEn: [
        { title: 'Smooth Cocoa Paste', detail: 'Fine cocoa whisked smoothly with warm water.' },
        { title: 'Fresh Milk Blend', detail: 'Folded into fresh milk for velvety consistency.' },
        { title: 'Kid-Friendly Serve', detail: 'Finished at a gentle temperature with soft milk foam.' },
      ],
    },
    {
      id: 'junior-strawberry-milk',
      category: 'Sembilan Arah Junior',
      name: 'Junior Berry Milk',
      price: 24000,
      img: IMG.icedManuka,
      desc: 'Susu segar dengan selai stroberi rumahan yang segar dan alami.',
      descEn: 'Fresh milk swirled with house-made natural strawberry compote.',
      longDesc:
        'Potongan buah stroberi segar dimasak perlahan menjadi kompot alami tanpa pewarna buatan, lalu dipadukan dengan susu segar dingin yang lembut dan menyegarkan.',
      longDescEn:
        'Real strawberries slow-simmered into a natural fruit compote with zero artificial coloring, swirled with chilled fresh milk for a bright, wholesome treat.',
      video: VIDEOS.juniorMilk,
      brewMethod: 'House Berry Compote & Milk',
      brewMethodEn: 'House Berry Compote & Milk',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Stroberi Segar & Susu Murni',
      originEn: 'Fresh Strawberries & Pure Milk',
      tastingNotes: ['Real Strawberry', 'Creamy Milk', 'Caffeine-Free'],
      tastingNotesEn: ['Real Strawberry', 'Creamy Milk', 'Caffeine-Free'],
      steps: [
        { title: 'Kompot Stroberi Asli', detail: 'Selai stroberi rumahan dituang di dasar gelas.' },
        { title: 'Susu Segar Dingin', detail: 'Dituang perlahan membentuk lapisan pink dan putih.' },
        { title: 'Aduk Sebelum Nikmati', detail: 'Rasa manis buah asli berpadu lembut bersama susu.' },
      ],
      stepsEn: [
        { title: 'House Berry Compote', detail: 'Real strawberry compote spooned into the glass base.' },
        { title: 'Chilled Milk Layer', detail: 'Poured gently to showcase natural berry ribbons.' },
        { title: 'Swirl & Enjoy', detail: 'Bright fruit freshness blended with creamy milk.' },
      ],
    },

    // Sembilan Arah Signature
    {
      id: 'signature-compass-tonic',
      category: 'Sembilan Arah Signature',
      name: 'Compass Espresso Tonic',
      price: 35000,
      img: IMG.icedAmericano,
      desc: 'Espresso single origin di atas tonic water dingin dengan irisan jeruk nipis aromatik.',
      descEn: 'Single-origin espresso over sparkling tonic water with aromatic lime zest.',
      longDesc:
        'Kreasi mocktail kopi andalan Sembilan Arah yang berkilau dan menyegarkan. Karbonasi tajam dari tonic water mengangkat karakter fruity dari espresso single origin serta kesegaran kulit jeruk nipis.',
      longDescEn:
        'Our sparkling signature coffee mocktail. Crisp tonic carbonation lifts the bright fruity notes of single-origin espresso, finished with fresh aromatic lime zest.',
      video: VIDEOS.signature,
      brewMethod: 'Sparkling Coffee Mocktail',
      brewMethodEn: 'Sparkling Coffee Mocktail',
      servingTemp: 'Dingin / Sparkling',
      servingTempEn: 'Iced / Sparkling',
      origin: 'Single Origin Arabika & Tonic',
      originEn: 'Single Origin Arabica & Tonic',
      tastingNotes: ['Sparkling Citrus', 'Crisp Tonic', 'Bright Espresso'],
      tastingNotesEn: ['Sparkling Citrus', 'Crisp Tonic', 'Bright Espresso'],
      steps: [
        { title: 'Es & Tonic Water', detail: 'Tonic water dingin dituang perlahan agar soda tetap kuat.' },
        { title: 'Ekstraksi Single Origin', detail: 'Shot espresso bercita rasa cerah ditarik segar.' },
        { title: 'Float & Garnish Jeruk', detail: 'Espresso diapungkan dan diberi aroma kulit jeruk nipis.' },
      ],
      stepsEn: [
        { title: 'Chilled Tonic Base', detail: 'Tonic water poured gently over clear ice to keep fizz.' },
        { title: 'Single Origin Pull', detail: 'Bright single-origin espresso extracted fresh.' },
        { title: 'Float & Lime Zest', detail: 'Espresso layered slowly and garnished with fresh lime.' },
      ],
    },
    {
      id: 'signature-klepon-coffee',
      category: 'Sembilan Arah Signature',
      name: 'Klepon Cream Coffee',
      price: 36000,
      img: IMG.icedManuka,
      desc: 'Kreasi khas Sembilan Arah dengan pandan, kelapa panggang, dan gula merah.',
      descEn: 'Sembilan Arah signature combining pandan, toasted coconut, and palm sugar.',
      longDesc:
        'Nostalgia jajanan pasar Nusantara dalam bentuk kopi spesialti modern. Menghadirkan wangi pandan alami, gurihnya krim kelapa, manis gula merah, serta taburan kelapa panggang renyah di atasnya.',
      longDescEn:
        'Nostalgic Indonesian street-sweet flavors reimagined as specialty coffee. Fragrant pandan, silky coconut cream, palm sugar, and crisp toasted coconut flakes over espresso.',
      video: VIDEOS.signature,
      brewMethod: 'Signature Layered Craft',
      brewMethodEn: 'Signature Layered Craft',
      servingTemp: 'Dingin / Iced',
      servingTempEn: 'Iced',
      origin: 'Pandan, Gula Merah & House Blend',
      originEn: 'Pandan, Palm Sugar & House Blend',
      tastingNotes: ['Pandan Aroma', 'Toasted Coconut', 'Rich Palm Sugar'],
      tastingNotesEn: ['Pandan Aroma', 'Toasted Coconut', 'Rich Palm Sugar'],
      steps: [
        { title: 'Lapisan Gula Merah', detail: 'Gula merah kental dituang membalut sisi dalam gelas.' },
        { title: 'Susu Pandan & Espresso', detail: 'Susu pandan segar bertemu shot espresso pilihan.' },
        { title: 'Krim & Kelapa Panggang', detail: 'Ditutup krim lembut dan taburan kelapa sangrai.' },
      ],
      stepsEn: [
        { title: 'Palm Sugar Swirl', detail: 'Rich melted palm sugar coats the chilled glass.' },
        { title: 'Pandan Milk & Shot', detail: 'Fragrant pandan milk meets freshly extracted espresso.' },
        { title: 'Toasted Coconut Crown', detail: 'Topped with velvety cream and crisp toasted coconut.' },
      ],
    },

    // Ice Blended
    {
      id: 'blended-mocha-chip',
      category: 'Ice Blended',
      name: 'Mocha Chip Frappe',
      price: 36000,
      img: IMG.icedManuka,
      desc: 'Es kopi cokelat yang di-blend halus dengan taburan dark chocolate chips.',
      descEn: 'Smoothly blended mocha espresso topped with crunchy dark chocolate chips.',
      longDesc:
        'Perpaduan espresso pekat, saus dark chocolate, susu dingin, dan es kristal yang di-blend halus hingga bertekstur lembut seperti es krim, diperkaya potongan dark chocolate chips renyah.',
      longDescEn:
        'Rich espresso, dark chocolate sauce, fresh milk, and ice blended silky smooth and studded with crunchy dark chocolate chips.',
      video: VIDEOS.cappuccinoClose,
      brewMethod: 'High-Speed Ice Blending',
      brewMethodEn: 'High-Speed Ice Blending',
      servingTemp: 'Ice Blended',
      servingTempEn: 'Ice Blended',
      origin: 'House Blend & Dark Chocolate',
      originEn: 'House Blend & Dark Chocolate',
      tastingNotes: ['Rich Mocha', 'Choco Crunch', 'Creamy Slush'],
      tastingNotesEn: ['Rich Mocha', 'Choco Crunch', 'Creamy Slush'],
      steps: [
        { title: 'Racik Mocha Base', detail: 'Espresso hangat dicampur saus cokelat hitam agar menyatu.' },
        { title: 'Blend Halus', detail: 'Diputar bersama susu, es, dan chocolate chips hingga lembut.' },
        { title: 'Finishing Choco Chips', detail: 'Disajikan dengan taburan dark chocolate chips renyah.' },
      ],
      stepsEn: [
        { title: 'Mocha Base', detail: 'Fresh espresso melted with dark chocolate sauce.' },
        { title: 'Silky Ice Blend', detail: 'Blended with chilled milk, ice, and chocolate chips.' },
        { title: 'Crunchy Topping', detail: 'Finished with a generous scatter of dark choco chips.' },
      ],
    },
    {
      id: 'blended-matcha-cream',
      category: 'Ice Blended',
      name: 'Uji Matcha Ice Blended',
      price: 35000,
      img: IMG.icedAmericano,
      desc: 'Matcha Jepang otentik di-blend lembut dengan susu segar tanpa kopi.',
      descEn: 'Authentic Japanese Uji matcha blended with fresh milk, coffee-free.',
      longDesc:
        'Menggunakan bubuk teh hijau Uji Jepang ceremonial-grade yang dikocok terlebih dahulu sebelum di-blend bersama susu segar. Menghasilkan karakter umami yang bersih, lembut, dan menyegarkan.',
      longDescEn:
        'Made with authentic Japanese Uji green tea powder whisked cleanly before blending with fresh milk. Smooth, naturally umami, creamy, and refreshing.',
      video: VIDEOS.blended,
      brewMethod: 'Whisked Matcha Ice Blend',
      brewMethodEn: 'Whisked Matcha Ice Blend',
      servingTemp: 'Ice Blended',
      servingTempEn: 'Ice Blended',
      origin: 'Uji Matcha Jepang & Susu Segar',
      originEn: 'Japanese Uji Matcha & Fresh Milk',
      tastingNotes: ['Umami Matcha', 'Velvety Milk', 'Clean Finish'],
      tastingNotesEn: ['Umami Matcha', 'Velvety Milk', 'Clean Finish'],
      steps: [
        { title: 'Whisk Uji Matcha', detail: 'Bubuk matcha Uji dikocok halus hingga bebas gumpalan.' },
        { title: 'Blend Bersama Susu', detail: 'Dipadukan susu segar dan es hingga bertekstur creamy.' },
        { title: 'Matcha Dusting', detail: 'Disajikan dingin dengan taburan matcha wangi di atasnya.' },
      ],
      stepsEn: [
        { title: 'Whisk Uji Matcha', detail: 'Ceremonial Uji matcha whisked smooth until lump-free.' },
        { title: 'Creamy Ice Blend', detail: 'Blended with chilled milk and ice for velvety texture.' },
        { title: 'Matcha Finish', detail: 'Served frosty with a delicate dusting of green tea.' },
      ],
    },
  ];

  var I18N = {
    id: {
      allMenu: 'Semua Menu',
      navMenu: 'Menu',
      navShowcase: 'Tampilan Menu & Video',
      heroBadge: 'KATALOG MENU INTERAKTIF',
      heroEyebrow: '9 ARAH COFFEE • CRAFT',
      heroTitle: 'OUR MENU',
      heroSubtitle:
        'Pilih salah satu menu kopi atau pastry untuk melihat detail racikan beserta video proses pembuatannya.',
      heroStatMenu: '22 Menu Pilihan',
      heroStatVideo: 'Video Proses 16:9',
      heroStatAudio: 'Audio Aktif',
      heroFeaturedTag: 'SIGNATURE POUR',
      heroFeaturedCta: 'Tonton Pembuatan',
      searchPlaceholder: 'Cari menu kopi...',
      itemsAvailable: 'menu tersedia',
      watchProcess: 'Lihat Detail & Video',
      emptySearch: 'Menu tidak ditemukan',
      emptySearchSub: 'Coba kata kunci lain atau pilih kategori di sebelah kiri.',
      backToMenu: 'Kembali ke Menu',
      videoBadge: 'VIDEO PROSES PEMBUATAN',
      landscapeTag: '16:9 LANDSCAPE',
      stepsHeading: 'Tahapan Proses Pembuatan',
      descriptionHeading: 'Deskripsi Menu',
      tastingNotesHeading: 'Profil Rasa',
      specMethod: 'Metode Pembuatan',
      specOrigin: 'Komposisi / Asal Biji',
      specServing: 'Penyajian',
      specDuration: 'Durasi Video',
      relatedHeading: 'Eksplorasi Video Menu Lainnya',
      prevMenu: 'Menu Sebelumnya',
      nextMenu: 'Menu Selanjutnya',
      unmuteHint: 'Aktifkan Suara',
      muteHint: 'Bisukan',
      fullscreenHint: 'Layar Penuh',
      replayHint: 'Putar Ulang',
      footerOutlet: '© 2026 Sembilan Arah Coffee • Outlet Yogyakarta',
      footerHours: 'Buka Setiap Hari 07:00 – 22:00 WIB',
    },
    en: {
      allMenu: 'All Menu',
      navMenu: 'Menu',
      navShowcase: 'Menu & Brew Videos',
      heroBadge: 'INTERACTIVE MENU SHOWCASE',
      heroEyebrow: '9 ARAH COFFEE • CRAFT',
      heroTitle: 'OUR MENU',
      heroSubtitle:
        'Select any coffee or pastry to explore its crafting details and watch the brewing process video.',
      heroStatMenu: '22 Curated Items',
      heroStatVideo: '16:9 Craft Videos',
      heroStatAudio: 'Audio Enabled',
      heroFeaturedTag: 'SIGNATURE POUR',
      heroFeaturedCta: 'Watch Brewing',
      searchPlaceholder: 'Search coffee menu...',
      itemsAvailable: 'items available',
      watchProcess: 'View Details & Video',
      emptySearch: 'No menu item found',
      emptySearchSub: 'Try another keyword or pick a category on the left.',
      backToMenu: 'Back to Menu',
      videoBadge: 'BREWING PROCESS VIDEO',
      landscapeTag: '16:9 LANDSCAPE',
      stepsHeading: 'Crafting Process Steps',
      descriptionHeading: 'Menu Description',
      tastingNotesHeading: 'Tasting Notes',
      specMethod: 'Brew Method',
      specOrigin: 'Beans / Ingredients',
      specServing: 'Serving Style',
      specDuration: 'Video Duration',
      relatedHeading: 'Explore More Brewing Videos',
      prevMenu: 'Previous Menu',
      nextMenu: 'Next Menu',
      unmuteHint: 'Unmute',
      muteHint: 'Mute',
      fullscreenHint: 'Fullscreen',
      replayHint: 'Replay',
      footerOutlet: '© 2026 Sembilan Arah Coffee • Yogyakarta Outlet',
      footerHours: 'Open Daily 07:00 – 22:00 WIB',
    },
  };

  function formatRupiah(num) {
    return 'Rp ' + Number(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getItemById(id) {
    for (var i = 0; i < MENU_ITEMS.length; i++) {
      if (MENU_ITEMS[i].id === id) return MENU_ITEMS[i];
    }
    return MENU_ITEMS[0];
  }

  function getSavedLang() {
    try {
      var saved = global.localStorage.getItem('sembilan_arah_lang');
      return saved === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      global.localStorage.setItem('sembilan_arah_lang', lang);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  global.SEMBILAN_ARAH_DATA = {
    IMG: IMG,
    VIDEOS: VIDEOS,
    FALLBACK_SVG: FALLBACK_SVG,
    ALL_CATEGORY_KEY: ALL_CATEGORY_KEY,
    CATEGORIES: CATEGORIES,
    MENU_ITEMS: MENU_ITEMS,
    I18N: I18N,
    formatRupiah: formatRupiah,
    getItemById: getItemById,
    getSavedLang: getSavedLang,
    saveLang: saveLang,
  };
})(window);
