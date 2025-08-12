import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Search,
  ShoppingCart,
  UserRound,
  ShieldCheck,
  Star,
  BookOpen,
  BadgeCheck,
  Building2,
  ClipboardList,
  CreditCard,
  FolderGit2,
  FileDown,
  Timer,
  Layers,
  Filter,
} from "lucide-react";

/** Assets map **/
const ASSETS = {
  hero1: "/assets/dummy/dummy-hero-1.svg",
  hero2: "/assets/dummy/dummy-hero-2.svg",
  hero3: "/assets/dummy/dummy-hero-3.svg",
  courseHazmat: "/assets/dummy/dummy-course-hazmat.svg",
  courseSafety: "/assets/dummy/dummy-course-safety.svg",
  courseCompliance: "/assets/dummy/dummy-course-compliance.svg",
  courseWorkstation: "/assets/dummy/dummy-course-workstation.svg",
  trustBadges: [
    "/assets/dummy/dummy-badge-1.svg",
    "/assets/dummy/dummy-badge-2.svg",
    "/assets/dummy/dummy-badge-3.svg",
    "/assets/dummy/dummy-badge-4.svg",
    "/assets/dummy/dummy-badge-5.svg",
    "/assets/dummy/dummy-badge-6.svg",
  ],
  combo1: "/assets/dummy/dummy-combo-1.svg",
  combo2: "/assets/dummy/dummy-combo-2.svg",
  combo3: "/assets/dummy/dummy-combo-3.svg",
  avatars: [
    "/assets/dummy/avatar-1.svg",
    "/assets/dummy/avatar-2.svg",
    "/assets/dummy/avatar-3.svg",
  ],
  faq: "/assets/dummy/dummy-faq.svg",
  refund: "/assets/dummy/dummy-refund.svg",
  logo: "/assets/logo.png",
};

/** UTIL **/
const SectionHeader = ({ eyebrow, title, action }) => (
  <div className="flex items-end justify-between gap-4 mb-4">
    <div>
      {eyebrow && (
        <div className="text-xs uppercase tracking-wider text-[var(--txt-muted)] mb-1">{eyebrow}</div>
      )}
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--txt-strong)]">{title}</h2>
    </div>
    {action}
  </div>
);

