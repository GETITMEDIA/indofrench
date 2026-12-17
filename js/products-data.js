/**
 * INDOFRENCH Sleep Products - Shared Product & Variant Catalog
 * Matches live indofrench.in sizes, heights, prices, and verified myden.in product links.
 */
(function (global) {
  'use strict';

  function buildMatrixVariants(skuPrefix, sizes, heights, priceTable, availability) {
    var variants = [];
    sizes.forEach(function (size) {
      heights.forEach(function (height) {
        var entry = priceTable[size] && priceTable[size][height];
        var price = typeof entry === 'number' ? entry : (entry && typeof entry.price === 'number' ? entry.price : null);
        var compareAtPrice = (entry && typeof entry.compareAtPrice === 'number')
          ? entry.compareAtPrice
          : null;
        var cleanSize = size.replace(/[^a-zA-Z0-9]/g, '');
        var cleanHeight = height.replace(/[^a-zA-Z0-9]/g, '');
        variants.push({
          sku: skuPrefix + '-' + cleanSize + '-' + cleanHeight,
          size: size,
          height: height,
          price: price,
          compareAtPrice: compareAtPrice,
          availability: availability || 'In Stock'
        });
      });
    });
    return variants;
  }

  var PILLOW_VARIANTS = [
    {
      sku: 'IFLP-FLP-24163',
      size: '24x16x3',
      height: 'Flat',
      price: 1645,
      compareAtPrice: null,
      availability: 'In Stock',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=47350425747753'
    },
    {
      sku: 'IFLP-SMP-22144',
      size: '22x14x4',
      height: 'small',
      price: 1729,
      compareAtPrice: null,
      availability: 'In Stock',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=49437494608169'
    },
    {
      sku: 'IFLP-LRP-24165',
      size: '24x16x5',
      height: 'large',
      price: 2499,
      compareAtPrice: null,
      availability: 'In Stock',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=49437494739241'
    },
    {
      sku: 'IFLP-XLP-27166',
      size: '27x18x6',
      height: 'Xtra large',
      price: 2820,
      compareAtPrice: null,
      availability: 'In Stock',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=49437494870313'
    }
  ];

  var PRODUCTS = {
    /* ===================== MATTRESSES ===================== */
    'singlesize-mattress': {
      id: 'IFLM-SS-75783642',
      slug: 'singlesize-mattress',
      name: 'Single Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'Mattress',
      categoryUrl: 'mattresses.html',
      url: 'singlesize-mattress.html',
      mydenUrl: 'https://myden.in/products/singlesize-mattress-indofrench-natural-pincore-latex',
      image: 'assets/matters/single_size_matters.png',
      gallery: [
        'assets/matters/single_size_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: 19213,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['75 x 36', '78 x 36', '75 x 42', '78 x 42'],
      heights: ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'],
      variants: buildMatrixVariants('IFLM-SS', ['75 x 36', '78 x 36', '75 x 42', '78 x 42'], ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'], {
        '75 x 36': { '3 inch': 19213, '4 inch': 23400, '5 inch': 27600, '6 inch': 31800, '8 inch': 40200 },
        '78 x 36': { '3 inch': 19980, '4 inch': 24350, '5 inch': 28700, '6 inch': 33100, '8 inch': 41800 },
        '75 x 42': { '3 inch': 22415, '4 inch': 27300, '5 inch': 32200, '6 inch': 37100, '8 inch': 46900 },
        '78 x 42': { '3 inch': 23310, '4 inch': 28400, '5 inch': 33490, '6 inch': 38580, '8 inch': 48770 }
      }, 'In Stock')
    },

    'doublesize-mattress': {
      id: 'IFLM-DOS-75784854',
      slug: 'doublesize-mattress',
      name: 'Double Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'LATEX MATTRESS',
      categoryUrl: 'mattresses.html',
      url: 'doublesize-mattress.html',
      mydenUrl: 'https://myden.in/products/doublesize-indofrench-mattress-orthopedic-natural-pincore-latex',
      image: 'assets/matters/double_size_matters.png',
      gallery: [
        'assets/matters/double_size_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: 26831,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['75 x 48', '78 x 48', '75 x 54', '78 x 54'],
      heights: ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'],
      variants: buildMatrixVariants('IFLM-DOS', ['75 x 48', '78 x 48', '75 x 54', '78 x 54'], ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'], {
        '75 x 48': { '3 inch': 26831, '4 inch': 32399, '5 inch': 37899, '6 inch': 43500, '8 inch': 54800 },
        '78 x 48': { '3 inch': 27900, '4 inch': 33690, '5 inch': 39410, '6 inch': 45240, '8 inch': 56990 },
        '75 x 54': { '3 inch': 30185, '4 inch': 36450, '5 inch': 42640, '6 inch': 48940, '8 inch': 61650 },
        '78 x 54': { '3 inch': 31390, '4 inch': 37900, '5 inch': 44340, '6 inch': 50890, '8 inch': 64110 }
      }, 'In Stock')
    },

    'kingsize-mattress': {
      id: 'IFLM-KS-757872',
      slug: 'kingsize-mattress',
      name: 'King Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'LATEX MATTRESS',
      categoryUrl: 'mattresses.html',
      url: 'kingsize-mattress.html',
      mydenUrl: 'https://myden.in/products/kingsize-mattress-indofrench-natural-pincore-latex',
      image: 'assets/matters/king_size_matters.png',
      gallery: [
        'assets/matters/king_size_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: 38373,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['75 x 72', '78 x 72'],
      heights: ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'],
      variants: buildMatrixVariants('IFLM-KS', ['75 x 72', '78 x 72'], ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'], {
        '75 x 72': { '3 inch': 38373, '4 inch': 44899, '5 inch': 53199, '6 inch': 61200, '8 inch': 76900 },
        '78 x 72': { '3 inch': 39910, '4 inch': 46695, '5 inch': 55325, '6 inch': 63650, '8 inch': 79980 }
      }, 'In Stock')
    },

    'queensize-mattress': {
      id: 'IFLM-QS-757860',
      slug: 'queensize-mattress',
      name: 'Queen Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'LATEX MATTRESS',
      categoryUrl: 'mattresses.html',
      url: 'queensize-mattress.html',
      mydenUrl: 'https://myden.in/products/queensize-mattress-indofrench-natural-pincore-latex',
      image: 'assets/matters/quuen_size_matters.png',
      gallery: [
        'assets/matters/quuen_size_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: 32537,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['75 x 60', '78 x 60'],
      heights: ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'],
      variants: buildMatrixVariants('IFLM-QS', ['75 x 60', '78 x 60'], ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'], {
        '75 x 60': { '3 inch': 32537, '4 inch': 38399, '5 inch': 45299, '6 inch': 52100, '8 inch': 65500 },
        '78 x 60': { '3 inch': 33840, '4 inch': 39935, '5 inch': 47110, '6 inch': 54185, '8 inch': 68120 }
      }, 'In Stock')
    },

    'diwansize-mattress': {
      id: 'IFLM-DS-757830',
      slug: 'diwansize-mattress',
      name: 'Diwan Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'MATTRESS',
      categoryUrl: 'mattresses.html',
      url: 'diwansize-mattress.html',
      mydenUrl: 'https://myden.in/products/diwan-mattress-indofrench-natural-latex',
      image: 'assets/matters/diwan_size_matters.png',
      gallery: [
        'assets/matters/diwan_size_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: 16430,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['75 x 30', '78 x 30'],
      heights: ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'],
      variants: buildMatrixVariants('IFLM-DS', ['75 x 30', '78 x 30'], ['3 inch', '4 inch', '5 inch', '6 inch', '8 inch'], {
        '75 x 30': { '3 inch': 16430, '4 inch': 18100, '5 inch': 20700, '6 inch': 23900, '8 inch': 30200 },
        '78 x 30': { '3 inch': 17090, '4 inch': 18825, '5 inch': 21530, '6 inch': 24860, '8 inch': 31410 }
      }, 'In Stock')
    },

    'customsize-mattress': {
      id: 'IFLM-CS-CUSTOM',
      slug: 'customsize-mattress',
      name: 'Custom Size Mattress',
      category: 'Mattresses',
      categoryLabel: 'MATTRESS',
      categoryUrl: 'mattresses.html',
      url: 'customsize-mattress.html',
      mydenUrl: 'https://myden.in/products/customsize-mattress-indofrench-natural-pincore-latex',
      image: 'assets/matters/customiz_matters.png',
      gallery: [
        'assets/matters/customiz_matters.png',
        'assets/pincore-detail.jpg',
        'assets/dunlop-process.jpg'
      ],
      basePrice: null,
      priceLabel: 'Custom Quote',
      compareAtPrice: null,
      availability: 'Made to Order',
      requiresSizeSelection: true,
      allowCustomDimensionInput: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['84 x 36', '84 x 48', '84 x 60', '84 x 72', 'Custom Size'],
      heights: ['5 inch', '6 inch', '8 inch', '10 inch'],
      variants: buildMatrixVariants('IFLM-CS', ['84 x 36', '84 x 48', '84 x 60', '84 x 72', 'Custom Size'], ['5 inch', '6 inch', '8 inch', '10 inch'], {
        '84 x 36': { '5 inch': 28399, '6 inch': 33199, '8 inch': 42500, '10 inch': 51800 },
        '84 x 48': { '5 inch': 38899, '6 inch': 44900, '8 inch': 56800, '10 inch': 68900 },
        '84 x 60': { '5 inch': 48500, '6 inch': 56200, '8 inch': 70800, '10 inch': 85400 },
        '84 x 72': { '5 inch': 58200, '6 inch': 67400, '8 inch': 84900, '10 inch': 102400 },
        'Custom Size': { '5 inch': null, '6 inch': null, '8 inch': null, '10 inch': null }
      }, 'Made to Order')
    },

    /* ===================== PILLOWS ===================== */
    'luze-dream-pillows': {
      id: 'IFLP-XLP-27166',
      slug: 'luze-dream-pillows',
      name: 'Eunoia Pillows',
      category: 'Pillows',
      categoryLabel: 'LATEX PILLOWS',
      categoryUrl: 'pillows.html',
      url: 'luze-dream-pillows.html',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=49437494870313',
      image: 'assets/piloooow.png',
      gallery: [
        'assets/piloooow.png',
        'assets/pillow-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 2820,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      pairedDropdowns: true,
      sizeLabel: 'Length * Breath * Height',
      heightLabel: 'Size',
      sizes: ['24x16x3', '22x14x4', '24x16x5', '27x18x6'],
      heights: ['Flat', 'small', 'large', 'Xtra large'],
      variants: PILLOW_VARIANTS
    },

    'hevanly-hug-pillow': {
      id: 'IFLP-SMP-22144',
      slug: 'hevanly-hug-pillow',
      name: 'Eunoia Pillow',
      category: 'Pillows',
      categoryLabel: 'LATEX PILLOWS',
      categoryUrl: 'pillows.html',
      url: 'hevanly-hug-pillow.html',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=49437494608169',
      image: 'assets/piloooow.png',
      gallery: [
        'assets/piloooow.png',
        'assets/pillow-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 1645,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      pairedDropdowns: true,
      sizeLabel: 'Length * Breath * Height',
      heightLabel: 'Size',
      sizes: ['24x16x3', '22x14x4', '24x16x5', '27x18x6'],
      heights: ['Flat', 'small', 'large', 'Xtra large'],
      variants: PILLOW_VARIANTS
    },

    'bliss-siesta-pillow': {
      id: '24163P',
      slug: 'bliss-siesta-pillow',
      name: 'Eunoia Flat Pillow',
      category: 'Pillows',
      categoryLabel: 'Pillows',
      categoryUrl: 'pillows.html',
      url: 'bliss-siesta-pillow.html',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=47350425747753',
      image: 'assets/piloooow.png',
      gallery: [
        'assets/piloooow.png',
        'assets/pillow-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 1645,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      pairedDropdowns: true,
      sizeLabel: 'Length * Breath * Height',
      heightLabel: 'Size',
      sizes: ['24x16x3', '22x14x4', '24x16x5', '27x18x6'],
      heights: ['Flat', 'small', 'large', 'Xtra large'],
      variants: PILLOW_VARIANTS
    },

    'contour-pillow': {
      id: 'IFLP-CTP-24148',
      slug: 'contour-pillow',
      name: 'Eunoia Flat Pillow',
      category: 'Pillows',
      categoryLabel: 'LATEX PILLOWS',
      categoryUrl: 'pillows.html',
      url: 'contour-pillow.html',
      mydenUrl: 'https://myden.in/products/indofrench-pillow-100-natural-pincore-latex?variant=47350425747753',
      image: 'assets/piloooow.png',
      gallery: [
        'assets/piloooow.png',
        'assets/pillow-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 2450,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      pairedDropdowns: true,
      sizeLabel: 'Length * Breath * Height',
      heightLabel: 'Size',
      sizes: ['24x16x3', '22x14x4', '24x16x5', '27x18x6'],
      heights: ['Flat', 'small', 'large', 'Xtra large'],
      variants: PILLOW_VARIANTS
    },

    'bolster-pillow': {
      id: 'IFLP-BLP-36080',
      slug: 'bolster-pillow',
      name: 'Opulent Rest (Bolster)',
      category: 'Pillows',
      categoryLabel: 'LATEX PILLOWS',
      categoryUrl: 'pillows.html',
      url: 'bolster-pillow.html',
      mydenUrl: 'https://myden.in/collections/indofrench-latex-pillows',
      image: 'assets/Bolster .png',
      gallery: [
        'assets/Bolster .png',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 1645,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      singleDropdown: true,
      sizeLabel: 'Size',
      sizes: ['Bolsters'],
      heights: ['Standard'],
      variants: [
        { sku: 'IFLP-BLP-36080', size: 'Bolsters', height: 'Standard', price: 1645, compareAtPrice: null, availability: 'In Stock' }
      ]
    },

    /* ===================== CUSHIONS ===================== */
    'harmony-rest': {
      id: '3s3pc',
      slug: 'harmony-rest',
      name: 'Harmony Rest',
      category: 'Cushions',
      categoryLabel: 'Cushions',
      categoryUrl: 'cushions.html',
      url: 'harmony-rest.html',
      mydenUrl: 'https://myden.in/collections/cushions',
      image: 'assets/cousions.png',
      gallery: [
        'assets/cousions.png',
        'assets/cushion-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 2268,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['22 x 21'],
      heights: ['3 inch'],
      variants: buildMatrixVariants('3s3pc', ['22 x 21'], ['3 inch'], {
        '22 x 21': { '3 inch': 2268 }
      }, 'In Stock')
    },

    'sovazen': {
      id: '4s4pc',
      slug: 'sovazen',
      name: 'SovaZen',
      category: 'Cushions',
      categoryLabel: 'Cushions',
      categoryUrl: 'cushions.html',
      url: 'sovazen.html',
      mydenUrl: 'https://myden.in/collections/cushions',
      image: 'assets/cousions.png',
      gallery: [
        'assets/cousions.png',
        'assets/cushion-showcase.jpg',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 3026,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['22 x 21', '24 x 21'],
      heights: ['4 inch'],
      variants: buildMatrixVariants('4s4pc', ['22 x 21', '24 x 21'], ['4 inch'], {
        '22 x 21': { '4 inch': 3026 },
        '24 x 21': { '4 inch': 3300 }
      }, 'In Stock')
    },

    /* ===================== MATTRESS TOPPERS ===================== */
    'luxe-mattress-topper-1-inch': {
      id: 'MT361',
      slug: 'luxe-mattress-topper-1-inch',
      name: 'Luxe Mattress Topper (1 inch)',
      category: 'Mattress Toppers',
      categoryLabel: 'Mattress Topper',
      categoryUrl: 'mattress-topper.html',
      url: 'luxe-mattress-topper-1-inch.html',
      mydenUrl: 'https://myden.in/products/mattress-topper-indofrench-natural-pincore-latex',
      image: 'assets/matters_topper_1inc.png',
      gallery: [
        'assets/matters_topper_1inc.png',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 9243,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['78 x 36', '75 x 72'],
      heights: ['1 inch', '2 inch'],
      variants: buildMatrixVariants('MT361', ['78 x 36', '75 x 72'], ['1 inch', '2 inch'], {
        '78 x 36': { '1 inch': 9243, '2 inch': 14742 },
        '75 x 72': { '1 inch': 17775, '2 inch': 28350 }
      }, 'In Stock')
    },

    'luxe-mattress-topper-2-inch': {
      id: 'MT361',
      slug: 'luxe-mattress-topper-2-inch',
      name: 'Luxe Mattress Topper (2 inch)',
      category: 'Mattress Toppers',
      categoryLabel: 'Mattress Topper',
      categoryUrl: 'mattress-topper.html',
      url: 'luxe-mattress-topper-2-inch.html',
      mydenUrl: 'https://myden.in/products/mattress-topper-indofrench-natural-pincore-latex',
      image: 'assets/matters_topper.png',
      gallery: [
        'assets/matters_topper.png',
        'assets/pincore-detail.jpg'
      ],
      basePrice: 14742,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['78 x 36', '75 x 72'],
      heights: ['1 inch', '2 inch'],
      variants: buildMatrixVariants('MT361', ['78 x 36', '75 x 72'], ['1 inch', '2 inch'], {
        '78 x 36': { '1 inch': 9243, '2 inch': 14742 },
        '75 x 72': { '1 inch': 17775, '2 inch': 28350 }
      }, 'In Stock')
    },

    'natural-latex-mattress-topper': {
      id: 'IFLT-NMT-89020',
      slug: 'natural-latex-mattress-topper',
      name: 'Natural Latex Mattress Topper',
      category: 'Mattress Toppers',
      categoryLabel: 'MATTRESS TOPPER',
      categoryUrl: 'mattress-topper.html',
      url: 'natural-latex-mattress-topper.html',
      mydenUrl: 'https://myden.in/products/mattress-topper-indofrench-natural-pincore-latex',
      image: 'assets/download_from_wix/1 (8).webp',
      gallery: [
        'assets/download_from_wix/1 (8).webp',
        'assets/download_from_wix/ttp.webp'
      ],
      basePrice: 8900,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['78 x 36', '75 x 72'],
      heights: ['2 inch', '3 inch'],
      variants: buildMatrixVariants('IFLT-NMT', ['78 x 36', '75 x 72'], ['2 inch', '3 inch'], {
        '78 x 36': { '2 inch': 8900, '3 inch': 12400 },
        '75 x 72': { '2 inch': 17100, '3 inch': 23800 }
      }, 'In Stock')
    },

    'premium-latex-mattress-topper': {
      id: 'IFLT-PMT-90022',
      slug: 'premium-latex-mattress-topper',
      name: 'Premium Latex Mattress Topper',
      category: 'Mattress Toppers',
      categoryLabel: 'MATTRESS TOPPER',
      categoryUrl: 'mattress-topper.html',
      url: 'premium-latex-mattress-topper.html',
      mydenUrl: 'https://myden.in/products/mattress-topper-indofrench-natural-pincore-latex',
      image: 'assets/download_from_wix/2 (12).webp',
      gallery: [
        'assets/download_from_wix/2 (12).webp',
        'assets/download_from_wix/ttp.webp'
      ],
      basePrice: 11500,
      compareAtPrice: null,
      availability: 'In Stock',
      requiresSizeSelection: true,
      sizeLabel: 'Length * Breath',
      heightLabel: 'Height',
      sizes: ['78 x 36', '75 x 72'],
      heights: ['2 inch', '3 inch', '4 inch'],
      variants: buildMatrixVariants('IFLT-PMT', ['78 x 36', '75 x 72'], ['2 inch', '3 inch', '4 inch'], {
        '78 x 36': { '2 inch': 11500, '3 inch': 15400, '4 inch': 19200 },
        '75 x 72': { '2 inch': 22100, '3 inch': 29600, '4 inch': 36900 }
      }, 'In Stock')
    }
  };

  function getProductBySlug(slug) {
    if (!slug) return null;
    var clean = slug.replace(/\.html$/i, '').split('/').pop().split('?')[0].split('#')[0];
    return PRODUCTS[clean] || null;
  }

  function getProductById(id) {
    if (!id) return null;
    var keys = Object.keys(PRODUCTS);
    for (var i = 0; i < keys.length; i++) {
      if (PRODUCTS[keys[i]].id === id) return PRODUCTS[keys[i]];
    }
    return null;
  }

  function getVariant(product, size, height) {
    if (!product) return null;
    if (!product.requiresSizeSelection) {
      return product.variants && product.variants[0] ? product.variants[0] : {
        sku: product.id,
        size: product.defaultSize || 'Standard',
        height: product.defaultHeight || 'Standard',
        price: product.basePrice,
        compareAtPrice: product.compareAtPrice || null,
        availability: product.availability || 'In Stock',
        mydenUrl: product.mydenUrl
      };
    }
    if (product.singleDropdown) {
      if (!size) return null;
      for (var s = 0; s < product.variants.length; s++) {
        if (product.variants[s].size === size) return product.variants[s];
      }
      return null;
    }
    if (!size || !height) return null;
    var normalizedSize = size.indexOf('Custom') === 0 ? 'Custom Size' : size;
    for (var i = 0; i < product.variants.length; i++) {
      var v = product.variants[i];
      if (v.size === normalizedSize && v.height === height) {
        return {
          sku: v.sku,
          size: size,
          height: height,
          price: v.price,
          compareAtPrice: v.compareAtPrice,
          availability: v.availability,
          mydenUrl: v.mydenUrl || product.mydenUrl
        };
      }
    }
    return null;
  }

  function formatINR(amount) {
    if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
      return 'Custom Quote';
    }
    return '₹ ' + amount.toLocaleString('en-IN') + '/-';
  }

  global.INDOFRENCH_CATALOG = {
    products: PRODUCTS,
    getProductBySlug: getProductBySlug,
    getProductById: getProductById,
    getVariant: getVariant,
    formatINR: formatINR
  };
})(window);

/* ===== LIVE PRODUCT CONTENT & TABS DATA ===== */
(function (global) {
  'use strict';
  global.INDOFRENCH_CONTENT = {
  "products": {
    "singlesize-mattress": {
      "fullDescription": "Introducing Cozy Tranquil, the ultimate sleep sanctuary for single-size beds. Experience unrivaled comfort and tranquility with this meticulously crafted mattress. Advanced technology eliminates motion transfer, ensuring undisturbed sleep, no matter how much you toss and turn. Wake up refreshed and revitalized each morning. Crafted with care, Cozy Tranquil prioritizes your comfort and well-being, providing a luxurious sleep experience that lasts. Indulge in the perfect blend of support and serenity with Cozy Tranquil.",
      "whyChoose": [
        {
          "title": "Unparalleled Comfort",
          "text": "Experience an unmatched level of comfort with Cozy Tranquil. Its cloud-like embrace gently cradles your body, creating a cozy and luxurious sleep experience. Drift off into a blissful slumber as you indulge in the ultimate comfort that Cozy Tranquil provides. Wake up feeling refreshed and rejuvenated, ready to conquer the day ahead.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Motion Isolation",
          "text": "Enjoy a peaceful night's sleep with Cozy Tranquil. Its innovative technology eliminates motion transfer, ensuring that your partner's movements won't disturb your rest. Say goodbye to sleep disruptions and wake up feeling refreshed, knowing that you and your loved one can sleep undisturbed throughout the night.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Meticulous Craftsmanship",
          "text": "Crafted with precision and care, Cozy Tranquil showcases meticulous craftsmanship. Each detail is thoughtfully designed to deliver optimal support and comfort, making it a reliable choice for your sleep needs.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Enhanced Well-being",
          "text": "Your well-being is of utmost importance. Cozy Tranquil is built using high-quality materials that prioritize your health and safety, ensuring a sleep environment free from harmful chemicals and allergens.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Durability",
          "text": "Cozy Tranquil is designed for lasting durability. With its high-quality construction, this mattress withstands the test of time, delivering enduring comfort and support. Rest easy knowing that Cozy Tranquil will provide you with restful nights of sleep for years to come, making it a wise investment in your well-being.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "doublesize-mattress": {
      "fullDescription": "Introducing Serene Slumber with TTP (Three Time Purification) and Dunlop technology, a revolutionary mattress that transforms your sleep experience. With TTP, it ensures a cleaner and more hygienic sleep environment. Advanced Dunlop technology provides optimal support, aligning your spine and alleviating pressure points for a restful slumber. Experience the perfect sleep haven with Serene Slumber, combining innovative TTP and Dunlop technologies for a tranquil and rejuvenating rest.",
      "whyChoose": [
        {
          "title": "Advanced Pressure Relief",
          "text": "Experience the transformative comfort of Serene Slumber with Dunlop technology. This innovative mattress incorporates advanced Pressure Relief technology, providing optimal support while eliminating pressure points. Enjoy a customized sleep surface that adapts to your body, promoting spinal alignment and unparalleled comfort for a rejuvenating night's rest.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Enhanced Airflow Fabric Cover",
          "text": "Indulge in a cool and comfortable sleep with Serene Slumber's TTP (Three Time Purification) technology-infused fabric cover. This innovative material, enhanced by TTP, optimizes airflow, promoting better ventilation and temperature regulation for uninterrupted and refreshing sleep throughout the night. Discover the ultimate sleep experience with Serene Slumber's TTP technology and enhanced airflow fabric cover.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Motion Isolation for Undisturbed Sleep",
          "text": "Experience uninterrupted sleep with Serene Slumber's innovative design. Say goodbye to sleep disturbances caused by partner movements. Serene Slumber isolates motion transfer, allowing you to sleep peacefully, even if your partner moves during the night. Enjoy a restful sleep with Serene Slumber's motion isolation feature.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Unmatched Durability",
          "text": "Serene Slumber is built to last, with exceptional durability that ensures years of reliable performance. Rest easy knowing that your investment in Serene Slumber will provide you with long-lasting comfort and support.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Tailored Sleep Experience",
          "text": "Serene Slumber offers a personalized sleep experience. With its combination of advanced technologies and thoughtful design, this mattress caters to your unique needs, delivering the perfect balance of comfort and support.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "kingsize-mattress": {
      "fullDescription": "Indulge in the opulence of Regal Rest Grandeur, the epitome of luxurious comfort. This meticulously crafted mattress combines exquisite craftsmanship with superior materials to create an unrivaled sleep experience. With its regal design and attention to detail, it transforms your bedroom into a sanctuary of grandeur. Experience the perfect balance of plushness and support as you drift off into a restful slumber. Elevate your sleep to a new level of luxury with Regal Rest Grandeur and wake up feeling refreshed, rejuvenated, and ready to conquer the day.",
      "whyChoose": [
        {
          "title": "Spinal Rejuvenation",
          "text": "Wake up feeling refreshed and revitalized with Regal Rest Grandeur. Its Dunlop technology is specially designed to support spinal alignment, promoting proper posture and rejuvenation. Experience the assurance that your spine is well cared for throughout the night, allowing you to start each day feeling renewed and invigorated.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Healthy Sleep Environment",
          "text": "Experience a healthy and clean sleep environment with Regal Rest Grandeur by Indo French. Utilizing TTP (Three Time Purification) technology, this mattress prioritizes your health by incorporating hypoallergenic and eco-friendly materials. Rest peacefully and enjoy a rejuvenating sleep, knowing that your well-being is protected from allergens and toxins.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Pressure Relief",
          "text": "A mattress crafted with Dunlop technology for superior pressure relief. This innovative technology, combined with advanced materials, effectively alleviates pressure points, reducing aches and pains. Wake up refreshed and free from discomfort, as Regal Rest Grandeur provides a pain-free sleep experience that promotes overall well-being.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Motion Isolation",
          "text": "Say goodbye to sleep disruptions caused by partner movements. Regal Rest Grandeur's motion isolation technology minimizes motion transfer, allowing you to sleep undisturbed even if your partner moves during the night.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Restorative Sleep",
          "text": "Regal Rest Grandeur promotes deep and restorative sleep, essential for overall health and well-being. Wake up feeling rejuvenated and ready to take on the day, thanks to the optimal support and comfort provided by this mattress.",
          "image": "assets/good-sleep-bottom.jpg"
        },
        {
          "title": "Improved Circulation",
          "text": "With its advanced design, Regal Rest Grandeur enhances blood circulation throughout the body, helping to alleviate muscle tension and promote better oxygen flow. Experience improved sleep quality and wake up feeling refreshed and energized.",
          "image": "assets/hero-modern-bedroom.jpg"
        }
      ]
    },
    "queensize-mattress": {
      "fullDescription": "Introducing Serenity Royale, the epitome of luxury and comfort. This mattress redefines the art of sleep with its exquisite craftsmanship and exceptional features. Experience unparalleled indulgence as the advanced Dunlop technology and TTP (Three Time Purification) technology work in harmony to provide excellent support and a clean, hygienic sleep environment. With its elegant design and sumptuous materials, Serenity Royale transforms your bedroom into a peaceful sanctuary. Treat yourself to the ultimate sleep experience with Serenity Royale, where Dunlop and TTP technologies ensure rejuvenation and wakefulness for the day ahead.",
      "whyChoose": [
        {
          "title": "Elegant and Luxurious Sleep",
          "text": "Experience the epitome of elegance and luxury with Serenity Royale. This exceptional mattress effortlessly transforms your bedroom into a haven of opulence, exuding an ambiance of indulgence and grandeur. With its sophisticated design and premium craftsmanship, Serenity Royale offers a sleep experience that is truly refined and luxurious. Immerse yourself in the world of indulgence and wake up feeling refreshed and revitalized in your own haven of opulence.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Ultimate Comfort",
          "text": "Experience unparalleled comfort with Serenity Royale. Its advanced Dunlop technology ensures optimal support and pressure relief, allowing you to enjoy a restful night's sleep. Wake up feeling refreshed and rejuvenated, ready to take on the day.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Temperature Regulation",
          "text": "Experience the advanced Three Time Purification (TTP) technology of Serenity Royale, providing optimal temperature regulation for a perfect sleep climate. Bid farewell to overheating and welcome uninterrupted slumber with the innovative TTP technology, ensuring a comfortable and refreshing sleep throughout the night.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Longevity and Durability",
          "text": "Invest in lasting quality with Serenity Royale. Built to withstand the test of time, this mattress offers durability and resilience, ensuring continued comfort and support for years to come.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Health and Well-being",
          "text": "Serenity Royale prioritizes your well-being. It is crafted with premium materials that are TTP (Three Time Purification) infused, promoting a healthy sleep environment free from harmful chemicals and allergens. Experience an enhanced sleep experience that truly cares for your well-being, allowing you to wake up feeling refreshed and revitalized.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "diwansize-mattress": {
      "fullDescription": "Introducing Elite Relax, the epitome of comfort and quality. This 100% Organic Natural Latex mattress offers unrivaled durability and affordability. With its innovative No Motion Transfer technology, you can enjoy uninterrupted sleep, undisturbed by your partner's movements. Crafted with care, Elite Relax prioritizes your well-being by utilizing organic materials, ensuring a healthier sleep environment. Experience the perfect blend of support and luxury, as this mattress caters to your unique preferences. Invest in Elite Relax and wake up refreshed, ready to conquer the day with renewed energy and vitality.",
      "whyChoose": [
        {
          "title": "Unparalleled Durability",
          "text": "Elite Relax is meticulously crafted for long-lasting performance. Built to withstand the test of time, this mattress guarantees years of unparalleled comfort. Invest in Elite Relax and experience the epitome of durability, ensuring a restful sleep experience that lasts for years to come. Don't compromise on quality when you can have enduring comfort with Elite Relax.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Affordable Luxury",
          "text": "Experience the epitome of luxury without straining your finances. Elite Relax provides exceptional quality at an affordable price, making it accessible to all who seek the finest sleep experience. Indulge in sumptuous comfort and superior craftsmanship without compromising your budget. With Elite Relax, you can enjoy the best of both worlds – affordability, and luxury – ensuring a truly exceptional sleep experience that leaves you refreshed and rejuvenated every morning. Treat yourself to the opulence you deserve with Elite Relax",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "No Motion Transfer",
          "text": "Rest easy as Elite Relax's innovative technology eliminates sleep disruptions caused by partner movements. Say goodbye to restless nights and enjoy undisturbed sleep for you and your loved ones. No matter how much movement occurs on the other side of the bed, experience a peaceful night's rest with Elite Relax.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Organic and Natural",
          "text": "Your health matters and Elite Relax understands that. Made from 100% organic natural latex, this mattress is free from harmful chemicals and toxins, providing you with a safe and healthy sleep environment. Rest easy, knowing that your well-being is prioritized.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Rejuvenating Sleep",
          "text": "Rejuvenating Sleep Experience the transformative power of a good night's sleep with Elite Relax. Utilizing Dunlop technology, this mattress ensures optimal spinal alignment, pressure point relief, and temperature regulation. Enjoy deep, restorative sleep that leaves you feeling refreshed and revitalized each morning, courtesy of Elite Relax's innovative Dunlop technology.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "customsize-mattress": {
      "fullDescription": "Indulge in the opulence of Regal Rest Grandeur, the epitome of luxurious comfort. This meticulously crafted mattress combines exquisite craftsmanship with superior materials to create an unrivaled sleep experience. With its regal design and attention to detail, it transforms your bedroom into a sanctuary of grandeur. Experience the perfect balance of plushness and support as you drift off into a restful slumber. Elevate your sleep to a new level of luxury with Regal Rest Grandeur and wake up feeling refreshed, rejuvenated, and ready to conquer the day.",
      "whyChoose": [
        {
          "title": "Unparalleled Luxury",
          "text": "Feel like royalty with Royal Grand. Its beautiful design, high-quality materials, and careful craftsmanship bring luxury to your sleep experience. Turn your bedroom into a lavish retreat and enjoy the utmost comfort. Treat yourself to the best and wake up feeling pampered every morning.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Customized Size Availability",
          "text": "Experience the perfect fit with Royal Grand. With its customizable size options, you can tailor the mattress to suit your exact specifications, ensuring optimal comfort and support for a truly personalized sleep experience.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Superior Comfort and Support",
          "text": "Experience unmatched comfort and support with Royal Grand, a mattress that utilizes Dunlop technology. Carefully selected materials and advanced technology combine to provide exceptional pressure relief, ensuring a restful sleep. Wake up refreshed, rejuvenated, and free from discomfort, as Royal Grand's Dunlop technology promotes optimal spinal alignment for a revitalizing night's rest.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Durability and Longevity",
          "text": "Invest in lasting quality with Royal Grand. Built to withstand the test of time, this mattress offers durability and resilience, ensuring continued comfort and support for years to come",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Exclusivity and Prestige",
          "text": "Choose Royal Grand for its exclusivity and prestige. This mattress sets you apart with its luxurious design and unparalleled comfort, making it the perfect choice for those who seek the best in sleep excellence.",
          "image": "assets/good-sleep-bottom.jpg"
        },
        {
          "title": "Enhanced Sleep Experience",
          "text": "Royal Grand enhances your sleep experience with its innovative features. From temperature regulation to motion isolation, it prioritizes your comfort, ensuring a peaceful and undisturbed night's sleep.",
          "image": "assets/hero-modern-bedroom.jpg"
        }
      ]
    },
    "luze-dream-pillows": {
      "fullDescription": "Experience the ultimate comfort and support with Luxe Dream Pillows. Featuring advanced pin core technology, these pillows are designed with strategically placed ventilation channels for optimal airflow and breathability. Enjoy a cool and refreshing sleep as the pin core design enhances airflow, providing a luxurious and rejuvenating sleep experience.",
      "whyChoose": [
        {
          "title": "Pincore Technology",
          "text": "Luxe Dream Pillows utilize advanced pin core technology, featuring strategically placed ventilation channels. This design enhances airflow and promotes breathability for a cool and comfortable sleep experience.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Optimal Support",
          "text": "These pillows are designed to provide optimal support for your head and neck. The pin core technology helps alleviate pressure points, reducing discomfort and promoting proper spinal alignment.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Hypoallergenic and Hygienic",
          "text": "Crafted with care, Luxe Dream Pillows are designed with hypoallergenic materials, catering to those with allergies or sensitivities. The innovative pincore design not only provides superior support but also enhances hygiene by reducing the buildup of dust mites and allergens. Experience the combined benefits of pincore technology and TTP (Three Time Purification) for a healthier and more comfortable sleep environment.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Durable and Long-lasting",
          "text": "These pillows are made with high-quality materials, ensuring durability and long-lasting performance. The pin core technology helps maintain the shape and support of the pillows over time, providing continued comfort and support for a restful sleep.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Enhanced Airflow",
          "text": "The pin core design of the pillows allows for increased airflow, preventing heat and moisture buildup. This feature helps regulate temperature and keeps you cool throughout the night.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "hevanly-hug-pillow": {
      "fullDescription": "The Heavenly hug Pillow is thoughtfully designed to provide exceptional support for your neck and spine. It is specifically crafted to alleviate neck pain, stiffness, and discomfort by ensuring proper alignment. Experience a comfortable and restful sleep while enhancing your posture with this specially engineered pillow, utilizing the benefits of Dunlop technology.",
      "whyChoose": [
        {
          "title": "Customized comfort",
          "text": "Experience customizable comfort with our unique pillows. Our 2-in-1 reversible design allows you to choose between the supportive Dunlop Technology side and the 100% Natural Latex side. With Dunlop Technology, our pillows are specially designed to relieve pain and provide optimal neck support. Find your perfect level of comfort and wake up refreshed every morning.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Pincore Technology",
          "text": "Pincore technology, utilized in these pillows, features an innovative honeycomb structure that molds to the unique contours of your neck. This technology creates a network of tiny pin-sized holes, evenly distributed throughout the pillow, providing targeted support and relieving pressure points. Experience enhanced comfort and personalized support with the advanced pincore technology incorporated into these pillows.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Premium materials",
          "text": "These pillows are meticulously crafted using premium quality materials, including 100% Natural Latex renowned for its durability and ability to maintain its shape over time. The latex used in these pillows is safe and free from harmful chemicals, ensuring a healthy and chemical-free sleep experience. Rest assured knowing that these pillows prioritize your well-being and provide a safe and comfortable sleeping environment.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Enhanced airflow",
          "text": "The honeycomb structure of the pillows, combined with the latex's pin core design, promotes excellent air circulation. This 360° ventilation system helps create a cooler and more comfortable sleeping environment.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Relieves neck pain and discomfort",
          "text": "The Heavenly hug Pillows are specifically designed to support the natural alignment of your neck and spine, helping to alleviate neck pain, stiffness, and discomfort. Experience restful sleep with improved neck support.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "bliss-siesta-pillow": {
      "fullDescription": "Experience the benefits of Dunlop technology with the Bliss Siesta Pillow. This specially designed pillow provides optimal support for your spine, reducing pressure points and promoting proper alignment. Its ergonomic design helps alleviate discomfort and tension, ensuring a peaceful night's sleep. Crafted with high-quality materials, this pillow offers durability and long-lasting comfort. Enhance your sleep experience and enjoy the advantages of improved spinal alignment with the Bliss Siesta Pillow.",
      "whyChoose": [
        {
          "title": "Human Centered design",
          "text": "The Bliss Siesta Pillow is engineered to support your spine's natural curvature, reducing strain on your neck and back for optimal alignment and comfort.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Pressure relief",
          "text": "Experience the innovative Dunlop technology of the Bliss Siesta Pillow for a pain-free and restful sleep. This pillow's unique design gently contours and cushions, relieving pressure points and delivering unmatched comfort. Bid farewell to discomfort and welcome rejuvenating sleep with this advanced pillow. Discover the difference of the Bliss Siesta Pillow's Dunlop technology and wake up refreshed and revitalized.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "High-quality materials",
          "text": "Indulge in the luxurious comfort and durability of the Bliss Siesta Pillow. Expertly crafted with premium materials, including memory foam, this pillow ensures exceptional longevity while providing unmatched comfort. Experience nights of blissful sleep knowing that your pillow is designed to deliver lasting support and relaxation.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Breathable and hypoallergenic cover",
          "text": "Experience the benefits of Pincore and TTP technologies with the Bliss Siesta Pillow. Enjoy a healthier sleep environment as its breathable cover creates a hypoallergenic barrier, reducing allergens and irritants. Breathe freely and sleep soundly, knowing that this pillow is designed with advanced technologies to provide a clean and soothing experience for sensitive sleepers. Indulge in a restful and allergen-free sleep with the Bliss Siesta Pillow's innovative Pincore and TTP technologies.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Enhanced Airflow",
          "text": "The pin core design of the pillows allows for increased airflow, preventing heat and moisture buildup. This feature helps regulate temperature and keeps you cool throughout the night.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "bolster-pillow": {
      "fullDescription": "Tired of restless nights and discomfort while sleeping? The Purified Comfort Bolster is here to revolutionize your sleep experience! Say goodbye to allergens, dust mites, and sleep disruptions. Our bolster undergoes a rigorous three-time purification process, ensuring that you sleep on pure and uncontaminated materials for a healthier and refreshing rest. The Purified Comfort Bolster takes cleanliness seriously. With our three-time purification process, we guarantee the removal of all impurities, providing you with a safe and clean sleep environment. Breathe easy and sleep soundly, knowing that you are protected from allergens and harmful particles that could hinder your sleep quality. Imagine waking up feeling refreshed and energized, ready to take on the day. With the Purified Comfort Bolster, you can achieve just that. Embrace the pure comfort of this bolster and enjoy a sleep experience like no other. Feel the difference as you sink into the perfectly supportive embrace of the bolster's Dunlop Technology core. Upgrade Your Sleep Experience Today..! Why wait for a better night's sleep? Take action now and transform your sleep quality with the Purified Comfort Bolster. Click the link below to order and indulge in the ultimate sleep luxury. Enjoy the benefits of a purified sleep environment and experience the true meaning of restful slumber. Elevate your sleep experience today!",
      "whyChoose": [
        {
          "title": "Tailor-made",
          "text": "Our bolsters are crafted using the finest materials, ensuring exceptional durability and long-lasting comfort, We offer personalized options, allowing customers to choose the size, firmness, and design that best suits their preferences and needs.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Artisanal Support",
          "text": "Our bolsters are meticulously crafted by skilled artisans, guaranteeing a flawless finish and attention to detail, our bolsters are designed to promote healthy spinal alignment and provide optimal support, resulting in a more restful and rejuvenating sleep.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Hypoallergenic Bolsters",
          "text": "Customers can trust our bolsters to be hypoallergenic, safeguarding against allergens and creating a clean sleep environment for allergy sufferers, the incorporation of innovative technologies, such as Pin core Technology, ensures enhanced breathability and ventilation, keeping customers cool and comfortable throughout the night",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Revitalize",
          "text": "Investing in our bolsters can lead to improved overall health and well-being, as proper spinal alignment and support can help alleviate aches and pains associated with poor sleep posture.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Exemplary",
          "text": "We pride ourselves on providing excellent customer service, ensuring a smooth and enjoyable purchasing experience from start to finish, Our brand has built a strong reputation for delivering top-notch products, earning the trust and loyalty of countless satisfied customers.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "harmony-rest": {
      "fullDescription": "At Indofrench, we take pride in delivering the epitome of comfort and quality, and our new line of cushions exemplifies just that. Crafted with utmost care and incorporating cutting-edge technologies, our cushions are designed to provide you with an unparalleled seating experience.The benefits of our cushions extend beyond their individual features. When combined, the three-time purification, Dunlop technology, and pincore technology work harmoniously to deliver a truly blissful seating experience. Whether you're lounging on the sofa, working at your desk, or driving on a long journey, our cushions will be your faithful companion, offering unrivaled comfort and support.Furthermore, we are committed to sustainability and eco-friendliness. Our cushions are made from responsibly sourced materials, ensuring that you not only indulge in luxury but also contribute to a greener environment.",
      "whyChoose": [
        {
          "title": "Luxe Comfort",
          "text": "Our product is designed with a focus on providing unmatched comfort. Its innovative technology and carefully selected materials ensure a luxurious and cozy experience for every user.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "SupportXpert",
          "text": "With cutting-edge Dunlop technology, our product offers superior support to your body, relieving pressure points and promoting proper alignment. Customers can enjoy peace of mind with our three-time purification process, ensuring a hygienic and allergen-free seating experience for a healthier lifestyle.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Breathe Easy",
          "text": "The pincore technology in our product guarantees excellent breathability, keeping you cool and refreshed even during extended use, Crafted with precision and using high-quality materials, our product is built to last, maintaining its shape and support over time.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Pure Relax",
          "text": "The ergonomic design of our product ensures that it conforms to your body's contours, providing customized support for optimal comfort. combines functionality with aesthetics, adding a touch of elegance to any space it graces.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Ergo Chic",
          "text": "Our product offers a compelling array of benefits, ranging from unparalleled comfort and support to a dedication to customer well-being and environmental consciousness. By choosing our product, customers can enhance their overall seating experience and invest in a durable, premium solution for their comfort needs.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "sovazen": {
      "fullDescription": "At Indo French , we understand the importance of finding solace in your daily life, and that's why we are proud to present our indo french Cushions - the embodiment of tranquility and luxury. Immerse yourself in the pure bliss of our cushions, meticulously crafted with state-of-the-art features that redefine comfort , Cushions are a harmonious fusion of heavenly softness, cutting-edge technology, and environmental consciousness. Treat yourself to the serenity of these luxuriously comfortable cushions, and elevate your relaxation experience to celestial heights.Indulge in indo french Cushions, and unlock the gateway to unparalleled comfort and peace.",
      "whyChoose": [
        {
          "title": "Tranquilize",
          "text": "Experience an unparalleled level of relaxation with our product, elevating your comfort to a state of utter tranquility. Embrace the peaceful oasis our cushion creates in the midst of life's chaos.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Opulence",
          "text": "Indulge in the lap of luxury with our premium cushion. Its opulent design and sumptuous materials redefine what it means to experience pure comfort and sophistication.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Rejuvenate",
          "text": "Investing in our product means investing in your well-being. With its superior support and ergonomic design, you'll feel rejuvenated and empowered to take on the world, free from discomfort and strain.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Elegance",
          "text": "Elevate the aesthetic of any space with our chic cushion. Its elegant design and exquisite craftsmanship are sure to make a lasting impression, becoming the envy of all who lay eyes on it.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Excellence",
          "text": "Our product is crafted with meticulous attention to detail, backed by rigorous testing, and a commitment to excellence. Feel confident knowing that you are purchasing a cushion of the highest quality, built to exceed your expectations and stand the test of time.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "luxe-mattress-topper-1-inch": {
      "fullDescription": "Are you tired of restless nights and waking up with aches and pains? Look no further! Our premium mattress topper is here to transform your sleeping routine and ensure you wake up feeling refreshed and rejuvenated.Our mattress topper goes through an innovative three-time purification process that guarantees the highest level of cleanliness and hygiene. We understand the importance of a healthy sleep environment, which is why we use advanced purification techniques to remove all impurities and allergens from the topper's materials, ensuring you breathe easy while you sleep.Imagine sinking into the cloud-like softness of our mattress topper, feeling the perfect balance of gentle support and luxurious comfort. Experience the transformative power of waking up feeling well-rested, with your body and mind ready to take on the day ahead.Don't miss out on the opportunity to upgrade your sleep experience! Invest in our premium mattress topper with three-time purification, Dunlop technology, and pincore technology today. Say hello to better sleep and bid farewell to restless nights! Sleep better, live better. Try our mattress topper now and experience the difference for yourself. Your journey to a better night's sleep starts here.",
      "whyChoose": [
        {
          "title": "Cloud Cozy",
          "text": "Our mattress topper provides a luxurious and cloud-like feel, transforming any mattress into a haven of comfort. Experience unparalleled coziness and support night after night, With its innovative design and advanced technologies, the topper promotes better sleep quality by reducing pressure points and ensuring proper spinal alignment.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Airflow Lux",
          "text": "Crafted using top-notch materials and Dunlop technology, our topper is built to withstand the test of time, maintaining its shape and support for years to come , The pin core technology incorporated into the topper allows for improved airflow, keeping you cool and comfortable throughout the night, regardless of the season.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Aller Free",
          "text": "Our three-time purification process ensures that the topper is free from allergens and harmful substances, providing a clean and hypoallergenic sleep environment for sensitive individuals. Available in various sizes, our topper perfectly complements any mattress, be it firm or soft, providing an adjustable and personalized sleep experience.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "SilentRest",
          "text": "Unlike some mattress toppers, ours doesn't produce any distracting noises, ensuring a quiet and peaceful slumber without any interruptions. Made from sustainable and eco-friendly materials, our topper is a responsible choice for environmentally conscious consumers.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Assurance",
          "text": "Cleaning and caring for the topper are a breeze. Simply spot clean or use a mild detergent to keep it fresh and pristine.We stand behind the quality of our product with a customer-first approach. With our satisfaction guarantee, customers can purchase with confidence, knowing that their comfort and happiness are our top priorities.second one",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "luxe-mattress-topper-2-inch": {
      "fullDescription": "Are you tired of restless nights and waking up with aches and pains? Look no further! Our premium mattress topper is here to transform your sleeping routine and ensure you wake up feeling refreshed and rejuvenated.Our mattress topper goes through an innovative three-time purification process that guarantees the highest level of cleanliness and hygiene. We understand the importance of a healthy sleep environment, which is why we use advanced purification techniques to remove all impurities and allergens from the topper's materials, ensuring you breathe easy while you sleep.Imagine sinking into the cloud-like softness of our mattress topper, feeling the perfect balance of gentle support and luxurious comfort. Experience the transformative power of waking up feeling well-rested, with your body and mind ready to take on the day ahead.Don't miss out on the opportunity to upgrade your sleep experience! Invest in our premium mattress topper with three-time purification, Dunlop technology, and pincore technology today. Say hello to better sleep and bid farewell to restless nights! Sleep better, live better. Try our mattress topper now and experience the difference for yourself. Your journey to a better night's sleep starts here.",
      "whyChoose": [
        {
          "title": "Cloud Cozy",
          "text": "Our mattress topper provides a luxurious and cloud-like feel, transforming any mattress into a haven of comfort. Experience unparalleled coziness and support night after night, With its innovative design and advanced technologies, the topper promotes better sleep quality by reducing pressure points and ensuring proper spinal alignment.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Airflow Lux",
          "text": "Crafted using top-notch materials and Dunlop technology, our topper is built to withstand the test of time, maintaining its shape and support for years to come , The pin core technology incorporated into the topper allows for improved airflow, keeping you cool and comfortable throughout the night, regardless of the season.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Aller Free",
          "text": "Our three-time purification process ensures that the topper is free from allergens and harmful substances, providing a clean and hypoallergenic sleep environment for sensitive individuals. Available in various sizes, our topper perfectly complements any mattress, be it firm or soft, providing an adjustable and personalized sleep experience.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "SilentRest",
          "text": "Unlike some mattress toppers, ours doesn't produce any distracting noises, ensuring a quiet and peaceful slumber without any interruptions. Made from sustainable and eco-friendly materials, our topper is a responsible choice for environmentally conscious consumers.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Assurance",
          "text": "Cleaning and caring for the topper are a breeze. Simply spot clean or use a mild detergent to keep it fresh and pristine.We stand behind the quality of our product with a customer-first approach. With our satisfaction guarantee, customers can purchase with confidence, knowing that their comfort and happiness are our top priorities.second one",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "contour-pillow": {
      "fullDescription": "Engineered with a dual-height cervical wave design, the Contour Latex Pillow supports the natural curvature of your neck and head. Crafted from 100% organic natural rubber tree sap with pincore ventilation channels, it helps relieve chronic neck stiffness, shoulder pressure, and snoring while keeping you cool all night.",
      "whyChoose": [
        {
          "title": "Human Centered design",
          "text": "The Bliss Siesta Pillow is engineered to support your spine's natural curvature, reducing strain on your neck and back for optimal alignment and comfort.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Pressure relief",
          "text": "Experience the innovative Dunlop technology of the Bliss Siesta Pillow for a pain-free and restful sleep. This pillow's unique design gently contours and cushions, relieving pressure points and delivering unmatched comfort. Bid farewell to discomfort and welcome rejuvenating sleep with this advanced pillow. Discover the difference of the Bliss Siesta Pillow's Dunlop technology and wake up refreshed and revitalized.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "High-quality materials",
          "text": "Indulge in the luxurious comfort and durability of the Bliss Siesta Pillow. Expertly crafted with premium materials, including memory foam, this pillow ensures exceptional longevity while providing unmatched comfort. Experience nights of blissful sleep knowing that your pillow is designed to deliver lasting support and relaxation.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "Breathable and hypoallergenic cover",
          "text": "Experience the benefits of Pincore and TTP technologies with the Bliss Siesta Pillow. Enjoy a healthier sleep environment as its breathable cover creates a hypoallergenic barrier, reducing allergens and irritants. Breathe freely and sleep soundly, knowing that this pillow is designed with advanced technologies to provide a clean and soothing experience for sensitive sleepers. Indulge in a restful and allergen-free sleep with the Bliss Siesta Pillow's innovative Pincore and TTP technologies.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Enhanced Airflow",
          "text": "The pin core design of the pillows allows for increased airflow, preventing heat and moisture buildup. This feature helps regulate temperature and keeps you cool throughout the night.",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "natural-latex-mattress-topper": {
      "fullDescription": "Are you tired of restless nights and waking up with aches and pains? Look no further! Our premium mattress topper is here to transform your sleeping routine and ensure you wake up feeling refreshed and rejuvenated.Our mattress topper goes through an innovative three-time purification process that guarantees the highest level of cleanliness and hygiene. We understand the importance of a healthy sleep environment, which is why we use advanced purification techniques to remove all impurities and allergens from the topper's materials, ensuring you breathe easy while you sleep.Imagine sinking into the cloud-like softness of our mattress topper, feeling the perfect balance of gentle support and luxurious comfort. Experience the transformative power of waking up feeling well-rested, with your body and mind ready to take on the day ahead.Don't miss out on the opportunity to upgrade your sleep experience! Invest in our premium mattress topper with three-time purification, Dunlop technology, and pincore technology today. Say hello to better sleep and bid farewell to restless nights! Sleep better, live better. Try our mattress topper now and experience the difference for yourself. Your journey to a better night's sleep starts here.",
      "whyChoose": [
        {
          "title": "Cloud Cozy",
          "text": "Our mattress topper provides a luxurious and cloud-like feel, transforming any mattress into a haven of comfort. Experience unparalleled coziness and support night after night, With its innovative design and advanced technologies, the topper promotes better sleep quality by reducing pressure points and ensuring proper spinal alignment.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Airflow Lux",
          "text": "Crafted using top-notch materials and Dunlop technology, our topper is built to withstand the test of time, maintaining its shape and support for years to come , The pin core technology incorporated into the topper allows for improved airflow, keeping you cool and comfortable throughout the night, regardless of the season.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Aller Free",
          "text": "Our three-time purification process ensures that the topper is free from allergens and harmful substances, providing a clean and hypoallergenic sleep environment for sensitive individuals. Available in various sizes, our topper perfectly complements any mattress, be it firm or soft, providing an adjustable and personalized sleep experience.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "SilentRest",
          "text": "Unlike some mattress toppers, ours doesn't produce any distracting noises, ensuring a quiet and peaceful slumber without any interruptions. Made from sustainable and eco-friendly materials, our topper is a responsible choice for environmentally conscious consumers.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Assurance",
          "text": "Cleaning and caring for the topper are a breeze. Simply spot clean or use a mild detergent to keep it fresh and pristine.We stand behind the quality of our product with a customer-first approach. With our satisfaction guarantee, customers can purchase with confidence, knowing that their comfort and happiness are our top priorities.second one",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    },
    "premium-latex-mattress-topper": {
      "fullDescription": "Are you tired of restless nights and waking up with aches and pains? Look no further! Our premium mattress topper is here to transform your sleeping routine and ensure you wake up feeling refreshed and rejuvenated.Our mattress topper goes through an innovative three-time purification process that guarantees the highest level of cleanliness and hygiene. We understand the importance of a healthy sleep environment, which is why we use advanced purification techniques to remove all impurities and allergens from the topper's materials, ensuring you breathe easy while you sleep.Imagine sinking into the cloud-like softness of our mattress topper, feeling the perfect balance of gentle support and luxurious comfort. Experience the transformative power of waking up feeling well-rested, with your body and mind ready to take on the day ahead.Don't miss out on the opportunity to upgrade your sleep experience! Invest in our premium mattress topper with three-time purification, Dunlop technology, and pincore technology today. Say hello to better sleep and bid farewell to restless nights! Sleep better, live better. Try our mattress topper now and experience the difference for yourself. Your journey to a better night's sleep starts here.",
      "whyChoose": [
        {
          "title": "Cloud Cozy",
          "text": "Our mattress topper provides a luxurious and cloud-like feel, transforming any mattress into a haven of comfort. Experience unparalleled coziness and support night after night, With its innovative design and advanced technologies, the topper promotes better sleep quality by reducing pressure points and ensuring proper spinal alignment.",
          "image": "assets/good-sleep-top.jpg"
        },
        {
          "title": "Airflow Lux",
          "text": "Crafted using top-notch materials and Dunlop technology, our topper is built to withstand the test of time, maintaining its shape and support for years to come , The pin core technology incorporated into the topper allows for improved airflow, keeping you cool and comfortable throughout the night, regardless of the season.",
          "image": "assets/pincore-detail.jpg"
        },
        {
          "title": "Aller Free",
          "text": "Our three-time purification process ensures that the topper is free from allergens and harmful substances, providing a clean and hypoallergenic sleep environment for sensitive individuals. Available in various sizes, our topper perfectly complements any mattress, be it firm or soft, providing an adjustable and personalized sleep experience.",
          "image": "assets/dunlop-process.jpg"
        },
        {
          "title": "SilentRest",
          "text": "Unlike some mattress toppers, ours doesn't produce any distracting noises, ensuring a quiet and peaceful slumber without any interruptions. Made from sustainable and eco-friendly materials, our topper is a responsible choice for environmentally conscious consumers.",
          "image": "assets/happy-customer.jpg"
        },
        {
          "title": "Assurance",
          "text": "Cleaning and caring for the topper are a breeze. Simply spot clean or use a mild detergent to keep it fresh and pristine.We stand behind the quality of our product with a customer-first approach. With our satisfaction guarantee, customers can purchase with confidence, knowing that their comfort and happiness are our top priorities.second one",
          "image": "assets/good-sleep-bottom.jpg"
        }
      ]
    }
  },
  "additionalInfo": {
    "sections": [
      {
        "heading": "Mattress",
        "intro": "INDOFRENCH - natural pincore latex mattress is made from natural latex foam using a pincore manufacturing process. Natural latex is derived from the sap of rubber trees and is known for its durability, comfort, and hypoallergenic properties. Our pincore process involves creating holes with 10mm in the latex foam, which can help improve breathability and airflow within the mattress. INDOFRENCH mattresses are popular for their ability to provide a supportive and comfortable sleep surface while being resistant to dust mites and other allergens. They are often chosen by individuals looking for eco-friendly and sustainable bedding options because they are made from natural materials. Some of the advantages of our mattress are:",
        "bullets": [
          "It is made from natural material therefore it is eco-friendly and chemical free.",
          "Our mattress offers excellent comfort and support for back pain.",
          "Our mattress has a longer lifespan and we do not compromise in quality.",
          "It is resistant to dust-mites and allergens.",
          "Our mattress consists of more than 3000 pincore holes thus making it more breathable during sleep.",
          "We provide in various firmness and size, thus making it customizable.",
          "We use organic cotton for fabrication for more chillness while sleeping."
        ]
      },
      {
        "heading": "Pillows",
        "intro": "INDOFRENCH Latex pillows are known for their support and durability. They are made from 100% natural latex and offer good neck and head support, making them popular for a comfortable night's sleep. All our pillows come with pincore holes in order to provide comfortable sleep as well as breathability. Some of the advantages of INDOFRENCH pillows are:",
        "bullets": [
          "Pincore Technology is used.",
          "Provides excellent air circulation thus making our pillows more comfortable and breathable.",
          "Customization is available in firmness.",
          "As it is made from natural latex, it is hypoallergenic."
        ]
      },
      {
        "heading": "Mattress Topper",
        "intro": "INDOFRENCH mattress topper is a removable mattress of latex pincore material that is placed on top of your existing mattress to enhance its comfort and support. Here are some key points about mattress toppers:",
        "bullets": [
          "The material used is pincore latex.",
          "Provides a balance of support and comfort.",
          "It is hypoallergenic and breathable.",
          "It comes in a standard firmness.",
          "They are relatively low-maintenance."
        ]
      }
    ]
  }
};
})(window);
