/**
 * THE GREEN CAKES — CENTRALIZED BRAND, CATALOGUE, REVIEWS & CONFIG DATA
 * ---------------------------------------------------------------------
 * Edit this single file to update prices, products, flavours, photos,
 * business timings, WhatsApp number, or customer reviews without
 * redesigning any page.
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  TGC.BRAND = {
    name: 'The Green Cakes',
    shortName: 'TGC',
    tagline: '100% Eggless. 100% Pure. 100% Made With Love.',
    uspBadge: '100% Eggless Cloud Bakery',
    foundedYear: 2023,
    city: 'Kanpur, Uttar Pradesh',
    address: '29/46 Sirki Mohal, near Kamla Tower, Kanpur',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=29%2F46+Sirki+Mohal+near+Kamla+Tower+Kanpur',
    phoneDisplay: '9555166115',
    phoneIntl: '+91 95551 66115',
    whatsappNumber: '919555166115',
    instagramHandle: '@thegreencakes',
    instagramUrl: 'https://www.instagram.com/thegreencakes/',
    // EDITABLE PLACEHOLDER: Replace with your official bakery email if desired
    emailPlaceholder: 'hello@thegreencakes.in',
    emailIsPlaceholder: true,
    // EDITABLE PLACEHOLDER: Update opening and closing hours (24-hour IST)
    hours: {
      openHour: 10,
      openMinute: 0,
      closeHour: 20,
      closeMinute: 0,
      display: '10:00 AM – 8:00 PM IST (Daily, Made to Order)',
      isPlaceholder: true
    },
    logo: 'assets/images/logo.jpeg',
    founders: [
      {
        name: 'Ritu Tiwari',
        role: 'Founder & Head Baker',
        bio: 'The Green Cakes is entirely Mumma’s craft — Mrs. Ritu Tiwari. Everyone already loved the taste of her hands; we just needed to share it beyond home.'
      },
      {
        name: 'Ananya Tiwari',
        role: 'Co-Founder & Manager',
        bio: 'Handles Instagram, customer conversations, order coordination, and every pickup & delivery with warmth — turning a mother-daughter passion into Kanpur’s favourite eggless cloud bakery.'
      }
    ]
  };

  /**
   * All official flavours offered across the bakery.
   * Bento Cakes let customers choose from all available flavours.
   */
  TGC.FLAVOURS = [
    'Chocolate',
    'Chocolate Truffle',
    'Pineapple',
    'Blueberry',
    'Strawberry',
    'Butterscotch',
    'Black Forest'
  ];

  /**
   * CENTRAL PRODUCT CATALOGUE — SOURCE OF TRUTH FOR ALL PRICES
   * Exact prices provided by The Green Cakes. All items are 100% Eggless.
   */
  TGC.PRODUCTS = [
    {
      id: 'bento-cake',
      name: 'Bento Cake',
      category: 'bento',
      categoryLabel: 'Bento Collection',
      size: 'All flavours',
      price: 250,
      eggless: true,
      bestseller: true,
      hasFlavourSelector: true,
      flavours: TGC.FLAVOURS.slice(),
      defaultFlavour: 'Chocolate',
      availability: 'Freshly baked to order',
      shortNote: 'Our signature lunchbox-sized sweet surprise in your choice of flavour.',
      description:
        'A charming, personal-sized 100% eggless cake tucked inside our keepsake bento box. Ideal for birthdays, little apologies, inside jokes, and spontaneous "ohh shit" celebrations — available in all seven bakery flavours.',
      ingredients: [
        '100% Eggless vanilla or cocoa sponge (refined wheat flour, sugar, milk solids, vegetable oil, baking powder)',
        'Freshly whipped cream frosting',
        'Flavour filling of your choice (Chocolate, Chocolate Truffle, Pineapple, Blueberry, Strawberry, Butterscotch, or Black Forest)'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian. Kitchen handles nuts.',
      sticker: 'Bestseller',
      accentColor: 'rose',
      image: 'assets/images/Gemini_Generated_Image_7wlmk07wlmk07wlm.png',
      gallery: [
        'assets/images/Gemini_Generated_Image_7wlmk07wlmk07wlm.png',
        'assets/images/IMG_20260820_000127.png',
        'assets/images/IMG-20261204-WA0031.jpg',
        'assets/images/IMG-20261206-WA0009.jpg',
        'assets/images/IMG_20261029_144238.png',
        'assets/images/IMG_20260610_095009.png',
        'assets/images/IMG-20260510-WA0070.jpg',
        'assets/images/IMG-20260126-WA0056(1).jpg',
        'assets/images/IMG-20260901-WA0038.jpg'
      ],
      journalStory:
        'Born for intimate Kanpur celebrations — from hostel midnight surprises to best-friend inside jokes, piped by hand in our cloud kitchen.'
    },
    {
      id: 'chocolate-cake',
      name: 'Chocolate Cake',
      category: 'chocolate',
      categoryLabel: 'Chocolate Bar',
      size: '½ kg',
      price: 400,
      eggless: true,
      bestseller: true,
      hasFlavourSelector: false,
      flavours: ['Classic Eggless Chocolate'],
      defaultFlavour: 'Classic Eggless Chocolate',
      availability: 'Freshly baked to order',
      shortNote: 'Soft, moist cocoa sponge layered with light, dreamy chocolate cream.',
      description:
        'Our crowd-pleasing ½ kg 100% eggless chocolate cake — tender cocoa sponge baked fresh after you order, layered with silky chocolate whipped cream that never feels heavy.',
      ingredients: [
        'Refined wheat flour, rich cocoa powder, sugar, milk, butter/vegetable oil, baking powder & baking soda',
        'Whipped chocolate cream frosting',
        'Pure vegetarian / 100% eggless formulation'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian. May contain traces of nuts.',
      sticker: 'Crowd Favourite',
      accentColor: 'cocoa',
      image: 'assets/images/IMG_20260930_220956.png',
      gallery: [
        'assets/images/IMG_20260930_220956.png',
        'assets/images/IMG_20260629_194807.png'
      ],
      journalStory:
        'Mrs. Ritu Tiwari’s signature home-style cocoa sponge — the recipe that convinced sceptical egg-cake lovers on the very first bite.'
    },
    {
      id: 'chocolate-truffle-cake',
      name: 'Chocolate Truffle Cake',
      category: 'chocolate',
      categoryLabel: 'Chocolate Bar',
      size: '½ kg',
      price: 550,
      eggless: true,
      bestseller: true,
      hasFlavourSelector: false,
      flavours: ['Dark & Rich Chocolate Ganache'],
      defaultFlavour: 'Dark & Rich Chocolate Ganache',
      availability: 'Freshly baked to order',
      shortNote: 'Decadent cocoa sponge cloaked in glossy, hand-whisked chocolate ganache.',
      description:
        'Indulgent, velvet-smooth ½ kg 100% eggless Chocolate Truffle Cake finished with rich chocolate ganache, delicate chocolate shavings, and pure cocoa warmth.',
      ingredients: [
        'Moist eggless dark cocoa sponge (refined wheat flour, cocoa, milk, sugar, vegetable oil)',
        'Rich melted chocolate & fresh cream truffle ganache',
        'Handcrafted chocolate curls & shavings'
      ],
      allergens: 'Contains Wheat (Gluten), Dairy & Soy lecithin (chocolate). 100% Eggless / Pure Vegetarian.',
      sticker: 'Signature Rich',
      accentColor: 'cocoa',
      image: 'assets/images/IMG_20260629_194807.png',
      gallery: [
        'assets/images/IMG_20260629_194807.png',
        'assets/images/IMG_20260930_220956.png'
      ],
      journalStory:
        'Slow-emulsified ganache poured warm over chilled sponge for that unmistakable mirror sheen without a single egg.'
    },
    {
      id: 'pineapple-cake',
      name: 'Pineapple Cake',
      category: 'classic',
      categoryLabel: 'Classic & Fruit',
      size: '½ kg',
      price: 350,
      eggless: true,
      bestseller: false,
      hasFlavourSelector: false,
      flavours: ['Sunlit Pineapple'],
      defaultFlavour: 'Sunlit Pineapple',
      availability: 'Freshly baked to order',
      shortNote: 'Fluffy vanilla sponge layered with bright pineapple compote and cloud cream.',
      description:
        'A timeless nostalgic ½ kg 100% eggless Pineapple Cake — feather-light vanilla sponge soaked in gentle pineapple syrup and finished with airy cream.',
      ingredients: [
        'Eggless vanilla sponge (refined wheat flour, sugar, milk, vegetable oil, vanilla essence)',
        'Sweet pineapple fruit compote & syrup',
        'Lightly sweetened whipped dairy cream'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian.',
      sticker: 'Classic Joy',
      accentColor: 'butter',
      image: 'assets/images/IMG_20261201_214935.png',
      gallery: [
        'assets/images/IMG_20261201_214935.png',
        'assets/images/IMG-20261124-WA0032.jpg'
      ],
      journalStory:
        'Bright, sunny, and never overly sweet — baked fresh so the sponge stays pillowy from first slice to last crumb.'
    },
    {
      id: 'blueberry-cake',
      name: 'Blueberry Cake',
      category: 'fruit',
      categoryLabel: 'Classic & Fruit',
      size: '½ kg',
      price: 350,
      eggless: true,
      bestseller: false,
      hasFlavourSelector: false,
      flavours: ['Tangy-Sweet Blueberry'],
      defaultFlavour: 'Tangy-Sweet Blueberry',
      availability: 'Freshly baked to order',
      shortNote: 'Velvety vanilla layers swirled with lush blueberry fruit preserve.',
      description:
        'A berry-kissed ½ kg 100% eggless Blueberry Cake pairing soft vanilla sponge with jewel-toned blueberry compote and delicate cream.',
      ingredients: [
        'Eggless vanilla sponge (refined wheat flour, sugar, milk, vegetable oil)',
        'Blueberry fruit filling & compote',
        'Smooth whipped cream frosting'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian.',
      sticker: 'Berry Pick',
      accentColor: 'lavender',
      image: 'assets/images/IMG-20260506-WA0004.jpg',
      gallery: [
        'assets/images/IMG-20260506-WA0004.jpg',
        'assets/images/IMG_20260817_194724.png'
      ],
      journalStory:
        'Gentle tartness meets cloud-soft cream — a favourite for pastel floral aesthetics and afternoon tea.'
    },
    {
      id: 'strawberry-cake',
      name: 'Strawberry Cake',
      category: 'fruit',
      categoryLabel: 'Classic & Fruit',
      size: '½ kg',
      price: 350,
      eggless: true,
      bestseller: false,
      hasFlavourSelector: false,
      flavours: ['Blush Strawberry'],
      defaultFlavour: 'Blush Strawberry',
      availability: 'Freshly baked to order',
      shortNote: 'Blush-pink cream and fruity strawberry layers in a tender eggless sponge.',
      description:
        'Playful, fragrant ½ kg 100% eggless Strawberry Cake layered with sweet strawberry crush and velvety pink cream.',
      ingredients: [
        'Eggless vanilla sponge (refined wheat flour, sugar, milk, vegetable oil)',
        'Strawberry crush & berry essence',
        'Blush-tinted whipped cream frosting'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian.',
      sticker: 'Sweet Blush',
      accentColor: 'rose',
      image: 'assets/images/IMG_20260823_162759.png',
      gallery: [
        'assets/images/IMG_20260823_162759.png',
        'assets/images/IMG_20261029_144238.png'
      ],
      journalStory:
        'Inspired by sunny pink patisserie boxes and celebratory ribbons — pure berry sweetness without a trace of egg.'
    },
    {
      id: 'butterscotch-cake',
      name: 'Butterscotch Cake',
      category: 'classic',
      categoryLabel: 'Classic & Fruit',
      size: '½ kg',
      price: 350,
      eggless: true,
      bestseller: true,
      hasFlavourSelector: false,
      flavours: ['Caramel Butterscotch Crunch'],
      defaultFlavour: 'Caramel Butterscotch Crunch',
      availability: 'Freshly baked to order',
      shortNote: 'Caramelised praline crunch tucked inside golden butterscotch cream layers.',
      description:
        'A warm, comforting ½ kg 100% eggless Butterscotch Cake filled with golden caramel butterscotch sauce and crisp nutty-caramel praline bits.',
      ingredients: [
        'Eggless vanilla-caramel sponge (refined wheat flour, sugar, milk, vegetable oil)',
        'House-style butterscotch caramel sauce & crisp praline crunch',
        'Caramel-kissed whipped cream'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. Praline crunch may contain or be prepared near nuts. 100% Eggless.',
      sticker: 'Golden Crunch',
      accentColor: 'butter',
      image: 'assets/images/IMG-20261124-WA0032.jpg',
      gallery: [
        'assets/images/IMG-20261124-WA0032.jpg',
        'assets/images/IMG_20261201_214935.png'
      ],
      journalStory:
        'Golden sugar crackle folded between soft sponge layers for that unmistakable crunch in every forkful.'
    },
    {
      id: 'black-forest-cake',
      name: 'Black Forest Cake',
      category: 'chocolate',
      categoryLabel: 'Chocolate Bar',
      size: '½ kg',
      price: 350,
      eggless: true,
      bestseller: false,
      hasFlavourSelector: false,
      flavours: ['Classic Cherry & Chocolate'],
      defaultFlavour: 'Classic Cherry & Chocolate',
      availability: 'Freshly baked to order',
      shortNote: 'Chocolate sponge, snow-white whipped cream, cherry compote & dark curls.',
      description:
        'The beloved evergreen ½ kg 100% eggless Black Forest Cake — airy cocoa layers brushed with cherry syrup, fresh whipped cream, cherries, and dark chocolate flakes.',
      ingredients: [
        'Eggless chocolate sponge (refined wheat flour, cocoa, sugar, milk, vegetable oil)',
        'Snow-white whipped cream & sweet cherry filling',
        'Grated dark chocolate curls'
      ],
      allergens: 'Contains Wheat (Gluten) & Dairy. 100% Eggless / Pure Vegetarian.',
      sticker: 'Evergreen',
      accentColor: 'pistachio',
      image: 'assets/images/IMG_20260727_161122.png',
      gallery: [
        'assets/images/IMG_20260727_161122.png',
        'assets/images/IMG_20260629_194807.png'
      ],
      journalStory:
        'Cherry-bright and cloud-light — proof that classic bakery nostalgia tastes even purer when baked 100% eggless.'
    }
  ];

  /**
   * Real photographs of bespoke & custom creations baked by The Green Cakes.
   * Shown in showcases and linked directly to the Custom Cake Studio.
   * (No invented pricing — quotes are confirmed personally by The Green Cakes team.)
   */
  TGC.CUSTOM_SHOWCASE = [
    {
      id: 'starry-night',
      title: 'Van Gogh Starry Night & Sunflowers',
      style: 'Palette-Knife Hand-Painted Art',
      note: 'Custom buttercream artwork inspired by Van Gogh’s Starry Night.',
      image: 'assets/images/IMG_20261001_120448.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Hand-Painted / Artistic Palette Knife'
    },
    {
      id: 'peacock-flute-gold',
      title: 'Peacock Feather & Flute Gold-Leaf Cake',
      style: 'Festive Signature Creation',
      note: 'Ivory buttercream dressed with delicate edible gold leaf, pearls, miniature flute & peacock feather.',
      image: 'assets/images/image_928d7daf.jpg',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Fresh Roses & Gold Leaf'
    },
    {
      id: 'mango-bliss-summer',
      title: 'Fresh Mango Bliss Square Cake',
      style: 'Seasonal Summer Delight',
      note: 'Square 100% eggless cream cake crowned with juicy fresh mango cubes and whipped rosettes.',
      image: 'assets/images/IMG_20260624_161218.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Floral Wreath'
    },
    {
      id: 'sky-blue-two-tier',
      title: 'Sky-Blue & Ivory Two-Tier Pearl Cake',
      style: 'Offset Two-Tier Celebration',
      note: 'Sculptural offset two-tier cake studded with crisp sugar pearls, spheres & botanical blossoms.',
      image: 'assets/images/Gemini_Generated_Image_m1j6bfm1j6bfm1j6.png',
      suggestedType: 'Two-Tier Celebration',
      suggestedDecoration: 'Floral Wreath'
    },
    {
      id: 'dusty-rose-20s',
      title: 'Dusty-Rose Palette Floral Cake',
      style: 'Minimalist Botanical Piping',
      note: 'Creamy white tier with dusty-rose palette-knife petals, gold pearls & dainty script.',
      image: 'assets/images/IMG_20260721_143718.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Hand-Painted / Artistic Palette Knife'
    },
    {
      id: 'sunny-lion-cub',
      title: 'Sunny Lion Cub Birthday Cake',
      style: 'Themed Kids & Milestone Cake',
      note: 'Butter-yellow eggless cake framed with piped terracotta lion-mane petals and adorable features.',
      image: 'assets/images/IMG_20260811_192507.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Theme / Meme Cake'
    },
    {
      id: 'happy-bday-my-love-bento',
      title: 'Happy Birthday My Love Bento',
      style: 'Romantic Heart Bento',
      note: 'Soft ivory bento cake dotted with crimson hearts and delicate hand-piped script.',
      image: 'assets/images/IMG_20260820_000127.png',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'vintage-oval-bouquet',
      title: 'Vintage Rose Bouquet Oval Cake',
      style: 'Lambeth Piping & Rose Bouquet',
      note: 'Oval vintage cream cake adorned with hand-piped pink rose bouquet.',
      image: 'assets/images/IMG_20261201_214935.png',
      suggestedType: 'Heart or Oval Vintage',
      suggestedDecoration: 'Vintage Lambeth Piping'
    },
    {
      id: 'two-tier-drip',
      title: 'Two-Tier Gold Leaf & Oreo Drip',
      style: 'Two-Tier Celebration Cake',
      note: 'Two-tier ivory buttercream finished with gold leaf and Oreo chocolate drip.',
      image: 'assets/images/IMG_20260930_220956.png',
      suggestedType: 'Two-Tier Celebration',
      suggestedDecoration: 'Fresh Roses & Gold Leaf'
    },
    {
      id: 'flork-mumma',
      title: 'Flork "MUM-MA" Meme Bento',
      style: 'Custom Bento Illustration',
      note: 'Playful hand-piped Flork meme bento cake in our keepsake clamshell.',
      image: 'assets/images/IMG-20260510-WA0070.jpg',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'crimson-bento',
      title: 'Someone I Love Was Born Today',
      style: 'Crimson Velvet Bento',
      note: 'Deep red cream finish with piped cream hearts.',
      image: 'assets/images/IMG-20261206-WA0009.jpg',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'spiderman-20',
      title: 'Spider-Man Web Celebration Cake',
      style: 'Themed Character Piping',
      note: 'Bold black & crimson hand-piped web work.',
      image: 'assets/images/IMG-20261202-WA0064.jpg',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Theme / Meme Cake'
    },
    {
      id: 'teal-rosette',
      title: 'Teal & Gold Pearl Rosette Wreath',
      style: 'Botanical Buttercream Wreath',
      note: 'Two-tone teal rosettes with edible gold pearls.',
      image: 'assets/images/IMG_20260817_194724.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Floral Wreath'
    },
    {
      id: 'aunty-safai',
      title: '"Safai Karo Jake" Meme Bento',
      style: 'Topper & Script Bento',
      note: 'Playful bespoke bento with custom printed topper.',
      image: 'assets/images/IMG-20260901-WA0038.jpg',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Theme / Meme Cake'
    },
    {
      id: 'butterfly-blush',
      title: 'Blush Butterfly Textured Cake',
      style: 'Petal Swirl & Butterflies',
      note: 'Dusty-pink palette petals with delicate butterflies.',
      image: 'assets/images/IMG_20260823_162759.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Floral Wreath'
    },
    {
      id: 'cupcake-tub-box',
      title: 'Ribbon-Tied Dessert Tub Gift Box',
      style: 'Custom Party Box',
      note: 'Five assorted eggless tiny cupcake & dessert tubs tied with satin pink bows.',
      image: 'assets/images/Cupcake.jpeg',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'lavender-party-flork',
      title: 'Lavender Party-Hat Flork Bento',
      style: 'Custom Meme Bento',
      note: 'Pastel lavender bento cake with party-hat Flork character & piped script.',
      image: 'assets/images/IMG-20260126-WA0056(1).jpg',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'lavender-daisy-palette',
      title: 'Violet Palette-Knife Daisy Cake',
      style: 'Botanical Palette Art',
      note: 'Crisp white frosting accented with violet palette-knife blossoms and edible gold leaf.',
      image: 'assets/images/IMG-20260506-WA0004.jpg',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Hand-Painted / Artistic Palette Knife'
    },
    {
      id: 'babys-breath-pearls',
      title: 'Ivory Ribbed Baby’s Breath Cake',
      style: 'Minimalist Floral Tier',
      note: 'Textured ivory buttercream crowned with delicate baby’s breath & gold pearls.',
      image: 'assets/images/IMG-20261124-WA0032.jpg',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Floral Wreath'
    },
    {
      id: 'white-heart-bento',
      title: 'Ruffled Heart-Piped Bento',
      style: 'Minimalist Bento',
      note: 'Snow-white bento cake with ruffled shell piping and tiny crimson hearts.',
      image: 'assets/images/IMG-20261204-WA0031.jpg',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'puzzle-ily-bento',
      title: 'Puzzle-Piece "ILY" Bento Cake',
      style: 'Romantic Doodle Bento',
      note: 'Adorable interlocking puzzle characters beneath a glossy red piped heart.',
      image: 'assets/images/IMG_20260610_095009.png',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Minimalist Bento Doodle'
    },
    {
      id: 'mirror-truffle-curls',
      title: 'Mirror-Glaze Chocolate Curl Cake',
      style: 'Artisanal Chocolate',
      note: 'Glossy dark ganache finished with hand-tempered chocolate ribbons and shavings.',
      image: 'assets/images/IMG_20260629_194807.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Fresh Roses & Gold Leaf'
    },
    {
      id: 'red-roses-love-notes',
      title: 'Red Roses & Love-Notes Tier',
      style: 'Romantic Celebration Cake',
      note: 'Fresh crimson roses, gold acrylic topper, and sweet chocolate-lettered plaques.',
      image: 'assets/images/IMG_20260727_161122.png',
      suggestedType: 'Classic Round Celebration',
      suggestedDecoration: 'Fresh Roses & Gold Leaf'
    },
    {
      id: 'pink-rosette-bento',
      title: 'Raspberry Rosette Wreath Bento',
      style: 'Floral Piped Bento',
      note: 'Swirled pink & deep raspberry buttercream rosettes dusted with gold pearls.',
      image: 'assets/images/IMG_20261029_144238.png',
      suggestedType: 'Bento Mini Box',
      suggestedDecoration: 'Floral Wreath'
    }
  ];

  /**
   * VERBATIM CUSTOMER REVIEWS EXTRACTED FROM PROVIDED WHATSAPP SCREENSHOTS
   * Every quote preserves exact original spelling, punctuation, and emoji.
   */
  TGC.REVIEWS = [
    {
      id: 'rev-kaushki',
      customerName: 'Kaushki Gupta',
      dateLabel: '9:32 PM (Screenshot)',
      category: 'repeat',
      badge: 'Repeat Customer',
      stampText: 'LOVED IT',
      marginNote: 'Flork "MUM-MA" Bento',
      preview: 'The cake was too good as always..! It was designed as I mentioned them',
      verbatimQuotes: [
        'The cake was too good as always..! It was designed as I mentioned them\nThankyou everyone loved the cake 😋✨'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/Customer1.jpeg',
      cakeImage: 'assets/images/IMG-20260510-WA0070.jpg'
    },
    {
      id: 'rev-vedika',
      customerName: 'Vedika Arya',
      dateLabel: '1:40 AM & 8:40 PM (Edited)',
      category: 'custom',
      badge: 'Custom Inspo Match',
      stampText: '100% PURE',
      marginNote: 'Matched the inspo!',
      preview: 'It was really nice everyone loved it !!! It was exactly same as the inspro 😭✨❤️',
      verbatimQuotes: [
        'Yup thank you so much for such a beautiful cake !! It’s really up to our expectations!! The way we wanted!!',
        'It was really nice everyone loved it !!! It was exactly same as the inspro 😭✨❤️\nWe will definitely reach out to you for more orders soon !!! It was a wonderful experience!!!\nAnd last not the least you were very sweet like you were okay with everything!!! Everything was so convenient 🧿✨\nThank you so much for making our day special! ❤️'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/Customer2.jpeg',
      cakeImage: 'assets/images/IMG_20261029_144238.png'
    },
    {
      id: 'rev-shagun',
      customerName: 'Shagun Paswan',
      dateLabel: 'Saturday, 10:50 AM & 1:48 PM',
      category: 'custom',
      badge: 'Fresh & Custom Detail',
      stampText: 'FRESHLY BAKED',
      marginNote: 'Custom flute detail!',
      preview: 'Loved the cake! It was fresh, tasty and perfectly made✨💗 Thankyou🎀',
      verbatimQuotes: [
        'Loved the cake!\nIt was fresh, tasty and perfectly made✨💗\nThankyou🎀',
        'Yes! ofcourse everything was perfect 💗'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/Customer3.jpeg',
      cakeImage: 'assets/images/IMG-20261124-WA0032.jpg'
    },
    {
      id: 'rev-honey',
      customerName: 'Honey',
      dateLabel: '12:14 AM – 1:17 AM',
      category: 'custom',
      badge: 'First-Time Order',
      stampText: 'FIRST LOVE',
      marginNote: 'Two-tier "Inchi Tape"',
      preview: 'Cake was absolutely delicious and beautifully decorated! The taste was amazing, and the presentation was perfect. Loved it! 🎂✨❤️',
      verbatimQuotes: [
        'Cake was absolutely delicious and beautifully decorated! The taste was amazing, and the presentation was perfect. Loved it! 🎂✨❤️',
        'Ordered first time and loved the experience 🤍'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/Customer4.jpeg',
      cakeImage: 'assets/images/IMG_20260930_220956.png'
    },
    {
      id: 'rev-kavyaa',
      customerName: 'Kavyaa',
      dateLabel: '22 November 2026',
      category: 'custom',
      badge: 'Spot-On Design',
      stampText: 'KANPUR',
      marginNote: '22 Nov 2026',
      preview: 'Cake was tooo yummy and delicious 🤤😋💗 And it was as it is as I expected ❤️🫶',
      verbatimQuotes: [
        'Cake was tooo yummy and delicious 🤤😋💗\nAnd it was as it is as I expected ❤️🫶'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/WhatsApp Image 2026-12-07 at 14.34.31.jpeg',
      cakeImage: 'assets/images/IMG-20261204-WA0031.jpg'
    },
    {
      id: 'rev-jayesh',
      customerName: 'jayesh Maheswari',
      dateLabel: 'Sunday, 9:32 PM & 9:34 PM',
      category: 'custom',
      badge: '100 / 100 Rating',
      stampText: '100 / 100',
      marginNote: 'Oval Rose Bouquet',
      preview: 'I would give the cake a rating of 100 out of 100.✨✨✨🥳🥳thankuuu so much🥳🥳✨🥺🥺',
      verbatimQuotes: [
        'This cake turned out great—it’s exactly as I had described—and it was super tasty! Thank you so much. 🌷🥳🥳🥳✨✨🫂🫂',
        'I would give the cake a rating of 100 out of 100.✨✨✨🥳🥳thankuuu so much🥳🥳✨🥺🥺'
      ],
      ratingLabel: '100 out of 100 (customer quote)',
      screenshot: 'assets/images/WhatsApp Image 2026-12-07 at 14.34.32.jpeg',
      cakeImage: 'assets/images/IMG_20261201_214935.png'
    },
    {
      id: 'rev-riya',
      customerName: 'Riya Maurya',
      dateLabel: '12:10 AM – 12:11 AM',
      category: 'repeat',
      badge: 'Favourite Baker',
      stampText: 'FAVOURITE',
      marginNote: 'Loyal regular ❤️',
      preview: 'Jabse apke yaha se cake khaya tha uske badd kahi aur ka pasand nhi ata • You are my favourite baker',
      verbatimQuotes: [
        'Cakes wasss veryy yummy and tasty',
        'Thankk you much always give me tasty cake',
        'Jabse apke yaha se cake khaya tha uske badd kahi aur ka pasand nhi ata',
        'You are my favourite baker'
      ],
      ratingLabel: null,
      screenshot: 'assets/images/WhatsApp Image 2026-12-07 at 14.34.34.jpeg',
      cakeImage: 'assets/images/IMG_20260823_162759.png'
    }
  ];

  TGC.CUSTOM_OPTIONS = {
    cakeTypes: [
      { id: 'Classic Round Celebration', label: 'Classic Round', hint: 'Timeless celebration tier' },
      { id: 'Bento Mini Box', label: 'Bento Mini Box', hint: 'Personal keepsake clamshell' },
      { id: 'Heart or Oval Vintage', label: 'Heart / Oval Vintage', hint: 'Romantic Lambeth silhouette' },
      { id: 'Two-Tier Celebration', label: 'Two-Tier Showstopper', hint: 'Grand milestone centrepiece' }
    ],
    sizes: [
      { id: 'Bento', label: 'Bento (All Flavours)', priceNote: 'Menu base ₹250' },
      { id: '½ kg', label: '½ kg', priceNote: 'Menu base ₹350 – ₹550' },
      { id: '1 kg', label: '1 kg', priceNote: 'Quoted on WhatsApp' },
      { id: '1.5 kg+', label: '1.5 kg / Multi-Tier', priceNote: 'Quoted on WhatsApp' }
    ],
    flavours: TGC.FLAVOURS.concat(['Custom Flavour Request']),
    frostings: [
      { id: 'Fresh Whipped Cream', label: 'Light Whipped Cream', color: '#FFFDF8' },
      { id: 'Chocolate Ganache', label: 'Rich Chocolate Ganache', color: '#4A2C22' },
      { id: 'Silky Buttercream', label: 'Velvet Buttercream', color: '#FFE7B3' },
      { id: 'Berry Blush Cream', label: 'Raspberry Blush Cream', color: '#F7C6D3' }
    ],
    decorations: [
      'Minimalist Bento Doodle',
      'Vintage Lambeth Piping',
      'Floral Wreath',
      'Theme / Meme Cake',
      'Fresh Roses & Gold Leaf',
      'Hand-Painted / Artistic Palette Knife'
    ],
    occasions: [
      'Birthday',
      'Anniversary',
      'Best Friend Surprise',
      'Farewell / Graduation',
      'Valentine’s / Date Night',
      'Just Because'
    ]
  };
})(window);
