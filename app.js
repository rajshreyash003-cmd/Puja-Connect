/* ==========================================
   PujaConnect - Shared Data & Utilities
   ========================================== */

// ==================== DEMO DATA ====================
const PC_DATA = {

  // --- Puja Services ---
  pujas: [
    {
      id: 'p001',
      name: 'Satyanarayan Katha',
      slug: 'satyanarayan-katha',
      category: 'Vrat & Katha',
      description: 'A sacred puja dedicated to Lord Vishnu performed for blessings, prosperity, and fulfillment of wishes.',
      duration: '3–4 hours',
      samagri: ['Panchamrit', 'Flowers', 'Fruits', 'Incense', 'Sindoor', 'Wheat flour for prasad'],
      priceRange: '₹2,100 – ₹5,100',
      minPrice: 2100,
      homeAvailable: true,
      templeAvailable: true,
      // Puja thali / Satyanarayan worship offering
      //image: 'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=600&q=80',
      image: 'https://www.bing.com/th/id/OIP.UPMaL0_71mWXe1nrnI7DvQHaLH?w=193&h=290&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2',
      emoji: '🙏',
      rating: 4.8,
      bookings: 1240
    },
    {
      id: 'p002',
      name: 'Griha Pravesh',
      slug: 'griha-pravesh',
      category: 'Ceremony',
      description: 'Sacred house-warming ceremony to bless a new home and invite divine energy and prosperity.',
      duration: '4–5 hours',
      samagri: ['Kalash', 'Coconut', 'Mango leaves', 'Flowers', 'Havan Samagri', 'Kumkum'],
      priceRange: '₹5,100 – ₹11,000',
      minPrice: 5100,
      homeAvailable: true,
      templeAvailable: false,
      // Door with marigold garland / housewarming
      //image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80',
      image: 'https://th.bing.com/th/id/OIP.p090AjgmlyKuch8wRpR8KQHaEK?w=304&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🏠',
      rating: 4.9,
      bookings: 890
    },
    {
      id: 'p003',
      name: 'Ganesh Puja',
      slug: 'ganesh-puja',
      category: 'Festival Puja',
      description: 'Worship of Lord Ganesha to remove obstacles, bring success and good fortune before any new beginning.',
      duration: '1–2 hours',
      samagri: ['Modak', 'Durva grass', 'Red flowers', 'Laddoo', 'Incense sticks'],
      priceRange: '₹1,100 – ₹3,100',
      minPrice: 1100,
      homeAvailable: true,
      templeAvailable: true,
      // Ganesha idol / festival
      image: 'https://th.bing.com/th/id/OIP.p_xmoyoj2uYDJ_7u0zsU1AHaDt?w=310&h=174&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🐘',
      rating: 4.7,
      bookings: 2100
    },
    {
      id: 'p004',
      name: 'Rudrabhishek',
      slug: 'rudrabhishek',
      category: 'Shiva Puja',
      description: 'Powerful Shiva abhishek ritual using milk, honey, curd and sacred items for blessings and moksha.',
      duration: '2–3 hours',
      samagri: ['Milk', 'Honey', 'Curd', 'Gangajal', 'Bel patra', 'Rudraksha'],
      priceRange: '₹3,100 – ₹7,100',
      minPrice: 3100,
      homeAvailable: true,
      templeAvailable: true,
      // Shiva lingam / abhishek
      image: 'https://th.bing.com/th/id/OIP.VdIgHvIMDg_z2-xWFEHR1AHaFj?w=231&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🔱',
      rating: 4.9,
      bookings: 760
    },
    {
      id: 'p005',
      name: 'Havan / Yagya',
      slug: 'havan-yagya',
      category: 'Havan',
      description: 'Sacred fire ritual (Homa) to purify the environment and invoke divine blessings for health and prosperity.',
      duration: '2–4 hours',
      samagri: ['Havan kund', 'Ghee', 'Havan samagri', 'Camphor', 'Wood', 'Flowers'],
      priceRange: '₹4,100 – ₹15,000',
      minPrice: 4100,
      homeAvailable: true,
      templeAvailable: true,
      // Sacred fire / havan
      image: 'https://th.bing.com/th/id/OIP.r4zNFdL4FtIvkW8Ugv4KnQHaGN?w=220&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🔥',
      rating: 4.8,
      bookings: 540
    },
    {
      id: 'p006',
      name: 'Naamkaran',
      slug: 'naamkaran',
      category: 'Sanskar',
      description: 'The sacred naming ceremony for a newborn, performed on the 11th or 12th day to bless the child.',
      duration: '2–3 hours',
      samagri: ['Kalash', 'Honey', 'Ghee', 'Flowers', 'New clothes', 'Jaggery'],
      priceRange: '₹2,100 – ₹5,100',
      minPrice: 2100,
      homeAvailable: true,
      templeAvailable: true,
      // Baby / newborn
      image: 'https://th.bing.com/th/id/OIP.SDlIyBcTdbyQa91p2eVSuwHaDo?w=299&h=171&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '👶',
      rating: 4.7,
      bookings: 430
    },
    {
      id: 'p007',
      name: 'Mundan Ceremony',
      slug: 'mundan',
      category: 'Samskar',
      description: "The first haircut ceremony for children, symbolizing the child's first step in life as per vedic traditions.",
      duration: '1–2 hours',
      samagri: ['Kalash', 'Coconut', 'Yellow thread', 'Turmeric', 'Flowers'],
      priceRange: '₹1,500 – ₹3,500',
      minPrice: 1500,
      homeAvailable: true,
      templeAvailable: true,
      // Child / family blessing
      image: 'https://th.bing.com/th/id/OIP.0oUxRlHUa2eHEdyMR2AbQQHaEJ?w=282&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '✂️',
      rating: 4.6,
      bookings: 380
    },
    {
      id: 'p008',
      name: 'Vivah / Marriage Puja',
      slug: 'vivah-puja',
      category: 'Marriage',
      description: 'Complete vedic marriage ceremony including all rituals, satthphere, kanyadaan and mangalsutra dharana.',
      duration: '6–8 hours',
      samagri: ['Havan kund', 'Sindoor', 'Mangalsutra', 'Flowers', 'Ghee', 'Sacred threads'],
      priceRange: '₹11,000 – ₹31,000',
      minPrice: 11000,
      homeAvailable: true,
      templeAvailable: true,
      // Indian wedding / bride
      image: 'https://5.imimg.com/data5/SELLER/Default/2026/2/586186294/QV/EQ/JM/101374009/1769415807687-1000x1000.png',
      emoji: '💍',
      rating: 4.9,
      bookings: 650
    },
    {
      id: 'p009',
      name: 'Navgraha Shanti',
      slug: 'navgraha-shanti',
      category: 'Shanti Puja',
      description: 'Nine planet propitiation puja to overcome malefic planetary influences and invite peace and success.',
      duration: '3–4 hours',
      samagri: ['9 types of grains', 'Colored cloths', 'Incense', 'Flowers', 'Ghee', 'Lamps'],
      priceRange: '₹5,100 – ₹11,000',
      minPrice: 5100,
      homeAvailable: true,
      templeAvailable: true,
      // Stars / night sky / planets
      image: 'https://th.bing.com/th/id/OIP.eam1beAJHH-EOEHFAen3IwHaHa?w=206&h=205&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '⭐',
      rating: 4.7,
      bookings: 290
    },
    {
      id: 'p010',
      name: 'Lakshmi Puja',
      slug: 'lakshmi-puja',
      category: 'Festival Puja',
      description: 'Goddess Lakshmi worship for wealth, abundance, prosperity, and blessings on Diwali or any auspicious occasion.',
      duration: '1–2 hours',
      samagri: ['Lotus flowers', 'Coins', 'Incense', 'Diya', 'Sweets', 'Red cloth'],
      priceRange: '₹1,100 – ₹4,100',
      minPrice: 1100,
      homeAvailable: true,
      templeAvailable: true,
      // Diya / lamp / Diwali
      image: 'https://th.bing.com/th/id/OIP.QAtsqy9_d8TBjCn-u3FvfAHaE4?w=261&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🪔',
      rating: 4.8,
      bookings: 1560
    },
    {
      id: 'p011',
      name: 'Pitru Tarpan',
      slug: 'pitru-tarpan',
      category: 'Ancestral',
      description: 'Sacred offerings and prayers for ancestors during Pitru Paksha for their peace and moksha.',
      duration: '2–3 hours',
      samagri: ['Black sesame', 'Water', 'Kush grass', 'Barley', 'Sacred thread'],
      priceRange: '₹2,100 – ₹5,100',
      minPrice: 2100,
      homeAvailable: true,
      templeAvailable: true,
      // River / ghat / sacred water ritual
      image: 'https://th.bing.com/th/id/OIP.AqMJ0TCiSIUVfWj1hNix5gHaHa?w=172&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🌊',
      rating: 4.6,
      bookings: 180
    },
    {
      id: 'p012',
      name: 'Vastu Shanti',
      slug: 'vastu-shanti',
      category: 'Shanti Puja',
      description: 'Vastu shastra puja to harmonize the cosmic energies of your home or office for peace and prosperity.',
      duration: '3–5 hours',
      samagri: ['Navratna stones', 'Havan samagri', 'Kalash', 'Copper vessel', 'Flowers'],
      priceRange: '₹7,100 – ₹21,000',
      minPrice: 7100,
      homeAvailable: true,
      templeAvailable: false,
      // Temple architecture / sacred geometry
      image: 'https://th.bing.com/th/id/OIP.aUQNYevFWo01BHqzzwfBfAHaHa?w=170&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      emoji: '🏛️',
      rating: 4.7,
      bookings: 210
    }
  ],

  // --- Pandits ---
  pandits: [
    {
      id: 'pan001',
      name: 'Pandit Ramesh Sharma',
      email: 'ramesh.sharma@pujaconnect.com',
      phone: '+91 98765 43210',
      location: 'Mumbai, Maharashtra',
      city: 'Mumbai',
      state: 'Maharashtra',
      experience: 18,
      languages: ['Hindi', 'Sanskrit', 'Marathi'],
      specialization: 'Vedic Rituals & Marriage Ceremonies',
      bio: 'Pandit Ramesh Sharma is a highly respected Vedic priest with over 18 years of experience in conducting various Hindu rituals and ceremonies. He completed his studies from Varanasi Sanskrit Vishwavidyalaya and has conducted thousands of ceremonies across Maharashtra and beyond. He specializes in Vivah ceremonies, Griha Pravesh, and various Shanti pujas.',
      supportedPujas: ['p001', 'p002', 'p004', 'p005', 'p008', 'p009'],
      pricePerPuja: 3500,
      verified: true,
      rating: 4.9,
      totalReviews: 234,
      availableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'RS',
      featured: true
    },
    {
      id: 'pan002',
      name: 'Pandit Suresh Tripathi',
      email: 'suresh.tripathi@pujaconnect.com',
      phone: '+91 87654 32109',
      location: 'Delhi, Delhi',
      city: 'Delhi',
      state: 'Delhi',
      experience: 22,
      languages: ['Hindi', 'Sanskrit', 'English'],
      specialization: 'Shiva Puja & Havan Ceremonies',
      bio: 'With 22 years of sacred practice, Pandit Suresh Tripathi is one of Delhi\'s most sought-after Vedic priests. A graduate of Kashi Vidyapeeth, he has mastered the art of Rudrabhishek, Shiva Puja, and elaborate Havan ceremonies. His melodious Vedic chanting creates a deeply spiritual atmosphere.',
      supportedPujas: ['p004', 'p005', 'p001', 'p003', 'p009', 'p012'],
      pricePerPuja: 4200,
      verified: true,
      rating: 4.8,
      totalReviews: 189,
      availableDays: ['Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'ST',
      featured: true
    },
    {
      id: 'pan003',
      name: 'Pandit Vikram Joshi',
      email: 'vikram.joshi@pujaconnect.com',
      phone: '+91 76543 21098',
      location: 'Pune, Maharashtra',
      city: 'Pune',
      state: 'Maharashtra',
      experience: 12,
      languages: ['Hindi', 'Marathi', 'Sanskrit'],
      specialization: 'Samskar Rituals & Festival Pujas',
      bio: 'Pandit Vikram Joshi brings a modern yet deeply authentic approach to Vedic ceremonies. Trained under his grandfather, a renowned priest in Pune, he specializes in Samskar rituals including Naamkaran, Mundan, and festival pujas. He ensures every ceremony is conducted with precision and devotion.',
      supportedPujas: ['p003', 'p006', 'p007', 'p010', 'p001'],
      pricePerPuja: 2800,
      verified: true,
      rating: 4.7,
      totalReviews: 156,
      availableDays: ['Monday', 'Tuesday', 'Thursday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'VJ',
      featured: true
    },
    {
      id: 'pan004',
      name: 'Pandit Anand Mishra',
      email: 'anand.mishra@pujaconnect.com',
      phone: '+91 65432 10987',
      location: 'Varanasi, Uttar Pradesh',
      city: 'Varanasi',
      state: 'Uttar Pradesh',
      experience: 30,
      languages: ['Hindi', 'Sanskrit', 'Bhojpuri', 'English'],
      specialization: 'Ancestral Rites & Ganga Puja',
      bio: 'Born in a family of priests in Varanasi, Pandit Anand Mishra carries a 30-year legacy of Vedic knowledge. He is an expert in Pitru Tarpan, Shradh ceremonies, and various ancestral rites performed on the banks of the Ganga. He has also conducted rituals for international clients across 12 countries.',
      supportedPujas: ['p011', 'p004', 'p005', 'p008', 'p001'],
      pricePerPuja: 5100,
      verified: true,
      rating: 5.0,
      totalReviews: 412,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      avatar: null,
      initials: 'AM',
      featured: true
    },
    {
      id: 'pan005',
      name: 'Pandit Deepak Acharya',
      email: 'deepak.acharya@pujaconnect.com',
      phone: '+91 54321 09876',
      location: 'Bangalore, Karnataka',
      city: 'Bangalore',
      state: 'Karnataka',
      experience: 8,
      languages: ['Hindi', 'Kannada', 'Telugu', 'Sanskrit'],
      specialization: 'Vastu Shanti & Griha Pravesh',
      bio: 'Pandit Deepak Acharya is a young, dynamic priest who bridges tradition with accessibility. With 8 years of experience in Vastu Shanti, Griha Pravesh, and South Indian style pujas, he serves clients across Bangalore with punctuality and devotion. He holds a Masters in Vedic Sciences.',
      supportedPujas: ['p002', 'p012', 'p001', 'p003', 'p010'],
      pricePerPuja: 2500,
      verified: true,
      rating: 4.6,
      totalReviews: 98,
      availableDays: ['Wednesday', 'Friday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'DA',
      featured: false
    },
    {
      id: 'pan006',
      name: 'Pandit Krishnamurthy Iyer',
      email: 'krishna.iyer@pujaconnect.com',
      phone: '+91 43210 98765',
      location: 'Chennai, Tamil Nadu',
      city: 'Chennai',
      state: 'Tamil Nadu',
      experience: 25,
      languages: ['Tamil', 'Sanskrit', 'Telugu', 'Malayalam', 'Hindi'],
      specialization: 'South Indian Agamic Rituals',
      bio: 'Pandit Krishnamurthy Iyer is a revered Agamic ritual specialist with 25 years of experience in South Indian temple traditions. Trained at the Sri Vaishnava Parishad, he conducts elaborate pujas, Homams, and Ashtabandha ceremonies with meticulous adherence to Agamic scriptures.',
      supportedPujas: ['p001', 'p004', 'p005', 'p008', 'p009', 'p010'],
      pricePerPuja: 4500,
      verified: true,
      rating: 4.9,
      totalReviews: 267,
      availableDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'KI',
      featured: false
    },
    {
      id: 'pan007',
      name: 'Pandit Gopal Pandey',
      email: 'gopal.pandey@pujaconnect.com',
      phone: '+91 32109 87654',
      location: 'Kolkata, West Bengal',
      city: 'Kolkata',
      state: 'West Bengal',
      experience: 14,
      languages: ['Bengali', 'Hindi', 'Sanskrit'],
      specialization: 'Durga Puja & Bengali Rituals',
      bio: 'Pandit Gopal Pandey is a specialist in Bengali Hindu traditions with 14 years of practice. He has been the chief priest for multiple Durga Puja pandals in Kolkata and specializes in Saraswati Puja, Kali Puja, and other Bengali ritual traditions. He is known for his joyful and devotional approach.',
      supportedPujas: ['p003', 'p005', 'p010', 'p001', 'p011'],
      pricePerPuja: 3200,
      verified: true,
      rating: 4.7,
      totalReviews: 143,
      availableDays: ['Monday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      avatar: null,
      initials: 'GP',
      featured: false
    },
    {
      id: 'pan008',
      name: 'Pandit Srinivas Rao',
      email: 'srinivas.rao@pujaconnect.com',
      phone: '+91 21098 76543',
      location: 'Hyderabad, Telangana',
      city: 'Hyderabad',
      state: 'Telangana',
      experience: 16,
      languages: ['Telugu', 'Sanskrit', 'Hindi', 'English'],
      specialization: 'Vedic Astrology & Shanti Pujas',
      bio: 'Pandit Srinivas Rao combines his expertise in Vedic astrology with priestly services to provide holistic spiritual guidance. With 16 years of experience, he specializes in Navgraha Shanti, Dosh Nivaran pujas, and customized ritual recommendations based on the client\'s horoscope.',
      supportedPujas: ['p009', 'p012', 'p004', 'p005', 'p001'],
      pricePerPuja: 3800,
      verified: true,
      rating: 4.8,
      totalReviews: 178,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday'],
      avatar: null,
      initials: 'SR',
      featured: false
    }
  ],

  // --- Reviews ---
  reviews: [
    {
      id: 'r001',
      panditId: 'pan001',
      userId: 'u001',
      userName: 'Priya Mehta',
      rating: 5,
      date: '2026-10-15',
      puja: 'Griha Pravesh',
      text: 'Pandit Ramesh ji conducted our Griha Pravesh with such devotion and clarity. Every ritual was explained beautifully. Highly recommend!'
    },
    {
      id: 'r002',
      panditId: 'pan001',
      userId: 'u002',
      userName: 'Rajesh Kumar',
      rating: 5,
      date: '2026-10-08',
      puja: 'Satyanarayan Katha',
      text: 'Excellent service. He arrived on time with all the samagri and conducted the puja with great devotion. Will definitely book again.'
    },
    {
      id: 'r003',
      panditId: 'pan002',
      userId: 'u003',
      userName: 'Sunita Yadav',
      rating: 5,
      date: '2026-09-22',
      puja: 'Rudrabhishek',
      text: 'Pandit Suresh ji\'s Rudrabhishek was simply divine. His Sanskrit chanting filled the entire house with positive energy. A truly transformative experience!'
    },
    {
      id: 'r004',
      panditId: 'pan004',
      userId: 'u004',
      userName: 'Alok Tiwari',
      rating: 5,
      date: '2026-10-01',
      puja: 'Pitru Tarpan',
      text: 'Pandit Anand ji guided us through the entire Pitru Tarpan ceremony with deep knowledge and compassion. We felt truly connected to our ancestors.'
    },
    {
      id: 'r005',
      panditId: 'pan003',
      userId: 'u005',
      userName: 'Kavita Desai',
      rating: 5,
      date: '2026-10-20',
      puja: 'Naamkaran',
      text: 'Our baby\'s Naamkaran was magical! Pandit Vikram ji made the ceremony so beautiful and memorable. All guests were very impressed.'
    },
    {
      id: 'r006',
      panditId: 'pan001',
      userId: 'u006',
      userName: 'Meera Gupta',
      rating: 4,
      date: '2026-09-18',
      puja: 'Havan',
      text: 'Very professional and knowledgeable. The Havan ceremony was conducted perfectly. A truly spiritual experience for the whole family.'
    }
  ],

  // --- Testimonials ---
  testimonials: [
    {
      id: 't001',
      name: 'Anjali Verma',
      location: 'Mumbai',
      rating: 5,
      text: 'PujaConnect made our Griha Pravesh so seamless. Found the perfect Pandit in minutes, everything was organized beautifully. Truly divine experience!',
      initials: 'AV'
    },
    {
      id: 't002',
      name: 'Rohit Sharma',
      location: 'Delhi',
      rating: 5,
      text: 'I was skeptical at first but PujaConnect exceeded all expectations. The Pandit was professional, punctual and extremely knowledgeable. 10/10!',
      initials: 'RS'
    },
    {
      id: 't003',
      name: 'Deepa Nair',
      location: 'Bangalore',
      rating: 5,
      text: 'Booked Satyanarayan Katha through PujaConnect. The entire process was smooth, transparent pricing, and the Pandit was absolutely wonderful.',
      initials: 'DN'
    },
    {
      id: 't004',
      name: 'Arun Patel',
      location: 'Ahmedabad',
      rating: 5,
      text: 'The platform is so intuitive and the verified Pandit badge gave us complete confidence. Our son\'s Mundan ceremony was conducted perfectly.',
      initials: 'AP'
    },
    {
      id: 't005',
      name: 'Geeta Krishnan',
      location: 'Chennai',
      rating: 5,
      text: 'Found a brilliant South Indian Pandit for our Navgraha Shanti puja right here in Bangalore through PujaConnect. Absolutely recommend!',
      initials: 'GK'
    },
    {
      id: 't006',
      name: 'Sudhir Mishra',
      location: 'Varanasi',
      rating: 5,
      text: 'The booking confirmation was instant and the Pandit arrived well-prepared. Our Rudrabhishek was a truly transcendental experience. Jai Shiv Shankar!',
      initials: 'SM'
    }
  ],

  // --- FAQ ---
  faqs: [
    {
      q: 'How do I book a Pandit through PujaConnect?',
      a: 'Simply search for your puja type and location, browse verified Pandits, select the one you prefer, choose your date and time slot, fill in the booking form, and confirm. You\'ll receive a unique booking ID instantly.'
    },
    {
      q: 'Are all Pandits on PujaConnect verified?',
      a: 'Yes! Every Pandit on our platform goes through a rigorous verification process including credential verification, background check, and interview. Verified Pandits display a green verified badge on their profile.'
    },
    {
      q: 'What if I need to cancel or reschedule my booking?',
      a: 'You can cancel pending bookings from your User Dashboard. For rescheduling, please contact the Pandit directly or reach our support team. Cancellations made 24 hours before the ceremony are eligible for a full refund.'
    },
    {
      q: 'Does the Pandit bring all the puja samagri?',
      a: 'It depends on the booking option you select. Many Pandits offer packages that include all puja samagri. The required items are listed on each puja service page so you can prepare in advance if needed.'
    },
    {
      q: 'Can I book a Pandit for outstation locations?',
      a: 'Yes! Many Pandits on our platform are available for outstation bookings. Additional travel charges may apply. You can check a Pandit\'s service area on their profile page.'
    },
    {
      q: 'How is the pricing determined?',
      a: 'Pricing is fully transparent. Each Pandit sets their own rates which are clearly displayed on their profile. There are no hidden charges. The price shown during booking is the final amount you pay.'
    },
    {
      q: 'Can I register as a Pandit on PujaConnect?',
      a: 'Absolutely! Click on "Register" and select "Pandit" as your role. Fill in your details, experience, and supported pujas. Our team will verify your credentials and activate your profile within 2–3 business days.'
    }
  ],

  // --- Cities ---
  cities: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Varanasi', 'Chennai', 'Kolkata', 'Hyderabad', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Bhopal', 'Nagpur', 'Indore', 'Chandigarh'],

  // --- Puja Categories ---
  pujaCategories: ['All', 'Vrat & Katha', 'Ceremony', 'Festival Puja', 'Shiva Puja', 'Havan', 'Sanskar', 'Marriage', 'Shanti Puja', 'Ancestral'],

  // --- Languages ---
  languages: ['Hindi', 'Sanskrit', 'English', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Bengali', 'Gujarati', 'Malayalam', 'Bhojpuri'],

  // --- States ---
  states: ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal', 'Telangana', 'Rajasthan', 'Gujarat', 'Madhya Pradesh']
};

// ==================== LOCAL STORAGE HELPERS ====================
const LS = {
  get: (key) => {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  },
  remove: (key) => localStorage.removeItem(key),
  keys: {
    users: 'pc_users',
    currentUser: 'pc_current_user',
    bookings: 'pc_bookings',
    panditProfiles: 'pc_pandit_profiles'
  }
};

// ==================== AUTH UTILITIES ====================
const Auth = {
  isLoggedIn: () => !!LS.get(LS.keys.currentUser),

  getCurrentUser: () => LS.get(LS.keys.currentUser),

  getRole: () => {
    const u = LS.get(LS.keys.currentUser);
    return u ? u.role : null;
  },

  logout: () => {
    LS.remove(LS.keys.currentUser);
    window.location.href = 'index.html';
  },

  requireAuth: (role) => {
    const user = LS.get(LS.keys.currentUser);
    if (!user) { window.location.href = 'login.html'; return false; }
    if (role && user.role !== role) {
      if (user.role === 'admin') window.location.href = 'admin-dashboard.html';
      else if (user.role === 'pandit') window.location.href = 'pandit-dashboard.html';
      else window.location.href = 'user-dashboard.html';
      return false;
    }
    return true;
  },

  seedDemoUsers: () => {
    const users = LS.get(LS.keys.users);
    if (!users || users.length === 0) {
      LS.set(LS.keys.users, [
        { id: 'u001', name: 'Priya Mehta', email: 'priya@demo.com', phone: '9876543210', password: 'demo123', role: 'user', joinDate: '2026-01-15' },
        { id: 'u002', name: 'Rajesh Kumar', email: 'rajesh@demo.com', phone: '8765432109', password: 'demo123', role: 'user', joinDate: '2026-02-10' },
        { id: 'pan_demo', name: 'Pandit Ramesh Sharma', email: 'pandit@demo.com', phone: '7654321098', password: 'demo123', role: 'pandit', panditId: 'pan001', joinDate: '2025-06-01' },
        { id: 'adm001', name: 'Admin User', email: 'admin@demo.com', phone: '6543210987', password: 'admin123', role: 'admin', joinDate: '2025-01-01' }
      ]);
    }
  },

  seedDemoBookings: () => {
    const bookings = LS.get(LS.keys.bookings);
    if (!bookings || bookings.length === 0) {
      LS.set(LS.keys.bookings, [
        {
          id: 'BK2026001', userId: 'u001', panditId: 'pan001', pujaId: 'p002',
          panditName: 'Pandit Ramesh Sharma', pujaName: 'Griha Pravesh',
          date: '2026-11-15', time: '07:00 AM', locationType: 'home',
          address: '12, Shivaji Nagar, Mumbai - 400050', city: 'Mumbai', state: 'Maharashtra',
          phone: '9876543210', amount: 5100, status: 'confirmed',
          createdAt: '2026-10-28T10:30:00', notes: 'Please bring all samagri.'
        },
        {
          id: 'BK2026002', userId: 'u001', panditId: 'pan002', pujaId: 'p004',
          panditName: 'Pandit Suresh Tripathi', pujaName: 'Rudrabhishek',
          date: '2026-10-10', time: '09:00 AM', locationType: 'temple',
          address: 'Shiva Mandir, Andheri West', city: 'Mumbai', state: 'Maharashtra',
          phone: '9876543210', amount: 4200, status: 'completed',
          createdAt: '2026-10-02T14:15:00', notes: ''
        },
        {
          id: 'BK2026003', userId: 'u002', panditId: 'pan001', pujaId: 'p001',
          panditName: 'Pandit Ramesh Sharma', pujaName: 'Satyanarayan Katha',
          date: '2026-11-20', time: '11:00 AM', locationType: 'home',
          address: '45, MG Road, Delhi - 110001', city: 'Delhi', state: 'Delhi',
          phone: '8765432109', amount: 3500, status: 'pending',
          createdAt: '2026-10-30T09:00:00', notes: 'Festival day booking.'
        }
      ]);
    }
  }
};

// ==================== BOOKING UTILITIES ====================
const BookingUtils = {
  generateId: () => {
    const year = new Date().getFullYear();
    const num = String(Math.floor(Math.random() * 90000) + 10000);
    return `BK${year}${num}`;
  },

  getAll: () => LS.get(LS.keys.bookings) || [],

  getByUser: (userId) => BookingUtils.getAll().filter(b => b.userId === userId),

  getByPandit: (panditId) => BookingUtils.getAll().filter(b => b.panditId === panditId),

  getById: (id) => BookingUtils.getAll().find(b => b.id === id),

  add: (booking) => {
    const all = BookingUtils.getAll();
    all.push(booking);
    LS.set(LS.keys.bookings, all);
    return booking;
  },

  updateStatus: (id, status) => {
    const all = BookingUtils.getAll();
    const idx = all.findIndex(b => b.id === id);
    if (idx !== -1) {
      all[idx].status = status;
      all[idx].updatedAt = new Date().toISOString();
      LS.set(LS.keys.bookings, all);
      return true;
    }
    return false;
  },

  isSlotBooked: (panditId, date, time) => {
    return BookingUtils.getAll().some(b =>
      b.panditId === panditId &&
      b.date === date &&
      b.time === time &&
      ['pending', 'confirmed'].includes(b.status)
    );
  }
};

// ==================== PANDIT PROFILE ====================
const PanditUtils = {
  getProfile: (panditId) => {
    const stored = LS.get(LS.keys.panditProfiles) || {};
    const base = PC_DATA.pandits.find(p => p.id === panditId);
    return stored[panditId] ? { ...base, ...stored[panditId] } : base;
  },

  saveProfile: (panditId, profileData) => {
    const stored = LS.get(LS.keys.panditProfiles) || {};
    stored[panditId] = { ...stored[panditId], ...profileData };
    LS.set(LS.keys.panditProfiles, stored);
  },

  getAll: () => PC_DATA.pandits,

  getById: (id) => PanditUtils.getProfile(id)
};

// ==================== UI UTILITIES ====================
const UI = {
  // Toast notification
  toast: (msg, type = 'info', title = '') => {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const icons = { success: '✅', error: '❌', info: '🔔', warning: '⚠️' };
    const titles = { success: 'Success', error: 'Error', info: 'Notice', warning: 'Warning' };

    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <div class="toast-body">
        <div class="toast-title">${title || titles[type]}</div>
        <div class="toast-msg">${msg}</div>
      </div>
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 400);
    }, 3800);
  },

  // Stars renderer
  stars: (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  },

  // Format currency
  currency: (amount) => '₹' + Number(amount).toLocaleString('en-IN'),

  // Format date
  formatDate: (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  },

  // Relative time
  timeAgo: (dateStr) => {
    const now = new Date();
    const d = new Date(dateStr);
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
    return UI.formatDate(dateStr);
  },

  // Truncate text
  truncate: (str, len = 120) => str && str.length > len ? str.slice(0, len) + '...' : str,

  // Modal open/close
  openModal: (id) => {
    const m = document.getElementById(id);
    if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },

  closeModal: (id) => {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
  },

  // Confirm dialog
  confirm: (msg, onYes) => {
    const id = 'confirmModal';
    let modal = document.getElementById(id);
    if (!modal) {
      modal = document.createElement('div');
      modal.id = id;
      modal.className = 'modal-overlay';
      modal.innerHTML = `
        <div class="modal" style="max-width:420px">
          <div class="modal-header">
            <h3 class="modal-title">Confirm Action</h3>
            <button class="modal-close" onclick="UI.closeModal('${id}')"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="modal-body">
            <p style="color:var(--text-muted);font-size:0.95rem" id="${id}_msg"></p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-outline btn-sm" onclick="UI.closeModal('${id}')">Cancel</button>
            <button class="btn btn-secondary btn-sm" id="${id}_yes">Confirm</button>
          </div>
        </div>`;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) UI.closeModal(id); });
    }
    document.getElementById(`${id}_msg`).textContent = msg;
    const yesBtn = document.getElementById(`${id}_yes`);
    yesBtn.onclick = () => { UI.closeModal(id); onYes(); };
    UI.openModal(id);
  },

  // Page loader
  hideLoader: () => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('hidden'), 400);
    }
  },

  // Navbar scroll effect
  initNavbar: () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  // Mobile nav
  initMobileNav: () => {
    const toggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    if (!toggle || !mobileNav) return;
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav || e.target.classList.contains('mobile-nav-link')) {
        toggle.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  },

  // User menu dropdown
  initUserMenu: () => {
    const avatar = document.getElementById('navAvatar');
    const dropdown = document.getElementById('navDropdown');
    if (!avatar || !dropdown) return;
    avatar.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  },

  // Intersection observer for reveal animations
  initReveal: () => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
  },

  // Render navbar auth state
  renderNavAuth: () => {
    const navActionsEl = document.getElementById('navActions');
    const mobileNavActions = document.getElementById('mobileNavActions');
    const user = Auth.getCurrentUser();

    if (!navActionsEl) return;

    if (user) {
      const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
      const dashLink = user.role === 'pandit' ? 'pandit-dashboard.html' : user.role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
      navActionsEl.innerHTML = `
        <div class="nav-user-menu">
          <div class="nav-avatar" id="navAvatar" title="${user.name}">${initials}</div>
          <div class="nav-dropdown" id="navDropdown">
            <div class="nav-dropdown-item" style="pointer-events:none;font-weight:700;color:var(--text)">
              <i class="fa-solid fa-user"></i> ${user.name}
            </div>
            <div class="nav-dropdown-item" style="pointer-events:none;font-size:0.78rem;margin-top:-8px">
              <i class="fa-solid fa-shield-halved" style="color:var(--primary)"></i> ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </div>
            <div class="nav-dropdown-divider"></div>
            <a href="${dashLink}" class="nav-dropdown-item"><i class="fa-solid fa-gauge"></i> Dashboard</a>
            <a href="booking.html" class="nav-dropdown-item"><i class="fa-solid fa-calendar-plus"></i> Book Puja</a>
            <div class="nav-dropdown-divider"></div>
            <div class="nav-dropdown-item" onclick="Auth.logout()" style="color:#dc2626">
              <i class="fa-solid fa-right-from-bracket"></i> Logout
            </div>
          </div>
        </div>`;
      if (mobileNavActions) {
        mobileNavActions.innerHTML = `
          <a href="${dashLink}" class="mobile-nav-link">📊 Dashboard</a>
          <div class="mobile-nav-link" onclick="Auth.logout()" style="color:#dc2626;cursor:pointer">🚪 Logout</div>`;
      }
      UI.initUserMenu();
    } else {
      navActionsEl.innerHTML = `
        <a href="login.html" class="btn btn-outline btn-sm">Login</a>
        <a href="register.html" class="btn btn-primary btn-sm">Register</a>`;
      if (mobileNavActions) {
        mobileNavActions.innerHTML = `
          <a href="login.html" class="mobile-nav-link">🔐 Login</a>
          <a href="register.html" class="mobile-nav-link">📝 Register</a>`;
      }
    }
  },

  // Set active nav link
  setActiveNav: (page) => {
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-page') === page);
    });
  }
};

