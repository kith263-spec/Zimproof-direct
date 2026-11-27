import { ProductItem, VerificationStory, FAQItem, BuyerRequest } from '../types';

export const MOCK_PRODUCTS: ProductItem[] = [
  {
    id: 'p1',
    name: '550W Monocrystalline Solar Panel (Tier-1)',
    category: 'Solar & Power',
    priceUSD: 115,
    unit: 'Per Panel',
    town: 'Mutare',
    supplier: 'Manicaland Solar & Hardware Direct',
    inStock: true,
    verifiedDate: 'Today, 08:30 AM',
    image: 'https://images.unsplash.com/photo-1509391365360-e282f3f0a14f?auto=format&fit=crop&w=600&q=80',
    description: 'High-efficiency half-cut monocrystalline solar panel with 25-year performance warranty. Tested at Mutare branch.',
    tillNumber: 'InnBucks Till #89214 / EcoCash Merchant *151*2*2* 44921',
    specs: ['Max Power: 550W', 'Efficiency: 21.5%', 'Voc: 49.8V']
  },
  {
    id: 'p2',
    name: '5kVA Pure Sine Wave Hybrid Inverter (48V)',
    category: 'Solar & Power',
    priceUSD: 480,
    unit: 'Unit',
    town: 'Harare',
    supplier: 'Capital Power Solutions Southerton',
    inStock: true,
    verifiedDate: 'Today, 09:15 AM',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
    description: 'Built-in MPPT solar charge controller, compatible with Lithium and Tubular batteries. Stock verified in-store.',
    tillNumber: 'Nostro CABS Account #1128394021 / InnBucks Till #44910',
    specs: ['Capacity: 5000W', 'Battery Voltage: 48V', 'Max PV Input: 500W']
  },
  {
    id: 'p3',
    name: 'Portland Composite Cement 32.5N (50kg)',
    category: 'Building Materials',
    priceUSD: 11.50,
    unit: '50kg Bag',
    town: 'Mutasa',
    supplier: 'Mutasa Hardware & Building Supplies',
    inStock: true,
    verifiedDate: 'Today, 07:45 AM',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
    description: 'SANS certified quality cement ideal for bricklaying, plastering, and casting foundations in rural and urban builds.',
    tillNumber: 'EcoCash Merchant *151*2*2* 99201',
    specs: ['Weight: 50kg', 'Strength: 32.5N', 'SANS Approved']
  },
  {
    id: 'p4',
    name: 'Compound D Agricultural Fertilizer (50kg)',
    category: 'Farming & Agro',
    priceUSD: 36.00,
    unit: '50kg Bag',
    town: 'Rusape',
    supplier: 'Rusape Agro-Vet & Feed Centre',
    inStock: true,
    verifiedDate: 'Yesterday, 04:20 PM',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80',
    description: 'Essential basal dressing fertilizer for maize, tobacco, and horticulture crops. Fresh stock from Sable Chemicals.',
    tillNumber: 'InnBucks Merchant #77120',
    specs: ['N:P:K Ratio: 7:14:7', 'Weight: 50kg', 'Grade A Granules']
  },
  {
    id: 'p5',
    name: '1HP Submersible Borehole Pump Kit (Complete)',
    category: 'Borehole & Water',
    priceUSD: 240.00,
    unit: 'Complete Kit (Pump + Control Box + 50m Cable)',
    town: 'Mutare',
    supplier: 'Manicaland Water Engineering',
    inStock: true,
    verifiedDate: 'Today, 10:00 AM',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    description: 'High durability stainless steel body, perfect for 4-inch boreholes. Includes control box and safety rope.',
    tillNumber: 'Stanbic Bank Nostro #021948291',
    specs: ['Power: 0.75kW / 1HP', 'Max Head: 65m', 'Outlet: 1.25 inch']
  },
  {
    id: 'p6',
    name: 'High Density Building Bricks (Standard Stock)',
    category: 'Building Materials',
    priceUSD: 0.12,
    unit: 'Per Brick',
    town: 'Harare',
    supplier: 'Ruwa Brick & Clay Industries',
    inStock: true,
    verifiedDate: 'Today, 11:00 AM',
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80',
    description: 'Kiln-fired solid clay bricks for durable residential and commercial walling.',
    tillNumber: 'EcoCash Merchant *151*2*2* 33910',
    specs: ['Strength: 7MPa', 'Standard Size', 'Kiln Fired']
  },
  {
    id: 'p7',
    name: 'Hybrid Solar Water Pumping Inverter & Pump Set',
    category: 'Solar & Power',
    priceUSD: 420.00,
    unit: 'System Set',
    town: 'Mutasa',
    supplier: 'Mutasa Eco-Power Hub',
    inStock: true,
    verifiedDate: 'Today, 08:00 AM',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=600&q=80',
    description: 'Direct solar DC water pumping system for irrigation and livestock watering without ZESA or generator costs.',
    tillNumber: 'InnBucks Till #55102',
    specs: ['Max Flow: 5000L/hr', 'PV Input up to 1500W', 'MPPT Controller Built-in']
  },
  {
    id: 'p8',
    name: 'Hybrid Seed Maize (SC727 - 25kg)',
    category: 'Farming & Agro',
    priceUSD: 75.00,
    unit: '25kg Bag',
    town: 'Harare',
    supplier: 'Seed Co Zimbabwe Official Depot',
    inStock: true,
    verifiedDate: 'Today, 09:30 AM',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    description: 'Certified drought-tolerant high yield hybrid maize seed suitable for Natural Regions II and III.',
    tillNumber: 'EcoCash Merchant *151*2*2* 88219',
    specs: ['Maturity: Medium', 'Yield Potential: 10-14 tonnes/ha', 'Treated']
  }
];

