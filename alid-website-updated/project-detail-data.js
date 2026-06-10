"use strict";

/* ══════════════════════════════════════════
   ALID — PROJECT DETAIL DATA & LOGIC
   ══════════════════════════════════════════ */

var detailData = [
  /* 0 — Lakshimi Heights */
  {
    title: "Lakshimi Heights",
    location: "📍 Chennai, Tamil Nadu",
    type: "Residential", status: "Completed",
    area: "2.4 Lakh sq.ft", value: "₹180 Cr", year: "2023",
    heroImg: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=85",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=70", label: "Project Walkthrough Tour", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=70", label: "Amenities Overview", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Lakshimi Heights is a landmark luxury residential complex in the heart of Chennai, offering 420 premium apartments across 12 soaring floors. Designed to redefine urban living, this project seamlessly blends contemporary architecture with thoughtfully planned amenities that cater to every lifestyle need.</p><p>The development spans 2.4 lakh sq.ft of built-up area and has been meticulously crafted to provide residents with an elevated quality of life. From its signature glass façade to its lushly landscaped podium gardens, every element of Lakshimi Heights speaks of quality and attention to detail.</p><p>The project is strategically located with excellent connectivity to IT corridors, international schools, hospitals, and entertainment hubs, making it Chennai's most sought-after residential address of 2023.</p>",
    highlights: [
      { icon: "🏠", text: "420 premium 2, 3 & 4 BHK apartments across 12 floors" },
      { icon: "🏊", text: "Olympic-sized rooftop infinity pool with panoramic city views" },
      { icon: "🌳", text: "1.2 acre podium garden with jogging track and meditation zone" },
      { icon: "🎾", text: "World-class clubhouse with gym, squash, badminton & indoor games" },
      { icon: "⚡", text: "100% power backup, solar panels covering 40% of common area energy" },
      { icon: "🛡️", text: "24/7 AI-powered surveillance with biometric access control" }
    ],
    scope: [
      "Structural design and RCC framing — 12 floors + 3 basement levels",
      "Glass curtain wall façade system with low-emission glazing",
      "MEP works — HVAC, electrical, plumbing, firefighting",
      "Clubhouse construction — 18,000 sq.ft with rooftop pool",
      "Landscape design and execution — 1.2 acres of podium gardens",
      "Smart home automation system for all apartments",
      "3-level basement car park — 850 vehicle capacity with EV charging",
      "Solar rooftop plant — 280 kW installed capacity"
    ],
    details: [
      { label: "Client", val: "Lakshimi Properties Pvt. Ltd." },
      { label: "Contract Type", val: "EPC Turnkey" },
      { label: "Configuration", val: "2, 3 & 4 BHK Apartments" },
      { label: "Total Units", val: "420 Apartments" },
      { label: "Floors", val: "G + 12 + 3 Basement" },
      { label: "Parking", val: "850 Vehicles" },
      { label: "Commenced", val: "January 2021" },
      { label: "Completed", val: "March 2023" }
    ],
    quote: { text: "Lakshimi Heights has transformed Chennai's residential landscape. The quality of construction and the thoughtfulness of the amenities is truly world-class.", author: "Mr. K. Ramachandran", role: "Chairman, ALID" }
  },

  /* 1 — Aishwarya Business Park */
  {
    title: "Aishwarya Business Park",
    location: "📍 Coimbatore, Tamil Nadu",
    type: "Commercial", status: "Completed",
    area: "4.8 Lakh sq.ft", value: "₹320 Cr", year: "2022",
    heroImg: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=85",
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1200&q=85",
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70", label: "Business Park Virtual Tour", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=600&q=70", label: "Convention Centre Highlights", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Aishwarya Business Park is Coimbatore's most prestigious commercial address — a 4.8 lakh sq.ft integrated business campus housing 200+ companies, startups, and Fortune 500 enterprises across 6 contemporary towers. Developed to international Grade-A standards, it offers a complete work ecosystem that goes beyond just office space.</p><p>Each tower is designed with 25,000 sq.ft floor plates offering uninterrupted, column-free spaces that can be customised for any business need. The campus features a 1,500-seat convention centre, 5 food courts, a sky lounge at Level 18, curated retail, and comprehensive business support services.</p><p>With LEED Gold certification and a 5-star GRIHA rating, the business park stands as Coimbatore's benchmark for sustainable commercial development and serves as the economic engine of the city's growing tech and textile sectors.</p>",
    highlights: [
      { icon: "🏢", text: "6 towers with 25,000 sq.ft column-free floor plates each" },
      { icon: "🎤", text: "1,500-seat convention and exhibition centre" },
      { icon: "☕", text: "5 themed food courts serving 3,000+ daily meals" },
      { icon: "🌿", text: "LEED Gold certified — 45% energy reduction over baseline" },
      { icon: "🚗", text: "2,400 vehicle basement parking with automated guidance" },
      { icon: "🛜", text: "Campus-wide 10 Gbps fibre network and 5G connectivity" }
    ],
    scope: [
      "6-tower RCC superstructure with post-tensioned flat slabs",
      "High-performance double-skin glass curtain wall façade",
      "1,500-seat convention centre with full AV infrastructure",
      "Centralised building management system (BMS)",
      "MEP — HVAC, electrical HT/LT, fire detection & suppression",
      "Campus landscaping — 2.5 acres of open green areas",
      "Solar PV rooftop — 600 kW generating 8 lakh units annually",
      "4-level basement parking and traffic management system"
    ],
    details: [
      { label: "Client", val: "Aishwarya Commercial Ventures" },
      { label: "Contract Type", val: "Design-Build EPC" },
      { label: "Green Rating", val: "LEED Gold + GRIHA 5-Star" },
      { label: "Total Towers", val: "6 Towers" },
      { label: "Floor Plate", val: "25,000 sq.ft (column-free)" },
      { label: "Convention Hall", val: "1,500 seats" },
      { label: "Commenced", val: "July 2019" },
      { label: "Completed", val: "December 2022" }
    ],
    quote: { text: "Aishwarya Business Park has put Coimbatore on the map as a world-class business destination. The quality and the facilities are simply unmatched in the region.", author: "Mrs. Priya Ramachandran", role: "Joint MD, ALID" }
  },

  /* 2 — Kaveri Boulevard */
  {
    title: "Kaveri Boulevard",
    location: "📍 Madurai, Tamil Nadu",
    type: "Mixed Use", status: "Ongoing",
    area: "6.2 Lakh sq.ft", value: "₹450 Cr", year: "2024",
    heroImg: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=1200&q=85",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=85",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=600&q=70", label: "Kaveri Boulevard — Project Vision", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=70", label: "Construction Progress — Q3 2024", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Kaveri Boulevard is ALID's most ambitious mixed-use development — a 6.2 lakh sq.ft integrated urban destination in Madurai that brings together luxury residences, premium office spaces, a lifestyle retail mall, a 5-star hotel, and curated dining — all in one seamlessly designed campus inspired by the city's rich Dravidian heritage.</p><p>The development's architecture draws from the intricate patterns of Madurai Meenakshi temple, translated into a contemporary built form that creates a distinctive urban landmark. The 14-acre site is designed to function as a self-sufficient urban district, reducing the need for residents and workers to leave the campus for daily necessities.</p><p>Currently under active construction with 68% of structural work complete, Kaveri Boulevard is on track for its phased handover schedule, with the retail and hotel components opening first followed by the residential towers.</p>",
    highlights: [
      { icon: "🏗️", text: "68% structural completion — on track for 2025 handover" },
      { icon: "🏨", text: "200-room 5-star hotel with rooftop banquet and spa" },
      { icon: "🛍️", text: "1.8 lakh sq.ft lifestyle retail mall with 150+ curated brands" },
      { icon: "🏠", text: "320 luxury serviced apartments with hotel facilities access" },
      { icon: "🍽️", text: "Heritage-themed dining street with 28 food & beverage outlets" },
      { icon: "🏛️", text: "Architecture inspired by Madurai's Dravidian temple heritage" }
    ],
    scope: [
      "Master planning and phased development strategy",
      "5-star hotel tower — 28 floors, 200 keys",
      "Residential towers — 2 blocks, G+22 floors, 320 apartments",
      "Retail mall — 3 floors, 1.8 lakh sq.ft of leasable space",
      "Heritage dining street design and construction",
      "Centralised utility plant serving entire campus",
      "Landscaped central plaza and water feature",
      "Integrated smart campus management system"
    ],
    details: [
      { label: "Client", val: "Kaveri Realty Consortium" },
      { label: "Contract Type", val: "Turnkey EPC (Phased)" },
      { label: "Components", val: "Hotel + Retail + Residential" },
      { label: "Hotel", val: "5-Star, 200 Rooms" },
      { label: "Apartments", val: "320 Serviced Units" },
      { label: "Retail Area", val: "1.8 Lakh sq.ft" },
      { label: "Commenced", val: "October 2022" },
      { label: "Expected", val: "Q2 2025 (Phased)" }
    ],
    quote: { text: "Kaveri Boulevard will be Madurai's defining landmark — a place where heritage meets modernity. We are proud to be the builders of this vision.", author: "Dr. Suresh Narayanan", role: "CTO, ALID" }
  },

  /* 3 — Sri Venkateshwara Towers */
  {
    title: "Sri Venkateshwara Towers",
    location: "📍 Tiruppur, Tamil Nadu",
    type: "Residential", status: "Completed",
    area: "1.8 Lakh sq.ft", value: "₹240 Cr", year: "2023",
    heroImg: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=85",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85",
      "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=70", label: "Apartment Walkthrough", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=70", label: "Handover Ceremony 2023", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Sri Venkateshwara Towers is a spiritually inspired premium residential project in Tiruppur that honours the values of peace, family, and divine blessings through its architecture and design. The twin towers offer 280 vastu-compliant 2 and 3 BHK apartments designed for the upwardly mobile families of Tiruppur's thriving textile business community.</p><p>The project features a temple court at ground level, community halls for cultural and religious gatherings, and carefully designed apartments where every room is oriented as per vastu shastra principles to ensure positive energy flow. The towers are designed to age gracefully, with durable materials and timeless architectural elements.</p><p>Sri Venkateshwara Towers was completed ahead of schedule in March 2023 and has achieved 100% occupancy, reflecting the community's trust in the ALID brand.</p>",
    highlights: [
      { icon: "🙏", text: "100% vastu-compliant apartment layouts — every unit certified" },
      { icon: "🏛️", text: "Ground-floor temple court with meditation garden" },
      { icon: "👨‍👩‍👧‍👦", text: "Dedicated children's play zone and senior citizen garden" },
      { icon: "🏘️", text: "Community halls for cultural and religious gatherings" },
      { icon: "✅", text: "100% occupancy achieved within 3 months of handover" },
      { icon: "🔑", text: "Delivered 45 days ahead of committed schedule" }
    ],
    scope: [
      "Twin tower RCC structural frame — G+18 floors each",
      "Vastu-compliant apartment planning and interior layout",
      "Temple court and pooja room design and construction",
      "Landscaped courtyard with meditation and walking paths",
      "Community hall with stage and audio-visual facilities",
      "Children's play area and senior garden with yoga deck",
      "Generator backup — 100% for all apartments",
      "Individual water meters and rainwater harvesting system"
    ],
    details: [
      { label: "Client", val: "Sri Venkateshwara Estates" },
      { label: "Contract Type", val: "EPC Turnkey" },
      { label: "Configuration", val: "2 BHK & 3 BHK" },
      { label: "Total Units", val: "280 Apartments" },
      { label: "Floors", val: "G + 18 (Twin Towers)" },
      { label: "Vastu Cert.", val: "100% of Units" },
      { label: "Commenced", val: "April 2021" },
      { label: "Completed", val: "March 2023" }
    ],
    quote: { text: "Every family that moved into Sri Venkateshwara Towers felt the positive energy of the space. That is the power of vastu-compliant design — and ALID delivered it perfectly.", author: "Sri. K. Ramachandran", role: "Chairman, ALID" }
  },

  /* 4 — Anna Salai Bridge */
  {
    title: "Anna Salai Bridge",
    location: "📍 Chennai, Tamil Nadu",
    type: "Infrastructure", status: "Completed",
    area: "3.2 km", value: "₹680 Cr", year: "2022",
    heroImg: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=1200&q=85",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=85",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=70", label: "Bridge Construction Time-lapse", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70", label: "Inauguration Ceremony", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>The Anna Salai Bridge is a critical urban infrastructure project that has transformed mobility across one of Chennai's most congested arterial corridors. This 3.2 km elevated expressway connects Guindy to Adyar, bypassing 14 major traffic signals and reducing commute times by up to 55% for over 180,000 vehicles that use the corridor daily.</p><p>Constructed using advanced pre-stressed concrete segmental technology, the bridge was built using 2,400 precast segments launched span-by-span using a 250-tonne launching girder — a technically complex method that minimised disruption to traffic below throughout the 3-year construction period.</p><p>The project was delivered to CMDA on time and within the sanctioned budget, and has been awarded the Indian Roads Congress Award for Best Urban Infrastructure Project of 2022.</p>",
    highlights: [
      { icon: "🌉", text: "3.2 km elevated expressway — longest in Chennai at time of completion" },
      { icon: "🚗", text: "Serves 1.8 lakh vehicles daily, reducing commute time by 55%" },
      { icon: "🏆", text: "IRC Award — Best Urban Infrastructure Project 2022" },
      { icon: "⚙️", text: "2,400 precast segments launched using 250T launching girder" },
      { icon: "🚦", text: "Eliminates 14 traffic signals — fully grade-separated" },
      { icon: "🔒", text: "Zero construction-period fatalities over 3-year build" }
    ],
    scope: [
      "Foundation — 240 bored cast-in-situ piles, 1.2–1.5 m dia.",
      "Pier and pier cap construction — 80 piers over 3.2 km",
      "2,400 precast PSC box segments — casting and launching",
      "250-tonne overhead launching girder procurement and operation",
      "Post-tensioning — longitudinal and transverse stressing",
      "Wearing course, road furniture, crash barriers and drainage",
      "Decorative pier cladding and LED bridge lighting",
      "Traffic management and diversions throughout construction"
    ],
    details: [
      { label: "Client", val: "CMDA / Govt. of Tamil Nadu" },
      { label: "Contract Type", val: "EPC (Lump Sum)" },
      { label: "Bridge Type", val: "PSC Box Girder (Segmental)" },
      { label: "Total Length", val: "3.2 km" },
      { label: "Piers", val: "80 Piers @ 40 m spans" },
      { label: "Precast Segs.", val: "2,400 Segments" },
      { label: "Commenced", val: "January 2019" },
      { label: "Completed", val: "August 2022" }
    ],
    quote: { text: "Anna Salai Bridge is not just infrastructure — it is a gift to every Chennaiite who spent hours in traffic. ALID's precision and commitment made it happen on time.", author: "Dr. Suresh Narayanan", role: "CTO, ALID" }
  },

  /* 5 — Emerald Eco Homes */
  {
    title: "Emerald Eco Homes",
    location: "📍 Ooty, Tamil Nadu",
    type: "Residential", status: "Ongoing",
    area: "80,000 sq.ft", value: "₹120 Cr", year: "2024",
    heroImg: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=85",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=85",
      "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1200&q=85",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=70", label: "Eco Homes Vision Film", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=600&q=70", label: "Site Progress — Ooty", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Emerald Eco Homes is South India's first fully carbon-neutral residential development — a collection of 48 luxury villas nestled in the pristine Nilgiri Hills of Ooty. This pioneering project demonstrates that sustainability and luxury are not mutually exclusive, offering an extraordinary lifestyle in harmony with the surrounding forest ecosystem.</p><p>Each villa is constructed from rammed earth, locally sourced stone, and engineered timber, minimising embodied carbon while providing exceptional thermal comfort without mechanical air conditioning. All energy needs are met by a combination of rooftop solar, micro-hydro power, and biogas from on-site organic waste.</p><p>Emerald Eco Homes has been recognised by the Bureau of Energy Efficiency as India's first Net Zero Residential Development and is currently under construction with 28 of 48 villas structurally complete.</p>",
    highlights: [
      { icon: "🌿", text: "India's first certified Net Zero residential development — BEE recognised" },
      { icon: "🏡", text: "48 luxury villas built with rammed earth, stone and engineered timber" },
      { icon: "☀️", text: "100% renewable energy — solar, micro-hydro and biogas systems" },
      { icon: "💧", text: "Zero-discharge campus — 100% rainwater and greywater recycling" },
      { icon: "🌲", text: "Set within a 12-acre private forest reserve maintained by ALID" },
      { icon: "🏗️", text: "58% complete — 28 of 48 villas structurally finished" }
    ],
    scope: [
      "Rammed earth and stone masonry construction — 48 villas",
      "Passive solar design optimisation for each villa",
      "80 kW rooftop solar array and 15 kW micro-hydro plant",
      "Biogas plant — 2 MT/day organic waste processing",
      "Rainwater harvesting — 4 surface reservoirs totalling 2 ML",
      "Constructed wetland sewage treatment system",
      "12-acre forest reserve restoration and management",
      "Organic kitchen garden and composting facilities"
    ],
    details: [
      { label: "Client", val: "Emerald Green Living Pvt. Ltd." },
      { label: "Contract Type", val: "Design-Build EPC" },
      { label: "Villas", val: "48 Luxury Villas" },
      { label: "Energy Source", val: "100% Renewable" },
      { label: "Carbon Status", val: "Net Zero Certified" },
      { label: "Forest Reserve", val: "12 Acres" },
      { label: "Commenced", val: "March 2023" },
      { label: "Expected", val: "December 2024" }
    ],
    quote: { text: "Emerald Eco Homes proves that you can live in absolute luxury while being completely at peace with the planet. This is the future of residential development.", author: "Mrs. Priya Ramachandran", role: "Joint MD, ALID" }
  },

  /* 6 — Lakshimi Medical City */
  {
    title: "Lakshimi Medical City",
    location: "📍 Salem, Tamil Nadu",
    type: "Institutional", status: "Completed",
    area: "12 Lakh sq.ft", value: "₹850 Cr", year: "2023",
    heroImg: "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=600&q=70", label: "Medical City Grand Opening", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=70", label: "Inside the Super Speciality Hospital", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Lakshimi Medical City is ALID's most complex and socially impactful project — a 12 lakh sq.ft integrated healthcare campus in Salem that has transformed medical care access for all of Western Tamil Nadu. The campus brings together a 1,200-bed super speciality hospital, a medical college for 250 MBBS students, a nursing school for 500 students, and a dedicated research and innovation centre.</p><p>Designed to global JCI (Joint Commission International) standards, the hospital is equipped with cutting-edge facilities including robotic surgery suites, PET-CT and 3T MRI systems, a dedicated cancer centre, and a 50-bed bone marrow transplant unit — facilities previously unavailable in a 300 km radius of Salem.</p><p>The project was developed with a special focus on patient comfort and wayfinding, incorporating biophilic design elements, natural light maximisation, healing gardens, and family accommodation facilities that reduce patient stress and improve outcomes.</p>",
    highlights: [
      { icon: "🏥", text: "1,200-bed super speciality hospital — JCI accredited standards" },
      { icon: "🎓", text: "250-seat MBBS medical college and 500-seat nursing school" },
      { icon: "🤖", text: "4 robotic surgery suites with Da Vinci Xi systems" },
      { icon: "🔬", text: "50-bed bone marrow transplant unit — first in Western TN" },
      { icon: "🌿", text: "Biophilic healing gardens and patient wellness pathways" },
      { icon: "🚁", text: "Dedicated helipad for critical care air ambulance access" }
    ],
    scope: [
      "1,200-bed hospital building — 14 floors + 2 basements",
      "Medical college — 8-floor academic block with simulation labs",
      "Nursing school — 6-floor building with hostel facilities",
      "Research centre — dedicated 3-floor lab and innovation hub",
      "Medical gas pipeline system — O2, N2O, vacuum throughout",
      "Modular operation theatre complex — 24 OTs",
      "Robotic surgery suite preparation and installation coordination",
      "Helipad construction and aviation lighting compliance"
    ],
    details: [
      { label: "Client", val: "Lakshimi Health Sciences Trust" },
      { label: "Contract Type", val: "EPC (Healthcare Specialist)" },
      { label: "Hospital Beds", val: "1,200 Beds" },
      { label: "Medical College", val: "250 MBBS Seats / Year" },
      { label: "Nursing School", val: "500 Seats" },
      { label: "OT Complex", val: "24 Modular OTs" },
      { label: "Commenced", val: "June 2019" },
      { label: "Completed", val: "September 2023" }
    ],
    quote: { text: "Lakshimi Medical City is truly a healing environment. Every design decision — from the healing gardens to the robotic OTs — was made with the patient at the centre. Remarkable work by ALID.", author: "Dr. Suresh Narayanan", role: "CTO, ALID" }
  },

  /* 7 — Thenmozhi Retail Hub */
  {
    title: "Thenmozhi Retail Hub",
    location: "📍 Trichy, Tamil Nadu",
    type: "Commercial", status: "Completed",
    area: "3.5 Lakh sq.ft", value: "₹280 Cr", year: "2022",
    heroImg: "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1200&q=85",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=85",
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1200&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=600&q=70", label: "Mall Grand Opening Highlights", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70", label: "Retail Hub — Year in Review 2023", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Thenmozhi Retail Hub is Trichy's most transformative commercial development — a 3.5 lakh sq.ft destination mall that fundamentally shifted the city's retail landscape when it opened in 2022. With 200+ curated shops spanning fashion, electronics, lifestyle, and specialty retail, anchored by premium food and entertainment offerings, it has become the social and commercial heart of Trichy.</p><p>The mall's design celebrates Tamil cultural motifs through its arched entrances, terracotta accent tiles, and hand-painted murals depicting scenes from Thiruvalluvar's Thirukkural — creating a distinctive sense of place that resonates deeply with Trichy's proud heritage.</p><p>Since opening, Thenmozhi Retail Hub has attracted over 25,000 daily visitors and is fully occupied, with a waiting list of 40+ brands seeking space — a testament to its exceptional location, design, and management.</p>",
    highlights: [
      { icon: "🛍️", text: "200+ shops across 3 floors of curated retail — fully occupied" },
      { icon: "🎬", text: "4-screen Dolby multiplex with 800 total seats" },
      { icon: "🍽️", text: "600-seat food court + rooftop restaurant with Cauvery views" },
      { icon: "🎮", text: "12,000 sq.ft family gaming zone and children's entertainment" },
      { icon: "🎨", text: "Tamil cultural murals and heritage design motifs throughout" },
      { icon: "👥", text: "25,000+ daily footfall — highest in Trichy's retail history" }
    ],
    scope: [
      "RCC structural frame — G+3 floors + 2 basement levels",
      "Retail shell and core — 200+ divisional units",
      "Heritage façade design with terracotta cladding and arches",
      "4-screen multiplex — acoustic and MEP fit-out",
      "Food court kitchen infrastructure — 600-seat capacity",
      "12,000 sq.ft gaming zone structural and MEP provisions",
      "Rooftop restaurant with glass canopy structure",
      "1,800-vehicle basement parking with auto-guidance"
    ],
    details: [
      { label: "Client", val: "Thenmozhi Retail Ventures" },
      { label: "Contract Type", val: "EPC Turnkey" },
      { label: "Retail Units", val: "200+ Shops" },
      { label: "Multiplex", val: "4-Screen, 800 Seats" },
      { label: "Food Court", val: "600-Seat Capacity" },
      { label: "Parking", val: "1,800 Vehicles" },
      { label: "Commenced", val: "March 2020" },
      { label: "Completed", val: "October 2022" }
    ],
    quote: { text: "Thenmozhi Retail Hub has given Trichy what it always deserved — a world-class shopping and entertainment destination that honours our culture. ALID delivered a masterpiece.", author: "Mr. K. Ramachandran", role: "Chairman, ALID" }
  },

  /* 8 — Namma Metro Phase 2 */
  {
    title: "Namma Metro Phase 2",
    location: "📍 Chennai, Tamil Nadu",
    type: "Infrastructure", status: "Ongoing",
    area: "15 km", value: "₹2200 Cr", year: "2024",
    heroImg: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=90",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=85",
      "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=1200&q=85",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
    ],
    videos: [
      { thumb: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=70", label: "Metro Phase 2 — Construction Update", ytId: "dQw4w9WgXcQ" },
      { thumb: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=70", label: "Tunnelling Progress — Q2 2024", ytId: "dQw4w9WgXcQ" }
    ],
    overview: "<p>Namma Metro Phase 2 is ALID's largest and most technically demanding project to date — a ₹2,200 crore metro rail contract covering 15 km of elevated and underground metro track across 12 new stations in North Chennai. This government flagship project will extend Chennai Metro Rail's network into previously underserved communities, transforming daily commutes for an estimated 3.5 lakh daily riders.</p><p>The project involves 9 km of elevated viaduct using a Balanced Cantilever Method and 6 km of underground twin-tube tunnelling using two Earth Pressure Balance (EPB) Tunnel Boring Machines, making it one of the most technically complex infrastructure contracts in Tamil Nadu's history.</p><p>Currently 52% complete on civil works, the project is advancing on schedule with all 12 station structures in various stages of construction and the TBMs having completed 4.2 km of the 6 km underground section.</p>",
    highlights: [
      { icon: "🚇", text: "15 km metro extension serving 12 new stations in North Chennai" },
      { icon: "⛏️", text: "6 km underground tunnelling with 2 EPB Tunnel Boring Machines" },
      { icon: "🏗️", text: "52% civil work complete — on schedule for 2025 commissioning" },
      { icon: "👥", text: "Will serve 3.5 lakh daily riders at full capacity" },
      { icon: "🌍", text: "Seismic Zone III earthquake-resistant design throughout" },
      { icon: "⚡", text: "Fully electrified — 25kV overhead traction power system" }
    ],
    scope: [
      "9 km elevated viaduct — balanced cantilever PSC box girder",
      "12 metro stations — 6 elevated, 4 cut-and-cover, 2 mined",
      "6 km twin-tube underground tunnel with 2 EPB TBMs",
      "Train maintenance depot — 8.5 acre facility",
      "25kV overhead power supply and traction substations",
      "Passenger amenities — lifts, escalators, ticketing systems",
      "Track laying and ballastless track system (BTS)",
      "Systems integration — signalling, telecom, SCADA"
    ],
    details: [
      { label: "Client", val: "Chennai Metro Rail Ltd. (CMRL)" },
      { label: "Contract Type", val: "EPC Civil Works" },
      { label: "Route Length", val: "15 km" },
      { label: "Stations", val: "12 (6 Elevated + 6 Underground)" },
      { label: "Viaduct", val: "9 km Elevated" },
      { label: "Tunnel", val: "6 km Twin-tube" },
      { label: "Commenced", val: "January 2022" },
      { label: "Expected", val: "December 2025" }
    ],
    quote: { text: "Namma Metro Phase 2 is the most complex project in ALID's 25-year history. Our teams are breaking ground every day — literally — to bring world-class metro connectivity to North Chennai.", author: "Dr. Suresh Narayanan", role: "CTO, ALID" }
  }
];

/* ══════════════════════════════════════════
   RENDER LOGIC
   ══════════════════════════════════════════ */
(function() {
  var params = new URLSearchParams(window.location.search);
  var idx = parseInt(params.get('id'));
  if (isNaN(idx) || idx < 0 || idx >= detailData.length) idx = 0;
  var d = detailData[idx];

  /* Page title */
  document.title = d.title + ' – Aishwarya Lakshimi Infra Developers';

  /* Hero */
  document.getElementById('pdHeroBg').src = d.heroImg;
  document.getElementById('pdBadgeType').textContent = d.type;
  var statusEl = document.getElementById('pdBadgeStatus');
  statusEl.textContent = d.status;
  statusEl.classList.add(d.status === 'Completed' ? 'done' : 'ong');
  document.getElementById('pdTitle').textContent = d.title;
  document.getElementById('pdLoc').textContent = d.location;

  /* Stats bar */
  document.getElementById('pdArea').textContent = d.area;
  document.getElementById('pdValue').textContent = d.value;
  document.getElementById('pdYear').textContent = d.year;
  document.getElementById('pdStatusTxt').textContent = d.status;

  /* Overview */
  document.getElementById('pdOverviewTitle').textContent = d.title;
  document.getElementById('pdOverviewText').innerHTML = d.overview;

  /* Gallery */
  var galMain = document.getElementById('pdGalleryMain');
  var thumbsWrap = document.getElementById('pdThumbs');
  var galCount = document.getElementById('pdGalCount');
  var curImg = 0;
  var imgEls = [], thumbEls = [];

  d.images.forEach(function(src, i) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = d.title + ' ' + (i + 1);
    if (i === 0) img.classList.add('active');
    galMain.insertBefore(img, galMain.querySelector('.pd-gal-btn'));
    imgEls.push(img);

    var th = document.createElement('div');
    th.className = 'pd-thumb' + (i === 0 ? ' active' : '');
    th.innerHTML = '<img src="' + src + '" alt=""/>';
    th.addEventListener('click', function() { goGal(i); });
    thumbsWrap.appendChild(th);
    thumbEls.push(th);
  });

  function goGal(i) {
    imgEls[curImg].classList.remove('active');
    thumbEls[curImg].classList.remove('active');
    curImg = (i + imgEls.length) % imgEls.length;
    imgEls[curImg].classList.add('active');
    thumbEls[curImg].classList.add('active');
    galCount.textContent = (curImg + 1) + ' / ' + imgEls.length;
  }
  document.getElementById('pdGalPrev').addEventListener('click', function() { goGal(curImg - 1); });
  document.getElementById('pdGalNext').addEventListener('click', function() { goGal(curImg + 1); });
  galCount.textContent = '1 / ' + d.images.length;
  var galTimer = setInterval(function() { goGal(curImg + 1); }, 3500);
  galMain.addEventListener('mouseenter', function() { clearInterval(galTimer); });

  /* Videos */
  var videoGrid = document.getElementById('pdVideoGrid');
  var vidLightbox = document.getElementById('vidLightbox');
  var vidLbFrame = document.getElementById('vidLbFrame');
  document.getElementById('vidLbClose').addEventListener('click', function() {
    vidLightbox.classList.remove('open');
    vidLbFrame.src = '';
  });
  vidLightbox.addEventListener('click', function(e) {
    if (e.target === vidLightbox) {
      vidLightbox.classList.remove('open');
      vidLbFrame.src = '';
    }
  });

  d.videos.forEach(function(v) {
    var wrap = document.createElement('div');
    wrap.className = 'pd-video-wrap pd-video-thumb';
    wrap.innerHTML =
      '<img src="' + v.thumb + '" alt="' + v.label + '"/>' +
      '<div class="pd-play-btn">' +
        '<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="40" cy="40" r="40" fill="rgba(13,27,62,0.75)"/>' +
          '<polygon points="32,24 60,40 32,56" fill="#C8922A"/>' +
        '</svg>' +
      '</div>' +
      '<div class="pd-video-label">' + v.label + '</div>';
    wrap.addEventListener('click', function() {
      vidLbFrame.src = 'https://www.youtube.com/embed/' + v.ytId + '?autoplay=1&rel=0';
      vidLightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    vidLightbox.addEventListener('click', function(e) {
      if (e.target === vidLightbox) document.body.style.overflow = '';
    });
    document.getElementById('vidLbClose').addEventListener('click', function() {
      document.body.style.overflow = '';
    });
    videoGrid.appendChild(wrap);
  });

  /* Highlights */
  var hlGrid = document.getElementById('pdHlGrid');
  d.highlights.forEach(function(h) {
    hlGrid.innerHTML +=
      '<div class="pd-hl-item">' +
        '<span class="pd-hl-icon">' + h.icon + '</span>' +
        '<span class="pd-hl-text">' + h.text + '</span>' +
      '</div>';
  });

  /* Scope */
  var scopeList = document.getElementById('pdScopeList');
  d.scope.forEach(function(s) {
    scopeList.innerHTML += '<div class="pd-scope-item">' + s + '</div>';
  });

  /* Sidebar — info rows */
  var infoRows = document.getElementById('pdInfoRows');
  d.details.forEach(function(r) {
    infoRows.innerHTML +=
      '<div class="pd-info-row"><label>' + r.label + '</label><strong>' + r.val + '</strong></div>';
  });

  /* Sidebar — quote */
  document.getElementById('pdQuoteCard').innerHTML =
    '<p>"' + d.quote.text + '"</p>' +
    '<strong>' + d.quote.author + '</strong>' +
    '<em>' + d.quote.role + '</em>';

  /* More projects */
  var moreGrid = document.getElementById('pdMoreGrid');
  var tagClass = { Residential: 'res', Commercial: 'com', Infrastructure: 'inf', Institutional: 'inst', 'Mixed Use': 'mix' };
  detailData.forEach(function(p, i) {
    if (i === idx) return;
    var a = document.createElement('a');
    a.href = 'project-detail.html?id=' + i;
    a.className = 'pd-more-card';
    a.innerHTML =
      '<div class="pd-more-img"><img src="' + p.images[0] + '" alt="' + p.title + '"/></div>' +
      '<div class="pd-more-info">' +
        '<span class="ptag ' + (tagClass[p.type] || '') + '">' + p.type + '</span>' +
        '<h4>' + p.title + '</h4>' +
        '<p>' + p.location + ' &bull; ' + p.year + '</p>' +
      '</div>';
    moreGrid.appendChild(a);
    if (moreGrid.children.length >= 3) return;
  });
})();
