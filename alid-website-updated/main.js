/* ══════════════════════════════════
   ALID WEBSITE — MAIN JAVASCRIPT
   ══════════════════════════════════ */

/* ── PAGE NAVIGATION ── */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  var page = document.getElementById('page-' + name);
  if (page) {
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initAnim();
  }
  // Update nav active state
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    a.classList.remove('active');
    if (a.getAttribute('data-page') === name) a.classList.add('active');
  });
  closeMobileMenu();
}

/* ── NAVBAR SCROLL ── */
window.addEventListener('scroll', function() {
  var nb = document.getElementById('navbar');
  if (window.scrollY > 50) nb.classList.add('scrolled');
  else nb.classList.remove('scrolled');
});
// Init scrolled on load
if (window.scrollY > 50) document.getElementById('navbar').classList.add('scrolled');

/* ── HAMBURGER ── */
function toggleMenu() {
  var hb = document.getElementById('hamburger');
  var mm = document.getElementById('mobileMenu');
  hb.classList.toggle('open');
  mm.classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}
document.addEventListener('click', function(e) {
  var hb = document.getElementById('hamburger');
  var mm = document.getElementById('mobileMenu');
  if (!hb.contains(e.target) && !mm.contains(e.target)) {
    hb.classList.remove('open');
    mm.classList.remove('open');
  }
});

/* ── SCROLL ANIMATIONS ── */
function initAnim() {
  setTimeout(function() {
    var els = document.querySelectorAll('.page.active .anim');
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = el.getAttribute('data-delay') || 0;
          setTimeout(function() { el.classList.add('visible'); }, delay);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(function(el, i) {
      el.setAttribute('data-delay', (i % 6) * 80);
      observer.observe(el);
    });
  }, 50);
}

/* ── PROJECT DATA ── */
var projects = [
  {
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    tag: 'Residential', status: 'Completed',
    title: 'Lakshimi Heights',
    desc: 'A premium residential complex featuring 420 luxury apartments spread across 12 floors. Located in the heart of Chennai, this landmark project offers world-class amenities including rooftop pool, clubhouse, fitness center, and landscaped gardens.',
    area: '2.4 Lakh sq.ft', value: '₹180 Cr', year: '2023',
  },
  {
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    tag: 'Commercial', status: 'Completed',
    title: 'Aishwarya Business Park',
    desc: 'A state-of-the-art commercial complex housing 200+ businesses and startups. Features co-working spaces, convention halls, food courts, and ample parking across 6 towers with breathtaking views of Coimbatore city.',
    area: '4.8 Lakh sq.ft', value: '₹320 Cr', year: '2022',
  },
  {
    img: 'https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=800&q=80',
    tag: 'Mixed Use', status: 'Ongoing',
    title: 'Kaveri Boulevard',
    desc: 'A landmark mixed-use development combining residential, retail, office, and hospitality spaces in the historic city of Madurai. This integrated township creates a self-sufficient urban community.',
    area: '6.2 Lakh sq.ft', value: '₹450 Cr', year: '2024',
  },
  {
    img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    tag: 'Residential', status: 'Completed',
    title: 'Sri Venkateshwara Towers',
    desc: 'Premium residential towers offering 2 and 3 BHK apartments with vastu-compliant designs. Named in reverence to the divine, this project reflects both spiritual values and modern architecture.',
    area: '1.8 Lakh sq.ft', value: '₹240 Cr', year: '2023',
  },
  {
    img: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=800&q=80',
    tag: 'Infrastructure', status: 'Completed',
    title: 'Anna Salai Bridge',
    desc: 'A critical urban infrastructure project — a 3.2 km elevated expressway connecting major Chennai districts, reducing commute times significantly. Built using advanced pre-stressed concrete technology.',
    area: '3.2 km', value: '₹680 Cr', year: '2022',
  },
  {
    img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
    tag: 'Residential', status: 'Ongoing',
    title: 'Emerald Eco Homes',
    desc: 'South India\'s first fully carbon-neutral residential development nestled in the Nilgiri Hills. Each villa is designed with sustainable materials, solar energy systems, and rainwater harvesting.',
    area: '80,000 sq.ft', value: '₹120 Cr', year: '2024',
  },
  {
    img: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=800&q=80',
    tag: 'Institutional', status: 'Completed',
    title: 'Lakshimi Medical City',
    desc: 'A comprehensive healthcare campus featuring a 1200-bed super speciality hospital, medical college, nursing school, and research center — built to the highest global healthcare facility standards.',
    area: '12 Lakh sq.ft', value: '₹850 Cr', year: '2023',
  },
  {
    img: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=800&q=80',
    tag: 'Commercial', status: 'Completed',
    title: 'Thenmozhi Retail Hub',
    desc: 'Trichy\'s largest retail destination with 200+ shops, a 4-screen multiplex, food court, kids\' zone, and ample parking. A landmark that transformed the city\'s retail landscape.',
    area: '3.5 Lakh sq.ft', value: '₹280 Cr', year: '2022',
  },
  {
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    tag: 'Infrastructure', status: 'Ongoing',
    title: 'Namma Metro Phase 2',
    desc: 'A major government infrastructure contract — 15 km metro rail extension covering 12 stations across North Chennai. Incorporates cutting-edge tunneling technology and earthquake-resistant design.',
    area: '15 km', value: '₹2200 Cr', year: '2024',
  },
];

