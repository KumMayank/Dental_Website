export const SERVICES = [
  {
    id: "general-dentistry",
    slug: "general-dentistry",
    title: "General Dentistry",
    category: "Preventative",
    shortDescription: "Comprehensive oral exams, digital X-rays, cavity fillings, and proactive check-ups to maintain pristine oral health.",
    fullDescription: "General dentistry is the foundation of lifelong oral health. At SmileCare Dental Studio, our comprehensive preventative examinations detect early signs of decay, gum disease, and oral health abnormalities before they evolve into complex conditions. We use high-definition intraoral cameras and ultra-low-radiation 3D imaging to give you a complete view of your smile.",
    icon: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Early detection of cavities and gum inflammation",
      "Gentle, tooth-colored composite restorations",
      "Digital low-radiation diagnostic screening",
      "Custom preventative oral care strategy"
    ],
    duration: "45 - 60 minutes",
    estimatedCost: "$95 - $220",
    recommendedFrequency: "Every 6 months",
    faqs: [
      {
        question: "How often should I visit for a general check-up?",
        answer: "We recommend visiting every six months for a comprehensive check-up and professional hygiene cleaning to avoid unexpected dental emergencies."
      },
      {
        question: "Are dental digital X-rays safe?",
        answer: "Yes, our cutting-edge digital radiography reduces radiation exposure by up to 85% compared to traditional dental film."
      }
    ]
  },
  {
    id: "teeth-cleaning",
    slug: "teeth-cleaning",
    title: "Teeth Cleaning & Hygiene",
    category: "Preventative",
    shortDescription: "Gentle ultrasonic scaling, stain buffing, and enamel fluoridation for radiant breath and disease-free gums.",
    fullDescription: "Even with diligent daily brushing and flossing, mineralized tartar deposits can accumulate along the gumline. Our specialized dental hygienists utilize state-of-the-art ultrasonic scaling and airflow polishing to painlessly eliminate plaque, stains from coffee or tea, and harmful bacterial colonies.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Painless ultrasonic tartar removal",
      "Elimination of persistent bad breath (halitosis)",
      "Polishing away stubborn coffee, tea, and tobacco stains",
      "Protective enamel fluoride varnish application"
    ],
    duration: "40 - 50 minutes",
    estimatedCost: "$110 - $180",
    recommendedFrequency: "Every 6 months",
    faqs: [
      {
        question: "Will teeth cleaning hurt if I have sensitive gums?",
        answer: "Our team applies topical numbing gels and uses gentle micro-ultrasonic tips designed for maximum patient comfort."
      }
    ]
  },
  {
    id: "teeth-whitening",
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    category: "Cosmetic",
    shortDescription: "In-office LED laser whitening and custom home-use kits that lift deep stains up to 8 shades in a single session.",
    fullDescription: "Transform dull, discolored teeth into a luminous, confident smile. SmileCare offers clinically proven in-clinic Zoom laser whitening and bespoke take-home whitening trays. Our medical-grade whitening agents safely penetrate enamel pores to break down deep-set stains while preserving enamel integrity.",
    icon: "Sun",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Lightens enamel by up to 8 shades in just 60 minutes",
      "Formulated with desensitizing minerals for zero discomfort",
      "Immediate, photo-ready results for special occasions",
      "Includes customized maintenance trays for prolonged brilliance"
    ],
    duration: "60 minutes",
    estimatedCost: "$280 - $450",
    recommendedFrequency: "Once a year or as needed",
    faqs: [
      {
        question: "How long do teeth whitening results last?",
        answer: "With proper oral care and minimal consumption of staining beverages, results generally last between 12 to 24 months."
      }
    ]
  },
  {
    id: "dental-implants",
    slug: "dental-implants",
    title: "Dental Implants",
    category: "Restorative",
    shortDescription: "Permanent, bio-compatible titanium tooth replacements that look, feel, and function just like your natural teeth.",
    fullDescription: "Dental implants are the gold standard for replacing missing teeth. Consisting of medical-grade titanium posts surgically fused with the jawbone, they provide a permanent anchor for custom handcrafted porcelain crowns. Restore your bite strength, facial contours, and self-confidence permanently.",
    icon: "Anchor",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Permanent solution that can last a lifetime",
      "Prevents bone loss and preserves facial structure",
      "100% natural chewing capability and aesthetics",
      "No damage to adjacent healthy teeth unlike bridges"
    ],
    duration: "2-3 appointments over 3-6 months",
    estimatedCost: "$1,800 - $3,500 per tooth",
    recommendedFrequency: "Permanent",
    faqs: [
      {
        question: "Is dental implant surgery painful?",
        answer: "The procedure is performed under local anesthesia or sedation. Most patients report feeling only mild pressure and find recovery comparable to a simple extraction."
      }
    ]
  },
  {
    id: "root-canal-treatment",
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    category: "Restorative",
    shortDescription: "Gentle rotary endodontic therapy designed to eliminate severe toothache, eradicate infection, and save your natural tooth.",
    fullDescription: "When tooth decay or trauma penetrates into the living dental pulp, a root canal is the definitive treatment to relieve acute pain and save the natural tooth from extraction. Using modern computerized rotary endodontics and magnification optics, our specialists make root canals comfortable, precise, and fast.",
    icon: "HeartPulse",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Immediate relief from throbbing tooth pain",
      "Saves your natural tooth structure for decades",
      "Precision apex-locator technology prevents re-infection",
      "Completed in 1 or 2 comfortable, stress-free visits"
    ],
    duration: "60 - 90 minutes",
    estimatedCost: "$650 - $1,100",
    recommendedFrequency: "As clinically required",
    faqs: [
      {
        question: "Is a root canal painful?",
        answer: "Contrary to popular myth, modern root canals alleviate pain rather than cause it. With advanced local anesthesia, you will feel practically nothing during the visit."
      }
    ]
  },
  {
    id: "braces-orthodontics",
    slug: "braces-orthodontics",
    title: "Braces & Orthodontics",
    category: "Orthodontics",
    shortDescription: "Clear aligners (Invisalign), ceramic brackets, and traditional orthodontics to achieve perfectly aligned teeth and a healthy bite.",
    fullDescription: "Whether you are seeking discrete clear aligners or robust precision braces for children and teens, our orthodontic department delivers customized smile alignment. We align crowded, spaced, or misaligned bites to enhance both facial aesthetics and chewing efficiency.",
    icon: "Smile",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Virtually invisible clear aligner options available",
      "Corrects overbites, underbites, crossbites, and crowding",
      "Digital 3D simulation of your smile outcome before starting",
      "Custom plans for kids, adolescents, and working adults"
    ],
    duration: "6 - 18 months treatment plan",
    estimatedCost: "$2,400 - $4,800",
    recommendedFrequency: "Monthly check-ins during treatment",
    faqs: [
      {
        question: "How do clear aligners compare to conventional braces?",
        answer: "Clear aligners are removable for dining and oral hygiene, nearly invisible, and avoid dietary restrictions. Braces are ideal for more complex skeletal alignment."
      }
    ]
  },
  {
    id: "cosmetic-dentistry",
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    category: "Cosmetic",
    shortDescription: "Full smile makeovers, composite bonding, and gingival contouring designed to craft your dream smile harmony.",
    fullDescription: "Cosmetic dentistry is where artistic craftsmanship meets scientific precision. Our aesthetic dental team designs customized smile makeovers that harmonize tooth shape, proportion, color, and lip dynamics, giving you an unforgettable, camera-ready smile.",
    icon: "Gem",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Custom aesthetic smile design tailored to facial contours",
      "Minimally invasive composite bonding for chips & gaps",
      "Gum contouring for gummy smiles",
      "Digital mock-up review prior to any physical work"
    ],
    duration: "1 - 3 sessions",
    estimatedCost: "$350 - $2,500+",
    recommendedFrequency: "Customized",
    faqs: [
      {
        question: "Can I preview my new smile before undergoing cosmetic procedures?",
        answer: "Yes, we create high-definition digital smile simulations and intraoral trial mock-ups so you can see and approve the aesthetics first."
      }
    ]
  },
  {
    id: "dental-crowns-bridges",
    slug: "dental-crowns-bridges",
    title: "Dental Crowns & Bridges",
    category: "Restorative",
    shortDescription: "Custom handcrafted zirconia and all-ceramic crowns to restore cracked, fractured, or missing teeth seamlessly.",
    fullDescription: "When teeth suffer significant structural damage or when a tooth gap requires bridging, our precision-milled monolithic zirconia and lithium disilicate (E.max) crowns provide unparalleled strength and lifelike light translucency.",
    icon: "Crown",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "100% metal-free biocompatible ceramic materials",
      "Matched impeccably to your surrounding tooth shades",
      "Withstands heavy masticatory chewing pressures",
      "Prevents remaining teeth from shifting out of position"
    ],
    duration: "2 visits (digitally scanned)",
    estimatedCost: "$750 - $1,400 per unit",
    recommendedFrequency: "10 - 15+ years lifespan",
    faqs: [
      {
        question: "How long does a dental crown last?",
        answer: "With good daily hygiene and routine checkups, modern ceramic crowns routinely last 15 years or more."
      }
    ]
  },
  {
    id: "pediatric-dentistry",
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    category: "Pediatric",
    shortDescription: "Child-friendly, fear-free dental visits, protective pit & fissure sealants, and early orthodontic guidance for kids.",
    fullDescription: "We believe positive early dental experiences set children up for a lifetime of healthy dental habits. Our gentle pediatric team creates a playful, warm, and comforting environment equipped with fun educational tools to eliminate dental anxiety in young patients.",
    icon: "Baby",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Warm, playful, and completely non-threatening atmosphere",
      "Cavity prevention with dental sealants and fluoride",
      "Gentle habit correction (thumb sucking, tongue thrust)",
      "Pediatric emergency care and sports mouthguards"
    ],
    duration: "30 - 45 minutes",
    estimatedCost: "$75 - $150",
    recommendedFrequency: "Every 6 months",
    faqs: [
      {
        question: "At what age should my child first see a dentist?",
        answer: "The American Academy of Pediatric Dentistry recommends bringing your child when their first tooth erupts or by their first birthday."
      }
    ]
  },
  {
    id: "wisdom-tooth-removal",
    slug: "wisdom-tooth-removal",
    title: "Wisdom Tooth Removal",
    category: "Surgical",
    shortDescription: "Safe, minimally invasive surgical extraction of impacted third molars with modern sedation and rapid recovery care.",
    fullDescription: "Impacted or misaligned wisdom teeth can cause severe overcrowding, cysts, nerve pain, and damage to adjacent molars. Our oral surgical specialists perform atraumatic extractions utilizing 3D cone beam CT scanning to pinpoint nerve canals with zero guesswork.",
    icon: "Scissors",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Relief from recurrent jaw pain and swollen gum flaps",
      "Prevents root resorption and damage to second molars",
      "Comprehensive sedation options for completely relaxed visits",
      "Accelerated recovery protocol with detailed post-op kit"
    ],
    duration: "45 - 60 minutes",
    estimatedCost: "$250 - $550 per tooth",
    recommendedFrequency: "Single procedure",
    faqs: [
      {
        question: "How long does it take to recover after wisdom tooth extraction?",
        answer: "Most patients return to school or desk work within 48 to 72 hours, with complete soft tissue healing in 1 to 2 weeks."
      }
    ]
  },
  {
    id: "dental-veneers",
    slug: "dental-veneers",
    title: "Porcelain Dental Veneers",
    category: "Cosmetic",
    shortDescription: "Ultra-thin, handcrafted porcelain shells bonded to the front of teeth for instant Hollywood-caliber symmetry and brightness.",
    fullDescription: "Dental veneers are custom-sculpted, razor-thin shells of dental porcelain bonded to the anterior surfaces of your teeth. They flawlessly conceal chips, permanent staining, minor misalignments, uneven lengths, and small gaps with minimal enamel preparation.",
    icon: "Layers",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Stain-resistant porcelain retains permanent brightness",
      "Corrects shape, size, color, and spacing flaws simultaneously",
      "Conservative enamel preparation preserving natural tooth core",
      "Handcrafted by master dental ceramists"
    ],
    duration: "2 - 3 visits",
    estimatedCost: "$850 - $1,600 per tooth",
    recommendedFrequency: "15 - 20+ years lifespan",
    faqs: [
      {
        question: "Are veneers permanent?",
        answer: "Yes, because a micro-layer of enamel is shaped to seat the veneer flush, the process is considered irreversible and offers lasting beauty for decades."
      }
    ]
  },
  {
    id: "emergency-dental-care",
    slug: "emergency-dental-care",
    title: "Emergency Dental Care",
    category: "Surgical",
    shortDescription: "Same-day priority treatment for severe toothaches, knocked-out teeth, broken crowns, dental trauma, and urgent abscesses.",
    fullDescription: "Dental emergencies never happen at a convenient time. SmileCare Dental Studio reserves daily emergency appointments to treat acute dental crises immediately. Whether you suffer sudden excruciating pulpitis, a sports collision injury, or a broken bridge, our emergency team is on standby.",
    icon: "AlertCircle",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80",
    bannerImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    benefits: [
      "Same-day emergency appointments guaranteed",
      "Immediate local pain management and stabilization",
      "Repositioning and splinting of avulsed or loosened teeth",
      "Direct emergency phone line accessible 7 days a week"
    ],
    duration: "Immediate priority",
    estimatedCost: "$120 - $350 (Exam + Stabilization)",
    recommendedFrequency: "On demand 24/7 support",
    faqs: [
      {
        question: "What should I do if a tooth gets knocked out?",
        answer: "Handle the tooth only by the crown (never the root), rinse gently with water if dirty, place it back in the socket or store it in cold milk, and reach our clinic within 60 minutes."
      }
    ]
  }
];

export const SERVICE_CATEGORIES = ["All", "Preventative", "Cosmetic", "Restorative", "Orthodontics", "Surgical", "Pediatric"];
