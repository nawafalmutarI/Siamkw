import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'siam-royal-oud',
    name: 'SIAM Royal Oud Parfum',
    nameAr: 'عطر سيام رويال عود الملكي',
    price: 48,
    category: 'fragrance',
    categoryAr: 'العطور الفاخرة',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'An majestic, deep fragrance featuring premium Cambodian Oud, wrapped in Turkish Rose and soft amber. A scent that commands presence and celebrates Arabian heritage.',
    descriptionAr: 'عطر مهيب وعميق يتميز بالعود الكمبودي الفاخر، مغلف بالورد التركي والعنبر الدافئ. عطر يفرض حضوره ويحتفي بالتراث العربي الأصيل بطابع عصري جذاب.',
    rating: 4.9,
    reviewsCount: 124,
    isFeatured: true,
    volumeOrSize: ['50ml', '100ml'],
    notes: {
      top: 'Turkish Rose, Saffron, Cardamom',
      middle: 'Cambodian Oud, Warm Amber, Patchouli',
      base: 'Sandalwood, White Musk, Leather'
    },
    notesAr: {
      top: 'الورد التركي، الزعفران، الهيل',
      middle: 'العود الكمبودي، العنبر الدافئ، الباتشولي',
      base: 'خشب الصندل، المسك الأبيض، الجلد النقي'
    }
  },
  {
    id: 'desert-breeze',
    name: 'Siam Desert Rose & Musk',
    nameAr: 'عطر روز الصحراء والمسك',
    price: 36,
    category: 'fragrance',
    categoryAr: 'العطور الفاخرة',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'A breezy, sophisticated fusion of wild desert rose, light white musk, and a subtle touch of premium frankincense. Perfect for daily luxury and warm summer nights.',
    descriptionAr: 'مزيج منعش وراقي من ورد الصحراء البري، والمسك الأبيض الصافي، ولمسة خفيفة من اللبان الحوجري الفاخر. مثالي للفخامة اليومية وليالي الصيف الدافئة.',
    rating: 4.8,
    reviewsCount: 89,
    isFeatured: true,
    volumeOrSize: ['50ml', '100ml'],
    notes: {
      top: 'Bergamot, Desert Rose, Lemon Leaf',
      middle: 'Pure Jasmine, White Musk, Cedarwood',
      base: 'Hojari Frankincense, Madagascar Vanilla, Amber'
    },
    notesAr: {
      top: 'البرغموت، ورد الصحراء، أوراق الليمون',
      middle: 'الياسمين النقي، المسك الأبيض، خشب الأرز',
      base: 'اللبان الحوجري، فانيليا مدغشقر، العنبر السائل'
    }
  },
  {
    id: 'siam-intense',
    name: 'SIAM Gold Leather Intense',
    nameAr: 'عطر سيام غولد ليذر المكثف',
    price: 42,
    category: 'fragrance',
    categoryAr: 'العطور الفاخرة',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Bold leather layered with golden saffron, raspberry hints, and warm vetiver. Designed specifically for perfume connoisseurs who appreciate rich, everlasting projection.',
    descriptionAr: 'جلود فاخرة دافئة مع الزعفران الذهبي، ولمحات من التوت البري، والنجيل الهندي (الڤيتيفير). مصمم خصيصاً لخبراء العطور والباحثين عن فوحان دائم وثبات قوي.',
    rating: 5.0,
    reviewsCount: 142,
    isFeatured: true,
    volumeOrSize: ['100ml'],
    notes: {
      top: 'Thyme, Saffron, Raspberry',
      middle: 'Olibanum, Night Blooming Jasmine',
      base: 'Leather, Black Suede, Amberwood'
    },
    notesAr: {
      top: 'الزعتر البري، الزعفران، التوت الأحمر',
      middle: 'اللبان، ياسمين الليل الفواح',
      base: 'الجلد النقي، السويد الأسود، خشب العنبر'
    }
  },
  {
    id: 'royal-bakhoor',
    name: 'SIAM Private Royal Bakhoor',
    nameAr: 'بخور سيام الملكي الخاص',
    price: 29,
    category: 'oud_bakhoor',
    categoryAr: 'البخور والعود',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Our signature house bakhoor. Hand-molded and saturated with pure Dehn Al Oud, rose extract, and premium musk. Infuses homes with lasting, peaceful hospitality.',
    descriptionAr: 'بخور سيام الخاص والمميز بالبيت. محضر يدوياً ومبعثر بدهن العود النقي، وخلاصة الورد الطائفي والمسك الفاخر. يملأ الأرجاء بعبير دافئ يعكس كرم الضيافة والسكينة.',
    rating: 4.9,
    reviewsCount: 204,
    isFeatured: true,
    volumeOrSize: ['Standard Box (120g)', 'Large Box (250g)'],
    notes: {
      top: 'Taif Rose, White Honey',
      middle: 'Dehn Al Oud, Sandalwood Powder',
      base: 'Pure Musk, Ambergris'
    },
    notesAr: {
      top: 'الورد الطائفي، عسل السدر الأبيض',
      middle: 'دهن العود الصافي، بودرة خشب الصندل',
      base: 'المسك الأصلي، العنبر الحيواني'
    }
  },
  {
    id: 'cambodian-oud-chips',
    name: 'Royal Cambodian Oud (Super)',
    nameAr: 'كسر عود كمبودي ملكي (سوبر)',
    price: 55,
    category: 'oud_bakhoor',
    categoryAr: 'البخور والعود',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Carefully selected wild Cambodian wood chips, highly saturated with aromatic oil. Bubbles richly on charcoal, projecting sweet woody and traditional rich notes.',
    descriptionAr: 'كسر عود كمبودي بري منتقاة بعناية فائقة، مشبعة جداً بالدهن الطبيعي. يزبد بغزارة على الجمر لينشر نوتات خشبية حلوة ورائحة كلاسيكية دافئة تدوم لأيام.',
    rating: 4.9,
    reviewsCount: 64,
    isFeatured: false,
    volumeOrSize: ['Tola (12g)', 'Ounce (28g)'],
    notes: {
      top: 'Wild Cambodian Woods',
      middle: 'Warm Earthy Resin, Smoke',
      base: 'Aromatic Oud Oil, Sweet Balsamic'
    },
    notesAr: {
      top: 'كسر الخشب الكمبودي البري',
      middle: 'الراتنج الأرضي الدافئ، دخان البخور',
      base: 'زيت العود العطري، لمسات بلسمية حلوة'
    }
  },
  {
    id: 'silk-bisht-abaya',
    name: 'Siam Silk Royal Bisht Abaya',
    nameAr: 'بشت سيام الحريري الملكي',
    price: 78,
    category: 'apparel',
    categoryAr: 'الأزياء الراقية',
    image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'A spectacular royal Bisht abaya crafted from luxurious flowing Japanese silk, finished with intricate metallic gold Zari embroidery. The definition of elegant modern modest wear.',
    descriptionAr: 'بشت ملكي رائع مصمم من الحرير الياباني الفاخر المتدفق، ومزين بتطريزات الزري الذهبي المعدني المعقدة والأنيقة. يمثل ذروة الحشمة والفخامة العصرية لجميع مناسباتكِ السعيدة.',
    rating: 4.7,
    reviewsCount: 41,
    isFeatured: true,
    volumeOrSize: ['52 (Small)', '54 (Medium)', '56 (Large)', '58 (X-Large)'],
    notes: {
      top: '100% Japanese Silk',
      middle: 'Handmade Gold Zari Trim',
      base: 'Flowy & Lightweight Cut'
    },
    notesAr: {
      top: 'حرير ياباني 100٪ متدفق',
      middle: 'خيوط الزري الذهبي المشغولة يدوياً',
      base: 'قصة واسعة مريحة وخفيفة الوزن'
    }
  },
  {
    id: 'premium-oud-burner',
    name: 'SIAM Geometric Brass Burner',
    nameAr: 'مبخرة سيام الهندسية من النحاس',
    price: 18,
    category: 'accessories',
    categoryAr: 'الإكسسوارات',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'An elegant heavy-cast geometric incense burner crafted in gold-toned brass. Double-layered with an insulated inner cup to hold burning charcoal safely with high aesthetic style.',
    descriptionAr: 'مبخرة هندسية أنيقة ومثقلة، مصنوعة من النحاس المطلي بالذهب اللامع. مصممة من طبقتين مع كوب داخلي معزول لحمل الجمر بأمان وتقديم لمسة من الفن العصري لمجلسكِ.',
    rating: 4.6,
    reviewsCount: 57,
    isFeatured: false,
    volumeOrSize: ['Standard Gold', 'Standard Rose Gold', 'Standard Matte Black'],
    notes: {
      top: 'High-grade Brass',
      middle: 'Heat Resistant Safety Insert',
      base: 'Geometric Modern Silhouette'
    },
    notesAr: {
      top: 'نحاس عالي الجودة متين',
      middle: 'عازل للحرارة الداخلي لحماية إضافية',
      base: 'تصميم هندسي مودرن فريد'
    }
  },
  {
    id: 'linen-kaftan-dress',
    name: 'Siam Premium Linen Kaftan',
    nameAr: 'قفطان سيام من الكتان الفاخر',
    price: 49,
    category: 'apparel',
    categoryAr: 'الأزياء الراقية',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Minimalist flowing kaftan dress constructed in premium breathable Belgian flax linen, decorated with beautiful hand-threaded embroidery down the neck and sleeves.',
    descriptionAr: 'قفطان ناعم وأنيق بتصميم مينيمال، مصنوع من الكتان البلجيكي الفاخر والمنعش. ومطرز بخيوط يدوية جميلة على طول خط العنق والأكمام المريحة.',
    rating: 4.8,
    reviewsCount: 33,
    isFeatured: false,
    volumeOrSize: ['Free Size (Fits All)', 'Petite Size'],
    notes: {
      top: '100% Belgian Linen',
      middle: 'Symmetrical Tribal Hand Threading',
      base: 'Breezy Comfort Design'
    },
    notesAr: {
      top: 'كتان بلجيكي طبيعي 100٪',
      middle: 'تطريز يدوي قبائلي متناسق',
      base: 'تصميم فضفاض ومريح جداً'
    }
  }
];

export const getProductsByCategory = (category: string) => {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter((p) => p.isFeatured);
};
