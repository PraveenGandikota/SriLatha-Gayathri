// ============================================================================
// CENTRALIZED SITE CONTENT  —  src/data/siteData.ts
// ----------------------------------------------------------------------------
// This is the single source of truth for ALL editable business content:
// business info, products, categories, articles, testimonials, FAQs, SEO, etc.
//
// >>> Replace this demonstration content with verified client content before
// >>> launch. Every item marked "DEMO" is placeholder data created to make the
// >>> site look complete; prices, claims, ingredients and contact details must
// >>> be confirmed by the client.
//
// Editing tips for the client / future developer:
//   • Contact details ............ business.* below
//   • WhatsApp number ............ business.whatsappNumber (or VITE_WHATSAPP_NUMBER)
//   • Products ................... products[]   (add / edit / remove freely)
//   • Articles ................... articles[]
//   • Testimonials ............... testimonials[]
//   • Images ..................... each item has an `image`/`coverImage` field
// ============================================================================

import type { SiteData } from '@/types'

// ---------------------------------------------------------------------------
// Image assets
// DEMO: Temporary royalty-free Unsplash photographs used until the client
// supplies official product/lifestyle photography. Swap any URL below for a
// local file in /src/assets or /public. The <ImageWithFallback> component shows
// a tasteful branded placeholder if any image fails to load, so the layout
// never breaks.
// ---------------------------------------------------------------------------
const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`

export const images = {
  // Local, royalty-free hero image (Wikimedia Commons, public domain): an
  // arrangement of turmeric, ginger and other traditional herbal wellness
  // ingredients. Replace with the client's own hero photo when available.
  hero: '/images/hero-ayurveda.jpg',
  aboutStory: img('photo-1556760544-74068565f05c', 1000),
  categoryImmunity: img('photo-1607301406259-dfb186e15de8'),
  categoryDigestion: img('photo-1564890369478-c89ca6d9cde9'),
  categorySkinHair: img('photo-1556228578-8c89e6adf883'),
  categoryStress: img('photo-1544367567-0f2fcb009e0b'),
  categoryJoint: img('photo-1519823551278-64ac92734fb1'),
  ashwagandha: img('photo-1611071536600-23f4a6c2f1a8'),
  triphala: img('photo-1532635248-cdd3d399f56c'),
  immunitySyrup: img('photo-1556228720-195a672e8a03'),
  neemSoap: img('photo-1600857544200-b2f666a9a2ec'),
  kumkumadi: img('photo-1608571423902-eed4a5ad8108'),
  brahmiOil: img('photo-1601049541289-9b1b7bbbfe19'),
  jointOil: img('photo-1570194065650-d99fb4bedf0a'),
  herbalTea: img('photo-1597481499750-3e6b22637e12'),
  turmericCaps: img('photo-1615485290382-441e4d049cb5'),
  aloeGel: img('photo-1596755389378-c31d21fd1273'),
  articleSeasonal: img('photo-1542848284-8afa78a08ccb', 1200),
  articleDigestion: img('photo-1505576399279-565b52d4ac71', 1200),
  articleSkin: img('photo-1556228453-efd6c1ff04f6', 1200),
  articleEvening: img('photo-1515377905703-c4788e51af15', 1200),
}

export const siteData: SiteData = {
  business: {
    name: 'SriLatha Gayathri Ayurvedic',
    shortName: 'SriLatha Gayathri',
    tagline: 'Authentic Ayurveda for everyday wellness',
    // DEMO copy — confirm wording with the client.
    foundingStatement:
      'A Hyderabad-based wellness store dedicated to thoughtfully selected herbal and Ayurvedic products.',
    brandStory:
      'SriLatha Gayathri Ayurvedic began with a simple belief — that the time-honoured wisdom of Ayurveda deserves a place in modern, everyday life. From our store in Hyderabad, we carefully select herbal and natural wellness products, share clear and honest information about each one, and guide every customer personally so they can choose with confidence.',
    mission:
      'To make authentic, responsibly selected Ayurvedic wellness products accessible to every household, supported by clear guidance and genuine care.',
    vision:
      'To become Hyderabad’s most trusted name for natural wellness — known for transparency, quality and warm, knowledgeable customer service.',
    sourcingPhilosophy:
      'We favour suppliers who respect traditional preparation methods, share transparent ingredient information, and maintain consistent quality. We would rather offer fewer products we trust than a large catalogue we cannot stand behind.',
    address: {
      line1: 'Shop No. 12, Wellness Arcade', // DEMO address — replace with the real store address.
      line2: 'Near Ayurveda Junction, Ameerpet',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500016',
      country: 'India',
    },
    phoneDisplay: '+91 98765 43210', // DEMO — replace with the real phone number.
    phoneDial: '+919876543210',
    whatsappNumber: '919876543210', // DEMO — country code + number, digits only.
    email: 'hello@srilathagayathriayurvedic.in', // DEMO email.
    hours: [
      { day: 'Monday – Saturday', hours: '9:30 AM – 8:30 PM' },
      { day: 'Sunday', hours: '10:00 AM – 2:00 PM' },
    ],
  },

  logo: {
    // Leave imageSrc empty to use the built-in temporary leaf/mortar mark.
    // Set it to e.g. "/logo.svg" once the client provides an official logo.
    imageSrc: '',
    markText: 'SriLatha Gayathri Ayurvedic',
    showText: true,
  },

  brandColors: [
    { name: 'Deep Forest Green', value: '#274c31' },
    { name: 'Muted Sage', value: '#738c59' },
    { name: 'Turmeric Gold', value: '#d68a1f' },
    { name: 'Warm Cream', value: '#faf6ee' },
    { name: 'Soft Sand', value: '#efe6d4' },
    { name: 'Charcoal', value: '#2b2a26' },
  ],

  announcement: {
    enabled: true,
    message:
      'Natural wellness products available for enquiries and WhatsApp orders — we’re happy to guide you.',
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Health Tips', to: '/health-tips' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Contact', to: '/contact' },
  ],

  social: [
    { label: 'Facebook', href: 'https://facebook.com', icon: 'Facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'Instagram' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'Youtube' },
  ],

  // ----- Health-concern categories (5) -------------------------------------
  categories: [
    {
      slug: 'immunity',
      name: 'Immunity',
      description: 'Herbal preparations traditionally used to support the body’s natural defences.',
      icon: 'ShieldCheck',
      image: images.categoryImmunity,
      imageAlt: 'Fresh herbs and citrus associated with immunity support',
    },
    {
      slug: 'digestion',
      name: 'Digestion',
      description: 'Time-honoured blends to help maintain comfortable, balanced digestion.',
      icon: 'Leaf',
      image: images.categoryDigestion,
      imageAlt: 'Herbal powders and seeds traditionally used for digestion',
    },
    {
      slug: 'skin-and-hair',
      name: 'Skin and Hair',
      description: 'Natural oils and gentle formulations for everyday skin and hair care.',
      icon: 'Sparkles',
      image: images.categorySkinHair,
      imageAlt: 'Natural skincare oils with botanical ingredients',
    },
    {
      slug: 'stress-and-sleep',
      name: 'Stress and Sleep',
      description: 'Calming adaptogenic herbs to help support relaxation and restful evenings.',
      icon: 'Moon',
      image: images.categoryStress,
      imageAlt: 'A calm, candle-lit wellness setting for relaxation',
    },
    {
      slug: 'joint-and-muscle-care',
      name: 'Joint and Muscle Care',
      description: 'Warming herbal oils traditionally used to soothe everyday muscle stiffness.',
      icon: 'Activity',
      image: images.categoryJoint,
      imageAlt: 'Herbal massage oil with botanical ingredients',
    },
  ],

  // ----- Products (10) ------------------------------------------------------
  // DEMO: All product details, prices and claims are placeholders. Replace and
  // verify with the client before launch. Wellness language only — no medical
  // claims to diagnose, treat, prevent or cure any condition.
  products: [
    {
      id: 'p01',
      slug: 'ashwagandha-wellness-capsules',
      name: 'Ashwagandha Wellness Capsules',
      category: 'stress-and-sleep',
      healthConcern: 'Stress balance & restful sleep',
      shortDescription:
        'Adaptogenic Ashwagandha capsules traditionally used to help the body cope with everyday stress.',
      detailedDescription:
        'Our Ashwagandha Wellness Capsules are made from carefully sourced root extract, a herb valued in Ayurveda as a “rasayana” or rejuvenating tonic. Each capsule offers a convenient, measured way to bring this classical adaptogen into a modern routine. It is traditionally used to help the body adapt to daily stress and to support a sense of steady, grounded energy through the day.',
      keyBenefits: [
        'May support the body’s natural resilience to everyday stress',
        'Traditionally used to promote calm, balanced energy',
        'Helps maintain a relaxed state that supports restful sleep',
        'Convenient standardised capsule form',
      ],
      ingredients: ['Ashwagandha (Withania somnifera) root extract', 'Vegetarian capsule shell'],
      usage:
        'Take 1 capsule twice daily after meals with warm water, or as directed by your Ayurvedic practitioner.',
      precautions:
        'Not recommended during pregnancy or breastfeeding. Consult a healthcare professional if you take thyroid or sedative medication.',
      price: 549,
      packSize: '60 capsules',
      availability: 'in-stock',
      featured: true,
      image: images.ashwagandha,
      imageAlt: 'Bottle of Ashwagandha wellness capsules beside dried ashwagandha root',
    },
    {
      id: 'p02',
      slug: 'triphala-churna',
      name: 'Triphala Churna',
      category: 'digestion',
      healthConcern: 'Digestive balance & gentle cleansing',
      shortDescription:
        'A classical three-fruit powder traditionally used to help maintain comfortable digestion.',
      detailedDescription:
        'Triphala is one of Ayurveda’s most respected formulations — a balanced blend of three fruits: Amalaki, Bibhitaki and Haritaki. Our finely milled churna is prepared in the traditional ratio and is commonly taken in the evening. It is traditionally used to help maintain regular, comfortable digestion and to gently support the body’s natural cleansing rhythm.',
      keyBenefits: [
        'Traditionally used to support regular, comfortable digestion',
        'Helps maintain the body’s natural daily cleansing rhythm',
        'A naturally rich source of plant antioxidants',
        'Time-tested three-fruit Ayurvedic formulation',
      ],
      ingredients: [
        'Amalaki (Emblica officinalis) fruit',
        'Bibhitaki (Terminalia bellirica) fruit',
        'Haritaki (Terminalia chebula) fruit',
      ],
      usage:
        'Mix ½–1 teaspoon in warm water and take at night before bed, or as directed by your practitioner.',
      precautions:
        'Begin with a smaller quantity. Avoid during pregnancy. Discontinue if any digestive discomfort persists.',
      price: 299,
      packSize: '200 g',
      availability: 'in-stock',
      featured: true,
      image: images.triphala,
      imageAlt: 'Bowl of Triphala churna powder with the three dried fruits',
    },
    {
      id: 'p03',
      slug: 'herbal-immunity-syrup',
      name: 'Herbal Immunity Syrup',
      category: 'immunity',
      healthConcern: 'Everyday immune support',
      shortDescription:
        'A warming blend of Tulsi, ginger and honey traditionally used to support natural immunity.',
      detailedDescription:
        'This Herbal Immunity Syrup brings together familiar kitchen-shelf botanicals — Tulsi, ginger, black pepper and honey — in a smooth, pleasant-tasting tonic. It is especially popular through changing seasons and is traditionally used to help support the body’s natural defences and soothe an occasional scratchy throat.',
      keyBenefits: [
        'Traditionally used to support the body’s natural immunity',
        'Warming herbs that feel comforting during seasonal changes',
        'Soothing for an occasional dry or scratchy throat',
        'Pleasant, family-friendly taste',
      ],
      ingredients: [
        'Tulsi (Holy Basil) extract',
        'Ginger (Zingiber officinale)',
        'Black pepper (Piper nigrum)',
        'Honey',
        'Mulethi (Liquorice)',
      ],
      usage: 'Take 1–2 teaspoons once or twice daily, or as directed. Shake well before use.',
      precautions:
        'Contains honey — not suitable for infants under one year. Diabetics should consult a professional before use.',
      price: 349,
      packSize: '200 ml',
      availability: 'in-stock',
      featured: true,
      image: images.immunitySyrup,
      imageAlt: 'Amber bottle of herbal immunity syrup with tulsi leaves and ginger',
    },
    {
      id: 'p04',
      slug: 'neem-and-tulsi-herbal-soap',
      name: 'Neem and Tulsi Herbal Soap',
      category: 'skin-and-hair',
      healthConcern: 'Daily cleansing for clear skin',
      shortDescription:
        'A gentle handcrafted cleansing bar with Neem and Tulsi for fresh, everyday skin care.',
      detailedDescription:
        'Our Neem and Tulsi Herbal Soap is a handcrafted cleansing bar designed for daily use. Neem and Tulsi are two of Ayurveda’s most cherished skin botanicals, traditionally chosen to help keep skin feeling clean, fresh and balanced. Free from harsh synthetic detergents, it lathers gently and rinses clean without leaving skin tight.',
      keyBenefits: [
        'Gentle daily cleansing without harsh detergents',
        'Neem and Tulsi traditionally used to help keep skin clear',
        'Helps maintain fresh, balanced everyday skin',
        'Handcrafted in small batches',
      ],
      ingredients: [
        'Neem (Azadirachta indica) extract',
        'Tulsi (Holy Basil)',
        'Coconut oil base',
        'Vegetable glycerin',
      ],
      usage: 'Work into a lather with water, apply to skin, then rinse. For external use only.',
      precautions: 'Avoid contact with eyes. Discontinue use if irritation occurs.',
      price: 149,
      packSize: '100 g bar',
      availability: 'in-stock',
      featured: false,
      image: images.neemSoap,
      imageAlt: 'Handcrafted neem and tulsi herbal soap bar with fresh leaves',
    },
    {
      id: 'p05',
      slug: 'kumkumadi-facial-oil',
      name: 'Kumkumadi Facial Oil',
      category: 'skin-and-hair',
      healthConcern: 'Natural facial radiance',
      shortDescription:
        'A precious saffron-infused facial oil traditionally used to help maintain a healthy glow.',
      detailedDescription:
        'Kumkumadi is a celebrated Ayurvedic facial oil, traditionally prepared with saffron and a blend of nourishing botanicals. A few drops, gently massaged in at night, are traditionally used to help maintain soft, supple skin and a natural, healthy-looking radiance. A little goes a long way in this richly aromatic, lightweight oil.',
      keyBenefits: [
        'Traditionally used to support a natural, healthy-looking glow',
        'Helps maintain soft, nourished, supple skin',
        'Lightweight oil that absorbs comfortably',
        'Saffron-infused, classically inspired formulation',
      ],
      ingredients: [
        'Saffron (Crocus sativus)',
        'Sandalwood oil',
        'Sesame oil base',
        'Manjistha',
        'Lotus extract',
      ],
      usage:
        'At night, massage 3–4 drops onto cleansed skin in gentle upward strokes. For external use only.',
      precautions: 'Patch-test before first use. Avoid the eye area. Discontinue if irritation occurs.',
      price: 799,
      packSize: '15 ml',
      availability: 'made-to-order',
      featured: true,
      image: images.kumkumadi,
      imageAlt: 'Small glass dropper bottle of golden kumkumadi facial oil with saffron',
    },
    {
      id: 'p06',
      slug: 'brahmi-herbal-hair-oil',
      name: 'Brahmi Herbal Hair Oil',
      category: 'skin-and-hair',
      healthConcern: 'Scalp nourishment & strong hair',
      shortDescription:
        'A cooling Brahmi and Amla hair oil traditionally used to nourish the scalp and roots.',
      detailedDescription:
        'This Brahmi Herbal Hair Oil blends Brahmi, Amla and Bhringraj in a light coconut-sesame base. Traditionally used in a relaxing scalp massage, it is chosen to help nourish the roots, condition the hair and support a calm, cool scalp. Its grounding aroma also makes it a soothing part of an evening wind-down ritual.',
      keyBenefits: [
        'Traditionally used to nourish the scalp and hair roots',
        'Helps maintain soft, conditioned, manageable hair',
        'Cooling herbs that feel calming during a scalp massage',
        'Light, non-sticky herbal base',
      ],
      ingredients: [
        'Brahmi (Bacopa monnieri)',
        'Amla (Indian Gooseberry)',
        'Bhringraj',
        'Coconut & sesame oil base',
      ],
      usage:
        'Massage gently into the scalp and hair. Leave for 30–60 minutes (or overnight) before washing. External use only.',
      precautions: 'For external use only. Avoid if allergic to any listed ingredient.',
      price: 329,
      packSize: '200 ml',
      availability: 'in-stock',
      featured: false,
      image: images.brahmiOil,
      imageAlt: 'Bottle of brahmi herbal hair oil with fresh green herbs',
    },
    {
      id: 'p07',
      slug: 'joint-comfort-massage-oil',
      name: 'Joint Comfort Massage Oil',
      category: 'joint-and-muscle-care',
      healthConcern: 'Everyday joint & muscle comfort',
      shortDescription:
        'A warming herbal massage oil traditionally used to soothe everyday muscle stiffness.',
      detailedDescription:
        'Joint Comfort Massage Oil is a warming Ayurvedic blend with Mahanarayan-inspired herbs, designed for a comforting self-massage (abhyanga). It is traditionally used to soothe everyday stiffness and to support relaxed, comfortable movement after activity or a long day. The oil is absorbed well and leaves a gentle, herbal warmth.',
      keyBenefits: [
        'Traditionally used to soothe everyday muscle and joint stiffness',
        'Warming herbs that feel comforting during massage',
        'Helps support relaxed, comfortable movement',
        'Ideal for a calming self-massage routine',
      ],
      ingredients: [
        'Sesame oil base',
        'Nirgundi',
        'Dashamoola herbs',
        'Eucalyptus oil',
        'Camphor',
      ],
      usage:
        'Warm slightly and massage gently onto the affected area until absorbed. Use up to twice daily. External use only.',
      precautions:
        'For external use only. Do not apply to broken skin. Keep away from eyes. Discontinue if irritation occurs.',
      price: 399,
      packSize: '100 ml',
      availability: 'in-stock',
      featured: true,
      image: images.jointOil,
      imageAlt: 'Bottle of warming herbal joint massage oil with botanical ingredients',
    },
    {
      id: 'p08',
      slug: 'digestive-herbal-tea',
      name: 'Digestive Herbal Tea',
      category: 'digestion',
      healthConcern: 'Comfortable digestion after meals',
      shortDescription:
        'A soothing caffeine-free blend of fennel, cumin and ginger to enjoy after meals.',
      detailedDescription:
        'This Digestive Herbal Tea is a fragrant, caffeine-free infusion of fennel, cumin, coriander and ginger — a classic “CCF”-inspired blend enjoyed across Indian households. Sipped warm after meals, it is traditionally used to help maintain comfortable digestion and to settle a heavy feeling, while offering a calming, aromatic moment in the day.',
      keyBenefits: [
        'Traditionally used to support comfortable digestion after meals',
        'Helps settle an occasional heavy or bloated feeling',
        'Naturally caffeine-free and warming',
        'Aromatic, soothing daily ritual',
      ],
      ingredients: [
        'Fennel seeds',
        'Cumin seeds',
        'Coriander seeds',
        'Dried ginger',
        'Ajwain',
      ],
      usage:
        'Steep 1 teaspoon in hot water for 4–5 minutes, strain and sip warm — ideally after meals.',
      precautions: 'Generally well tolerated. Consult a professional if pregnant or on medication.',
      price: 249,
      packSize: '100 g',
      availability: 'in-stock',
      featured: false,
      image: images.herbalTea,
      imageAlt: 'Cup of herbal digestive tea with loose fennel and spices',
    },
    {
      id: 'p09',
      slug: 'turmeric-curcumin-capsules',
      name: 'Turmeric Curcumin Capsules',
      category: 'immunity',
      healthConcern: 'Antioxidant & immune support',
      shortDescription:
        'Turmeric capsules with black pepper, traditionally used to support overall wellness.',
      detailedDescription:
        'Turmeric has been treasured in Ayurveda for centuries. Our Turmeric Curcumin Capsules pair quality turmeric extract with a touch of black pepper, a traditional pairing used to complement turmeric’s natural properties. It is a convenient way to bring this golden herb’s antioxidant-rich support into a daily wellness routine.',
      keyBenefits: [
        'Rich in naturally occurring antioxidant compounds',
        'Traditionally used to support general wellness and immunity',
        'Paired with black pepper in the classical way',
        'Convenient daily capsule form',
      ],
      ingredients: [
        'Turmeric (Curcuma longa) extract',
        'Black pepper (Piperine) extract',
        'Vegetarian capsule shell',
      ],
      usage: 'Take 1 capsule once or twice daily after meals with water, or as directed.',
      precautions:
        'Consult a professional if you take blood-thinning medication or before surgery. Avoid high doses during pregnancy.',
      price: 449,
      packSize: '60 capsules',
      availability: 'in-stock',
      featured: false,
      image: images.turmericCaps,
      imageAlt: 'Turmeric curcumin capsules beside fresh turmeric root and powder',
    },
    {
      id: 'p10',
      slug: 'aloe-vera-skin-gel',
      name: 'Aloe Vera Skin Gel',
      category: 'skin-and-hair',
      healthConcern: 'Soothing daily hydration',
      shortDescription:
        'A lightweight, multi-purpose aloe gel to help soothe and hydrate everyday skin.',
      detailedDescription:
        'Our Aloe Vera Skin Gel is a cooling, lightweight gel made from quality aloe, valued in Ayurveda as “Ghritkumari”. It absorbs quickly without stickiness and is traditionally used to help soothe and hydrate skin after sun exposure, shaving or daily care. A versatile staple for the whole family’s skin-care shelf.',
      keyBenefits: [
        'Traditionally used to help soothe and cool the skin',
        'Helps maintain light, comfortable daily hydration',
        'Non-sticky, fast-absorbing gel texture',
        'Multi-purpose for face, body and after-sun care',
      ],
      ingredients: [
        'Aloe vera (Aloe barbadensis) gel',
        'Vegetable glycerin',
        'Natural preservative blend',
      ],
      usage: 'Apply a thin layer to clean skin as needed. For external use only.',
      precautions: 'Patch-test before first use. Avoid the eye area. Discontinue if irritation occurs.',
      price: 199,
      packSize: '150 ml',
      availability: 'in-stock',
      featured: false,
      image: images.aloeGel,
      imageAlt: 'Jar of clear aloe vera skin gel with a fresh aloe leaf',
    },
  ],

  // ----- Articles (4) -------------------------------------------------------
  // DEMO: Educational wellness content for general awareness only. Verify with
  // the client and a qualified professional before publishing.
  articles: [
    {
      id: 'a01',
      slug: 'supporting-wellness-during-seasonal-changes',
      title: 'Supporting Your Wellness Through Seasonal Changes',
      category: 'Seasonal Wellness',
      summary:
        'As seasons shift, small, consistent Ayurvedic habits can help you feel steady and well. Here is a gentle, practical guide to easing through the transition.',
      coverImage: images.articleSeasonal,
      coverImageAlt: 'A warm cup of herbal tea beside autumn leaves and herbs',
      author: 'The SriLatha Gayathri Wellness Team',
      publishedDate: '2026-05-20',
      readingTimeMinutes: 5,
      relatedCategories: ['immunity', 'digestion'],
      content: [
        {
          type: 'paragraph',
          text: 'In Ayurveda, the changing of seasons — known as Ritu Sandhi — is seen as a sensitive window for the body. As the weather, daylight and our routines shift, our bodies work to adjust too. A few thoughtful habits during this time can help you feel grounded and comfortable.',
        },
        { type: 'heading', text: 'Keep your routine warm and regular' },
        {
          type: 'paragraph',
          text: 'Favour freshly cooked, warm meals and warm water through transitional weeks. Regular meal and sleep times give the body a steady rhythm to rely on while the outside world changes.',
        },
        { type: 'heading', text: 'Lean on familiar supportive herbs' },
        {
          type: 'paragraph',
          text: 'Warming kitchen botanicals like Tulsi, ginger and black pepper have traditionally been enjoyed during seasonal shifts. A simple cup of herbal tea can be both comforting and grounding.',
        },
        {
          type: 'list',
          items: [
            'Start the day with warm water, perhaps with a slice of ginger.',
            'Enjoy a Tulsi-based herbal drink in the evening.',
            'Avoid skipping meals, which can leave you feeling unsettled.',
            'Get gentle daily movement, such as a walk or light yoga.',
          ],
        },
        {
          type: 'takeaway',
          title: 'Key takeaways',
          items: [
            'Seasonal transitions are a natural time to be a little gentler with yourself.',
            'Warm, regular meals and sleep create steadying rhythm.',
            'Traditional warming herbs can be a comforting daily ritual.',
          ],
        },
      ],
    },
    {
      id: 'a02',
      slug: 'simple-ayurvedic-habits-for-digestion',
      title: 'Simple Ayurvedic Habits for Everyday Digestion',
      category: 'Digestion',
      summary:
        'Good digestion is at the heart of Ayurvedic wellness. These easy, time-tested habits can help you feel lighter and more comfortable after meals.',
      coverImage: images.articleDigestion,
      coverImageAlt: 'Fennel, cumin and spices used in digestive herbal blends',
      author: 'The SriLatha Gayathri Wellness Team',
      publishedDate: '2026-04-28',
      readingTimeMinutes: 4,
      relatedCategories: ['digestion'],
      content: [
        {
          type: 'paragraph',
          text: 'Ayurveda places remarkable importance on “Agni”, often described as our digestive fire. When digestion feels comfortable and regular, we tend to feel more energetic and at ease. The good news is that supporting it can be wonderfully simple.',
        },
        { type: 'heading', text: 'Eat warm, eat mindfully' },
        {
          type: 'paragraph',
          text: 'Where possible, favour warm, freshly prepared meals and eat without distractions. Chewing well and sitting down to eat gives your body the calm, focused environment it prefers for digestion.',
        },
        { type: 'heading', text: 'Befriend after-meal rituals' },
        {
          type: 'list',
          items: [
            'Sip warm water rather than very cold drinks with meals.',
            'Enjoy a cup of fennel-cumin-coriander tea after eating.',
            'Take a short, gentle walk instead of lying down immediately.',
            'Leave a little space between meals so you feel genuine hunger.',
          ],
        },
        {
          type: 'takeaway',
          title: 'Key takeaways',
          items: [
            'Warm, mindful meals are kind to your digestion.',
            'Simple after-meal habits make a noticeable difference.',
            'Traditional spice blends can be a pleasant daily ritual.',
          ],
        },
      ],
    },
    {
      id: 'a03',
      slug: 'traditional-herbs-for-skin-and-hair',
      title: 'Traditional Herbs Used in Skin and Hair Care',
      category: 'Skin & Hair',
      summary:
        'From Neem to Brahmi, Ayurveda offers a rich palette of botanicals for everyday skin and hair care. Here is a friendly introduction to a few favourites.',
      coverImage: images.articleSkin,
      coverImageAlt: 'Natural botanical oils and herbs used in skin and hair care',
      author: 'The SriLatha Gayathri Wellness Team',
      publishedDate: '2026-04-10',
      readingTimeMinutes: 5,
      relatedCategories: ['skin-and-hair'],
      content: [
        {
          type: 'paragraph',
          text: 'Long before modern cosmetics, households across India turned to herbs and oils for radiant skin and healthy hair. Many of these botanicals remain beloved today for their gentle, natural character.',
        },
        { type: 'heading', text: 'For the skin' },
        {
          type: 'paragraph',
          text: 'Neem and Tulsi are traditionally chosen to help keep skin feeling clean and clear, while saffron-rich Kumkumadi oil is cherished for supporting a natural glow. Cooling aloe is a versatile favourite for soothing, light hydration.',
        },
        { type: 'heading', text: 'For the hair' },
        {
          type: 'paragraph',
          text: 'Brahmi, Amla and Bhringraj have been used for generations in nourishing hair oils. A slow, relaxing scalp massage with a warm herbal oil is as much a moment of calm as it is a hair-care ritual.',
        },
        {
          type: 'list',
          items: [
            'Patch-test any new oil or product before regular use.',
            'Warm hair oil slightly for a more relaxing massage.',
            'Be consistent — natural routines reward patience.',
          ],
        },
        {
          type: 'takeaway',
          title: 'Key takeaways',
          items: [
            'Ayurveda offers gentle, time-honoured botanicals for skin and hair.',
            'Rituals like scalp massage support both hair and relaxation.',
            'Consistency matters more than intensity.',
          ],
        },
      ],
    },
    {
      id: 'a04',
      slug: 'creating-a-calming-evening-wellness-routine',
      title: 'Creating a Calming Evening Wellness Routine',
      category: 'Stress & Sleep',
      summary:
        'A peaceful evening sets the tone for restful sleep. Discover simple Ayurvedic-inspired habits to help you wind down and unwind.',
      coverImage: images.articleEvening,
      coverImageAlt: 'A calm, candle-lit evening setting for relaxation',
      author: 'The SriLatha Gayathri Wellness Team',
      publishedDate: '2026-03-22',
      readingTimeMinutes: 4,
      relatedCategories: ['stress-and-sleep'],
      content: [
        {
          type: 'paragraph',
          text: 'In Ayurveda, the evening is naturally a time to slow down. A consistent, calming wind-down routine signals to the body that the day is ending — gently inviting rest.',
        },
        { type: 'heading', text: 'Dim the pace, not just the lights' },
        {
          type: 'paragraph',
          text: 'An hour before bed, ease away from bright screens and stimulating activity. A warm drink, a few pages of a book, or quiet conversation help the mind settle.',
        },
        { type: 'heading', text: 'Soothing rituals to try' },
        {
          type: 'list',
          items: [
            'A gentle foot or scalp massage with a calming herbal oil.',
            'A warm, caffeine-free herbal drink.',
            'A few minutes of slow breathing or light stretching.',
            'Keeping a steady, regular bedtime.',
          ],
        },
        {
          type: 'takeaway',
          title: 'Key takeaways',
          items: [
            'A consistent wind-down routine supports restful evenings.',
            'Calming rituals like massage and warm drinks help you relax.',
            'Reducing screens and keeping a steady bedtime makes a difference.',
          ],
        },
      ],
    },
  ],

  // ----- Testimonials (5) ---------------------------------------------------
  // DEMO: Placeholder testimonials. Replace with genuine, consented customer
  // feedback before publishing. Do not use fabricated names or photos at launch.
  testimonials: [
    {
      id: 't01',
      name: 'Lakshmi R.',
      productUsed: 'Ashwagandha Wellness Capsules',
      quote:
        'The team took time to understand what I was looking for and explained everything clearly. I appreciate how transparent they are about ingredients.',
      rating: 5,
      location: 'Hyderabad',
    },
    {
      id: 't02',
      name: 'Venkat S.',
      productUsed: 'Digestive Herbal Tea',
      quote:
        'Ordering on WhatsApp was so simple. I asked a few questions, got patient answers, and my order was confirmed within minutes.',
      rating: 5,
      location: 'Secunderabad',
    },
    {
      id: 't03',
      name: 'Anjali M.',
      productUsed: 'Kumkumadi Facial Oil',
      quote:
        'I love that the products feel authentic and the guidance never feels pushy. It’s like having a knowledgeable friend in Ayurveda.',
      rating: 4,
      location: 'Hyderabad',
    },
    {
      id: 't04',
      name: 'Praveen K.',
      productUsed: 'Joint Comfort Massage Oil',
      quote:
        'Genuinely helpful service. They recommended exactly what suited my needs rather than upselling. Highly recommend visiting the store.',
      rating: 5,
      location: 'Kukatpally',
    },
    {
      id: 't05',
      name: 'Sridevi N.',
      productUsed: 'Herbal Immunity Syrup',
      quote:
        'A trustworthy little wellness store. The information on each product helped me choose confidently for my family.',
      rating: 5,
      location: 'Hyderabad',
    },
  ],

  // ----- Company values (4) -------------------------------------------------
  companyValues: [
    {
      title: 'Authenticity',
      description:
        'We honour traditional Ayurvedic knowledge and present it honestly, without exaggeration or hollow promises.',
      icon: 'Sprout',
    },
    {
      title: 'Transparency',
      description:
        'Clear ingredient lists, usage guidance and precautions for every product — so you always know what you are choosing.',
      icon: 'Eye',
    },
    {
      title: 'Quality First',
      description:
        'We would rather offer fewer products we trust than a large catalogue we cannot stand behind.',
      icon: 'BadgeCheck',
    },
    {
      title: 'Personal Care',
      description:
        'Warm, patient, knowledgeable guidance for every customer — whether you visit in person or message us.',
      icon: 'HeartHandshake',
    },
  ],

  // ----- Quality / sourcing standards (4) -----------------------------------
  qualityStandards: [
    {
      title: 'Thoughtful Selection',
      description:
        'Every product is reviewed for ingredient transparency and traditional authenticity before it reaches our shelves.',
      icon: 'ListChecks',
    },
    {
      title: 'Trusted Suppliers',
      description:
        'We favour suppliers who respect traditional preparation methods and share clear, honest information.',
      icon: 'Handshake',
    },
    {
      title: 'Clear Labelling',
      description:
        'Ingredients, usage and precautions are documented for each product so you can choose responsibly.',
      icon: 'FileText',
    },
    {
      title: 'Responsible Guidance',
      description:
        'We share wellness information for general awareness and always encourage professional advice where needed.',
      icon: 'ShieldCheck',
    },
  ],

  // ----- About-page process (4 steps) --------------------------------------
  process: [
    {
      title: 'Product & Ingredient Selection',
      description:
        'We begin by choosing products with transparent ingredients and authentic, traditional formulations.',
    },
    {
      title: 'Supplier & Source Verification',
      description:
        'We review suppliers for their preparation methods, consistency and willingness to share clear information.',
    },
    {
      title: 'Quality Review',
      description:
        'Each product is checked for clear labelling, packaging integrity and complete usage guidance.',
    },
    {
      title: 'Customer Guidance',
      description:
        'Finally, we help you choose what suits your needs with patient, knowledgeable, no-pressure advice.',
    },
  ],

  // ----- Why choose us (home) ----------------------------------------------
  whyChooseUs: [
    {
      title: 'Thoughtfully Selected Products',
      description: 'A curated range we genuinely trust, rather than an overwhelming catalogue.',
      icon: 'Sparkles',
    },
    {
      title: 'Transparent Ingredient Information',
      description: 'Clear details on ingredients, usage and precautions for every product.',
      icon: 'Eye',
    },
    {
      title: 'Traditional Wellness Approach',
      description: 'Time-honoured Ayurvedic knowledge, presented in a clear, modern way.',
      icon: 'Leaf',
    },
    {
      title: 'Personal Customer Assistance',
      description: 'Friendly, knowledgeable guidance over WhatsApp or in store.',
      icon: 'MessageCircle',
    },
  ],

  // ----- FAQs (5) -----------------------------------------------------------
  faqs: [
    {
      question: 'How do I place an order?',
      answer:
        'Browse our products, then tap the “Order on WhatsApp” button on any product. This opens a ready-to-send message with the product details. We’ll confirm availability and guide you through the rest.',
    },
    {
      question: 'Are your products genuine and safe?',
      answer:
        'We thoughtfully select products with transparent ingredient information and traditional formulations. As with any wellness product, we encourage you to read the usage and precautions, and to consult a healthcare professional if you have specific health concerns.',
    },
    {
      question: 'Do you deliver across Hyderabad?',
      answer:
        'Please message us on WhatsApp with your location and the products you are interested in. We’ll be glad to confirm current delivery options and timelines for your area.',
    },
    {
      question: 'Can you help me choose the right product?',
      answer:
        'Absolutely. Tell us what kind of wellness support you’re looking for — such as digestion, immunity or relaxation — and we’ll share suitable options with clear, honest guidance.',
    },
    {
      question: 'Do these products replace medical treatment?',
      answer:
        'No. Our products and information are intended for general wellness and awareness only, and are not a substitute for professional medical advice, diagnosis or treatment.',
    },
  ],

  disclaimers: {
    health:
      'Product and wellness information is provided for general awareness and is not a substitute for professional medical advice. Individuals who are pregnant, nursing, taking medication, or managing a medical condition should consult a qualified healthcare professional before using any wellness product.',
    demoContent:
      'Demonstration content: product details, prices, articles and testimonials shown here are placeholders created for design purposes and must be reviewed and approved by the client before publication.',
  },

  seo: {
    defaultTitle: 'SriLatha Gayathri Ayurvedic — Natural Wellness Products in Hyderabad',
    titleTemplate: '%s · SriLatha Gayathri Ayurvedic',
    defaultDescription:
      'SriLatha Gayathri Ayurvedic offers thoughtfully selected herbal and Ayurvedic wellness products in Hyderabad. Explore products, read health tips, and order easily on WhatsApp.',
    siteUrl: 'https://srilathagayathriayurvedic.in',
    ogImage: '/og-image.svg',
    twitterHandle: '',
    locale: 'en_IN',
  },

  // Developer credit is OFF by default; enable only with client approval.
  developerCredit: {
    enabled: false,
    name: 'Your Studio Name',
    url: 'https://example.com',
  },
}

export default siteData