/** NAVBAR **/
const Navbar = ({onSwitch, page}) => {
  const [showSearch, setShowSearch] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/95 backdrop-blur border-b border-[var(--divider)]">
      <div className="container-outer flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <a className="flex items-center gap-2 font-bold text-[var(--brand-secondary)] text-lg" aria-label="ICCouncil" href="#" onClick={(e)=>{e.preventDefault();onSwitch('home')}}>
            <img src={ASSETS.logo} alt="ICCouncil logo" className="w-8 h-8 object-contain" />
            ICCouncil
          </a>
          <nav className="hidden md:flex items-center gap-6 text-[var(--txt)]">
            {['Courses','Certifications','Enterprise','Resources','About'].map((item)=> (
              <a key={item} href="#" className="relative py-1 text-sm hover:text-[var(--brand-primary)] focus-ring">
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 group-hover:w-full transition-all h-0.5 bg-[var(--brand-primary)]"></span>
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Search" className="p-2 rounded-xl focus-ring" onClick={()=> setShowSearch(v=>!v)}>
            <Search className="w-5 h-5 text-[var(--txt)]"/>
          </button>
          <button className="p-2 rounded-xl focus-ring" aria-label="Language">
            <Globe className="w-5 h-5 text-[var(--txt)]"/>
          </button>
          <button className="p-2 rounded-xl focus-ring" aria-label="Cart">
            <ShoppingCart className="w-5 h-5 text-[var(--txt)]"/>
          </button>
          <a className="btn btn-secondary focus-ring hidden sm:inline-flex" href="#">Register</a>
          <a className="btn btn-primary focus-ring" href="#" onClick={(e)=>{e.preventDefault();onSwitch('dashboard')}}>Sign In</a>
        </div>
      </div>
      {showSearch && (
        <div className="border-t border-[var(--divider)]">
          <div className="container-outer py-3">
            <div className="flex items-center gap-2 bg-[var(--bg-soft)] rounded-xl px-3 py-2 border border-[var(--divider)]">
              <Search className="w-4 h-4 text-[var(--txt-muted)]"/>
              <input className="w-full bg-transparent outline-none text-sm" placeholder="Search courses, certifications…"/>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

/** HERO **/
const slides = [
  {
    eyebrow: "Update",
    title: "Mandated Trainings — Now Simplified",
    copy: "Stay compliant with DOT/FMCSA with guided paths for teams and individuals.",
    cta1: "Explore Courses",
    cta2: "View Certifications",
    img: ASSETS.hero1,
    alt: "Instructor delivering corporate training to professionals",
  },
  {
    eyebrow: "For Teams",
    title: "Administrator Tools for Licenses & Tracking",
    copy: "Assign seats, track progress, and download certificates in one place.",
    cta1: "Manage Teams",
    cta2: "See Dashboard",
    img: ASSETS.hero2,
    alt: "Admin dashboard UI mockup on laptop",
  },
  {
    eyebrow: "Offer",
    title: "Combo Courses — Save More",
    copy: "Popular bundles with instant certification and 100% secure payments.",
    cta1: "Browse Combos",
    cta2: "Refund Policy",
    img: ASSETS.hero3,
    alt: "Combo course promotional graphic",
  },
];

const Hero = () => {
  const [i, setI] = useState(0);
  return (
    <section className="border-b border-[var(--divider)] bg-[var(--bg-soft)]">
      <div className="container-outer grid md:grid-cols-2 gap-8 items-center py-10 md:py-14">
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--txt-muted)] mb-2">{slides[i].eyebrow}</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--txt-strong)] leading-tight mb-3">{slides[i].title}</h1>
          <p className="text-[var(--txt)] mb-6 max-w-prose">{slides[i].copy}</p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-primary focus-ring" href="#courses">{slides[i].cta1}</a>
            <a className="btn btn-secondary focus-ring" href="#">{slides[i].cta2}</a>
          </div>
        </div>
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} key={i}
          className="relative h-64 md:h-80 rounded-2xl border border-[var(--divider)] bg-white overflow-hidden">
          <img src={slides[i].img} alt={slides[i].alt} className="w-full h-full object-cover"/>
        </motion.div>
      </div>
      <div className="container-outer flex items-center justify-between pb-6">
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-xl border border-[var(--divider)] hover:bg-white focus-ring" aria-label="Previous" onClick={()=> setI((i+slides.length-1)%slides.length)}>
            <ChevronLeft className="w-5 h-5"/>
          </button>
          <button className="p-2 rounded-xl border border-[var(--divider)] hover:bg-white focus-ring" aria-label="Next" onClick={()=> setI((i+1)%slides.length)}>
            <ChevronRight className="w-5 h-5"/>
          </button>
        </div>
        <div className="flex gap-2">
          {slides.map((_,idx)=>(
            <button key={idx} aria-label={`Go to slide ${idx+1}`} onClick={()=> setI(idx)} className={`h-2.5 rounded-full transition-all ${idx===i? 'w-8 bg-[var(--brand-primary)]':'w-2.5 bg-[var(--divider)]'}`}/>
          ))}
        </div>
      </div>
    </section>
  );
};

/** COURSE CARD **/
const CourseCard = ({course}) => (
  <a href="#" className="card card-hover overflow-hidden group focus-ring" aria-label={course.title}>
    <div className="relative overflow-hidden">
      <img src={course.thumb} alt={course.alt} className="img-16x9"/>
      <div className="absolute right-2 top-2 text-xs bg-white/90 backdrop-blur rounded-full px-2 py-1 border border-[var(--divider)]">{course.badge}</div>
    </div>
    <div className="p-4">
      <div className="flex items-center gap-1 text-amber-500 mb-1" aria-label={`Rating ${course.rating}`}>
        {Array.from({length:5}).map((_,i)=> <Star key={i} className={`w-4 h-4 ${i < Math.round(course.rating) ? '' : 'opacity-30'}`}/>) }
        <span className="text-xs text-[var(--txt-muted)] ml-1">{course.rating.toFixed(1)}</span>
      </div>
      <h3 className="font-semibold text-[var(--txt-strong)] line-clamp-2">{course.title}</h3>
      <div className="flex flex-wrap gap-2 my-2">
        <span className="chip"><Timer className="w-3.5 h-3.5"/>{course.duration}</span>
        <span className="chip"><Layers className="w-3.5 h-3.5"/>{course.level}</span>
        <span className="chip">{course.category}</span>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="font-bold">${course.price}</div>
        <button className="btn btn-secondary text-sm">View Details</button>
      </div>
    </div>
  </a>
);

/** FEATURED COURSES **/
const sampleCourses = [
  {id:1,title:"DOT HazMat Training: Placarding",badge:"Bestseller",duration:"4h",level:"Beginner",category:"HazMat",price:65,rating:4.9,thumb:ASSETS.courseHazmat,alt:"HazMat placarding training thumbnail"},
  {id:2,title:"Drug & Alcohol Safety for Drivers",badge:"Bestseller",duration:"3h",level:"Intermediate",category:"Safety",price:105,rating:4.8,thumb:ASSETS.courseSafety,alt:"Driver safety eLearning course thumbnail"},
  {id:3,title:"FMCSA Supervisor Training",badge:"New",duration:"2h",level:"Beginner",category:"Compliance",price:99,rating:4.7,thumb:ASSETS.courseCompliance,alt:"Compliance training course cover"},
  {id:4,title:"Cargo Tank Rollover Prevention",badge:"New",duration:"1.5h",level:"Advanced",category:"Safety",price:65,rating:4.6,thumb:ASSETS.courseWorkstation,alt:"Workstation with driver training on screen"},
  {id:5,title:"DOT General Awareness",badge:"Popular",duration:"6h",level:"Beginner",category:"Compliance",price:132,rating:4.5,thumb:ASSETS.courseCompliance,alt:"DOT general awareness course cover"},
];

const FeaturedCourses = () => {
  const [cat, setCat] = useState("All");
  const cats = ["All","Compliance","Safety","HazMat","Cloud","Data"];
  const list = useMemo(()=> cat === 'All' ? sampleCourses : sampleCourses.filter(c=>c.category===cat),[cat]);
  return (
    <section id="featured" className="container-outer py-10 md:py-14">
      <SectionHeader eyebrow="Top Picks" title={cat==='All'?"Featured Courses":"Featured in " + cat} action={
        <div className="flex items-center gap-2">
          <label className="text-sm text-[var(--txt-muted)]">Category</label>
          <select value={cat} onChange={e=> setCat(e.target.value)} className="border border-[var(--divider)] rounded-xl px-3 py-2 text-sm focus-ring">
            {cats.map(c=> <option key={c}>{c}</option>)}
          </select>
        </div>
      }/>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {list.slice(0,4).map(c=> <CourseCard key={c.id} course={c}/> )}
      </div>
    </section>
  );
};

/** ENHANCED EXPLORER **/
const Explorer = () => {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({category: new Set(), level: new Set(), duration: new Set(), price: new Set()});
  const toggle = (group, value) => setFilters(prev=>{ const s=new Set(prev[group]); s.has(value)?s.delete(value):s.add(value); return {...prev, [group]:s} });

  const filtered = useMemo(()=> sampleCourses.filter(c=>{
    if(query && !c.title.toLowerCase().includes(query.toLowerCase())) return false;
    if(filters.category.size && !filters.category.has(c.category)) return false;
    if(filters.level.size && !filters.level.has(c.level)) return false;
    return true;
  }),[query,filters]);

  const FilterChip = ({group, value}) => (
    <button className={`chip ${filters[group].has(value)?'chip--selected':''}`} onClick={()=> toggle(group,value)}>
      {value}
    </button>
  );

  return (
    <section id="courses" className="border-t border-[var(--divider)] bg-[var(--bg-soft)]">
      <div className="container-outer py-10 md:py-14 grid lg:grid-cols-[320px_1fr] gap-8 items-start">
        <div className="card p-4 sticky top-20 h-max">
          <div className="flex items-center gap-2 text-sm font-semibold mb-3"><Filter className="w-4 h-4"/> Filters</div>
          <div className="mb-3">
            <div className="text-xs uppercase text-[var(--txt-muted)] mb-2">Keyword</div>
            <div className="flex items-center gap-2 bg-[var(--bg-soft)] rounded-xl px-3 py-2 border border-[var(--divider)]">
              <Search className="w-4 h-4 text-[var(--txt-muted)]"/>
              <input value={query} onChange={(e)=> setQuery(e.target.value)} placeholder="Search courses…" className="w-full bg-transparent outline-none text-sm"/>
            </div>
          </div>
          <div className="mb-3">
            <div className="text-xs uppercase text-[var(--txt-muted)] mb-2">Category</div>
            <div className="flex flex-wrap gap-2">
              {["Compliance","Safety","HazMat","Cloud","Data"].map(v=> <FilterChip key={v} group="category" value={v}/>) }
            </div>
          </div>
          <div className="mb-3">
            <div className="text-xs uppercase text-[var(--txt-muted)] mb-2">Difficulty</div>
            <div className="flex flex-wrap gap-2">
              {["Beginner","Intermediate","Advanced"].map(v=> <FilterChip key={v} group="level" value={v}/>) }
            </div>
          </div>
          <div className="mb-3">
            <div className="text-xs uppercase text-[var(--txt-muted)] mb-2">Price</div>
            <div className="flex flex-wrap gap-2">
              {["Free","Paid","Sale"].map(v=> <FilterChip key={v} group="price" value={v}/>) }
            </div>
          </div>
          <button className="btn btn-secondary w-full" onClick={()=> setFilters({category:new Set(), level:new Set(), duration:new Set(), price:new Set()})}>Clear All</button>
        </div>
        <div>
          <SectionHeader eyebrow="Explorer" title="Find the right course" action={<span className="text-sm text-[var(--txt-muted)]">{filtered.length} results</span>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(c=> <CourseCard key={c.id} course={c}/> )}
          </div>
        </div>
      </div>
    </section>
  );
};

/** ROLES **/
const Roles = () => (
  <section className="container-outer py-10 md:py-14">
    <SectionHeader eyebrow="Choose your role" title="Learner or Administrator"/>
    <div className="grid md:grid-cols-2 gap-5">
      <div className="card card-hover p-6">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-[var(--brand-primary)]"/> <h3 className="font-semibold text-lg">Learner</h3>
        </div>
        <div className="rounded-xl overflow-hidden mb-4 border border-[var(--divider)]">
          <img src={ASSETS.courseSafety} alt="Learner watching eLearning course on laptop" className="img-16x9"/>
        </div>
        <p className="text-[var(--txt)] mb-4">Take courses, track progress, and earn certificates. You can switch roles anytime.</p>
        <a className="btn btn-primary" href="#courses">Start Learning</a>
      </div>
      <div className="card card-hover p-6">
        <div className="flex items-center gap-3 mb-2">
          <Building2 className="w-6 h-6 text-[var(--brand-primary)]"/> <h3 className="font-semibold text-lg">Administrator</h3>
        </div>
        <div className="rounded-xl overflow-hidden mb-4 border border-[var(--divider)]">
          <img src={ASSETS.hero2} alt="Administrator assigning courses on a laptop" className="img-16x9"/>
        </div>
        <p className="text-[var(--txt)] mb-4">Manage teams, assign licenses, track assessments, and download certificates.</p>
        <a className="btn btn-secondary" href="#dashboard">Manage Teams</a>
      </div>
    </div>
  </section>
);

/** TRUST **/
const Trust = () => (
  <section className="border-t border-[var(--divider)] bg-[var(--bg-soft)]">
    <div className="container-outer py-10 md:py-14">
      <SectionHeader eyebrow="Trust" title="Trusted. Secure. Compliant." />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
        {ASSETS.trustBadges.map((src,i)=> (
          <div key={i} className="card p-4 text-center">
            <img src={src} alt={`Security or partner badge ${i+1}`} className="mx-auto w-20 h-20 object-contain"/>
            <div className="text-sm font-medium mt-2">Badge {i+1}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-[var(--txt)] mt-6">100% secure payments • PCI compliant gateways</p>
    </div>
  </section>
);

/** COMBO SLIDER **/
const ComboCard = ({src, title}) => (
  <div className="card card-hover overflow-hidden">
    <div className="relative">
      <img src={src} alt={`${title} combo course image`} className="img-16x9"/>
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/40 to-transparent text-white">
        <div className="text-sm">Best Seller</div>
        <h3 className="font-semibold">{title}</h3>
      </div>
    </div>
    <div className="p-4">
      <div className="mt-1 flex items-center gap-3">
        <span className="font-bold">$185.00</span>
        <span className="text-sm line-through text-[var(--txt-muted)]">$204.00</span>
        <span className="chip">COMBO50</span>
      </div>
    </div>
  </div>
);

const ComboSlider = () => (
  <section className="container-outer py-10 md:py-14">
    <SectionHeader eyebrow="Combos" title="Combo Courses" action={<a className="btn btn-secondary" href="#">View All</a>} />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <ComboCard src={ASSETS.combo1} title="DOT Supervisor + D&A Safety"/>
      <ComboCard src={ASSETS.combo2} title="HazMat Placarding + Awareness"/>
      <ComboCard src={ASSETS.combo3} title="Driver Safety Essentials Pack"/>
    </div>
  </section>
);

/** TESTIMONIALS **/
const Testimonials = () => (
  <section className="border-t border-[var(--divider)]">
    <div className="container-outer py-10 md:py-14">
      <SectionHeader eyebrow="Testimonials" title="Hear it from our learners"/>
      <div className="grid md:grid-cols-3 gap-5">
        {ASSETS.avatars.map((src,i)=> (
          <div key={i} className="card p-6">
            <div className="flex items-center gap-3 mb-3">
              <img src={src} alt={`Learner avatar ${i+1}`} className="w-10 h-10 rounded-full object-cover"/>
              <div>
                <div className="font-semibold">Alex Carter</div>
                <div className="text-xs text-[var(--txt-muted)]">Logistics Manager</div>
              </div>
            </div>
            <p className="text-[var(--txt)]">“Clear content and easy certification download after completion. Exactly what we needed for DOT compliance.”</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/** SUPPORT/POLICIES **/
const SupportPolicies = () => (
  <section className="bg-[var(--bg-soft)] border-t border-[var(--divider)]">
    <div className="container-outer py-10 md:py-14 grid md:grid-cols-2 gap-5">
      <a className="card p-6 card-hover" href="#">
        <div className="flex items-center gap-3 mb-2"><UserRound className="w-6 h-6 text-[var(--brand-primary)]"/><h3 className="font-semibold text-lg">FAQ & Help Center</h3></div>
        <div className="rounded-xl overflow-hidden mb-3 border border-[var(--divider)]"><img src={ASSETS.faq} alt="Help center agent with headset" className="img-16x9"/></div>
        <p className="text-[var(--txt)]">Answers, how-tos, and contact options—with typical response in 24h.</p>
      </a>
      <a className="card p-6 card-hover" href="#">
        <div className="flex items-center gap-3 mb-2"><BadgeCheck className="w-6 h-6 text-[var(--brand-primary)]"/><h3 className="font-semibold text-lg">Money-Back & Refund Policy</h3></div>
        <div className="rounded-xl overflow-hidden mb-3 border border-[var(--divider)]"><img src={ASSETS.refund} alt="Secure payment and refund illustration" className="img-16x9"/></div>
        <p className="text-[var(--txt)]">Shop with confidence—clear terms and 100% secure payments.</p>
      </a>
    </div>
  </section>
);

/** FOOTER **/
const Footer = () => (
  <footer className="border-t border-[var(--divider)]">
    <div className="container-outer py-10 grid md:grid-cols-4 gap-8 text-sm">
      <div>
        <div className="flex items-center gap-2 font-bold text-[var(--brand-secondary)] text-lg mb-2">
          <img src={ASSETS.logo} alt="ICCouncil logo" className="w-8 h-8 object-contain"/>
          ICCouncil
        </div>
        <p className="text-[var(--txt)]">We look forward to serving your needs and helping you achieve excellence in Transportation & Logistics.</p>
      </div>
      <div>
        <div className="font-semibold mb-3">Menu</div>
        <ul className="space-y-2">
          {['Courses','About','Terms','Privacy','Refund Policy','Become an Instructor'].map(x=> <li key={x}><a href="#" className="hover:text-[var(--brand-primary)]">{x}</a></li>)}
        </ul>
      </div>
      <div>
        <div className="font-semibold mb-3">Quick Links</div>
        <ul className="space-y-2">
          {['Checkout','Insights','News','FAQs'].map(x=> <li key={x}><a href="#" className="hover:text-[var(--brand-primary)]">{x}</a></li>)}
        </ul>
      </div>
      <div>
        <div className="font-semibold mb-3">Reach Us</div>
        <ul className="space-y-2 text-[var(--txt)]">
          <li>6470 East Johns Crossing, Suite 160, GA 30097</li>
          <li>(307) 216-5303</li>
          <li>info@iccouncil.org</li>
        </ul>
      </div>
    </div>
    <div className="divider"/>
    <div className="container-outer py-5 flex items-center justify-between text-xs text-[var(--txt-muted)]">
      <span>© {new Date().getFullYear()} iccouncil.org — All rights reserved</span>
      <span>English • Español</span>
    </div>
  </footer>
);

/** DASHBOARD — 4 Cards Overview **/
const DashboardCard = ({icon:Icon, title, children, cta}) => (
  <div className="card p-5 card-hover">
    <div className="flex items-center gap-2 mb-2">
      <Icon className="w-5 h-5 text-[var(--brand-primary)]"/> <div className="font-semibold">{title}</div>
    </div>
    <div className="text-sm text-[var(--txt)] min-h-24">{children}</div>
    <div className="mt-3">{cta}</div>
  </div>
);

const ProgressBar = ({value}) => (
  <div className="w-full h-2 bg-[var(--divider)] rounded-full overflow-hidden">
    <div className="h-full bg-[var(--brand-primary)]" style={{width:`${value}%`}}/>
  </div>
);

const Dashboard = () => {
  const ongoing = [
    {id:1,title:"DOT HazMat Training: Placarding",progress:62, thumb:ASSETS.courseHazmat, alt:"HazMat training thumbnail"},
    {id:2,title:"FMCSA Supervisor Training",progress:100, thumb:ASSETS.courseCompliance, alt:"Supervisor compliance course cover"},
  ];
  return (
    <section id="dashboard" className="border-t border-[var(--divider)] bg-[var(--bg-soft)]">
      <div className="container-outer py-10 md:py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <img src={ASSETS.logo} alt="ICCouncil logo" className="w-8 h-8 object-contain"/> Dashboard
          </h2>
          <div className="flex gap-2">
            <a className="btn btn-secondary" href="#">Invite Users</a>
            <a className="btn btn-primary" href="#">Buy Licenses</a>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <DashboardCard icon={BookOpen} title="My Courses" cta={<a className="btn btn-secondary text-sm" href="#">Go to My Courses</a>}>
            <div className="space-y-3">
              {ongoing.map(c=> (
                <div key={c.id} className="grid grid-cols-[96px_1fr] gap-3 items-center">
                  <img src={c.thumb} alt={c.alt} className="w-24 h-16 object-cover rounded-md border border-[var(--divider)]"/>
                  <div>
                    <div className="text-sm font-medium mb-1">{c.title}</div>
                    <ProgressBar value={c.progress}/>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
          <DashboardCard icon={CreditCard} title="Transactions" cta={<a className="btn btn-secondary text-sm" href="#">View All Transactions</a>}>
            <ul className="space-y-2">
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><img src={ASSETS.combo1} alt="Combo course" className="w-8 h-8 rounded object-cover"/> Order #1042</span><span>$185.00</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><img src={ASSETS.courseHazmat} alt="Single course" className="w-8 h-8 rounded object-cover"/> Order #1041</span><span>$65.00</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><img src={ASSETS.courseCompliance} alt="Compliance course" className="w-8 h-8 rounded object-cover"/> Order #1040</span><span>$99.00</span></li>
            </ul>
          </DashboardCard>
          <DashboardCard icon={FolderGit2} title="Distribution" cta={<a className="btn btn-secondary text-sm" href="#">Manage Distribution</a>}>
            <div className="flex flex-wrap gap-2">
              <span className="chip">Total 50</span>
              <span className="chip">Assigned 38</span>
              <span className="chip">Available 12</span>
              <span className="chip">Expiring 3</span>
            </div>
          </DashboardCard>
          <DashboardCard icon={ClipboardList} title="Assessment" cta={<a className="btn btn-secondary text-sm" href="#">Assessment History</a>}>
            <ul className="space-y-2">
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><img src={ASSETS.courseHazmat} alt="HazMat assessment" className="w-8 h-8 rounded object-cover"/> HazMat Placarding</span><span className="chip">Pass 92%</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><img src={ASSETS.courseSafety} alt="Safety assessment" className="w-8 h-8 rounded object-cover"/> DOT D&A Safety</span><span className="chip">Pass 88%</span></li>
            </ul>
          </DashboardCard>
        </div>

        {/* Detail views (examples) */}
        <div className="mt-10 grid lg:grid-cols-2 gap-8">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4"><div className="font-semibold">My Courses — Ongoing</div><a className="text-sm text-[var(--brand-primary)]" href="#">See all</a></div>
            <div className="space-y-4">
              {ongoing.map(c=> (
                <div key={c.id} className="grid md:grid-cols-[120px_1fr_auto] items-center gap-3">
                  <img src={c.thumb} alt={c.alt} className="w-28 h-20 object-cover rounded-md border border-[var(--divider)]"/>
                  <div>
                    <div className="font-medium">{c.title}</div>
                    <ProgressBar value={c.progress}/>
                  </div>
                  <div>{c.progress===100 ? <a className="btn btn-primary text-sm" href="#"><FileDown className="w-4 h-4"/> Download Certificate</a> : <a className="btn btn-secondary text-sm" href="#">Resume</a>}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4"><div className="font-semibold">Transactions</div><a className="text-sm text-[var(--brand-primary)]" href="#">Export CSV</a></div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[var(--txt-muted)]">
                    {['Date','Item','Amount','Payment','Invoice','Status'].map(h=> <th key={h} className="py-2 border-b border-[var(--divider)] font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[1,2,3].map(i=> (
                    <tr key={i} className="border-b border-[var(--divider)]">
                      <td className="py-2">2025-07-1{i}</td>
                      <td className="flex items-center gap-2">
                        <img src={[ASSETS.combo1, ASSETS.courseHazmat, ASSETS.courseCompliance][i-1]} alt="Purchased item" className="w-8 h-8 rounded object-cover"/>
                        Combo Course {i}
                      </td>
                      <td>$185.00</td>
                      <td>Card</td>
                      <td><a href="#" className="text-[var(--brand-primary)]">Download</a></td>
                      <td><span className="chip">Paid</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/** APP **/
export default function App(){
  const [page, setPage] = useState('home');
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--txt)]">
      <Navbar onSwitch={(p)=> setPage(p)} page={page}/>

      {/* Quick dev toggle for previewing both pages */}
      <div className="container-outer py-4 flex gap-2">
        <button className={`btn ${page==='home'?'btn-primary':'btn-secondary'}`} onClick={()=> setPage('home')}>Homepage</button>
        <button className={`btn ${page==='dashboard'?'btn-primary':'btn-secondary'}`} onClick={()=> setPage('dashboard')}>Dashboard</button>
      </div>

      {page==='home' ? (
        <main>
          <Hero/>
          <FeaturedCourses/>
          <Explorer/>
          <Roles/>
          <Trust/>
          <ComboSlider/>
          <Testimonials/>
          <SupportPolicies/>
        </main>
      ) : (
        <Dashboard/>
      )}

      <Footer/>
    </div>
  );
}