export const MOCK_VERIFICATIONS: VerificationStory[] = [
  {
    id: 'v1',
    buyerName: 'Tendai Moyo',
    location: 'Leeds, UK',
    item: '40 bags of Portland Cement & Roofing Sheets',
    destinationTown: 'Mutasa (Hauna)',
    date: 'Yesterday',
    quoteTimeHours: 1.5,
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f24e9?auto=format&fit=crop&w=600&q=80',
    testimonial: 'I used to send money to my uncle for building materials and never got receipts or exact quantities. With ZimProof, I got 3 shop quotes in 45 minutes, paid the hardware store till directly, and received a WhatsApp video of the loaded truck before dispatch!'
  },
  {
    id: 'v2',
    buyerName: 'Chipo Mutasa',
    location: 'Johannesburg, SA',
    item: '5kVA Solar Kit & Batteries',
    destinationTown: 'Mutare',
    date: '2 days ago',
    quoteTimeHours: 1.8,
    photoUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
    testimonial: 'My parents in Chikanga had no power for weeks. I ordered through ZimProof Direct, paid the supplier via InnBucks directly, and the team physically verified the serial numbers on video call. Absolute peace of mind!'
  },
  {
    id: 'v3',
    buyerName: 'Farai Chikwama',
    location: 'Reading, UK',
    item: 'Compound D & Seed Maize for Rural Homestead',
    destinationTown: 'Rusape',
    date: '3 days ago',
    quoteTimeHours: 1.2,
    photoUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    testimonial: 'Farming inputs delivered straight to my elderly mother in Rusape. Zero cash sent to random runners. The invoice had the official store till and GPS location.'
  }
];

export const INITIAL_REQUESTS: BuyerRequest[] = [
  {
    id: 'req-901',
    category: 'Building Materials',
    itemDescription: '50 bags Cement + 15 Harvey Tile sheets',
    quantity: 'As specified',
    town: 'Mutasa',
    buyerType: 'Diaspora (UK)',
    whatsapp: '+44 7900 123456',
    createdAt: '1 hour ago',
    status: 'Quotes Sent'
  },
  {
    id: 'req-902',
    category: 'Solar & Power',
    itemDescription: '3kW Inverter + 2x 200Ah Gel Batteries',
    quantity: '1 Complete System',
    town: 'Mutare',
    buyerType: 'Diaspora (SA)',
    whatsapp: '+27 82 555 0192',
    createdAt: '3 hours ago',
    status: 'Direct Paid'
  },
  {
    id: 'req-903',
    category: 'Farming & Agro',
    itemDescription: 'Compound D (10 bags) & Ammonium Nitrate (10 bags)',
    quantity: '20 bags total',
    town: 'Rusape',
    buyerType: 'Local Zimbabwe',
    whatsapp: '+263 77 234 5678',
    createdAt: '5 hours ago',
    status: 'Pending 3 Quotes'
  }
];

export const MOCK_FAQS: FAQItem[] = [
  {
    question: 'How do I know the till number or bank account is real?',
    answer: 'ZimProof Direct strictly vets local registered hardware stores, agro-dealers, and solar distributors. You only pay directly to the verified corporate till number, merchant code, or registered corporate bank account of the actual shop—we never receive, hold, or touch your purchase money.'
  },
  {
    question: 'Do you hold my money or act as a wallet?',
    answer: 'No! We are 100% zero-custody. We do not hold funds, operate escrow wallets, or charge transaction percentages on your payment. You pay the supplier directly using your preferred channel (InnBucks, EcoCash, Nostro bank transfer, or swipe).'
  },
  {
    question: 'How fast is verification and sourcing in Mutasa, Mutare and nationwide?',
    answer: 'Our ground verification agents operate across Mutare, Mutasa (Hauna/Mandeya), Rusape, Harare, and Bulawayo. Once you submit what you need, we deliver 3 competitive local shop quotes to your WhatsApp within 2 hours.'
  },
  {
    question: 'What kind of proof do I receive before dispatch?',
    answer: 'Before the goods are loaded or handed over for collection/delivery, our agent conducts a live WhatsApp video call or sends timestamped GPS-tagged photos showing the exact items, quantity, store invoice, and serial numbers.'
  },
  {
    question: 'What is the fee for sourcing and verification?',
    answer: 'Getting 3 quotes and checking stock is 100% FREE for buyers and diaspora families. Verified partner suppliers cover a small referral commission (5%-8%) to sustain our ground agents and verification operations.'
  }
];
