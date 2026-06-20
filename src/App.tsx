import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Card = {
  tag: string;
  title: string;
  body: string;
  href: string;
  accent: string;
};

type Product = {
  category: string;
  name: string;
  origin: string;
  notes: string[];
  price: string;
  tone: string;
};

type Story = {
  title: string;
  summary: string;
  href: string;
  badge: string;
};

type Store = {
  name: string;
  city: string;
  hours: string;
  address: string;
};

type PageKey = 'home' | 'shop' | 'academy' | 'journal' | 'stores' | 'about';

type ProductCategory = 'All' | 'Filter' | 'Espresso' | 'Competition' | 'Decaf';

const heroCards: Card[] = [
  {
    tag: 'Journal',
    title: 'New harvest notes, brewed like an editorial.',
    body: 'Fresh stories from origin, roastery notes, and the people behind each lot.',
    href: '#stories',
    accent: 'card card--warm',
  },
  {
    tag: 'Roastery',
    title: 'Seasonal coffees with a clean, tactile presentation.',
    body: 'Small runs, transparent sourcing, and bright flavors designed to stand out.',
    href: '#featured',
    accent: 'card card--cream',
  },
  {
    tag: 'Stores',
    title: 'Visit the bars, map the spaces, bring the ritual home.',
    body: 'A companion site for cafes, product drops, and curated brewing essentials.',
    href: '#footer',
    accent: 'card card--clay',
  },
  {
    tag: 'Academy',
    title: 'Learn the craft through short, precise, hands-on courses.',
    body: 'For baristas, home brewers, and teams building consistency at scale.',
    href: '#academy',
    accent: 'card card--forest',
  },
];

const featuredProducts: Product[] = [
  {
    category: 'Filter',
    name: 'Matas de Minas',
    origin: 'Brazil',
    notes: ['Red apple', 'Cocoa nib', 'Honeyed finish'],
    price: 'from 13.50€',
    tone: 'warm',
  },
  {
    category: 'Espresso',
    name: 'Kibati Station',
    origin: 'Rwanda',
    notes: ['Blackcurrant', 'Sugar cane', 'Silky body'],
    price: 'from 15.00€',
    tone: 'olive',
  },
  {
    category: 'Competition',
    name: 'Andes Blossom',
    origin: 'Colombia',
    notes: ['White peach', 'Jasmine', 'Soft cream'],
    price: 'from 24.00€',
    tone: 'clay',
  },
  {
    category: 'Decaf',
    name: 'Night Process',
    origin: 'Honduras',
    notes: ['Maple', 'Dried fig', 'Round finish'],
    price: 'from 14.00€',
    tone: 'cocoa',
  },
];

const academyCourses = [
  {
    title: 'Barista Foundations',
    detail: 'Cup tasting, espresso calibration, workflow, and service basics.',
    cta: 'Explore course',
  },
  {
    title: 'Home Brewing Intensive',
    detail: 'Filter recipes, water, grind settings, and morning routines that repeat well.',
    cta: 'See dates',
  },
  {
    title: 'Team Service Systems',
    detail: 'Build menu logic, speed, and consistency for multi-location coffee teams.',
    cta: 'Talk to us',
  },
];

const stories: Story[] = [
  {
    title: 'A bag built for the long commute',
    summary: 'A durable carry piece with a hard-working silhouette and room for the essentials.',
    href: '#footer',
    badge: 'Drop 01',
  },
  {
    title: 'Where the neighborhood starts its day',
    summary: 'A closer look at the counter, the pour-over pace, and the morning regulars.',
    href: '#academy',
    badge: 'Field note',
  },
  {
    title: 'Cold coffee without compromise',
    summary: 'A ready-to-drink line built for texture, clarity, and easy summer service.',
    href: '#featured',
    badge: 'Seasonal',
  },
  {
    title: 'A conversation on sourcing and restraint',
    summary: 'How the team balances brightness, structure, and repeatable sweetness.',
    href: '#hero',
    badge: 'Interview',
  },
];

const stores: Store[] = [
  {
    name: 'Poblenou Bar',
    city: 'Barcelona',
    hours: 'Mon-Fri 08:00-18:00',
    address: 'Passeig de l’Estudi, 12',
  },
  {
    name: 'Gracia Bar',
    city: 'Barcelona',
    hours: 'Daily 09:00-19:00',
    address: 'Carrer del Raig, 44',
  },
  {
    name: 'Roastery Cafe',
    city: 'Madrid',
    hours: 'Tue-Sun 08:30-17:30',
    address: 'Calle del Tueste, 7',
  },
];

