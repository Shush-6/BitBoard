import React, { useState, useMemo } from 'react';

const INITIAL_LISTINGS = [
  { id: 1, title: "Hack the North 2026", org: "University of Waterloo", type: "Hackathon", difficulty: "Beginner", mode: "In-person", source: "Devpost", color: "#5B4FE3", deadline: "3 days", soon: true, keywords: "frontend hackathon remote" },
  { id: 2, title: "Codeforces Round 1023 (Div 2)", org: "Codeforces", type: "Contest", difficulty: "Intermediate", mode: "Remote", source: "Codeforces", color: "#B45309", deadline: "tomorrow", soon: true, keywords: "algorithms contest remote" },
  { id: 3, title: "SWE Intern, Summer 2027", org: "Notion", type: "Internship", difficulty: "Intermediate", mode: "Remote", source: "Greenhouse", color: "#16A34A", deadline: "12 days", soon: false, keywords: "backend frontend remote" },
  { id: 4, title: "LeetCode Weekly Contest 412", org: "LeetCode", type: "Contest", difficulty: "Beginner", mode: "Remote", source: "LeetCode", color: "#B45309", deadline: "2 days", soon: true, keywords: "algorithms remote" },
  { id: 5, title: "MLH Local Hack Day", org: "Major League Hacking", type: "Hackathon", difficulty: "Beginner", mode: "In-person", source: "MLH", color: "#5B4FE3", deadline: "9 days", soon: false, keywords: "hackathon ml" },
  { id: 6, title: "ML Research Intern", org: "Cohere", type: "Internship", difficulty: "Advanced", mode: "Remote", source: "Lever", color: "#16A34A", deadline: "20 days", soon: false, keywords: "ml backend remote" },
  { id: 7, title: "AtCoder Beginner Contest 402", org: "AtCoder", type: "Contest", difficulty: "Beginner", mode: "Remote", source: "AtCoder", color: "#B45309", deadline: "5 days", soon: true, keywords: "algorithms contest remote" },
  { id: 8, title: "Frontend Intern", org: "Linear", type: "Internship", difficulty: "Intermediate", mode: "Remote", source: "Ashby", color: "#16A34A", deadline: "15 days", soon: false, keywords: "frontend remote" },
  { id: 9, title: "ETHGlobal Online", org: "ETHGlobal", type: "Hackathon", difficulty: "Advanced", mode: "Remote", source: "Devpost", color: "#5B4FE3", deadline: "6 days", soon: true, keywords: "hackathon backend remote" },
  { id: 10, title: "Google Kickstart Round G", org: "Google", type: "Contest", difficulty: "Intermediate", mode: "Remote", source: "HackerEarth", color: "#B45309", deadline: "18 days", soon: false, keywords: "algorithms contest remote" },
  { id: 11, title: "Backend Intern, Infra Team", org: "Vercel", type: "Internship", difficulty: "Advanced", mode: "Remote", source: "Greenhouse", color: "#16A34A", deadline: "22 days", soon: false, keywords: "backend remote" },
  { id: 12, title: "HackMIT 2026", org: "MIT", type: "Hackathon", difficulty: "Intermediate", mode: "In-person", source: "Devpost", color: "#5B4FE3", deadline: "30 days", soon: false, keywords: "hackathon frontend" }
];

const QUICK_CHIPS = ['frontend', 'hackathon', 'algorithms', 'backend', 'ml', 'remote'];