function openProjectModal(idx) {
  var p = projects[idx];
  document.getElementById('pm-img').src = p.img;
  document.getElementById('pm-img').alt = p.title;
  document.getElementById('pm-tag').textContent = p.tag;
  document.getElementById('pm-title').textContent = p.title;
  document.getElementById('pm-desc').textContent = p.desc;
  document.getElementById('pm-area').textContent = p.area;
  document.getElementById('pm-val').textContent = p.value;
  document.getElementById('pm-yr').textContent = p.year;
  document.getElementById('projModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ── PROFILE DATA ── */
var profiles = [
  {
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    role: 'Chairman & Managing Director',
    name: 'Sri. K. Ramachandran',
    edu: 'B.Tech (Civil) – IIT Madras | MBA – IIM Calcutta | Fellow – Indian Institute of Architects',
    exp: '35+ Years', proj: '500+',
    quote: '"Every building we construct is a promise to the family that will call it home. We never compromise on that promise."',
    bio: 'Sri. K. Ramachandran founded Aishwarya Lakshimi Infra Developers in 1999 with a single vision: to build homes that stand the test of time. With over 35 years in the construction industry, he has personally overseen the design and delivery of more than 500 projects across South India. Under his leadership, ALID has grown from a 5-person startup in Chennai to a 1200+ member organization with a portfolio worth ₹2500+ crores.',
    expertise: ['Strategic Leadership', 'Infrastructure Planning', 'Project Finance', 'Government Liaison', 'Sustainable Development', 'Real Estate Strategy'],
    awards: '🏆 Padma Shri Nominee 2022 | 🥇 CREDAI Lifetime Achievement Award 2021 | 🏅 Best Developer — Tamil Nadu Builder\'s Association 2023 | ⭐ Top 50 Real Estate Leaders India — Forbes 2023',
    email: 'kr@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    role: 'Joint Managing Director',
    name: 'Mrs. Priya Ramachandran',
    edu: 'B.Arch – Anna University | M.Arch – Columbia University, New York',
    exp: '22+ Years', proj: '300+',
    quote: '"Design is not just what it looks like or feels like. Design is how it works — for the people who live and work in it every day."',
    bio: 'Mrs. Priya Ramachandran joined ALID in 2002 and has been the creative force behind the company\'s most iconic architectural achievements. Her work has been featured in numerous international architecture publications. She leads all design strategy, customer engagement, and sustainability initiatives.',
    expertise: ['Architectural Design', 'Urban Planning', 'Sustainability', 'Customer Experience', 'Brand Strategy', 'Interior Design'],
    awards: '🏆 Women Leader in Real Estate — FICCI 2022 | 🏅 Best Architecture — South India Real Estate Awards 2023 | ⭐ Young Achievers Award — CII 2018',
    email: 'pr@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    role: 'Chief Technical Officer',
    name: 'Dr. Suresh Narayanan',
    edu: 'B.Tech + M.Tech (Structural Engineering) – IIT Chennai | Ph.D. – University of Stuttgart, Germany',
    exp: '28+ Years', proj: '400+',
    quote: '"Engineering is the closest thing to magic in the real world. We turn abstract mathematics into structures that shelter millions."',
    bio: 'Dr. Suresh Narayanan is a world-renowned structural engineer who has pioneered the use of seismic-resistant and green building technologies in South Indian construction. He leads a team of 340+ engineers and is responsible for all technical quality standards at ALID.',
    expertise: ['Structural Engineering', 'Seismic Design', 'Green Buildings', 'Construction Tech', 'Quality Management', 'R&D'],
    awards: '🏆 National Technology Award — Government of India 2020 | 🏅 Best Engineer — Institution of Engineers India 2022 | ⭐ Innovation Award — Construction World 2023',
    email: 'sn@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    role: 'Chief Financial Officer',
    name: 'Ms. Kavitha Sundaram',
    edu: 'B.Com – Loyola College, Chennai | CA (ICAI) | CFA Charterholder',
    exp: '18+ Years', proj: '200+',
    quote: '"Sound finances are the foundation on which great buildings are constructed. Without them, even the best designs remain blueprints."',
    bio: 'Ms. Kavitha Sundaram is the financial architect of ALID\'s growth story. She has structured ₹2500+ crores in project financing, managed IPO preparation, and built robust financial systems that have earned ALID an A+ credit rating from CRISIL. Her expertise in real estate finance and tax optimization has saved the company significant capital.',
    expertise: ['Project Finance', 'Real Estate Tax', 'IPO Strategy', 'Banking Relations', 'Risk Management', 'Financial Modelling'],
    awards: '🏆 CFO of the Year — Real Estate Sector | 🏅 Women Finance Leaders Award — ICAI 2022 | ⭐ Best Financial Strategy — Real Estate Summit 2023',
    email: 'ks@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    role: 'VP – Residential Projects',
    name: 'Mr. Arjun Krishnaswamy',
    edu: 'B.Tech (Civil) – NIT Trichy | M.Tech (Construction Management) – BITS Pilani',
    exp: '15+ Years', proj: '180+',
    quote: '"Every apartment we build is someone\'s most important investment. We feel that responsibility with every decision we make."',
    bio: 'Mr. Arjun Krishnaswamy oversees all residential developments for ALID, from luxury villas to affordable housing complexes. He has delivered 180+ residential projects with a 100% on-time delivery track record in the last 5 years. He is known for his meticulous attention to detail and customer-first approach.',
    expertise: ['Residential Development', 'Project Scheduling', 'Customer Delivery', 'Vendor Management', 'RERA Compliance', 'Cost Optimization'],
    awards: '🏆 Best Residential Project Manager — South India 2022 | 🏅 On-Time Excellence Award — CREDAI 2023',
    email: 'ak@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    role: 'VP – Design & Architecture',
    name: 'Ms. Meenakshi Pillai',
    edu: 'B.Arch – School of Planning & Architecture, Delhi | M.Des – NID Ahmedabad',
    exp: '14+ Years', proj: '120+',
    quote: '"Architecture should speak of its time and place, but yearn for timelessness. Each project is a conversation between tradition and future."',
    bio: 'Ms. Meenakshi Pillai leads ALID\'s design division with a focus on blending contemporary aesthetics with South Indian architectural heritage. Her designs have won 12 national awards and been featured in Architectural Digest India. She champions inclusive design and universal accessibility in all ALID projects.',
    expertise: ['Contemporary Architecture', 'Heritage Fusion Design', 'Interior Spaces', 'Landscape Design', 'Universal Accessibility', 'BIM Technology'],
    awards: '🏆 Best Architectural Design — Architectural Digest India Awards 2023 | 🏅 Heritage & Innovation Award — Indian Institute of Architects 2022 | ⭐ 40 Under 40 Architects — Dezeen 2021',
    email: 'mp@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    role: 'VP – Infrastructure Projects',
    name: 'Mr. Venkatesh Rajan',
    edu: 'B.Tech + M.Tech (Transportation Engineering) – IIT Delhi | PG Diploma – Asian Institute of Technology',
    exp: '20+ Years', proj: '60+',
    quote: '"Infrastructure is the backbone of a nation. When we build a road or a bridge, we are directly connecting people to opportunities."',
    bio: 'Mr. Venkatesh Rajan heads ALID\'s infrastructure division, handling roads, bridges, flyovers, metro projects, and government contracts. He has successfully executed contracts worth over ₹5000 crores for central and state governments. His division operates under strict international quality and safety standards.',
    expertise: ['Bridge Engineering', 'Highway Design', 'Metro Rail', 'Government Contracts', 'Safety Management', 'Large-Scale Execution'],
    awards: '🏆 Infrastructure Excellence Award — CII 2023 | 🏅 Best Infrastructure Project — Indian Roads Congress 2022 | ⭐ National Highway Authority Appreciation Award 2021',
    email: 'vr@alid.co.in',
  },
  {
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    role: 'Head – Customer Relations',
    name: 'Ms. Divya Annamalai',
    edu: 'B.A. (Psychology) – Stella Maris College | MBA (Marketing) – XLRI Jamshedpur',
    exp: '10+ Years', proj: '300+',
    quote: '"A happy customer is not just a transaction — it\'s a relationship that lasts a lifetime, and one that builds our reputation for us."',
    bio: 'Ms. Divya Annamalai transformed ALID\'s customer experience from transactional to relational. She heads a team of 120+ customer relationship managers and has built the systems that achieved ALID\'s industry-leading 98% customer satisfaction score. She manages all post-sales support, NRI services, and key account management.',
    expertise: ['Customer Experience', 'CRM Strategy', 'NRI Services', 'After-Sales Support', 'Team Leadership', 'Brand Advocacy'],
    awards: '🏆 Best Customer Service Team — Real Estate Awards 2023 | 🏅 Women Leader Award — National HRD Network 2022 | ⭐ Customer Champion — Customer Fest 2023',
    email: 'da@alid.co.in',
  },
];

function openProfileModal(idx) {
  var p = profiles[idx];
  document.getElementById('pr-img').src = p.img;
  document.getElementById('pr-img').alt = p.name;
  document.getElementById('pr-role').textContent = p.role;
  document.getElementById('pr-name').textContent = p.name;
  document.getElementById('pr-edu').textContent = p.edu;
  document.getElementById('pr-exp').textContent = p.exp;
  document.getElementById('pr-proj').textContent = p.proj;
  document.getElementById('pr-quote').textContent = p.quote;
  document.getElementById('pr-bio').textContent = p.bio;
  document.getElementById('pr-email').href = 'mailto:' + p.email;
  var expTags = document.getElementById('pr-exp-tags');
  expTags.innerHTML = '';
  p.expertise.forEach(function(e) {
    var sp = document.createElement('span');
    sp.textContent = e;
    expTags.appendChild(sp);
  });
  document.getElementById('pr-awards').textContent = p.awards;
  document.getElementById('profModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ── GALLERY DATA ── */
var galleryData = [
  { img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=90', cat: 'Residential', txt: 'Lakshimi Heights — Exterior View' },
  { img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=90', cat: 'Commercial', txt: 'Aishwarya Business Park' },
  { img: 'https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=1200&q=90', cat: 'Commercial', txt: 'Kaveri Boulevard — Sunset View' },
  { img: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=1200&q=90', cat: 'Infrastructure', txt: 'Anna Salai Bridge Construction' },
  { img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=90', cat: 'Residential', txt: 'Sri Venkateshwara Towers' },
  { img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=90', cat: 'Residential', txt: 'Emerald Eco Homes — Hill View' },
  { img: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=1200&q=90', cat: 'Commercial', txt: 'Lakshimi Medical City' },
  { img: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1200&q=90', cat: 'Commercial', txt: 'Thenmozhi Retail Hub' },
  { img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=90', cat: 'Interior', txt: 'Luxury Apartment — Living Room' },
  { img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=90', cat: 'Interior', txt: 'Modern Villa — Master Bedroom' },
  { img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=90', cat: 'Residential', txt: 'Premium Residence — Balcony View' },
  { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=90', cat: 'Commercial', txt: 'Modern Architecture — Facade' },
  { img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=90', cat: 'Interior', txt: 'Luxury Kitchen Design' },
  { img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=90', cat: 'Amenities', txt: 'Club House — Recreation Area' },
  { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=90', cat: 'Amenities', txt: 'Fitness Center' },
  { img: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1200&q=90', cat: 'Infrastructure', txt: 'Namma Metro — Tunnel Construction' },
  { img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=90', cat: 'Infrastructure', txt: 'Bridge Construction — Civil Work' },
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90', cat: 'Residential', txt: 'Modern Bedroom — Premium Suite' },
  { img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=90', cat: 'Amenities', txt: 'Rooftop Pool — Lakshimi Heights' },
  { img: 'https://images.unsplash.com/photo-1600607687644-c7f5c8e1b1e0?w=1200&q=90', cat: 'Interior', txt: 'Smart Home — Living Space' },
];

var lbIndex = 0;
var lbFiltered = galleryData;

function openLightbox(idx) {
  lbIndex = idx;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function updateLightbox() {
  var item = lbFiltered[lbIndex] || galleryData[lbIndex];
  document.getElementById('lb-img').src = item.img;
  document.getElementById('lb-cat').textContent = item.cat;
  document.getElementById('lb-txt').textContent = item.txt;
  document.getElementById('lb-num').textContent = (lbIndex + 1) + ' / ' + galleryData.length;
}
function lbPrev() {
  lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length;
  updateLightbox();
}
function lbNext() {
  lbIndex = (lbIndex + 1) % galleryData.length;
  updateLightbox();
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── FILTER FUNCTIONS ── */
function filterProjects(btn, type) {
  document.querySelectorAll('.ftab').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  var cards = document.querySelectorAll('#projGrid .proj-card');
  cards.forEach(function(c) {
    if (type === 'all' || c.getAttribute('data-type') === type) {
      c.style.display = '';
      c.style.animation = 'none';
      c.offsetHeight;
      c.style.animation = '';
    } else {
      c.style.display = 'none';
    }
  });
}

function filterGallery(btn, type) {
  document.querySelectorAll('#page-gallery .ftab').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  var items = document.querySelectorAll('#galGrid .gal-item');
  items.forEach(function(item) {
    if (type === 'all' || item.getAttribute('data-cat') === type) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

/* ── MODALS ── */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

/* Close on Escape */
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal('projModal');
    closeModal('profModal');
    closeLightbox();
  }
  if (e.key === 'ArrowLeft') lbPrev();
  if (e.key === 'ArrowRight') lbNext();
});

/* ── CONTACT FORM ── */
function submitForm(e) {
  e.preventDefault();
  document.getElementById('cForm').style.display = 'none';
  document.getElementById('formOk').style.display = 'block';
  setTimeout(function() {
    document.getElementById('formOk').style.display = 'none';
    document.getElementById('cForm').style.display = 'block';
    e.target.reset();
  }, 5000);
}

/* ── FAQ ── */
function toggleFaq(el) {
  var item = el.parentElement;
  var isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq.open').forEach(function(f) { f.classList.remove('open'); });
  if (!isOpen) item.classList.add('open');
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', function() {
  initAnim();
});







/* ── SCROLL ANIMATION ── */
const anim = document.querySelectorAll('.anim');

window.addEventListener('scroll', () => {
  anim.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});

/* ── OPEN PROJECT MODAL ── */
function openModal(title, desc, link) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;

  const btn = document.getElementById("modalLink");

  // Remove old click (important)
  btn.onclick = null;

  // Add new click
  btn.onclick = function(e) {
    e.preventDefault();

    // Smooth animation
    document.body.style.opacity = "0.5";

    setTimeout(() => {
      window.location.href = link; // 👉 your "project" page
    }, 300);
  };

  document.getElementById("projectModal").classList.add("show");
}

/* ── CLOSE MODAL ON OUTSIDE CLICK ── */
window.onclick = function(e) {
  const modal = document.getElementById("projectModal");
  if (e.target === modal) {
    closeModal();
  }
}




// AUTO CLOSE + FLIP
function flipExclusive(card) {
  document.querySelectorAll(".glass-card").forEach(c => {
    if (c !== card) c.classList.remove("active");
  });
  card.classList.toggle("active");
}

// 3D TILT EFFECT
document.querySelectorAll(".glass-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y / rect.height - 0.5) * 10;
    const rotateY = (x / rect.width - 0.5) * 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});



const track = document.getElementById("statsTrack");

// Pause on hover (desktop)
track.addEventListener("mouseenter", () => {
  track.style.animationPlayState = "paused";
});

track.addEventListener("mouseleave", () => {
  track.style.animationPlayState = "running";
});

// Pause on touch (mobile)
track.addEventListener("touchstart", () => {
  track.style.animationPlayState = "paused";
});

track.addEventListener("touchend", () => {
  track.style.animationPlayState = "running";
});





const storyTrack = document.getElementById("storyTrack");

storyTrack.addEventListener("mouseenter", () => {
  storyTrack.style.animationPlayState = "paused";
});

storyTrack.addEventListener("mouseleave", () => {
  storyTrack.style.animationPlayState = "running";
});

storyTrack.addEventListener("touchstart", () => {
  storyTrack.style.animationPlayState = "paused";
});

storyTrack.addEventListener("touchend", () => {
  storyTrack.style.animationPlayState = "running";
});




const mapSection = document.querySelector(".location-card");

function showMap() {
  const trigger = window.innerHeight - 100;
  const top = mapSection.getBoundingClientRect().top;

  if (top < trigger) {
    mapSection.style.opacity = "1";
    mapSection.style.transform = "translateY(0)";
  }
}

mapSection.style.opacity = "0";
mapSection.style.transform = "translateY(50px)";
mapSection.style.transition = "0.6s ease";

window.addEventListener("scroll", showMap);
window.addEventListener("load", showMap);





// PLAY VIDEO
document.querySelectorAll(".media-card").forEach(card => {
  const video = card.querySelector("video");
  const btn = card.querySelector(".media-play");

  btn.addEventListener("click", () => {
    video.play();
    btn.style.display = "none";
  });

  video.addEventListener("pause", () => {
    btn.style.display = "block";
  });
});

// SCROLL ANIMATION
const videos = document.querySelectorAll(".media-card");

function showVideos() {
  const trigger = window.innerHeight - 80;

  videos.forEach(v => {
    const top = v.getBoundingClientRect().top;

    if (top < trigger) {
      v.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showVideos);
window.addEventListener("load", showVideos);




