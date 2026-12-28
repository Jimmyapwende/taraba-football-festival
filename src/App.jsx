
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  CalendarDays,
  Trophy,
  Users,
  ChevronRight,
  Image,
  Newspaper,
  Clock3,
  Flag,
  Target,
  HeartHandshake,
  Mail,
  Send,
  Phone,
  ExternalLink
} from 'lucide-react';

const START = new Date('2027-01-04T00:00:00+01:00');

const links = [
  ['Home', '/'],
  ['The Festival', '/about'],
  ['Teams', '/teams'],
  ['Match Centre', '/match-centre'],
  ['News', '/news'],
  ['Gallery', '/gallery']
];

function Countdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const distance = Math.max(0, START.getTime() - now);

  const values = [
    Math.floor(distance / 86400000),
    Math.floor(distance / 3600000) % 24,
    Math.floor(distance / 60000) % 60,
    Math.floor(distance / 1000) % 60
  ];

  return (
    <div className="countdown">
      {values.map((value, index) => (
        <div className="time" key={index}>
          <b>{String(value).padStart(2, '0')}</b>
          <span>{['DAYS', 'HOURS', 'MINS', 'SECS'][index]}</span>
        </div>
      ))}
      <small>
        {distance === 0
          ? 'THE FESTIVAL IS UNDERWAY'
          : 'COUNTDOWN TO KICK-OFF'}
      </small>
    </div>
  );
}

function Brand() {
  return (
    <a className="brand" href="/">
      <img
        src="/festival-logo.png"
        alt="Taraba Football Festival Cup 2027 crest"
      />
      <span>
        TARABA FOOTBALL
        <br />
        <b>FESTIVAL CUP</b>
        <small>2027 EDITION</small>
      </span>
    </a>
  );
}

function SectionHeading({ label, children, light = false }) {
  return (
    <div className={`label ${light ? 'light' : ''}`}>
      {children}
      <span>{label}</span>
    </div>
  );
}