export default function DevBoard() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [activeChip, setActiveChip] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const [filters, setFilters] = useState({
    types: ['Hackathon', 'Contest', 'Internship'],
    difficulties: ['Beginner', 'Intermediate', 'Advanced'],
    modes: ['Remote', 'In-person'],
  });

  const handleCheckboxChange = (category, value) => {
    setFilters((prev) => {
      const current = prev[category];
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const handleChipClick = (chipQuery) => {
    if (activeChip === chipQuery) {
      setActiveChip('');
      setQuery('');
    } else {
      setActiveChip(chipQuery);
      setQuery(chipQuery);
    }
  };

  const filteredListings = useMemo(() => {
    const q = query.toLowerCase();
    const loc = location.toLowerCase();

    let result = INITIAL_LISTINGS.filter((item) => {
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.org.toLowerCase().includes(q) ||
        item.keywords.includes(q);
      const matchesLoc = !loc || item.mode.toLowerCase().includes(loc);
      const matchesType = filters.types.includes(item.type);
      const matchesDiff = filters.difficulties.includes(item.difficulty);
      const matchesMode = filters.modes.includes(item.mode);

      return matchesQ && matchesLoc && matchesType && matchesDiff && matchesMode;
    });

    if (sortBy === 'az') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'deadline') {
      result.sort((a, b) => parseInt(a.deadline, 10) - parseInt(b.deadline, 10));
    }

    return result;
  }, [query, location, filters, sortBy]);

  const getTypeBadgeStyle = (type) => {
    switch (type) {
      case 'Hackathon':
        return 'bg-[#F1EEFF] text-[#5B4FE3]';
      case 'Contest':
        return 'bg-[#FDF3E4] text-[#B45309]';
      case 'Internship':
        return 'bg-[#E9F8EE] text-[#16A34A]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink font-sans antialiased">
      {/* Header / Nav */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-[#FAFAF8]/92 px-6 lg:px-12 py-5 backdrop-blur-md">
        <div className="flex items-center gap-2.25 font-sora text-xl font-800 tracking-tight">
          <span className="h-2.25 w-2.25 rounded-full bg-accent shadow-[0_0_0_4px_#EFEDFC]" />
          DevBoard
        </div>
        <nav className="hidden items-center gap-8.5 md:flex">
          <a href="#" className="text-[14.5px] font-medium text-muted hover:text-ink">Hackathons</a>
          <a href="#" className="text-[14.5px] font-medium text-muted hover:text-ink">Contests</a>
          <a href="#" className="text-[14.5px] font-medium text-muted hover:text-ink">Internships</a>
          <a href="#" className="text-[14.5px] font-medium text-muted hover:text-ink">Sources</a>
        </nav>
        <button className="rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
          Add a source
        </button>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 lg:px-12 py-10 lg:py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-4.5 flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.06em] text-accent">
            <span className="h-0.5 w-[22px] bg-accent" />
            PULLED FROM 40+ APIS
            <span className="h-1.5 w-1.5 rounded-full bg-live animate-blink" />
          </div>
          <h1 className="mb-5 font-sora text-4xl lg:text-[56px] font-extrabold leading-[1.04] tracking-tight">
            Every contest, hackathon &amp; <span className="text-accent">SWE internship</span>, one feed.
          </h1>
          <p className="mb-[30px] max-w-[480px] text-[17px] leading-relaxed text-muted">
            DevBoard aggregates listings from Codeforces, LeetCode, Devpost, MLH, HackerEarth and 35+ other sources — deduped, tagged, and searchable in one place.
          </p>
          <div className="mb-10 flex gap-3">
            <button className="rounded-xl bg-accent px-6.5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#4c41d1]">
              Browse opportunities
            </button>
            <button className="rounded-xl border border-line bg-transparent px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:border-ink">
              View sources
            </button>
          </div>
          <div className="flex gap-[38px] border-t border-line pt-6.5">
            <div>
              <b className="block font-mono text-2xl font-semibold">1,280+</b>
              <span className="text-[13px] text-muted">Live listings</span>
            </div>
            <div>
              <b className="block font-mono text-2xl font-semibold">40+</b>
              <span className="text-[13px] text-muted">API sources</span>
            </div>
            <div>
              <b className="block font-mono text-2xl font-semibold">Free</b>
              <span className="text-[13px] text-muted">Always</span>
            </div>
          </div>
        </div>

        {/* Hero visual: Live feed card */}
        <div className="rounded-[18px] border border-line bg-panel p-[18px] shadow-[0_24px_48px_-28px_rgba(20,21,26,0.25)]">
          <div className="mb-3.5 flex items-center justify-between border-b border-line pb-3.5">
            <div className="flex items-center gap-2 font-mono text-[13px] font-semibold text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-live animate-blink" />
              LIVE_FEED.jsonl
            </div>
            <div className="flex gap-1.25">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-[14px] rounded-lg p-[13px_8px] hover:bg-[#FAFAF9]">
              <div className="flex h-9.5 w-9.5 flex-shrink-0 items-center justify-center rounded-lg font-mono text-[13px] font-bold text-white" style={{ backgroundColor: '#5B4FE3' }}>
                HK
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-0.75 truncate text-[14px] font-semibold">Hack the North 2026</div>
                <div className="font-mono text-[12px] text-muted">devpost · in-person</div>
              </div>
              <div className="whitespace-nowrap rounded-md bg-live-soft px-2.25 py-1.25 font-mono text-[11.5px] font-semibold text-live">
                3d left
              </div>
            </div>

            <div className="flex items-center gap-[14px] border-t border-[#F1F0EC] rounded-lg p-[13px_8px] hover:bg-[#FAFAF9]">
              <div className="flex h-9.5 w-9.5 flex-shrink-0 items-center justify-center rounded-lg font-mono text-[13px] font-bold text-white" style={{ backgroundColor: '#B45309' }}>
                CF
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-0.75 truncate text-[14px] font-semibold">Codeforces Round 1023 (Div 2)</div>
                <div className="font-mono text-[12px] text-muted">codeforces · rated</div>
              </div>
              <div className="whitespace-nowrap rounded-md bg-warn-soft px-2.25 py-1.25 font-mono text-[11.5px] font-semibold text-warn">
                tomorrow
              </div>
            </div>

            <div className="flex items-center gap-[14px] border-t border-[#F1F0EC] rounded-lg p-[13px_8px] hover:bg-[#FAFAF9]">
              <div className="flex h-9.5 w-9.5 flex-shrink-0 items-center justify-center rounded-lg font-mono text-[13px] font-bold text-white" style={{ backgroundColor: '#16A34A' }}>
                IN
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-0.75 truncate text-[14px] font-semibold">SWE Intern, Summer 2027</div>
                <div className="font-mono text-[12px] text-muted">greenhouse · remote</div>
              </div>
              <div className="whitespace-nowrap rounded-md bg-accent-soft px-2.25 py-1.25 font-mono text-[11.5px] font-semibold text-accent">
                open
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Wrap */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 mt-2">
        <div className="flex flex-col gap-2.5 rounded-2xl border border-line bg-panel p-2 shadow-[0_1px_0_rgba(20,21,26,0.02)] md:flex-row">
          <div className="flex flex-1 items-center gap-2.5 px-3.5 py-2.5">
            <svg className="h-4.25 w-4.25 flex-shrink-0 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Role, platform, or keyword"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
            />
          </div>

          <div className="flex flex-1 items-center gap-2.5 px-3.5 py-2.5 md:max-w-[260px] md:border-l md:border-r md:border-line">
            <svg className="h-4.25 w-4.25 flex-shrink-0 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Remote / Onsite / City"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
            />
          </div>

          <button
            onClick={() => {}}
            className="rounded-xl bg-accent px-6.5 py-2.5 font-semibold text-white transition hover:bg-[#4c41d1]"
          >
            Search
          </button>
        </div>

        {/* Quick Chips */}
        <div className="flex flex-wrap items-center gap-2.5 px-1 pt-[18px] text-[13px]">
          <span className="font-semibold text-muted">Quick:</span>
          {QUICK_CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <button
                key={chip}
                onClick={() => handleChipClick(chip)}
                className={`rounded-full border px-3.75 py-1.75 text-[13px] font-medium capitalize transition ${
                  isActive
                    ? 'border-accent bg-accent text-white'
                    : 'border-line bg-panel text-ink hover:border-accent hover:text-accent'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 gap-9 px-6 lg:px-12 py-[34px] pb-[90px] lg:grid-cols-[220px_1fr]">
        {/* Filters Sidebar */}
        <aside className="hidden border-r border-line pr-[28px] lg:block">
          <div className="mb-[30px]">
            <h4 className="mb-[14px] font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">
              Type
            </h4>
            {[
              { label: 'Hackathon', count: 412 },
              { label: 'Contest', count: 530 },
              { label: 'Internship', count: 338 },
            ].map(({ label, count }) => (
              <label key={label} className="flex cursor-pointer items-center justify-between py-[7px] text-[14px] text-ink">
                <span className="flex items-center gap-[9px]">
                  <input
                    type="checkbox"
                    checked={filters.types.includes(label)}
                    onChange={() => handleCheckboxChange('types', label)}
                    className="accent-accent"
                  />
                  {label}
                </span>
                <span className="font-mono text-[12px] text-muted">{count}</span>
              </label>
            ))}
          </div>

          <div className="mb-[30px]">
            <h4 className="mb-[14px] font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">
              Difficulty
            </h4>
            {[
              { label: 'Beginner', count: 301 },
              { label: 'Intermediate', count: 560 },
              { label: 'Advanced', count: 419 },
            ].map(({ label, count }) => (
              <label key={label} className="flex cursor-pointer items-center justify-between py-[7px] text-[14px] text-ink">
                <span className="flex items-center gap-[9px]">
                  <input
                    type="checkbox"
                    checked={filters.difficulties.includes(label)}
                    onChange={() => handleCheckboxChange('difficulties', label)}
                    className="accent-accent"
                  />
                  {label}
                </span>
                <span className="font-mono text-[12px] text-muted">{count}</span>
              </label>
            ))}
          </div>

          <div className="mb-[30px]">
            <h4 className="mb-[14px] font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">
              Mode
            </h4>
            {[
              { label: 'Remote', count: 890 },
              { label: 'In-person', count: 390 },
            ].map(({ label, count }) => (
              <label key={label} className="flex cursor-pointer items-center justify-between py-[7px] text-[14px] text-ink">
                <span className="flex items-center gap-[9px]">
                  <input
                    type="checkbox"
                    checked={filters.modes.includes(label)}
                    onChange={() => handleCheckboxChange('modes', label)}
                    className="accent-accent"
                  />
                  {label}
                </span>
                <span className="font-mono text-[12px] text-muted">{count}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Results View */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div className="text-[15px]">
              Showing <b className="font-mono">{filteredListings.length}</b> opportunities
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-line bg-panel px-3.25 py-2 text-[13.5px] text-ink outline-none"
            >
              <option value="recent">Most recent</option>
              <option value="deadline">Deadline soonest</option>
              <option value="az">A–Z</option>
            </select>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredListings.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-line bg-panel p-5 transition duration-150 hover:-translate-y-0.5 hover:border-[#CFCBFA]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className={`rounded-md px-2.25 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${getTypeBadgeStyle(item.type)}`}>
                    {item.type}
                  </span>
                  <span className="cursor-pointer text-[13px] text-muted hover:text-ink">☆ Save</span>
                </div>
                <h3 className="mb-1.5 font-sora text-[16.5px] font-semibold leading-snug">{item.title}</h3>
                <div className="mb-[14px] text-[13.5px] text-muted">
                  {item.org} · {item.difficulty} · {item.mode}
                </div>
                <div className="flex items-center justify-between border-t border-[#F1F0EC] pt-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11.5px] text-muted">
                    <span className="h-1.75 w-1.75 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.source}
                  </div>
                  <div className={`font-mono text-[12px] font-semibold ${item.soon ? 'text-[#B45309]' : 'text-muted'}`}>
                    {item.deadline} left
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="mx-auto mt-[30px] block rounded-xl border border-line bg-transparent px-[30px] py-3 text-[14px] font-semibold transition hover:border-ink">
            Load more
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex flex-col gap-2.5 border-t border-line px-6 lg:px-12 py-6.5 text-[13px] text-muted md:flex-row md:justify-between">
        <div>© 2026 DevBoard — no account needed, always free.</div>
        <div>Data refreshed every 15 minutes from 40+ public APIs</div>
      </footer>
    </div>
  );
}