// ==================== FORM VALIDATION ====================
const Validate = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '')),
  required: (v) => v && v.trim().length > 0,
  minLength: (v, n) => v && v.trim().length >= n,
  match: (v1, v2) => v1 === v2,

  field: (input, rule, errEl, msg) => {
    const valid = rule(input.value);
    input.classList.toggle('error', !valid);
    if (errEl) {
      errEl.textContent = valid ? '' : msg;
      errEl.classList.toggle('show', !valid);
    }
    return valid;
  },

  clearErrors: (form) => {
    form.querySelectorAll('.form-control.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.form-error.show').forEach(el => { el.classList.remove('show'); el.textContent = ''; });
  }
};

// ==================== PANDIT CARD RENDERER ====================
function renderPanditCard(pandit, compact = false) {
  const pujaNames = pandit.supportedPujas.slice(0, 3).map(pid => {
    const puja = PC_DATA.pujas.find(p => p.id === pid);
    return puja ? puja.name : pid;
  });

  return `
    <div class="pandit-card" data-id="${pandit.id}">
      <div class="pandit-card-header">
        <div class="pandit-avatar-placeholder">${pandit.initials}</div>
        <div class="pandit-card-name">${pandit.name}</div>
        ${pandit.verified ? '<span class="badge badge-verified" style="position:relative;z-index:2;margin-top:4px;background:rgba(34,197,94,0.2);border-color:rgba(34,197,94,0.5);color:#86efac"><i class="fa-solid fa-circle-check"></i> Verified</span>' : ''}
      </div>
      <div class="pandit-card-body">
        <div class="pandit-info-row"><i class="fa-solid fa-location-dot"></i><span>${pandit.location}</span></div>
        <div class="pandit-info-row"><i class="fa-solid fa-star" style="color:var(--accent)"></i><span>${pandit.rating} <span style="color:var(--text-light);font-size:0.78rem">(${pandit.totalReviews} reviews)</span></span></div>
        <div class="pandit-info-row"><i class="fa-solid fa-briefcase"></i><span>${pandit.experience} Years Experience</span></div>
        <div class="pandit-info-row"><i class="fa-solid fa-language"></i><span>${pandit.languages.slice(0, 3).join(', ')}</span></div>
        <div class="pandit-tags">
          ${pujaNames.map(n => `<span class="pandit-tag">${n}</span>`).join('')}
          ${pandit.supportedPujas.length > 3 ? `<span class="pandit-tag">+${pandit.supportedPujas.length - 3} more</span>` : ''}
        </div>
        <div class="pandit-price-row">
          <div class="pandit-price">${UI.currency(pandit.pricePerPuja)}<small> / puja</small></div>
          <span class="badge badge-verified"><i class="fa-solid fa-circle" style="font-size:0.5rem"></i> Available</span>
        </div>
      </div>
      <div class="pandit-card-actions">
        <a href="pandit-details.html?id=${pandit.id}" class="btn btn-outline btn-sm" style="flex:1;justify-content:center"><i class="fa-solid fa-user"></i> Profile</a>
        <a href="booking.html?pandit=${pandit.id}" class="btn btn-primary btn-sm" style="flex:1;justify-content:center"><i class="fa-solid fa-calendar-plus"></i> Book</a>
      </div>
    </div>`;
}

