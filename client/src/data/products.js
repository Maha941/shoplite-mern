export const CATEGORIES = [
  'All',
  'Fashion',
  'Footwear',
  'Electronics',
  'Accessories',
  'Home & Living',
  'Lifestyle',
];

export const PRODUCTS = [
  {
    _id: 'prod-101',
    name: 'Studio Wireless ANC Headphones',
    category: 'Electronics',
    price: 129.99,
    stock: 18,
    rating: 4.8,
    numReviews: 124,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Over-ear wireless headphones with hybrid active noise cancellation, 40-hour battery life, and ultra-soft memory foam ear cushions built for all-day focus.',
    specs: [
      { label: 'Connectivity', value: 'Bluetooth 5.3 & USB-C' },
      { label: 'Battery Life', value: 'Up to 40 hours' },
      { label: 'Weight', value: '245g' },
    ],
  },
  {
    _id: 'prod-102',
    name: 'Minimalist Chrono Watch',
    category: 'Accessories',
    price: 89.5,
    stock: 12,
    rating: 4.7,
    numReviews: 86,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Brushed stainless steel case paired with a sapphire-coated mineral glass face and genuine Italian leather strap. Water-resistant up to 50 meters.',
    specs: [
      { label: 'Case Diameter', value: '40mm' },
      { label: 'Strap Material', value: 'Genuine Leather' },
      { label: 'Water Resistance', value: '5 ATM (50m)' },
    ],
  },
  {
    _id: 'prod-103',
    name: 'AeroRun Knit Sneakers',
    category: 'Fashion',
    price: 74.0,
    stock: 25,
    rating: 4.6,
    numReviews: 210,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Breathable engineered mesh upper with responsive dual-density EVA cushioning. Lightweight everyday runners designed for comfort on city streets.',
    specs: [
      { label: 'Upper', value: 'Breathable Knit Mesh' },
      { label: 'Sole', value: 'High-Rebound EVA Foam' },
      { label: 'Fit', value: 'True to size' },
    ],
  },
  {
    _id: 'prod-104',
    name: 'Nordic Ceramic Desk Lamp',
    category: 'Home & Living',
    price: 54.0,
    stock: 9,
    rating: 4.9,
    numReviews: 63,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Matte ceramic base with warm-diffusing linen shade and 3-stage touch dimmer. Ideal for bedside tables, study desks, and cozy reading corners.',
    specs: [
      { label: 'Light Source', value: 'LED Warm 2700K (Included)' },
      { label: 'Dimming', value: '3-Level Touch Control' },
      { label: 'Dimensions', value: '34cm x 18cm' },
    ],
  },
  {
    _id: 'prod-105',
    name: 'Compact Mechanical Keyboard 75%',
    category: 'Electronics',
    price: 99.0,
    stock: 14,
    rating: 4.8,
    numReviews: 152,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Hot-swappable 75% mechanical keyboard with tactile switches, PBT keycaps, and tri-mode wireless connectivity for Mac and Windows.',
    specs: [
      { label: 'Layout', value: '75% Compact (84 Keys)' },
      { label: 'Switches', value: 'Hot-Swappable Tactile' },
      { label: 'Backlight', value: 'White & RGB Modes' },
    ],
  },
  {
    _id: 'prod-106',
    name: 'Everyday Canvas Tote Bag',
    category: 'Fashion',
    price: 32.0,
    stock: 30,
    rating: 4.5,
    numReviews: 47,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Heavyweight 16oz organic cotton canvas tote with reinforced shoulder straps, interior laptop sleeve, and zippered pocket for daily essentials.',
    specs: [
      { label: 'Material', value: '16oz Organic Cotton' },
      { label: 'Capacity', value: 'Fits up to 15" Laptop' },
      { label: 'Care', value: 'Spot clean / Cold wash' },
    ],
  },
  {
    _id: 'prod-107',
    name: 'Insulated Matte Tumbler 600ml',
    category: 'Home & Living',
    price: 24.99,
    stock: 40,
    rating: 4.7,
    numReviews: 98,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Double-wall vacuum insulated stainless steel bottle that keeps beverages cold for 24 hours or hot for 12 hours with a leak-proof lid.',
    specs: [
      { label: 'Capacity', value: '600ml (20 oz)' },
      { label: 'Material', value: '18/8 Food-Grade Steel' },
      { label: 'BPA Free', value: 'Yes' },
    ],
  },
  {
    _id: 'prod-108',
    name: 'Polarized Aviator Sunglasses',
    category: 'Accessories',
    price: 45.0,
    stock: 0,
    rating: 4.4,
    numReviews: 39,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Classic UV400 polarized lenses housed in a featherlight titanium-alloy frame for glare-free driving and outdoor clarity.',
    specs: [
      { label: 'Protection', value: 'UV400 Polarized' },
      { label: 'Frame', value: 'Lightweight Alloy' },
      { label: 'Includes', value: 'Hard Case & Microfiber Cloth' },
    ],
  },
  {
    _id: 'prod-109',
    name: 'Heavyweight Boxy Hoodie',
    category: 'Fashion',
    price: 88.0,
    stock: 22,
    rating: 4.9,
    numReviews: 141,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      '460gsm brushed organic fleece hoodie with dropped shoulders, double-lined hood, and minimalist tonal stitching.',
    specs: [
      { label: 'Fabric', value: '460gsm Organic Cotton Fleece' },
      { label: 'Fit', value: 'Relaxed Boxy Cut' },
      { label: 'Origin', value: 'Ethically Crafted' },
    ],
  },
  {
    _id: 'prod-110',
    name: 'Oversized Cotton Crewneck',
    category: 'Fashion',
    price: 64.0,
    stock: 28,
    rating: 4.7,
    numReviews: 94,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Garment-washed heavyweight jersey tee with a structured ribbed collar and clean drape suited for solo wear or layering.',
    specs: [
      { label: 'Fabric', value: '280gsm Combed Cotton' },
      { label: 'Fit', value: 'Oversized' },
      { label: 'Care', value: 'Machine Wash Cold' },
    ],
  },
  {
    _id: 'prod-111',
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 79.0,
    stock: 16,
    rating: 4.6,
    numReviews: 118,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Compact 360-degree wireless speaker wrapped in woven acoustic fabric with deep bass response and 18-hour playback.',
    specs: [
      { label: 'Playback', value: 'Up to 18 hours' },
      { label: 'Water Rating', value: 'IP67 Splashproof' },
      { label: 'Charging', value: 'USB-C Fast Charge' },
    ],
  },
  {
    _id: 'prod-112',
    name: 'Wireless Studio Earbuds',
    category: 'Electronics',
    price: 109.0,
    stock: 19,
    rating: 4.8,
    numReviews: 203,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Low-latency true wireless earbuds with adaptive noise cancellation, transparency mode, and a pocketable matte charging case.',
    specs: [
      { label: 'Battery Life', value: '30 hours with case' },
      { label: 'Bluetooth', value: '5.3 Multipoint' },
      { label: 'Fit', value: '3 Silicone Tip Sizes' },
    ],
  },
  {
    _id: 'prod-113',
    name: 'Full-Grain Leather Cardholder',
    category: 'Accessories',
    price: 42.0,
    stock: 35,
    rating: 4.8,
    numReviews: 77,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Slim vegetable-tanned leather wallet with 5 quick-access card slots and a central pocket for folded notes.',
    specs: [
      { label: 'Material', value: 'Full-Grain Leather' },
      { label: 'Capacity', value: 'Up to 8 Cards + Bills' },
      { label: 'Dimensions', value: '10cm x 7cm' },
    ],
  },
  {
    _id: 'prod-114',
    name: 'Urban Roll-Top Backpack',
    category: 'Accessories',
    price: 95.0,
    stock: 11,
    rating: 4.9,
    numReviews: 112,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Weather-resistant commuter pack featuring a padded 16-inch laptop compartment, hidden passport pocket, and breathable back panel.',
    specs: [
      { label: 'Volume', value: '24 Liters' },
      { label: 'Laptop Sleeve', value: 'Fits up to 16"' },
      { label: 'Material', value: 'Recycled Ripstop Nylon' },
    ],
  },
  {
    _id: 'prod-115',
    name: 'Stoneware Morning Coffee Set',
    category: 'Home & Living',
    price: 68.0,
    stock: 15,
    rating: 4.7,
    numReviews: 58,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Hand-glazed minimalist ceramic mug and saucer crafted to retain warmth longer with a tactile matte exterior finish.',
    specs: [
      { label: 'Material', value: 'Kiln-Fired Stoneware' },
      { label: 'Capacity', value: '320ml' },
      { label: 'Care', value: 'Dishwasher & Microwave Safe' },
    ],
  },
  {
    _id: 'prod-116',
    name: 'Cedar & Amber Studio Candle',
    category: 'Home & Living',
    price: 28.0,
    stock: 32,
    rating: 4.8,
    numReviews: 89,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Hand-poured natural soy wax candle scented with smoked cedarwood, warm amber, and bergamot in a reusable frosted vessel.',
    specs: [
      { label: 'Burn Time', value: 'Approx. 55 hours' },
      { label: 'Wax', value: '100% Natural Soy' },
      { label: 'Weight', value: '240g' },
    ],
  },
  {
    _id: 'prod-117',
    name: 'Classic White Court Sneakers',
    category: 'Footwear',
    price: 118.0,
    stock: 20,
    rating: 4.9,
    numReviews: 176,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Full-grain leather low-top court sneakers featuring tonal stitching, padded collar support, and a durable stitched rubber cupsole.',
    specs: [
      { label: 'Upper', value: 'Full-Grain Leather' },
      { label: 'Sole', value: 'Stitched Cupsole Rubber' },
      { label: 'Fit', value: 'True to size' },
    ],
  },
  {
    _id: 'prod-118',
    name: 'Suede Low-Top Runners',
    category: 'Footwear',
    price: 132.0,
    stock: 13,
    rating: 4.7,
    numReviews: 88,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Retro-inspired silhouette combining brushed suede overlays, breathable canvas panels, and responsive everyday cushioning.',
    specs: [
      { label: 'Upper', value: 'Suede & Canvas' },
      { label: 'Insole', value: 'Contoured Foam' },
      { label: 'Lacing', value: 'Flat Cotton Laces' },
    ],
  },
  {
    _id: 'prod-119',
    name: 'Brushed Steel Travel Mug',
    category: 'Lifestyle',
    price: 34.0,
    stock: 44,
    rating: 4.6,
    numReviews: 67,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Minimalist insulated commuter mug engineered to keep coffee piping hot for 6 hours with a smooth sip-through lid.',
    specs: [
      { label: 'Capacity', value: '450ml (15 oz)' },
      { label: 'Finish', value: 'Matte Brushed Steel' },
      { label: 'BPA Free', value: 'Yes' },
    ],
  },
  {
    _id: 'prod-120',
    name: 'Hardcover Studio Notebook',
    category: 'Lifestyle',
    price: 22.0,
    stock: 50,
    rating: 4.8,
    numReviews: 109,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
    description:
      'Lay-flat thread-bound journal with 192 pages of fountain-pen friendly 120gsm ivory dot-grid paper and ribbon bookmark.',
    specs: [
      { label: 'Pages', value: '192 Ivory Dot-Grid' },
      { label: 'Paper Weight', value: '120gsm Acid-Free' },
      { label: 'Size', value: 'A5 Hardcover' },
    ],
  },
];
