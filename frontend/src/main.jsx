import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, ChevronDown, Clock3, Compass, MapPin, Menu, Search, Sparkles, Users, X } from 'lucide-react';
import './styles.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const USER_ID = import.meta.env.VITE_USER_ID || '22222222-2222-2222-2222-222222222222';
const categories = ['All events', 'Technology', 'Arts & culture', 'Career', 'Community', 'Wellness'];
const palettes = ['art-purple', 'art-orange', 'art-blue', 'art-green', 'art-pink', 'art-yellow'];
const icons = ['✳', '◒', '⌘', '✺', '✳', '◈'];

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All events');
  const [page, setPage] = useState('explore');
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const loadEvents = async (search = '') => {
    setLoading(true); setError('');
    try {
      const response = await fetch(`${API}/api/events${search ? `?search=${encodeURIComponent(search)}` : ''}`);
      if (!response.ok) throw new Error(`Could not load events (${response.status}).`);
      setEvents(await response.json());
    } catch (e) { setError(`${e.message} Check that the FastAPI server is running at ${API}.`); }
    finally { setLoading(false); }
  };
  const loadRegistrations = async () => {
    try {
      const response = await fetch(`${API}/api/me/registrations`, { headers: { 'x-user-id': USER_ID } });
      if (response.ok) setRegistrations(await response.json());
    } catch { /* The registrations view still has a useful empty state when offline. */ }
  };
  useEffect(() => { loadRegistrations(); }, []);
  useEffect(() => { const timer = setTimeout(() => loadEvents(query), 280); return () => clearTimeout(timer); }, [query]);

  const filteredEvents = useMemo(() => events.filter(event => {
    if (category === 'All events') return true;
    const haystack = `${event.title || ''} ${event.category || ''} ${event.description || ''}`.toLowerCase();
    return haystack.includes(category.split(' ')[0].toLowerCase());
  }), [events, category]);

  const details = async (event) => {
    setSelected({ ...event, loadingDetails: true }); setPage('detail'); window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const response = await fetch(`${API}/api/events/${event.id}`);
      if (response.ok) setSelected(await response.json());
      else setSelected(event);
    } catch { setSelected(event); }
  };
  const register = async () => {
    if (!selected) return;
    setBusy(true); setNotice('');
    try {
      const response = await fetch(`${API}/api/registrations`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-user-id': USER_ID }, body: JSON.stringify({ event_id: selected.id }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail === 'DUPLICATE_REGISTRATION' ? 'You’re already registered for this event.' : data.detail === 'EVENT_FULL' ? 'This event has filled up.' : data.detail || 'Registration could not be completed.');
      setNotice(selected.title); await Promise.all([loadRegistrations(), loadEvents()]); setPage('registrations');
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  const nav = (target) => { setPage(target); setSelected(null); setMenuOpen(false); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); if (target === 'registrations') loadRegistrations(); };

  return <div className="app-shell">
    <header className="topbar"><div className="nav-inner">
      <a className="brand" href="#home" onClick={e => { e.preventDefault(); nav('explore'); }}><span className="brand-mark"><Compass size={20} strokeWidth={2.3}/></span><span>campus<span className="brand-light">connect</span></span></a>
      <nav className="desktop-nav"><button className={page !== 'registrations' ? 'nav-link active' : 'nav-link'} onClick={() => nav('explore')}>Explore events</button><button className={page === 'registrations' ? 'nav-link active' : 'nav-link'} onClick={() => nav('registrations')}>My registrations</button></nav>
      <div className="nav-right"><span className="avatar">S</span><span className="user-label">student1@campus.edu</span><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></div>
    </div>{menuOpen && <nav className="mobile-nav"><button onClick={() => nav('explore')}>Explore events</button><button onClick={() => nav('registrations')}>My registrations</button></nav>}</header>

    <main>
      {page === 'explore' && <>
        <section className="hero"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR CAMPUS, IN FULL COLOR</div><h1>Find your<br/><span>campus moment.</span></h1><p>Good people. Big ideas. Unforgettable afternoons.<br className="desktop-only"/> Find the things that make campus feel like yours.</p><div className="hero-actions"><button className="button button-primary" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>Explore events <ArrowRight size={17}/></button><button className="text-action" onClick={() => nav('registrations')}>View my schedule <ArrowUpRight size={16}/></button></div></div>
          <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="hero-sticker sticker-sun">✳</div><div className="hero-sticker sticker-note">make<br/>something<br/>happen<span>↗</span></div><div className="hero-sticker sticker-flower">✿</div><div className="art-caption">THE BEST DAYS<br/>HAPPEN TOGETHER</div><div className="art-spark">✦</div></div>
        </div></section>
        <section className="content-wrap events-section" id="events"><div className="section-heading"><div><span className="overline">A LITTLE SOMETHING FOR EVERYONE</span><h2>What's happening</h2><p>Find your next favorite thing.</p></div><div className="search-box"><Search size={18}/><input aria-label="Search events" placeholder="Search events..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div></div>
          <div className="filters" role="tablist">{categories.map((item, i) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{i === 0 && <span className="filter-star">✳</span>}{item}</button>)}</div>
          {error && <div className="alert"><span>{error}</span><button onClick={() => loadEvents(query)}>Try again</button></div>}
          <div className="results-line"><span>{loading ? 'Finding events…' : `${filteredEvents.length} ${filteredEvents.length === 1 ? 'event' : 'events'} to explore`}</span><button className="sort-button">Soonest first <ChevronDown size={15}/></button></div>
          {loading ? <div className="event-grid">{[1,2,3].map(n => <div className="skeleton" key={n}/>)}</div> : filteredEvents.length ? <div className="event-grid">{filteredEvents.map((event, i) => <EventCard key={event.id} event={event} index={i} onOpen={() => details(event)}/>)}</div> : <div className="empty-state"><span>✳</span><h3>No events found just yet</h3><p>Try another search or check back soon. Your next campus moment is around the corner.</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory('All events'); }}>Clear filters</button></div>}
        </section>
        <section className="bottom-note content-wrap"><div className="note-icon">✳</div><div><h3>Campus is better together.</h3><p>Show up, meet your people, and make a memory.</p></div><button className="button button-dark" onClick={() => nav('registrations')}>My registrations <ArrowRight size={16}/></button></section>
      </>}

      {page === 'detail' && selected && <section className="content-wrap detail-page"><button className="back-button" onClick={() => nav('explore')}><ArrowLeft size={17}/> Back to events</button><div className={`detail-art ${palettes[events.findIndex(e => e.id === selected.id) % palettes.length] || palettes[0]}`}><span>{icons[events.findIndex(e => e.id === selected.id) % icons.length] || '✳'}</span><div className="detail-art-label">CAMPUSCONNECT / EVENT NO. {String(events.findIndex(e => e.id === selected.id) + 1).padStart(2, '0')}</div></div><div className="detail-layout"><article className="detail-main"><span className="event-tag">{selected.category || 'CAMPUS EVENT'}</span><h1>{selected.title}</h1><p className="detail-description">{selected.description || 'A great chance to meet new people, try something different, and spend time with your campus community. Come as you are — we’ll save you a spot.'}</p><div className="detail-facts"><div><CalendarDays/><span><b>{selected.date || 'Date to be announced'}</b><small>DATE</small></span></div><div><Clock3/><span><b>{selected.time || 'Time to be announced'}</b><small>TIME</small></span></div><div><MapPin/><span><b>{selected.location || 'Campus location'}</b><small>LOCATION</small></span></div></div><h3>About this event</h3><p className="body-copy">Bring your curiosity and come meet your campus community. Whether it’s your first event or your fiftieth, there’s a place for you here.</p></article><aside className="register-panel"><span className="overline">SAVE YOUR SPOT</span><h3>Be part of it.</h3><div className="seats"><Users size={17}/><span>{selected.seats_left ?? selected.capacity ?? '—'} seats available</span></div><button className="button button-primary full" onClick={register} disabled={busy || selected.status !== 'open'}>{busy ? 'Registering…' : selected.status === 'open' ? 'Register for free' : 'Registration closed'} {!busy && <ArrowRight size={17}/>}</button><p className="fine-print">Free to attend · No payment required</p></aside></div></section>}

      {page === 'registrations' && <section className="content-wrap registrations-page">{notice && <div className="success-banner"><CheckCircle2/><div><b>You’re on the list!</b><span>Your spot for {notice} is confirmed.</span></div><button onClick={() => setNotice('')} aria-label="Dismiss"><X size={17}/></button></div>}<div className="registration-heading"><div><span className="overline">YOUR CAMPUS PLANS</span><h1>My registrations<span className="heading-period">.</span></h1><p>Your next good thing is just around the corner.</p></div><button className="button button-outline" onClick={() => nav('explore')}><Compass size={16}/> Discover events</button></div><div className="registration-summary"><span><CheckCircle2 size={17}/> {registrations.length} {registrations.length === 1 ? 'event' : 'events'} on your list</span><span>student1@campus.edu</span></div>{registrations.length ? <div className="registration-list">{registrations.map((registration, index) => { const event = registration.events || {}; return <article className="registration-card" key={registration.id}><div className={`registration-icon ${palettes[index % palettes.length]}`}>{icons[index % icons.length]}</div><div className="reg-info"><span className="event-tag">{event.status === 'open' ? 'UPCOMING' : 'REGISTRATION CLOSED'}</span><h3>{event.title || 'Campus event'}</h3><p><CalendarDays size={15}/>{event.date || 'Date to be announced'}{event.time && ` · ${event.time}`}</p></div><span className="registered-pill"><Check size={14}/> Registered</span></article>; })}</div> : <div className="empty-state registration-empty"><div className="empty-calendar"><CalendarDays/></div><h3>Your calendar’s looking a little open.</h3><p>That just means there’s room for something great.<br/>Find an event and save your spot.</p><button className="button button-primary" onClick={() => nav('explore')}>Find an event <ArrowRight size={16}/></button></div>}</section>}
    </main>
    <footer><div className="footer-inner"><a className="brand footer-brand" href="#home" onClick={e => { e.preventDefault(); nav('explore'); }}><span className="brand-mark"><Compass size={18}/></span><span>campus<span className="brand-light">connect</span></span></a><span>Made for campus, with a little extra ✳</span><span>© CampusConnect 2025</span></div></footer>
  </div>;
}

