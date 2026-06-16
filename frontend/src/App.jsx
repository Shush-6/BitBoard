import { useState } from "react";

/* ─── DATA ─────────────────────────────────────────────────────────────── */
const jobData = [
  { logo:"https://logo.clearbit.com/google.com",    init:"G", role:"Software Engineer Intern",  company:"Google",    loc:"Mountain View, CA",  salary:"$9,000/mo",   time:"2h ago",  tags:["Internship","On-site"] },
  { logo:"https://logo.clearbit.com/vercel.com",    init:"V", role:"DevOps Engineer",            company:"Vercel",    loc:"Remote",             salary:"$115k–$150k", time:"4h ago",  tags:["Full-time","Remote"] },
  { logo:"https://logo.clearbit.com/linear.app",    init:"L", role:"Backend Engineer",           company:"Linear",    loc:"Remote-first",       salary:"$130k–$170k", time:"6h ago",  tags:["Full-time","Remote"] },
  { logo:"https://logo.clearbit.com/shopify.com",   init:"S", role:"Data Science Intern",        company:"Shopify",   loc:"Ottawa, Canada",     salary:"$6,800/mo",   time:"8h ago",  tags:["Internship","Hybrid"] },
  { logo:"https://logo.clearbit.com/netflix.com",   init:"N", role:"ML Platform Engineer",       company:"Netflix",   loc:"Los Gatos, CA",      salary:"$160k–$220k", time:"10h ago", tags:["Full-time","On-site"] },
  { logo:"https://logo.clearbit.com/atlassian.com", init:"A", role:"Product Manager Intern",     company:"Atlassian", loc:"Sydney, Australia",  salary:"$5,500/mo",   time:"1d ago",  tags:["Internship","Hybrid"] },
  { logo:"https://logo.clearbit.com/airbnb.com",    init:"A", role:"UX Researcher",              company:"Airbnb",    loc:"San Francisco, CA",  salary:"$105k–$135k", time:"1d ago",  tags:["Full-time","Hybrid"] },
  { logo:"https://logo.clearbit.com/github.com",    init:"G", role:"Security Engineer",          company:"GitHub",    loc:"Remote",             salary:"$140k–$185k", time:"1d ago",  tags:["Full-time","Remote"] },
  { logo:"https://logo.clearbit.com/discord.com",   init:"D", role:"Frontend Intern",            company:"Discord",   loc:"San Francisco, CA",  salary:"$7,500/mo",   time:"2d ago",  tags:["Internship","On-site"] },
  { logo:"https://logo.clearbit.com/canva.com",     init:"C", role:"Brand Designer",             company:"Canva",     loc:"Sydney / Remote",    salary:"$90k–$120k",  time:"2d ago",  tags:["Full-time","Remote"] },
  { logo:"https://logo.clearbit.com/spotify.com",   init:"S", role:"iOS Developer",              company:"Spotify",   loc:"Stockholm / Remote", salary:"$115k–$150k", time:"2d ago",  tags:["Full-time","Hybrid"] },
  { logo:"https://logo.clearbit.com/notion.so",     init:"N", role:"Growth Marketing Intern",    company:"Notion",    loc:"New York, NY",       salary:"$5,200/mo",   time:"3d ago",  tags:["Internship","On-site"] },
];

const featured = [
  { logo:"https://logo.clearbit.com/stripe.com", init:"S", role:"Frontend Engineer",   company:"Stripe", salary:"$120k–$160k", loc:"San Francisco · Remote OK" },
  { logo:"https://logo.clearbit.com/figma.com",  init:"F", role:"Product Designer",    company:"Figma",  salary:"$110k–$145k", loc:"Remote-first" },
  { logo:"https://logo.clearbit.com/notion.so",  init:"N", role:"SWE Intern — Summer", company:"Notion", salary:"$8,000/mo",   loc:"New York · On-site" },
];