const pageLabels: Record<PageKey, string> = {
  home: 'Home',
  shop: 'Shop',
  academy: 'Academy',
  journal: 'Journal',
  stores: 'Stores',
  about: 'About',
};

const categoryLabels: ProductCategory[] = ['All', 'Filter', 'Espresso', 'Competition', 'Decaf'];

const collectionHighlights = [
  'Single-origin drops',
  'Weekly retail restocks',
  'Subscription plans',
  'Brew gear and cups',
];

const footerLinks = [
  'Newsletter',
  'Stores',
  'Academy',
  'Journal',
  'Legal',
  'Contact',
];

function ScrollRail({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const shiftRail = (direction: number) => {
    const rail = railRef.current;
    if (!rail) {
      return;
    }

    rail.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="section__head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="section__controls" aria-label={`${title} controls`}>
          <button type="button" className="icon-button" onClick={() => shiftRail(-1)} aria-label="Previous item">
            ←
          </button>
          <button type="button" className="icon-button" onClick={() => shiftRail(1)} aria-label="Next item">
            →
          </button>
        </div>
      </div>
      <div className="rail" ref={railRef} tabIndex={0}>
        {children}
      </div>
    </section>
  );
}

function SectionShell({
  title,
  eyebrow,
  summary,
  action,
  children,
}: {
  title: string;
  eyebrow: string;
  summary: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="page-shell">
      <div className="page-shell__head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="page-shell__summary">{summary}</p>
        </div>
        {action ? <div className="page-shell__action">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(true);
  const [language, setLanguage] = useState<'EN' | 'ES' | 'CA'>('EN');
  const [activePage, setActivePage] = useState<PageKey>('home');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [featuredProduct, setFeaturedProduct] = useState<Product>(featuredProducts[0]);

  const languageLabels = useMemo(
    () => ({
      EN: 'English',
      ES: 'Español',
      CA: 'Català',
    }),
    [],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const nextPage = window.location.hash.replace('#', '') as PageKey;

      if (nextPage && nextPage in pageLabels) {
        setActivePage(nextPage);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);

    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openPage = (page: PageKey) => {
    setActivePage(page);
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`page ${menuOpen ? 'page--menu-open' : ''} ${cartOpen ? 'page--cart-open' : ''}`}>
      {cookieVisible ? (
        <aside className="cookie-banner" role="dialog" aria-label="Cookie consent banner">
          <div>
            <p className="cookie-banner__title">Cookie consent</p>
            <p>We use cookies for site stability, language preference, and future analytics.</p>
          </div>
          <div className="cookie-banner__actions">
            <button type="button" className="pill" onClick={() => setCookieVisible(false)}>
              Manage
            </button>
            <button type="button" className="pill pill--solid" onClick={() => setCookieVisible(false)}>
              Accept
            </button>
          </div>
        </aside>
      ) : null}

      <div className="announcement-bar">
        <p>Free shipping in Spain and Portugal over 30€. Europe over 80€.</p>
      </div>

      <div className="backdrop" aria-hidden="true" onClick={() => {
        setMenuOpen(false);
        setCartOpen(false);
      }} />
      <header className="topbar">
        <button className="icon-button topbar__menu" type="button" onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-controls="main-menu">
          Menu
        </button>
        <a className="wordmark" href="#hero" aria-label="Alemaari Coffee home">
          Alemaari
        </a>
        <div className="topbar__actions">
          <nav className="quick-nav" aria-label="Primary sections">
            {(['home', 'shop', 'academy', 'journal', 'stores', 'about'] as PageKey[]).map((page) => (
              <button
                key={page}
                type="button"
                className={`quick-nav__item ${activePage === page ? 'quick-nav__item--active' : ''}`}
                onClick={() => openPage(page)}
              >
                {pageLabels[page]}
              </button>
            ))}
          </nav>
          <button type="button" className="pill" onClick={() => setCartOpen((current) => !current)}>
            Cart <span>0</span>
          </button>
        </div>
      </header>

      <aside id="main-menu" className="drawer drawer--menu" aria-hidden={!menuOpen}>
        <p className="drawer__eyebrow">Navigate</p>
        <nav>
          {(['home', 'shop', 'academy', 'journal', 'stores', 'about'] as PageKey[]).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => {
                openPage(page);
                setMenuOpen(false);
              }}
            >
              {pageLabels[page]}
            </button>
          ))}
        </nav>
      </aside>

      <aside className="drawer drawer--cart" aria-hidden={!cartOpen}>
        <p className="drawer__eyebrow">Your basket</p>
        <h3>Nothing in the cart yet.</h3>
        <p>Start with a filter lot, a daily espresso, or a course seat.</p>
        <button type="button" className="pill pill--solid" onClick={() => setCartOpen(false)}>
          Close
        </button>
      </aside>

      <main>
        <section className="hero" id="hero">
          <div className="hero__intro">
            <p className="eyebrow">Specialty coffee / Alemaari / 2026</p>
            <h1>Editorial coffee retail, rebuilt for Alemaari with a warm, modern spine.</h1>
            <p className="hero__lede">
              A homepage shaped around discovery: precise product blocks, rotating stories, learning content, and subtle utility flows that feel premium without borrowing the source identity.
            </p>
            <div className="hero__actions">
              <a href="#featured" className="pill pill--solid">Shop coffee</a>
              <a href="#academy" className="pill">Learn with us</a>
            </div>
          </div>
          <div className="hero__grid">
            {heroCards.map((card) => (
              <a key={card.title} className={`${card.accent} hero-card`} href={card.href}>
                <p className="hero-card__tag">{card.tag}</p>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <span className="hero-card__cta">Open section</span>
              </a>
            ))}
          </div>
        </section>

        <section className="strip" aria-label="Collection highlights">
          {collectionHighlights.map((highlight) => (
            <div key={highlight} className="strip__item">
              {highlight}
            </div>
          ))}
        </section>

        <SectionShell
          eyebrow="Storefront"
          title="A multi-page shell in one place"
          summary="Switch between shopping, academy, journal, stores, and brand info without leaving the site."
          action={<button type="button" className="pill pill--solid" onClick={() => openPage('shop')}>Open shop</button>}
        >
          <div className="page-tabs" role="tablist" aria-label="Site sections">
            {(['home', 'shop', 'academy', 'journal', 'stores', 'about'] as PageKey[]).map((page) => (
              <button
                key={page}
                type="button"
                role="tab"
                className={`page-tabs__item ${activePage === page ? 'page-tabs__item--active' : ''}`}
                onClick={() => openPage(page)}
              >
                {pageLabels[page]}
              </button>
            ))}
          </div>
        </SectionShell>

        {activePage === 'home' ? (
          <>
        <ScrollRail id="featured" eyebrow="Curated coffee" title="Featured lots and daily staples">
          {featuredProducts.map((product, index) => (
            <article key={product.name} className={`product-card product-card--${product.tone} ${featuredProduct.name === product.name ? 'product-card--active' : ''}`}>
              <div className="product-card__art" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <p className="product-card__category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-card__origin">{product.origin}</p>
              <ul className="note-list">
                {product.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <div className="product-card__footer">
                <span>{product.price}</span>
                <button type="button" className="text-button" onClick={() => setFeaturedProduct(product)}>Details</button>
              </div>
            </article>
          ))}
        </ScrollRail>

        <section className="featured-detail" aria-label="Featured product detail">
          <div>
            <p className="eyebrow">Selected coffee</p>
            <h2>{featuredProduct.name}</h2>
            <p>{featuredProduct.category} from {featuredProduct.origin}. Notes: {featuredProduct.notes.join(', ')}.</p>
          </div>
          <div className="featured-detail__meta">
            <p>Price {featuredProduct.price}</p>
            <button type="button" className="pill pill--solid">Add to cart</button>
          </div>
        </section>

        <section className="academy" id="academy">
          <div className="academy__copy">
            <p className="eyebrow">The Alemaari Academy</p>
            <h2>Training built like a calm service ritual.</h2>
            <p>
              Structured courses for baristas, team leads, and people dialing in home brew. Clean systems, practical drills, and measured hospitality.
            </p>
            <a className="pill pill--solid" href="#newsletter">Join the next session</a>
          </div>
          <div className="academy__cards">
            {academyCourses.map((course) => (
              <article key={course.title} className="academy-card">
                <p className="academy-card__index">0{academyCourses.indexOf(course) + 1}</p>
                <h3>{course.title}</h3>
                <p>{course.detail}</p>
                <button type="button" className="text-button">{course.cta}</button>
              </article>
            ))}
          </div>
        </section>

        <ScrollRail id="stories" eyebrow="Hot right now" title="Stories, drops, and things worth opening">
          {stories.map((story) => (
            <article key={story.title} className="story-card">
              <div className="story-card__badge">{story.badge}</div>
              <h3>{story.title}</h3>
              <p>{story.summary}</p>
              <a href={story.href} className="text-button">Read more</a>
            </article>
          ))}
        </ScrollRail>

        <section className="newsletter" id="newsletter">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2>Get the next release before it disappears.</h2>
            <p>Receive launch notes, origin stories, and subscription offers. No spam, only coffee worth opening.</p>
          </div>
          <form className="newsletter__form">
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="Email address" />
            <button type="submit" className="pill pill--solid">Subscribe</button>
          </form>
          <p className="newsletter__fineprint">By subscribing you accept the legal notice and privacy policy.</p>
        </section>
          </>
        ) : null}

        {activePage === 'shop' ? (
          <SectionShell
            eyebrow="Shop"
            title="A clean retail grid with filters and feature callouts"
            summary="Built for browsing by process, origin, and roast style."
          >
            <div className="filter-row" aria-label="Shop filters">
              {categoryLabels.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip ${activeCategory === category ? 'filter-chip--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="product-grid">
              {featuredProducts
                .filter((product) => activeCategory === 'All' || product.category === activeCategory)
                .map((product) => (
                  <article key={product.name} className={`catalog-card catalog-card--${product.tone}`}>
                    <p className="catalog-card__eyebrow">{product.category}</p>
                    <h3>{product.name}</h3>
                    <p>{product.origin}</p>
                    <div className="catalog-card__footer">
                      <span>{product.price}</span>
                      <button type="button" className="text-button" onClick={() => setFeaturedProduct(product)}>Open</button>
                    </div>
                  </article>
                ))}
            </div>
          </SectionShell>
        ) : null}

        {activePage === 'academy' ? (
          <SectionShell
            eyebrow="Academy"
            title="Training, certifications, and team education"
            summary="Theory, service, calibration, and practical drills packaged like a course hub."
          >
            <div className="course-grid">
              {academyCourses.map((course, index) => (
                <article key={course.title} className="course-card">
                  <p className="academy-card__index">0{index + 1}</p>
                  <h3>{course.title}</h3>
                  <p>{course.detail}</p>
                  <button type="button" className="pill">{course.cta}</button>
                </article>
              ))}
            </div>
          </SectionShell>
        ) : null}

        {activePage === 'journal' ? (
          <SectionShell
            eyebrow="Journal"
            title="Stories, interviews, and product notes"
            summary="Use this as the editorial layer for launches, origin stories, and brand updates."
          >
            <div className="journal-layout">
              {stories.map((story) => (
                <article key={story.title} className="journal-card">
                  <p className="story-card__badge">{story.badge}</p>
                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>
                  <a href={story.href} className="text-button">Read article</a>
                </article>
              ))}
            </div>
          </SectionShell>
        ) : null}

        {activePage === 'stores' ? (
          <SectionShell
            eyebrow="Stores"
            title="Find the nearest cup"
            summary="Locations, opening windows, and addresses presented as a compact finder."
          >
            <div className="store-grid">
              {stores.map((store) => (
                <article key={store.name} className="store-card">
                  <p className="story-card__badge">{store.city}</p>
                  <h3>{store.name}</h3>
                  <p>{store.address}</p>
                  <p>{store.hours}</p>
                </article>
              ))}
            </div>
          </SectionShell>
        ) : null}

        {activePage === 'about' ? (
          <SectionShell
            eyebrow="About"
            title="Brand positioning and service philosophy"
            summary="A concise place to explain sourcing, roasting, team values, and what makes Alemaari distinct."
          >
            <div className="about-grid">
              <article className="about-card">
                <h3>Transparent sourcing</h3>
                <p>Lots are presented with origin, process, and tasting notes so the selection reads clearly.</p>
              </article>
              <article className="about-card">
                <h3>Service systems</h3>
                <p>Operational pages can later plug into backend inventory, subscriptions, and ordering logic.</p>
              </article>
              <article className="about-card">
                <h3>Editorial presentation</h3>
                <p>The UI uses a premium, calm structure with strong typography and purposeful spacing.</p>
              </article>
            </div>
          </SectionShell>
        ) : null}
      </main>

      <footer className="footer" id="footer">
        <div className="footer__grid">
          <div>
            <p className="eyebrow">Alemaari Coffee</p>
            <p className="footer__lede">A premium storefront front end with room for backend commerce, subscriptions, and content later.</p>
          </div>
          <div>
            <p className="footer__title">Navigate</p>
            <div className="footer__links">
              {footerLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
              ))}
            </div>
          </div>
          <div>
            <p className="footer__title">Language</p>
            <div className="language-switcher" role="tablist" aria-label="Language selector">
              {(['EN', 'ES', 'CA'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`lang-chip ${language === option ? 'lang-chip--active' : ''}`}
                  onClick={() => setLanguage(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="footer__language-copy">Selected: {languageLabels[language]}</p>
          </div>
        </div>
        <div className="footer__bar">
          <span>© 2026 Alemaari</span>
          <span>Built for launch-ready handoff</span>
        </div>
      </footer>
    </div>
  );
}

export default App;