function EventCard({ event, index, onOpen }) {
  const remaining = Math.max(0, event.capacity ?? 0);
  const palette = palettes[index % palettes.length];
  return <article className="event-card"><button className={`event-art ${palette}`} onClick={onOpen} aria-label={`View ${event.title}`}><span className="art-index">NO. {String(index + 1).padStart(2, '0')}</span><span className="art-symbol">{icons[index % icons.length]}</span><span className="art-word">{(event.category || ['MAKE', 'GATHER', 'CREATE', 'EXPLORE'][index % 4]).toUpperCase()}</span><span className="art-arrow"><ArrowUpRight size={19}/></span></button><div className="event-card-body"><div className="event-meta"><span className="event-tag">{event.category || ['TECH & INNOVATION','ARTS & CULTURE','COMMUNITY'][index % 3]}</span>{event.status === 'open' && <span className="open-dot">OPEN</span>}</div><h3>{event.title}</h3><p className="event-description">{event.description || 'A chance to try something new and meet your campus community.'}</p><div className="event-card-bottom"><span className="event-date"><CalendarDays size={15}/>{event.date || 'Date to be announced'}</span>{event.capacity != null && <span className="capacity">{remaining} spots</span>}</div><button className="card-link" onClick={onOpen}>Event details <ArrowRight size={15}/></button></div></article>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