const companies = [
  { name:"Stripe",  type:"Fintech · San Francisco", openings:"34 open roles", img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=75" },
  { name:"Figma",   type:"Design tools · Remote",   openings:"18 open roles", img:"https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=500&q=75" },
  { name:"Shopify", type:"E-commerce · Ottawa",     openings:"52 open roles", img:"https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=75" },
  { name:"Linear",  type:"Dev tools · Remote-first",openings:"9 open roles",  img:"https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=500&q=75" },
];

const categories = [
  { label:"All listings", count:"12,412" },
  { label:"Engineering",  count:"4,812"  },
  { label:"Design",       count:"1,340"  },
  { label:"Data & AI",    count:"2,200"  },
  { label:"Product",      count:"890"    },
  { label:"Marketing",    count:"640"    },
  { label:"Finance",      count:"380"    },
];

const filters = [
  { label:"Type",       opts:["Full-time","Internship","Part-time","Contract"], defaults:[true,true,false,false] },
  { label:"Location",   opts:["Remote","Hybrid","On-site"],                     defaults:[true,false,false]      },
  { label:"Experience", opts:["Entry level","Internship","Mid-level","Senior"], defaults:[true,true,false,false]  },
];

const TAG = {
  "Full-time":  "text-blue-700 bg-blue-50 border-blue-200",
  "Internship": "text-amber-600 bg-amber-50 border-amber-200",
  "Remote":     "text-emerald-700 bg-emerald-50 border-emerald-200",
  "Hybrid":     "text-purple-700 bg-purple-50 border-purple-200",
  "On-site":    "text-gray-600 bg-gray-100 border-gray-200",
  "Part-time":  "text-gray-600 bg-gray-100 border-gray-200",
};

/* ─── SMALL COMPONENTS ──────────────────────────────────────────────────── */
function Logo({ src, init }) {
  const [err, setErr] = useState(false);
  if (err) return <span className="font-bold text-indigo-600 text-sm">{init}</span>;
  return <img src={src} alt={init} className="w-full h-full object-contain" onError={() => setErr(true)} />;
}

function Tag({ label }) {
  return (
    <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${TAG[label] || "text-gray-600 bg-gray-100 border-gray-200"}`}>
      {label}
    </span>
  );
}

function JobRow({ job }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex items-center gap-3 sm:gap-4 border-b border-gray-100 px-4 sm:px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
      {/* Logo */}
      <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden">
        <Logo src={job.logo} init={job.init} />
      </div>
      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{job.role}</p>
        <p className="text-xs text-gray-500 mt-0.5 truncate">{job.company} · {job.loc}</p>
        <div className="flex gap-1.5 mt-1.5 flex-wrap">
          {job.tags.map(t => <Tag key={t} label={t} />)}
        </div>
      </div>
      {/* Right — hidden on small screens */}
      <div className="hidden sm:flex flex-col items-end flex-shrink-0 gap-1">
        <p className="text-sm font-semibold text-gray-900">{job.salary}</p>
        <p className="text-xs text-gray-400">{job.time}</p>
        <button
          onClick={(e) => { e.stopPropagation(); setSaved(s => !s); }}
          className={`w-8 h-8 rounded-lg border text-sm transition-all ${saved ? "border-indigo-400 text-indigo-600 bg-indigo-50" : "border-gray-200 text-gray-400 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50"}`}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
}

/* ─── MAIN ──────────────────────────────────────────────────────────────── */
export default function BitBoard() {
  const [activeCat, setActiveCat]     = useState(0);
  const [search, setSearch]           = useState("");
  const [mobileMenu, setMobileMenu]   = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  const chips = ["Frontend Dev","Data Science Intern","UX Designer","Backend Engineer","ML Engineer","Product Manager"];

  return (
    <div className="min-h-screen bg-white text-gray-900 text-sm">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 h-14 flex items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5 no-underline" onClick={e => e.preventDefault()}>
          <span className="w-2 h-2 rounded-full bg-indigo-600" />
          <span className="text-lg font-bold tracking-tight text-gray-900">BitBoard</span>
        </a>
        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#listings" className="text-gray-500 hover:text-gray-900 transition-colors no-underline">Jobs</a>
          <a href="#listings" className="text-gray-500 hover:text-gray-900 transition-colors no-underline">Internships</a>
          <a href="#companies" className="text-gray-500 hover:text-gray-900 transition-colors no-underline">Companies</a>
          <a href="#" onClick={e=>e.preventDefault()} className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity no-underline">Post a role</a>
        </div>
        {/* Mobile hamburger */}
        <button className="md:hidden p-1 text-gray-500" onClick={() => setMobileMenu(m => !m)}>
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileMenu
              ? <><path d="M18 6 6 18"/><path d="M6 6l12 12"/></>
              : <><path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h18"/></>}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileMenu && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 flex flex-col gap-3 z-40">
          <a href="#listings" className="text-gray-600 no-underline" onClick={() => setMobileMenu(false)}>Jobs</a>
          <a href="#listings" className="text-gray-600 no-underline" onClick={() => setMobileMenu(false)}>Internships</a>
          <a href="#companies" className="text-gray-600 no-underline" onClick={() => setMobileMenu(false)}>Companies</a>
          <a href="#" onClick={e=>e.preventDefault()} className="bg-indigo-600 text-white text-center px-4 py-2 rounded-lg font-medium no-underline">Post a role</a>
        </div>
      )}

      {/* ── HERO ── */}
      <div className="border-b border-gray-100">
        <div className="grid lg:grid-cols-2 min-h-[420px] lg:min-h-[500px]">
          {/* Left */}
          <div className="flex flex-col justify-center px-4 sm:px-8 lg:px-12 py-12">
            <div className="flex items-center gap-2 mb-5 text-xs font-semibold text-indigo-600 tracking-widest uppercase">
              <span className="block w-5 h-px bg-indigo-600" />
              Free · No account needed
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-gray-900 mb-4">
              Find internships &amp; jobs that actually fit.
            </h1>
            <p className="text-gray-500 leading-relaxed max-w-md mb-8">
              BitBoard pulls from 40+ free public job APIs so you get one clean feed — no sponsored noise, no paywalls.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="#listings" className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity no-underline">Browse listings</a>
              <a href="#companies" className="border border-gray-200 text-gray-500 px-5 py-2.5 rounded-lg hover:border-gray-400 hover:text-gray-800 transition-all no-underline">See companies</a>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-10 pt-8 border-t border-gray-100">
              {[["12,400+","Live listings"],["40+","API sources"],["Free","Always"]].map(([n,l]) => (
                <div key={l}>
                  <p className="text-2xl font-bold text-gray-900 tracking-tight">{n}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Photo collage — hidden on mobile */}
          <div className="hidden lg:grid border-l border-gray-100 bg-gray-50 overflow-hidden"
            style={{ gridTemplateColumns:"1fr 1fr", gridTemplateRows:"1fr 1fr", gap:2 }}>
            {[
              { src:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80", label:"Collaborative teams",  span:true  },
              { src:"https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&q=80", label:"Remote-first roles",   span:false },
              { src:"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80", label:"Modern workspaces",    span:false },
            ].map(({ src, label, span }) => (
              <div key={label} className={`relative overflow-hidden group ${span ? "row-span-2" : ""}`}>
                <img src={src} alt={label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md px-2.5 py-1 text-xs font-medium text-gray-800">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SEARCH ── */}
      <div className="border-b border-gray-100 bg-white px-4 sm:px-8 lg:px-12 py-4">
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* Keyword */}
          <div className="flex-1 min-w-0 flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus-within:border-indigo-500 transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gray-400 flex-shrink-0">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Role, skill, or keyword"
              className="border-none bg-transparent outline-none text-sm text-gray-900 w-full placeholder-gray-400"
            />
          </div>
          {/* Location */}
          <div className="hidden sm:flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus-within:border-indigo-500 transition-colors w-44">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gray-400 flex-shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <input placeholder="Location" className="border-none bg-transparent outline-none text-sm text-gray-900 w-full placeholder-gray-400" />
          </div>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity whitespace-nowrap text-sm border-none cursor-pointer">
            Search
          </button>
        </div>
        {/* Quick chips */}
        <div className="flex gap-2 mt-3 flex-wrap items-center">
          <span className="text-xs text-gray-400">Quick:</span>
          {chips.map(c => (
            <button key={c} onClick={() => setSearch(c)}
              className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-500 bg-white hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer">
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div id="listings" className="flex min-h-screen">

        {/* Mobile filter toggle */}
        <div className="lg:hidden px-4 py-3 border-b border-gray-100 bg-white sticky top-14 z-30">
          <button
            onClick={() => setShowSidebar(s => !s)}
            className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg bg-white cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
            Filters
          </button>
        </div>

        {/* ── SIDEBAR ── */}
        <aside className={`
          ${showSidebar ? "block" : "hidden"} lg:block
          w-full lg:w-56 xl:w-60 flex-shrink-0
          border-b lg:border-b-0 lg:border-r border-gray-100
          bg-white px-4 lg:px-5 py-6
          lg:sticky lg:top-14 lg:overflow-y-auto
          lg:self-start
        `} style={{ maxHeight: "calc(100vh - 56px)" }}>
          {/* Categories */}
          <div className="mb-6">
            <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mb-2">Category</p>
            {categories.map(({ label, count }, i) => (
              <button key={label} onClick={() => { setActiveCat(i); setShowSidebar(false); }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md mb-0.5 text-sm cursor-pointer transition-all border-none font-sans
                  ${activeCat===i ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 bg-transparent"}`}>
                {label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${activeCat===i ? "bg-indigo-100 text-indigo-600 border-transparent" : "bg-gray-50 text-gray-400 border-gray-200"}`}>
                  {count}
                </span>
              </button>
            ))}
          </div>
          {/* Filters */}
          {filters.map(({ label, opts, defaults }) => (
            <div key={label} className="mb-5">
              <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mb-2">{label}</p>
              {opts.map((opt, i) => (
                <label key={opt} className="flex items-center gap-2 py-1 text-xs text-gray-500 cursor-pointer">
                  <input type="checkbox" defaultChecked={defaults[i]} className="accent-indigo-600" />
                  {opt}
                </label>
              ))}
            </div>
          ))}
        </aside>

        {/* ── LISTINGS ── */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-100 bg-white sticky top-14 z-20">
            <p className="text-xs text-gray-500">Showing <strong className="text-gray-900">12,412</strong> opportunities</p>
            <select className="text-xs text-gray-500 border border-gray-200 rounded-md px-2 py-1.5 bg-white cursor-pointer outline-none">
              <option>Most recent</option>
              <option>Best match</option>
              <option>Salary: High to low</option>
              <option>Salary: Low to high</option>
            </select>
          </div>

          {/* Featured strip */}
          <div className="px-4 sm:px-6 py-5 border-b border-gray-100 bg-indigo-50">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-indigo-600 mb-3">Pinned · Featured roles</p>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map(f => (
                <div key={f.role} className="bg-white border border-indigo-200 rounded-xl p-3.5 hover:border-indigo-500 transition-all cursor-pointer">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                      <Logo src={f.logo} init={f.init} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 leading-tight">{f.role}</p>
                      <p className="text-xs text-gray-400">{f.company}</p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-indigo-600">{f.salary}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{f.loc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Job rows */}
          <div>
            {jobData.map((job, i) => <JobRow key={i} job={job} />)}
          </div>
        </div>
      </div>

      {/* ── COMPANIES ── */}
      <div id="companies" className="px-4 sm:px-8 lg:px-12 py-12 border-t border-gray-100 bg-gray-50">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-1">Hiring right now</h2>
        <p className="text-gray-500 mb-8">Companies actively posting on BitBoard this week.</p>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {companies.map(c => (
            <div key={c.name} className="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-400 transition-all cursor-pointer">
              <div className="w-full h-28 sm:h-32 rounded-lg overflow-hidden mb-3 bg-gray-100">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-semibold text-gray-900 mb-0.5">{c.name}</p>
              <p className="text-xs text-gray-400 mb-2">{c.type}</p>
              <span className="text-xs text-indigo-600 font-medium bg-indigo-50 px-2.5 py-1 rounded-full">{c.openings}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 px-4 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block" />
          <span className="font-bold text-base text-gray-900">BitBoard</span>
        </div>
        <div className="flex gap-5 flex-wrap justify-center">
          {["About","API","Privacy","Terms","Contact"].map(l => (
            <a key={l} href="#" onClick={e=>e.preventDefault()} className="text-xs text-gray-400 hover:text-gray-600 transition-colors no-underline">{l}</a>
          ))}
        </div>
        <p className="text-xs text-gray-400">© 2025 BitBoard — Powered by public job APIs</p>
      </footer>
    </div>
  );
}