function Header({ onNavigate, isAbout, isTeams, isMatchCentre, isNews, isGallery, isContact }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const closeOnScroll = () => setOpen(false);
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('scroll', closeOnScroll, { passive: true });
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('scroll', closeOnScroll);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const handleNavigation = (event, href) => {
    if (['/', '/about', '/teams', '/match-centre', '/news', '/gallery', '/contact'].includes(href)) {
      event.preventDefault();
      setOpen(false);
      onNavigate(href);
      return;
    }

    if (href.startsWith('/#')) {
      const target = href.slice(2);

      if (!isAbout && !isTeams && !isMatchCentre && !isNews && !isGallery && !isContact) {
        event.preventDefault();
        setOpen(false);
        document.getElementById(target)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }

    setOpen(false);
  };

  return (
    <>
      <div className="topbar">
        <span>4–10 JANUARY 2027　•　HOSTED BY NEUROSPARK FC</span>
      </div>

      <header>
        <Brand />

        <nav>
          {links.map(([name, href]) => (
            <a
              href={href}
              key={href}
              className={
                (isAbout && href === '/about') ||
                (isTeams && href === '/teams') ||
                (!isAbout && !isTeams && !isMatchCentre && !isNews && !isGallery && !isContact && href === '/') ||
                (isMatchCentre && href === '/match-centre') ||
                 (isNews && href === '/news') ||
                 (isGallery && href === '/gallery')
                  ? 'selected'
                  : ''
              }
              onClick={(event) => handleNavigation(event, href)}
            >
              {name}
            </a>
          ))}
        </nav>

        <a className={`contact ${isContact ? 'selected' : ''}`} href="/contact" onClick={(event) => handleNavigation(event, '/contact')}>
          CONTACT <ArrowUpRight size={15} />
        </a>

        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>

      {open && (
        <>
          <button
            className="mobile-nav-backdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            onWheel={() => setOpen(false)}
            onTouchMove={() => setOpen(false)}
          />
          <div className="mobile-nav">
          {links.map(([name, href]) => (
            <a
              href={href}
              key={href}
              onClick={(event) => handleNavigation(event, href)}
            >
              {name}
              <ChevronRight size={16} />
            </a>
          ))}
          <a href="/contact" onClick={(event) => handleNavigation(event, '/contact')}>
            Contact the organisers
            <ArrowUpRight size={16} />
          </a>
          </div>
        </>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <Brand />

        <p>
          Rooted in Taraba.
          <br />
          Open to Nigeria.
        </p>

        <div>
          HOSTED & SPONSORED BY
          <br />
          <a
            href="https://neurosparkfc.com/"
            target="_blank"
            rel="noreferrer"
          >
            NEUROSPARK FOOTBALL CLUB ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2027 TARABA FOOTBALL FESTIVAL CUP</span>
        <span>JALINGO, TARABA STATE</span>
        <span>
          DEMO CONCEPT BY <b>TARALABS LTD</b>
        </span>
      </div>

      <small className="disclaimer">
        Independent demonstration concept · Not yet an official festival website
      </small>
    </footer>
  );
}

function HomePage({ navigate }) {
  return (
    <main>
      {/* WELCOME */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-shade" />

        <div className="hero-content">
          <div className="hero-divider" aria-hidden="true" />

          <h1>
            ONE WEEK.
            <br />
            ONE CITY.
            <br />
            <em>ONE GAME.</em>
          </h1>

          <p>
            A celebration of football, community and emerging talent.
            Jalingo welcomes teams and football lovers for the Taraba
            Football Festival Cup 2027.
          </p>

          <div className="actions">
            <button onClick={() => navigate('/about')}>
              EXPLORE THE FESTIVAL <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="hero-tournament-facts" aria-label="Tournament facts">
            <span><b>14</b> TEAMS</span>
            <i />
            <span><b>22</b> MATCHES</span>
            <i />
            <span><b>07</b> DAYS</span>
          </div>
        </div>

        <div className="scroll">
          SCROLL TO EXPLORE <b>↓</b>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="countdown-strip" aria-label="Countdown to kick-off">
        <div className="countdown-strip-label">
          <Clock3 size={15} />
          <span>COUNTDOWN TO KICK-OFF</span>
        </div>
        <Countdown />
      </section>

      {/* MATCH CENTRE */}
      <section className="section fixtures" id="fixtures">
        <SectionHeading label="MATCH CENTRE">
          <Trophy size={16} />
        </SectionHeading>

        <div className="match-heading">
          <h2>THE <em>LATEST.</em></h2>

          <p>
            Official results and tournament standings, updated as the competition unfolds.
          </p>
        </div>

        <div className="match-centre-grid">
          <div className="match-panel">
            <div className="panel-heading">
              <div>
                <h3>MATCH RESULTS</h3>
              </div>
              <Trophy size={20} />
            </div>

            <div className="placeholder">
              <CalendarDays />
              <div>
                <b>NO RESULTS YET</b>
                <span>Official match results will appear here.</span>
              </div>
              <small>AWAITING MATCHES</small>
            </div>
          </div>

          <div className="match-panel">
            <div className="panel-heading">
              <div>
                <h3>STANDINGS</h3>
              </div>
              <Users size={20} />
            </div>

            <div className="placeholder">
              <Trophy />
              <div>
                <b>STANDINGS COMING SOON</b>
                <span>
                  Team positions and points will be updated here.
                </span>
              </div>
              <small>AWAITING MATCHES</small>
            </div>
          </div>
        </div>

        <div className="fixtures-link">
          <span>OFFICIAL FIXTURES AND RESULTS</span>
          <button onClick={() => navigate('/match-centre')}>
            OPEN MATCH CENTRE <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      {/* NEWS */}
      <section className="section journal" id="news">
        <SectionHeading label="FESTIVAL JOURNAL">
          <Newspaper size={16} />
        </SectionHeading>

        <div className="journal-head">
          <div>
            <h2>THE LATEST NEWS.</h2>
            <p>Official updates from the festival.</p>
          </div>
          <span>PEOPLE · MOMENTS · FOOTBALL</span>
        </div>

        <div className="home-news-empty">
          <Newspaper size={28} />
          <div>
            <b>NO FESTIVAL NEWS PUBLISHED YET</b>
            <p>Official updates and announcements will appear here when they are released.</p>
          </div>
          <button className="text-link" onClick={() => navigate('/news')}>
            VISIT THE NEWS PAGE <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery-section" id="gallery">
        <SectionHeading label="MOMENTS FROM THE FESTIVAL">
          <Image size={16} />
        </SectionHeading>

        <div className="gallery-heading">
          <div>
            <h2>FESTIVAL GALLERY.</h2>
            <p>Photos and highlights from the competition.</p>
          </div>
        </div>

        <div className="gallery-empty">
          <Image size={36} />
          <h3>THE GALLERY IS COMING SOON</h3>
          <p>
            Festival photographs and highlights will be shared here.
          </p>
        </div>
        <div className="home-gallery-link">
          <button className="text-link" onClick={() => navigate('/gallery')}>
            EXPLORE THE GALLERY <ArrowUpRight size={15} />
          </button>
        </div>
      </section>
    </main>
  );
}

function AboutPage({ navigate }) {
  return (
    <main className="about-page">
      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-shade" />

        <div className="about-hero-content">
          <div className="eyebrow">
            <i /> THE STORY BEHIND THE GAME
          </div>

          <h1>
            MORE THAN
            <br />
            <em>FOOTBALL.</em>
          </h1>

          <p>
            A celebration of the game, the people and the communities
            that make football special. Welcome to the Taraba Football
            Festival Cup 2027.
          </p>

          <div className="about-hero-facts">
            <span><CalendarDays /> 04–10 JANUARY 2027</span>
            <span><MapPin /> JALINGO, TARABA STATE</span>
          </div>
        </div>
      </section>

      {/* FESTIVAL STORY */}
      <section className="section about-story">
        <SectionHeading label="OUR STORY">
          <Flag size={16} />
        </SectionHeading>

        <div className="about-story-grid">
          <div>
            <h2>
              ONE GAME.
              <br />
              <em>ONE SHARED</em>
              <br />
              EXPERIENCE.
            </h2>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              Football is more than the result at the final whistle.
              It is about people, shared experiences, passion and the
              communities that come together around the game.
            </p>

            <p>
              The Taraba Football Festival Cup 2027 is designed as a
              week-long celebration of football in Jalingo, bringing
              teams and football lovers together in one shared
              experience.
            </p>

            <p>
              Hosted and sponsored by Neurospark FC, the festival
              welcomes participation from within and beyond Taraba
              State.
            </p>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="section about-purpose">
        <SectionHeading label="WHAT THE FESTIVAL REPRESENTS" light>
          <Target size={16} />
        </SectionHeading>

        <div className="purpose-heading">
          <h2>
            BUILT AROUND
            <br />
            <em>THE BEAUTIFUL GAME.</em>
          </h2>
          <p>
            A festival that brings football, people and community
            into the same space.
          </p>
        </div>

        <div className="purpose-grid">
          <article>
            <Users />
            <small>01 / COMMUNITY</small>
            <h3>BRINGING PEOPLE TOGETHER</h3>
            <p>
              Creating a shared football experience for teams,
              supporters and communities.
            </p>
          </article>

          <article>
            <Trophy />
            <small>02 / COMPETITION</small>
            <h3>CELEBRATING THE GAME</h3>
            <p>
              Giving participating teams a platform to compete and
              share in the excitement of football.
            </p>
          </article>

          <article>
            <HeartHandshake />
            <small>03 / OPPORTUNITY</small>
            <h3>SUPPORTING EMERGING TALENT</h3>
            <p>
              Creating an opportunity for young footballers to
              showcase their abilities.
            </p>
          </article>
        </div>
      </section>

      {/* FESTIVAL DETAILS */}
      <section className="section about-details">
        <SectionHeading label="THE 2027 EDITION">
          <CalendarDays size={16} />
        </SectionHeading>

        <div className="details-heading">
          <h2>
            THE FESTIVAL
            <br />
            <em>AT A GLANCE.</em>
          </h2>
          <p>
            The key details for the Taraba Football Festival Cup 2027.
          </p>
        </div>

        <div className="details-grid">
          <div>
            <CalendarDays />
            <small>FESTIVAL DATES</small>
            <b>04–10 JANUARY 2027</b>
            <span>Seven days of football</span>
          </div>

          <div>
            <MapPin />
            <small>HOST CITY</small>
            <b>JALINGO</b>
            <span>Taraba State, Nigeria</span>
          </div>

          <div>
            <Users />
            <small>PARTICIPATION</small>
            <b>14 TEAMS</b>
            <span>As currently planned</span>
          </div>

          <div>
            <Trophy />
            <small>COMPETITION</small>
            <b>22 MATCHES</b>
            <span>As currently planned</span>
          </div>
        </div>
      </section>

      {/* HOST */}
      <section className="section about-host">
        <div className="host-content">
          <SectionHeading label="THE HOST CLUB" light>
            <Trophy size={16} />
          </SectionHeading>

          <h2>
            HOSTED BY
            <br />
            <em>NEUROSPARK FC.</em>
          </h2>

          <p>
            The Taraba Football Festival Cup 2027 is hosted and
            sponsored by Neurospark FC.
          </p>

          <a
            href="https://neurosparkfc.com/"
            target="_blank"
            rel="noreferrer"
          >
            VISIT NEUROSPARK FC <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="host-mark">
          <Trophy size={62} />
          <span>THE BEAUTIFUL GAME.</span>
          <b>A SHARED FUTURE.</b>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div>
          <small>BE PART OF THE EXPERIENCE</small>
          <h2>
            SEE YOU
            <br />
            <em>IN JALINGO.</em>
          </h2>
          <p>
            Follow the competition and stay updated as the festival
            approaches.
          </p>

          <button onClick={() => navigate('/')}>
            BACK TO HOMEPAGE <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </main>
  );
}

const participatingTeams = [
  'Majidadi Eaglets',
  'Mile Six FC',
  'Gamji Eaglet',
  'Black Arrow',
  'Steven Alfred',
  'MK Academy',
  'Tecnobat FC',
  'Jalingo City',
  'Neurospark Academy',
  'Wukari United',
  'Marraraba Stars',
  'Aku Uka FC',
  'Musa Musa FC',
  'Magami Golden Stars'
];

function TeamsPage({ navigate }) {
  return (
    <main className="teams-page">
      <section className="teams-hero">
        <div className="teams-hero-inner">
          <div className="teams-kicker">
            <span /> THE ROAD TO THE CUP · 2027 EDITION
          </div>
          <div className="teams-hero-layout">
            <div>
              <h1>
                MEET THE
                <br />
                <em>TEAMS.</em>
              </h1>
              <p>
                Fourteen teams. One trophy. A week of football bringing
                players, supporters and communities together in Jalingo.
              </p>
            </div>
            <div className="teams-hero-mark">
              <img src="/festival-logo.png" alt="Taraba Football Festival Cup 2027 crest" />
            </div>
          </div>
          <div className="teams-hero-meta">
            <span><Users size={16} /> 14 PARTICIPATING TEAMS</span>
            <span><CalendarDays size={16} /> 04–10 JANUARY 2027</span>
            <span><MapPin size={16} /> JALINGO, TARABA STATE</span>
          </div>
        </div>
      </section>

      <section className="teams-directory">
        <div className="teams-directory-heading">
          <div>
            <span className="teams-section-kicker">THE LINE-UP</span>
            <h2>THE TEAMS <em>IN THE CUP.</em></h2>
          </div>
          <p>
            Meet the clubs and academies set to take part in the Taraba
            Football Festival Cup 2027.
          </p>
        </div>

        <div className="teams-grid">
          {participatingTeams.map((team, index) => (
            <article className="team-card" key={team}>
              <div className="team-card-topline">
                <span>TEAM</span>
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="team-crest-wrap">
                <img
                  src={`/teams/${encodeURIComponent(team)}.png`}
                  alt={`${team} crest`}
                  loading={index > 3 ? 'lazy' : 'eager'}
                />
              </div>
              <div className="team-card-info">
                <h3>{team}</h3>
                <span>PARTICIPATING TEAM</span>
              </div>
              <div className="team-card-accent" />
            </article>
          ))}
        </div>

        <div className="teams-note">
          <Trophy size={20} />
          <p><strong>ONE TROPHY. FOURTEEN TEAMS. ONE FESTIVAL.</strong><br />The competition brings the football community together in Jalingo.</p>
        </div>
      </section>

      <section className="teams-cta">
        <div>
          <span>FOLLOW THE COMPETITION</span>
          <h2>THE JOURNEY<br /><em>STARTS HERE.</em></h2>
        </div>
        <button onClick={() => navigate('/match-centre')}>
          VISIT MATCH CENTRE <ArrowUpRight size={16} />
        </button>
      </section>
    </main>
  );
}

function MatchCentrePage({ navigate }) {
  const [activeTab, setActiveTab] = useState('fixtures');
  const tabs = [
    ['fixtures', 'FIXTURES'],
    ['results', 'RESULTS'],
    ['standings', 'STANDINGS']
  ];

  return (
    <main className="match-centre-page">
      <section className="mc-hero">
        <div className="mc-hero-content">
          <span className="mc-kicker"><Trophy size={15} /> THE COMPETITION</span>
          <h1>THE MATCH<br /><em>CENTRE.</em></h1>
          <p>Every fixture. Every result. Every point. Follow the Taraba Football Festival Cup 2027.</p>
          <div className="mc-meta">
            <span><CalendarDays size={15} /> 04–10 JANUARY 2027</span>
            <span><MapPin size={15} /> JALINGO, TARABA STATE</span>
          </div>
        </div>
        <div className="mc-hero-stamp">
          <img src="/festival-logo.png" alt="Taraba Football Festival Cup 2027 crest" />
          <span>14 TEAMS · ONE TROPHY</span>
        </div>
      </section>

      <section className="mc-content">
        <div className="mc-heading">
          <div>
            <span className="mc-section-kicker">THE COMPETITION</span>
            <h2>THE <em>LATEST.</em></h2>
          </div>
          <p>Match results, standings and confirmed fixtures — all in one place.</p>
        </div>

        <div className="mc-tabs" role="tablist" aria-label="Match centre sections">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={activeTab === key}
              className={activeTab === key ? 'active' : ''} onClick={() => setActiveTab(key)}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'fixtures' && (
          <div className="mc-empty-state">
            <div className="mc-empty-icon"><CalendarDays size={30} /></div>
            <span className="mc-status">OFFICIAL SCHEDULE AWAITED</span>
            <h3>FIXTURES COMING SOON</h3>
            <p>The match schedule, kick-off times and venues will be published here once confirmed by the organisers.</p>
          </div>
        )}
        {activeTab === 'results' && (
          <div className="mc-empty-state">
            <div className="mc-empty-icon"><Trophy size={30} /></div>
            <span className="mc-status">NO MATCHES PLAYED YET</span>
            <h3>RESULTS WILL APPEAR HERE</h3>
            <p>Completed matches and their official scores will be listed here throughout the festival.</p>
          </div>
        )}
        {activeTab === 'standings' && (
          <div className="mc-empty-state">
            <div className="mc-empty-icon"><Users size={30} /></div>
            <span className="mc-status">TOURNAMENT TABLE</span>
            <h3>STANDINGS NOT AVAILABLE YET</h3>
            <p>The table will be updated as official match results come in. No team positions or points have been assumed.</p>
          </div>
        )}

        <div className="mc-bottom-note"><Flag size={18} /><span>Only confirmed fixtures, results and standings will be published.</span></div>
      </section>

      <section className="mc-cta">
        <div><span>MEET THE PARTICIPANTS</span><h2>14 TEAMS.<br /><em>ONE TROPHY.</em></h2></div>
        <button onClick={() => navigate('/teams')}>VIEW ALL TEAMS <ArrowUpRight size={16} /></button>
      </section>
    </main>
  );
}

function NewsPage({ navigate }) {
  return (
    <main className="content-page news-page">
      <section className="content-page-hero">
        <div className="content-page-hero-inner">
          <span className="content-page-kicker"><Newspaper size={15} /> THE FESTIVAL JOURNAL</span>
          <h1>NEWS &amp;<br /><em>UPDATES.</em></h1>
          <p>Official announcements, festival updates and stories from the Taraba Football Festival Cup 2027.</p>
          <div className="content-page-meta"><span><CalendarDays size={15} /> 04–10 JANUARY 2027</span><span><MapPin size={15} /> JALINGO, TARABA STATE</span></div>
        </div>
      </section>
      <section className="content-page-body">
        <div className="content-page-heading">
          <div><span className="content-page-section-kicker">LATEST FROM THE FESTIVAL</span><h2>THE OFFICIAL <em>JOURNAL.</em></h2></div>
          <p>News and announcements will be published here by the festival organisers.</p>
        </div>
        <div className="content-empty-state">
          <div className="content-empty-icon"><Newspaper size={30} /></div>
          <span className="content-empty-status">NO ARTICLES PUBLISHED</span>
          <h3>THE JOURNAL IS JUST GETTING STARTED.</h3>
          <p>There are no news articles to display at the moment. Please check back for confirmed festival announcements and updates.</p>
        </div>
        <div className="content-page-note"><Flag size={18} /><span>Only official and confirmed festival information will be published.</span></div>
      </section>
      <section className="content-page-cta"><div><span>FOLLOW THE COMPETITION</span><h2>THE GAME<br /><em>IS COMING.</em></h2></div><button onClick={() => navigate('/match-centre')}>OPEN MATCH CENTRE <ArrowUpRight size={16} /></button></section>
    </main>
  );
}

function GalleryPage({ navigate }) {
  return (
    <main className="content-page gallery-page">
      <section className="content-page-hero">
        <div className="content-page-hero-inner">
          <span className="content-page-kicker"><Image size={15} /> MOMENTS THAT BRING US TOGETHER</span>
          <h1>THE FESTIVAL<br /><em>IN PICTURES.</em></h1>
          <p>Matchday action, celebrations and the people who make the Taraba Football Festival Cup special.</p>
          <div className="content-page-meta"><span><CalendarDays size={15} /> 04–10 JANUARY 2027</span><span><MapPin size={15} /> JALINGO, TARABA STATE</span></div>
        </div>
      </section>
      <section className="content-page-body">
        <div className="content-page-heading">
          <div><span className="content-page-section-kicker">THE PHOTO COLLECTION</span><h2>EVERY MOMENT <em>MATTERS.</em></h2></div>
          <p>Official festival photographs and highlights will be added to this collection.</p>
        </div>
        <div className="content-empty-state gallery-empty-state">
          <div className="content-empty-icon"><Image size={30} /></div>
          <span className="content-empty-status">NO PHOTOS AVAILABLE</span>
          <h3>THE GALLERY WILL BE HERE SOON.</h3>
          <p>There are no festival photographs to show yet. Once the event begins and official images are available, they will be shared here.</p>
        </div>
        <div className="content-page-note"><Flag size={18} /><span>Only genuine festival photographs will be featured in the gallery.</span></div>
      </section>
      <section className="content-page-cta"><div><span>MEET THE PARTICIPANTS</span><h2>14 TEAMS.<br /><em>ONE TROPHY.</em></h2></div><button onClick={() => navigate('/teams')}>VIEW ALL TEAMS <ArrowUpRight size={16} /></button></section>
    </main>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:neurosparkfc@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <main className="content-page contact-page">
      <section className="content-page-hero contact-page-hero">
        <div className="content-page-hero-inner">
          <span className="content-page-kicker"><Mail size={15} /> GET IN TOUCH</span>
          <h1>LET'S<br /><em>TALK.</em></h1>
          <p>Have a question about the Taraba Football Festival Cup 2027? Reach out to the organising team.</p>
          <div className="content-page-meta"><span><MapPin size={15} /> JALINGO, TARABA STATE</span><span><HeartHandshake size={15} /> HOSTED BY NEUROSPARK FC</span></div>
        </div>
      </section>
      <section className="contact-content">
        <div className="contact-intro">
          <span className="content-page-section-kicker">CONTACT THE ORGANISERS</span>
          <h2>WE'RE HERE<br /><em>TO HELP.</em></h2>
          <p>For general enquiries about the festival, use the contact details below or prepare a message using the form.</p>
          <div className="contact-details">
            <a href="mailto:neurosparkfc@gmail.com"><span><Mail size={19} /></span><div><small>EMAIL</small><b>neurosparkfc@gmail.com</b></div><ArrowUpRight size={16} /></a>
            <div><span><MapPin size={19} /></span><div><small>LOCATION</small><b>Jalingo, Taraba State, Nigeria</b></div></div>
            <a href="https://neurosparkfc.com/" target="_blank" rel="noreferrer"><span><ExternalLink size={19} /></span><div><small>HOST CLUB</small><b>Neurospark FC</b></div><ArrowUpRight size={16} /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-heading"><span> SEND AN ENQUIRY</span><h3>HOW CAN WE HELP?</h3></div>
          <label>Your name<input type="text" value={form.name} onChange={update('name')} placeholder="Enter your name" required /></label>
          <label>Email address<input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" required /></label>
          <label>Subject<input type="text" value={form.subject} onChange={update('subject')} placeholder="What is your enquiry about?" required /></label>
          <label>Message<textarea value={form.message} onChange={update('message')} placeholder="Write your message here..." rows={5} required /></label>
          <button type="submit">CONTINUE TO EMAIL <Send size={15} /></button>
          <p className="contact-form-note">This form opens your email app with the message prepared. It does not submit directly to a website server.</p>
        </form>
      </section>
    </main>
  );
}

export default function App() {
  const getCurrentPage = () => {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    if (path === '/about') return 'about';
    if (path === '/teams') return 'teams';
    if (path === '/match-centre') return 'match-centre';
    if (path === '/news') return 'news';
    if (path === '/gallery') return 'gallery';
    if (path === '/contact') return 'contact';
    return 'home';
  };

  const [page, setPage] = useState(getCurrentPage);

  useEffect(() => {
    const handlePopState = () => {
      setPage(getCurrentPage());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }

    const cleanPath = path.split('#')[0];
    setPage(cleanPath === '/about' ? 'about' : cleanPath === '/teams' ? 'teams' : cleanPath === '/match-centre' ? 'match-centre' : cleanPath === '/news' ? 'news' : cleanPath === '/gallery' ? 'gallery' : cleanPath === '/contact' ? 'contact' : 'home');
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (path.includes('#')) {
      const target = path.split('#')[1];
      window.setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  return (
    <div className="app">
      <Header
        onNavigate={navigate}
        isAbout={page === 'about'}
        isTeams={page === 'teams'}
        isMatchCentre={page === 'match-centre'}
        isNews={page === 'news'}
        isGallery={page === 'gallery'}
        isContact={page === 'contact'}
      />

      {page === 'about'
        ? <AboutPage navigate={navigate} />
        : page === 'teams'
          ? <TeamsPage navigate={navigate} />
          : page === 'match-centre'
            ? <MatchCentrePage navigate={navigate} />
            : page === 'news'
              ? <NewsPage navigate={navigate} />
              : page === 'gallery'
                ? <GalleryPage navigate={navigate} />
                : page === 'contact'
                  ? <ContactPage />
                  : <HomePage navigate={navigate} />}

      <Footer />
    </div>
  );
}