// ==================== PUJA CARD RENDERER ====================
// Category-specific gradient backgrounds (used as fallback and tint)
const PUJA_GRADIENTS = {
  'Vrat & Katha': 'linear-gradient(135deg,#c0392b,#8e44ad)',
  'Ceremony': 'linear-gradient(135deg,#e67e22,#d35400)',
  'Festival Puja': 'linear-gradient(135deg,#f39c12,#e74c3c)',
  'Shiva Puja': 'linear-gradient(135deg,#2980b9,#8e44ad)',
  'Havan': 'linear-gradient(135deg,#e55039,#d35400)',
  'Sanskar': 'linear-gradient(135deg,#27ae60,#2980b9)',
  'Marriage': 'linear-gradient(135deg,#e84393,#c0392b)',
  'Shanti Puja': 'linear-gradient(135deg,#16a085,#2980b9)',
  'Ancestral': 'linear-gradient(135deg,#7f8c8d,#2c3e50)',
  'default': 'linear-gradient(135deg,#E87518,#741B25)'
};

function renderPujaCard(puja) {
  const grad = PUJA_GRADIENTS[puja.category] || PUJA_GRADIENTS['default'];
  const emoji = puja.emoji || '🙏';
  return `
    <div class="puja-card" data-id="${puja.id}">
      <div class="puja-card-img">
        <img src="${puja.image}" alt="${puja.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="puja-card-img-fallback" style="display:none;position:absolute;inset:0;background:${grad};align-items:center;justify-content:center;flex-direction:column;gap:10px">
          <span style="font-size:3.5rem;line-height:1">${emoji}</span>
          <span style="font-size:0.9rem;font-weight:700;color:rgba(255,255,255,0.9);text-align:center;padding:0 16px">${puja.name}</span>
        </div>
        <div class="puja-card-img-overlay"></div>
        <div class="puja-card-category">
          <span class="badge badge-primary">${puja.category}</span>
        </div>
        <div class="puja-card-emoji" style="position:absolute;bottom:14px;right:14px;font-size:1.6rem;z-index:3;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5))">${emoji}</div>
      </div>
      <div class="puja-card-body">
        <h3 class="puja-name">${puja.name}</h3>
        <div class="puja-meta">
          <i class="fa-regular fa-clock" style="color:var(--primary)"></i> ${puja.duration}
          <span style="margin:0 4px">•</span>
          <i class="fa-solid fa-star" style="color:var(--accent)"></i> ${puja.rating}
          <span style="margin:0 4px">•</span>
          <span style="color:var(--text-muted)">${(puja.bookings || 0).toLocaleString()} booked</span>
        </div>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:12px;line-height:1.6">${UI.truncate(puja.description, 100)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div class="puja-price">${puja.priceRange}</div>
          <div style="display:flex;gap:4px">
            ${puja.homeAvailable ? '<span style="font-size:0.72rem;background:rgba(34,197,94,0.1);color:#16a34a;border:1px solid rgba(34,197,94,0.25);padding:2px 8px;border-radius:50px;font-weight:600">🏠 Home</span>' : ''}
            ${puja.templeAvailable ? '<span style="font-size:0.72rem;background:rgba(232,117,24,0.1);color:var(--primary);border:1px solid rgba(232,117,24,0.25);padding:2px 8px;border-radius:50px;font-weight:600">🛕 Temple</span>' : ''}
          </div>
        </div>
      </div>
      <div class="puja-card-actions">
        <a href="pujas.html?id=${puja.id}" class="btn btn-outline btn-sm" style="flex:1;justify-content:center">Details</a>
        <a href="booking.html?puja=${puja.id}" class="btn btn-primary btn-sm" style="flex:1;justify-content:center">Book</a>
      </div>
    </div>`;
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  Auth.seedDemoUsers();
  Auth.seedDemoBookings();
  UI.initNavbar();
  UI.initMobileNav();
  UI.renderNavAuth();
  UI.initReveal();
  UI.hideLoader();
});

