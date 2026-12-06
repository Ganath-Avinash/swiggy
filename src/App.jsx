import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, Award, Bell, Check, CheckCircle2, ChevronDown,
  ChevronRight, Clock3, Coffee, ExternalLink, Gift, Globe, GraduationCap, Heart, Home, Info, LogIn, Mail, MapPin,
  Menu, Minus, Moon, PackageCheck, Pause, Play, Plus, Search, ShieldCheck, ShoppingBag,
  ShoppingBasket, SlidersHorizontal, Sparkles, Star, Sun, Tag, TicketCheck, Truck, Users,
  Utensils, Volume2, VolumeX, Wallet, X, Zap
} from 'lucide-react'
import { resolveImg } from './utils/images.js'
import { AMRITA_CAMPUS, catalogItems, partnerStores, storeByName } from './data/catalog.js'
import { fetchCampusCatalog } from './services/swiggyMcp.js'
import StudentLogin from './components/StudentLogin.jsx'
import CampusMapSection from './components/CampusMapSection.jsx'

const demoHostelRoster = [
  { name: 'Rohan S.', hostel: 'B-Block · B-211', item: 'Ambur Chicken Biryani' },
  { name: 'Sneha R.', hostel: 'Girls Hostel · G-108', item: 'Chilled Cold Coffee + Chips' },
  { name: 'Karthik V.', hostel: 'C-Block · C-304', item: 'Chicken Shawarma Roll' },
  { name: 'Divya M.', hostel: 'Girls Hostel · G-214', item: 'Maggi 4-Pack + Oreo Pack' },
  { name: 'Vikram K.', hostel: 'A-Block · A-119', item: 'Kerala Parotta + Chicken 65' },
  { name: 'Neha P.', hostel: 'Girls Hostel · G-302', item: 'Dairy Milk Silk + Ice Cream Tub' },
  { name: 'Siddharth N.', hostel: 'B-Block · B-405', item: 'A2B South Indian Meals' },
  { name: 'Ananya T.', hostel: 'Girls Hostel · G-115', item: 'Paneer Tikka Roll + Fruits' },
  { name: 'Pranav D.', hostel: 'C-Block · C-220', item: 'Chicken Fried Rice' },
  { name: 'Meera J.', hostel: 'Girls Hostel · G-410', item: 'Gulab Jamun Box + Milk Tetra' },
]

const futureFeatures = [
  { icon: Coffee, title: 'Afternoon Pool', detail: 'A second daily slot for lunch cravings.' },
  { icon: Users, title: 'Hostel & floor groups', detail: 'Pool with the people closest to you.' },
  { icon: Gift, title: 'Referral invitations', detail: 'Bring your campus crew along.' },
  { icon: TicketCheck, title: 'Fee milestone badges', detail: 'Celebrate every delivery-fee drop.' },
  { icon: ShieldCheck, title: 'Queue trust score', detail: 'Priority for students who confirm reliably.' },
  { icon: Wallet, title: 'Campus subscription', detail: 'Monthly pass for frequent hostel orders.' },
  { icon: Truck, title: 'Live vehicle tracking', detail: 'Real-time van GPS on the 25 km trip.' },
  { icon: GraduationCap, title: 'More campuses', detail: 'Expanding beyond Amrita Chennai.' },
]

const trackingStages = [
  'Order confirmed',
  'Orders sent to kitchens & Instamart pods',
  'Food & chilled packs being prepared',
  'Bulk pickup in progress',
  'Vehicle on the way to Amrita Vengal',
  'Reached Hostel Gate collection point',
  'Ready for OTP pickup',
]

const money = (amount) => `₹${Number(amount).toFixed(Number(amount) % 1 ? 2 : 0)}`

function Logo({ small = false, light = false }) {
  const swiggyLogo = resolveImg('swiggy-logo')
  return (
    <div className={`brand-mark ${small ? 'brand-mark-small' : ''} ${light ? 'brand-mark-light' : ''}`} aria-label="Swiggy Campus Pool">
      <span className={`brand-icon ${swiggyLogo ? 'has-logo-img' : ''}`}>
        {swiggyLogo ? <img src={swiggyLogo} alt="Swiggy" className="brand-logo-img" /> : <Utensils size={small ? 16 : 19} strokeWidth={2.6} />}
      </span>
      <span className="brand-word">swiggy<span>campus pool</span></span>
    </div>
  )
}

function Header({ student, onHome, onPool, onOrders, onNotify, onProfile, onOpenLogin, onExploreCart, cartCount, active }) {
  const initial = (student?.name || 'A').trim().charAt(0).toUpperCase()
  const firstName = (student?.name || 'Aarav').split(' ')[0]

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button className="logo-button" onClick={onHome} aria-label="Swiggy Campus Pool Home"><Logo /></button>
          <button className="location-pill" onClick={onOpenLogin} title="Switch campus or student details">
            <span className="location-pin-badge"><MapPin size={15} /></span>
            <span className="location-copy">
              <b>{AMRITA_CAMPUS.shortName}</b>
              <small>{student?.hostel ? `${student.hostel} · 25 km` : 'Vengal Campus · 25 km'}</small>
            </span>
            <ChevronDown size={15} className="location-chevron" />
          </button>
        </div>
        <nav className="header-nav" aria-label="Main navigation">
          <button className={active === 'home' ? 'header-nav-link current' : 'header-nav-link'} onClick={onHome}>
            <Home size={16} /><span>Home</span>
          </button>
          <button className={active === 'pool' ? 'header-nav-link current' : 'header-nav-link'} onClick={onPool}>
            <Utensils size={16} /><span>Food &amp; Instamart</span>
          </button>
          <button className={active === 'orders' ? 'header-nav-link current' : 'header-nav-link'} onClick={onOrders}>
            <ShoppingBag size={16} /><span>My Orders</span>
          </button>
        </nav>
        <div className="header-actions">
          <button className="header-cart-btn" onClick={onExploreCart} aria-label="View pool cart">
            <ShoppingBag size={16} />
            <span>Pool</span>
            {cartCount > 0 && <strong className="header-cart-count">{cartCount}</strong>}
          </button>
          <button className="icon-button notification-button" aria-label="Notifications" onClick={onNotify}>
            <Bell size={18} />
          </button>
          <button className="profile-chip" onClick={onProfile}>
            <span className="avatar">{initial}</span>
            <span className="profile-name">{firstName}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function BottomNav({ active, onNavigate }) {
  const nav = [
    { key: 'home', title: 'Home', icon: Home },
    { key: 'pool', title: 'Menu', icon: Utensils },
    { key: 'orders', title: 'Orders', icon: ShoppingBag },
    { key: 'profile', title: 'Profile', icon: Menu },
  ]
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {nav.map(({ key, title, icon: Icon }) => (
        <button key={key} className={active === key ? 'nav-item active' : 'nav-item'} onClick={() => onNavigate(key)}>
          <Icon size={20} strokeWidth={active === key ? 2.5 : 2} />
          <span>{title}</span>
        </button>
      ))}
    </nav>
  )
}

function DemoPanel({
  open,
  onToggle,
  onAdd,
  autoStream,
  onToggleStream,
  onReset,
  onCutoff,
  onExpire,
  onAdvance,
  onJumpLogin,
  onJumpMenu,
  canAdvance,
  canCutoff,
  isActive,
  queueCount,
  soundEnabled,
  onToggleSound,
}) {
  const [showScript, setShowScript] = useState(false)
  return (
    <div className={`demo-panel ${open ? 'demo-panel-open' : ''}`}>
      <button className="demo-toggle" onClick={onToggle}>
        <SlidersHorizontal size={14} />Demo Mode <ChevronDown size={15} className={open ? 'rotate-icon' : ''} />
      </button>
      {open && (
        <div className="demo-content">
          <div className="demo-heading">
            <div>
              <strong>3-Min Video Demo Controls</strong>
              <small>Pool: {queueCount} students · Fee: {money(Math.max(10, 500 / queueCount))}</small>
            </div>
            <button className="icon-button subtle-icon" onClick={onToggle} aria-label="Close demo controls"><X size={16} /></button>
          </div>

          <button
            className={`demo-stream-btn ${autoStream ? 'is-streaming' : ''}`}
            onClick={onToggleStream}
          >
            {autoStream ? <Pause size={14} /> : <Play size={14} />}
            {autoStream ? 'Pause Auto-Join Stream' : 'Auto-Stream Students Joining'}
          </button>

          <div className="demo-actions demo-actions-four">
            <button onClick={() => onAdd(1)}><Plus size={13} />1</button>
            <button onClick={() => onAdd(3)}><Plus size={13} />3</button>
            <button onClick={() => onAdd(10)}><Plus size={13} />10</button>
            <button onClick={() => onAdd(25)}><Plus size={13} />25</button>
          </div>

          {isActive && (
            <div className="demo-actions demo-secondary">
              {canCutoff ? (
                <button onClick={onCutoff}><Clock3 size={14} />Simulate cutoff</button>
              ) : (
                <button onClick={onExpire}><Clock3 size={14} />Expire 15 min</button>
              )}
              {canAdvance && <button onClick={onAdvance}><ArrowRight size={14} />Next tracking step</button>}
            </div>
          )}

          <div className="demo-actions demo-secondary">
            <button onClick={onJumpLogin}><LogIn size={13} />Student Login</button>
            <button onClick={onJumpMenu}><ShoppingBasket size={13} />Food + Instamart</button>
          </div>

          <button className="demo-script-toggle" onClick={() => setShowScript(!showScript)}>
            <Sparkles size={13} /> {showScript ? 'Hide 3-min video script' : 'Show 3-min video script'} <ChevronDown size={13} />
          </button>
          {showScript && (
            <ol className="demo-script">
              <li><b>0:00</b> Sign in as an Amrita student (Hostel + Room).</li>
              <li><b>0:35</b> Explore the 25 km Leaflet map (Food + Instamart).</li>
              <li><b>1:05</b> Add Biryani + Instamart Cold Coffee &amp; join queue (7/10).</li>
              <li><b>1:35</b> Turn on Auto-Stream or tap +3 / +25 to watch fee drop ₹50 → ₹10.</li>
              <li><b>2:10</b> Confirm within 15 min &amp; step through 7-stage tracking.</li>
              <li><b>2:40</b> Verify Container Label &amp; OTP 4826 at Hostel Gate.</li>
            </ol>
          )}
          <button className="demo-sound-toggle" onClick={onToggleSound}>
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            {soundEnabled ? 'Presentation chimes on' : 'Presentation chimes off'}
          </button>
          <button className="demo-reset" onClick={onReset}>Reset demo</button>
        </div>
      )}
    </div>
  )
}

function HomeScreen({ onExplore, onOpenStore, stores, dataSourceLabel, student }) {
  const [query, setQuery] = useState('')
  const categories = [
    { name: 'Biryani', image: resolveImg('cat-biryani'), color: '#fff0e3' },
    { name: 'Rice & Meals', image: resolveImg('cat-meals'), color: '#fff5db' },
    { name: 'Rolls', image: resolveImg('cat-rolls'), color: '#eaf5e9' },
    { name: 'Snacks', image: resolveImg('cat-snacks'), color: '#fff0ec' },
    { name: 'Desserts', image: resolveImg('cat-desserts'), color: '#f4efff' },
    { name: 'Instamart', image: resolveImg('cat-instamart'), color: '#efe9ff' },
  ]
  const nightSlotImg = resolveImg('night-slot')
  const afternoonSlotImg = resolveImg('afternoon-slot')
  const cityImg = resolveImg('city-skyline')
  const campusImg = resolveImg('campus-gate')
  const heroImg = resolveImg('hero-feast')

  return (
    <main className="page home-page">
      <div className="search-wrap">
        <Search size={19} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search biryani, rolls, Maggi, cold coffee within 25 km..."
          onKeyDown={(e) => e.key === 'Enter' && onExplore(query)}
        />
        <span className="search-shortcut">Enter</span>
      </div>

      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow"><GraduationCap size={13} /> {AMRITA_CAMPUS.shortName} · 25 KM POOL</span>
          <h1>City food &amp; Instamart, delivered together.</h1>
          <p>
            Welcome, <b>{student?.name?.split(' ')[0] || 'Student'}</b>! Pool tonight&apos;s city meals and hostel essentials to <b>{student?.hostel || 'Hostel Gate'}</b>.
          </p>
          <div className="hero-promise"><Users size={16} /> 10+ students activate <span>·</span> Fee drops down to ₹10</div>
          <button className="button button-white" onClick={() => onExplore()}>
            <span>Browse Food &amp; Instamart</span><ArrowRight size={17} />
          </button>
        </div>
        <div className="hero-art">
          <div
            className="hero-photo"
            style={{ backgroundImage: `linear-gradient(0deg, rgba(2,6,12,0.16), rgba(2,6,12,0.02)), url("${heroImg}")` }}
            role="img"
            aria-label="A table of delicious food"
          />
          <div className="floating-tag">
            <span className="floating-icon"><ArrowDown size={15} /></span>
            <span><b>₹10–₹50</b><small>shared trip fee</small></span>
          </div>
        </div>
        <div className="hero-decoration" />
      </section>

      <section className="slots-row">
        <button className="slot-card slot-live" onClick={() => onExplore()}>
          <div className="slot-icon">{nightSlotImg ? <img src={nightSlotImg} alt="Night slot" className="slot-img" /> : <MoonIcon />}</div>
          <div className="slot-copy">
            <span className="slot-caption"><Zap size={12} /> LIVE TONIGHT</span>
            <b>Night Slot</b>
            <small>7:00 PM – 8:00 PM · Food + Instamart</small>
          </div>
          <ChevronRight size={19} />
        </button>
        <div className="slot-card slot-soon">
          <div className="slot-icon afternoon-icon">{afternoonSlotImg ? <img src={afternoonSlotImg} alt="Afternoon slot" className="slot-img" /> : <Sun size={20} />}</div>
          <div className="slot-copy">
            <span className="slot-caption">COMING SOON · MORNING SKIPPED</span>
            <b>Afternoon Slot</b>
            <small>Lunch batch launches after Night Slot pilot</small>
          </div>
          <span className="soon-pill">Phase 2</span>
        </div>
      </section>

      <section className="section-block categories-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">FOOD &amp; INSTAMART ESSENTIALS</span>
            <h2>What are you craving?</h2>
          </div>
          <button className="text-link" onClick={() => onExplore()}>View full catalog <ArrowRight size={15} /></button>
        </div>
        <div className="category-list category-list-six">
          {categories.map((category) => (
            <button key={category.name} className="category-item" onClick={() => onExplore(category.name)}>
              <span className="category-emoji" style={{ backgroundColor: category.color }}>
                <img src={category.image} alt={category.name} className="category-thumb" />
              </span>
              <b>{category.name}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="distance-card">
        <div className="distance-illustration">
          <div className="distance-sun"><Truck size={20} /></div>
          <div className="distance-road">
            <img src={cityImg} alt="City kitchens" className="distance-node-img" />
            <i /><i />
            <img src={campusImg} alt="Amrita campus" className="distance-node-img" />
          </div>
        </div>
        <div className="distance-copy">
          <span className="section-kicker">BUILT FOR 25 KM REMOTE CAMPUSES</span>
          <h3>45–50 minutes from city kitchens, solved in one shared trip.</h3>
          <p>Restaurants and Instamart pods up to 25 km away batch orders into a single scheduled run, splitting the ₹500 trip cost across your campus.</p>
        </div>
        <div className="distance-stat"><b>₹10 min.</b><span>Shared by 50+ students.</span></div>
      </section>

      <CampusMapSection stores={stores} onSelectStore={onOpenStore} dataSourceLabel={dataSourceLabel} />
      <ComingSoon />
    </main>
  )
}

function MoonIcon() { return <Moon size={20} className="moon-icon" /> }

function ComingSoon() {
  return (
    <section className="section-block coming-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">CAMPUS POOL ROADMAP</span>
          <h2>Coming Soon</h2>
        </div>
        <span className="future-label"><Sparkles size={14} /> Planned expansions</span>
      </div>
      <div className="future-grid">
        {futureFeatures.map(({ icon: Icon, title, detail }) => (
          <article className="future-card" key={title}>
            <span className="future-icon"><Icon size={17} /></span>
            <div><b>{title}</b><p>{detail}</p></div>
            <span className="future-soon">SOON</span>
          </article>
        ))}
      </div>
      <p className="future-footnote"><Info size={14} /> Planned for post-pilot rollout once the Amrita Chennai night slot stabilizes.</p>
    </section>
  )
}

function MenuScreen({ cart, onChangeQty, onJoin, onHome, initialQuery, initialStore, items, stores }) {
  const safeQuery = typeof initialQuery === 'string' ? initialQuery : ''
  const [selectedRestaurant, setSelectedRestaurant] = useState(() => {
    if (initialStore) return initialStore
    return safeQuery ? 'All stores' : ''
  })
  const [channelFilter, setChannelFilter] = useState(() => (safeQuery === 'Instamart' ? 'instamart' : 'all'))
  const [filter, setFilter] = useState(() => ({
    Biryani: 'Biryani',
    'Rice & Meals': 'Meals',
    Rolls: 'Rolls',
    Snacks: 'Snacks',
    Desserts: 'Desserts',
    Instamart: 'All items',
  }[safeQuery] || 'All items'))
  const [search, setSearch] = useState(() => {
    if (['Biryani', 'Rice & Meals', 'Rolls', 'Desserts', 'Snacks', 'Instamart'].includes(safeQuery)) return ''
    return safeQuery
  })

  useEffect(() => {
    if (initialStore) setSelectedRestaurant(initialStore)
  }, [initialStore])

  const categories = ['All items', 'Biryani', 'Meals', 'Rolls', 'Snacks', 'Desserts', 'Instamart Snacks', 'Beverages', 'Daily Essentials']
  const menuSections = ['Biryani', 'Meals', 'Rolls', 'Snacks', 'Desserts', 'Instamart Snacks', 'Beverages', 'Daily Essentials']

  const storeCards = stores
    .filter((s) => channelFilter === 'all' || s.channel === channelFilter)
    .map((store) => ({
      store,
      items: items.filter((item) => item.restaurant === store.name),
    }))
    .filter((entry) => entry.items.length > 0)

  const filtered = items.filter((item) => {
    const matchesChannel = channelFilter === 'all' || item.channel === channelFilter
    const matchesSearch = `${item.name} ${item.restaurant} ${item.category}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = filter === 'All items' || item.category === filter
    return matchesChannel && matchesSearch && matchesCategory
  })

  const restaurantItems = selectedRestaurant === 'All stores'
    ? filtered
    : filtered.filter((item) => item.restaurant === selectedRestaurant)

  const restaurantGroups = [...new Set(restaurantItems.map((item) => item.restaurant))].map((restaurant) => ({
    restaurant,
    store: storeByName[restaurant],
    items: restaurantItems.filter((item) => item.restaurant === restaurant),
  }))

  const itemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)

  return (
    <main className="page menu-page">
      <button className="back-link" onClick={onHome}><ArrowLeft size={16} /> Back to home</button>
      <section className="menu-top">
        <div>
          <span className="eyebrow-dark"><Zap size={12} /> TONIGHT&apos;S CAMPUS POOL · FOOD + INSTAMART</span>
          <h1>One campus.<br /><span>One combined delivery.</span></h1>
          <p>Mix travel-friendly restaurant meals and Swiggy Instamart hostel essentials within 25 km into a single shared trip.</p>
        </div>
        <div className="menu-slot-card">
          <span className="slot-caption"><Clock3 size={12} /> NEXT DELIVERY SLOT</span>
          <b><MoonIcon /> Night Slot</b>
          <strong>7:00 – 8:00 PM</strong>
          <small><Clock3 size={14} /> Orders close in <CountdownCompact /></small>
        </div>
      </section>

      <div className="menu-notice">
        <span className="notice-icon"><Info size={17} /></span>
        <div>
          <b>Honest transit expectation (45–60 min ride)</b>
          <p>We prioritize dishes and chilled packs that hold up on a 25 km journey. Items like fries or burgers aren&apos;t promised piping hot.</p>
        </div>
        <span className="travel-tag">Best for travel-friendly items</span>
      </div>

      <section className="menu-content">
        <div className="channel-switcher" role="tablist" aria-label="Filter by Food or Instamart">
          <button type="button" className={channelFilter === 'all' ? 'active' : ''} onClick={() => setChannelFilter('all')}>
            All Partners ({stores.length})
          </button>
          <button type="button" className={channelFilter === 'food' ? 'active' : ''} onClick={() => setChannelFilter('food')}>
            <Utensils size={14} /> Swiggy Food ({stores.filter((s) => s.channel === 'food').length})
          </button>
          <button type="button" className={channelFilter === 'instamart' ? 'active' : ''} onClick={() => setChannelFilter('instamart')}>
            <ShoppingBasket size={14} /> Swiggy Instamart ({stores.filter((s) => s.channel === 'instamart').length})
          </button>
        </div>

        {!selectedRestaurant ? (
          <>
            <div className="menu-heading">
              <div>
                <span className="section-kicker">WITHIN 25 KM OF AMRITA CHENNAI</span>
                <h2>Choose a kitchen or Instamart pod</h2>
                <p>Select any partner below or browse all items together.</p>
              </div>
              <button className="button button-orange" onClick={() => setSelectedRestaurant('All stores')}>
                Browse All Items <ArrowRight size={15} />
              </button>
            </div>
            <div className="restaurant-catalog-grid">
              {storeCards.map(({ store, items: storeItems }) => (
                <article className="restaurant-catalog-card" key={store.id}>
                  <button className="restaurant-catalog-select" onClick={() => setSelectedRestaurant(store.name)}>
                    <img src={storeItems[0].image} alt={store.name} />
                    <span className="restaurant-catalog-info">
                      <span className="store-name-line">
                        <b>{store.name}</b>
                        <span className={`store-type-badge ${store.channel === 'instamart' ? 'is-instamart' : ''}`}>
                          {store.channel === 'instamart' ? 'Instamart' : 'Food'}
                        </span>
                      </span>
                      <small>{store.area} · {store.distanceKm} km away</small>
                      <small>{store.cuisine} · {storeItems.length} items</small>
                    </span>
                    <ChevronRight size={18} />
                  </button>
                  <a className="restaurant-map-link" href={store.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
                </article>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="menu-top-bar">
              <button className="restaurant-back-link" onClick={() => setSelectedRestaurant('')}>
                <ArrowLeft size={15} /> All kitchens &amp; Instamart pods
              </button>
              {selectedRestaurant !== 'All stores' && (
                <button className="text-link" onClick={() => setSelectedRestaurant('All stores')}>
                  Show all combined items
                </button>
              )}
            </div>
            <div className="menu-heading">
              <div>
                <span className="section-kicker">
                  {selectedRestaurant === 'All stores' ? 'COMBINED FOOD + INSTAMART CATALOG' : `${storeByName[selectedRestaurant]?.distanceKm || ''} KM FROM CAMPUS`}
                </span>
                <h2>{selectedRestaurant === 'All stores' ? "Tonight's Pool Catalog" : selectedRestaurant}</h2>
                <p>{selectedRestaurant === 'All stores' ? 'Add food and Instamart essentials into one shared pool cart.' : storeByName[selectedRestaurant]?.cuisine}</p>
              </div>
              <div className="menu-search">
                <Search size={16} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a dish or product" />
              </div>
            </div>
            <div className="filter-row">
              {categories.map((category) => (
                <button
                  onClick={() => setFilter(category)}
                  className={`filter-chip ${filter === category ? 'selected' : ''}`}
                  key={category}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="restaurant-menu-list">
              {restaurantGroups.map(({ restaurant, store, items: groupItems }) => (
                <section className="restaurant-menu-group" key={restaurant}>
                  {selectedRestaurant === 'All stores' && (
                    <div className="restaurant-menu-heading">
                      <div>
                        <span className="section-kicker">{store?.channel === 'instamart' ? 'SWIGGY INSTAMART POD' : 'SWIGGY FOOD PARTNER'} · {store?.distanceKm} KM</span>
                        <h3>{restaurant}</h3>
                      </div>
                      <span>{groupItems.length} items</span>
                    </div>
                  )}
                  {menuSections.map((category) => {
                    const categoryItems = groupItems.filter((item) => item.category === category)
                    if (!categoryItems.length) return null
                    return (
                      <section className="menu-category-section" key={category}>
                        <div className="menu-category-heading">
                          <h3>{category}</h3>
                          <span>{categoryItems.length} {categoryItems.length === 1 ? 'item' : 'items'}</span>
                        </div>
                        <div className="food-grid">
                          {categoryItems.map((item) => (
                            <FoodCard
                              key={item.id}
                              item={item}
                              quantity={cart[item.id] || 0}
                              onChange={(qty) => onChangeQty(item.id, qty)}
                            />
                          ))}
                        </div>
                      </section>
                    )
                  })}
                </section>
              ))}
            </div>
            {!restaurantItems.length && (
              <div className="empty-search">
                <Search size={24} />
                <b>No dishes or products found</b>
                <span>Try clearing your search or switching between Food and Instamart.</span>
              </div>
            )}
          </>
        )}
      </section>

      {itemCount > 0 && (
        <div className="cart-bar">
          <div className="cart-summary">
            <span className="cart-bag"><ShoppingBag size={18} /></span>
            <div>
              <b>{itemCount} {itemCount === 1 ? 'item' : 'items'} <span>·</span> {money(subtotal)}</b>
              <small>Food &amp; Instamart total · ₹0 charged until 10+ confirm</small>
            </div>
          </div>
          <button className="button" onClick={onJoin}>Review &amp; join pool <ArrowRight size={17} /></button>
        </div>
      )}
    </main>
  )
}

function CountdownCompact() {
  const [seconds, setSeconds] = useState(42 * 60 + 18)
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const hours = String(Math.floor(seconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
  const remaining = String(seconds % 60).padStart(2, '0')
  return <span className="timer-inline">{hours}:{minutes}:{remaining}</span>
}

function FoodCard({ item, quantity, onChange }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={item.image} alt={item.name} />
        <span className={`veg-indicator ${item.veg ? 'is-veg' : ''}`}><i /></span>
        <span className={`food-badge ${item.channel === 'instamart' ? 'is-instamart' : ''}`}>{item.tag}</span>
      </div>
      <div className="food-info">
        <div className="food-title-row">
          <h3>{item.name}</h3>
          <span className="rating"><Star size={12} fill="currentColor" /> {item.rating}</span>
        </div>
        <p>{item.description}</p>
        <div className="food-bottom">
          <b>{money(item.price)}</b>
          {quantity === 0 ? (
            <button className="add-button" onClick={() => onChange(1)}>ADD <Plus size={13} /></button>
          ) : (
            <div className="quantity-control">
              <button aria-label={`Remove one ${item.name}`} onClick={() => onChange(quantity - 1)}><Minus size={13} /></button>
              <b>{quantity}</b>
              <button aria-label={`Add one ${item.name}`} onClick={() => onChange(quantity + 1)}><Plus size={13} /></button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function JoinFeedCard({ joinFeed, queueCount, autoStream, onToggleStream, onQuickAdd }) {
  return (
    <section className="join-feed-card">
      <div className="join-feed-head">
        <div>
          <span className="section-kicker">LIVE HOSTEL ACTIVITY</span>
          <h3>Students joining tonight&apos;s pool</h3>
        </div>
        <div className="join-feed-actions">
          <button type="button" className="mini-demo-btn" onClick={() => onQuickAdd(1)}>+1</button>
          <button type="button" className="mini-demo-btn" onClick={() => onQuickAdd(3)}>+3</button>
          <button type="button" className={`mini-stream-btn ${autoStream ? 'active' : ''}`} onClick={onToggleStream}>
            {autoStream ? <Pause size={12} /> : <Play size={12} />}
            {autoStream ? 'Streaming' : 'Stream joins'}
          </button>
        </div>
      </div>
      {joinFeed.length === 0 ? (
        <p className="join-feed-empty">
          Currently <b>{queueCount}</b> students in queue. Tap <b>+3</b> or <b>Stream joins</b> to simulate Amrita hostel mates joining live!
        </p>
      ) : (
        <ul className="join-feed-list">
          {joinFeed.slice(0, 4).map((entry) => (
            <li key={entry.id}>
              <span className="join-avatar">{entry.name.charAt(0)}</span>
              <div>
                <b>{entry.name}</b> <small>· {entry.hostel}</small>
                <span>Added {entry.item}</span>
              </div>
              <strong>{money(entry.feeAfter)}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function QueueScreen({ cart, queueCount, onJoin, joined, onOpenDemo, joinFeed, autoStream, onToggleStream, onQuickAdd }) {
  const selected = catalogItems.filter((item) => cart[item.id] > 0)
  const subtotal = catalogItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)

  return (
    <main className="page queue-page">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">TONIGHT · 7:00–8:00 PM</span>
          <h1>{joined ? 'The campus queue' : 'One last look'}</h1>
          <p>{joined ? 'Your group is coming together. Every extra student brings the fee down.' : 'Review your Food & Instamart picks before joining the campus queue.'}</p>
        </div>
        <span className="slot-status"><Zap size={12} /> NIGHT SLOT LIVE</span>
      </div>

      {!joined && (
        <section className="review-layout">
          <div className="review-card">
            <div className="card-title">
              <div><span className="section-kicker">YOUR ORDER</span><h2>Looking good.</h2></div>
              <span className="review-count">{selected.reduce((sum, item) => sum + cart[item.id], 0)} items</span>
            </div>
            <div className="review-items">
              {selected.map((item) => (
                <div className="review-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div><b>{item.name}</b><small>{item.restaurant}</small></div>
                  <span>×{cart[item.id]}</span>
                  <strong>{money(item.price * cart[item.id])}</strong>
                </div>
              ))}
            </div>
            <div className="review-total"><span>Items total</span><b>{money(subtotal)}</b></div>
            <div className="review-slot">
              <span className="slot-mini-icon"><MoonIcon /></span>
              <div><small>DELIVERY SLOT</small><b>Night Slot · 7:00–8:00 PM</b></div>
              <CheckCircle2 size={18} />
            </div>
            <div className="no-payment">
              <span><ShieldCheck size={17} /></span>
              <div><b>No payment required yet.</b><small>You&apos;ll only confirm once 10+ students join the pool.</small></div>
            </div>
            <button className="button button-orange button-full" onClick={onJoin}>Join Campus Queue <ArrowRight size={17} /></button>
          </div>
          <FeeMeter queueCount={queueCount} compact />
        </section>
      )}

      {joined && (
        <div className="queue-layout">
          <div className="queue-main">
            <QueueProgress queueCount={queueCount} />
            <JoinFeedCard
              joinFeed={joinFeed}
              queueCount={queueCount}
              autoStream={autoStream}
              onToggleStream={onToggleStream}
              onQuickAdd={onQuickAdd}
            />
            <FeeMeter queueCount={queueCount} />
            <section className="waitlist-note">
              <span className="waitlist-icon"><Users size={17} /></span>
              <div>
                <b>Waitlist keeps the slot protected</b>
                <p>The queue allows 12–15+ students so dropouts never cancel the slot. Unconfirmed spots after 15 mins pass to the waitlist.</p>
              </div>
            </section>
            <div className="queue-order-card">
              <div className="card-title">
                <div><span className="section-kicker">YOUR ORDER</span><h2>Waiting together</h2></div>
                <span className="pending-pill"><Clock3 size={12} /> In the queue</span>
              </div>
              {selected.map((item) => (
                <div className="review-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div><b>{item.name}</b><small>{item.restaurant}</small></div>
                  <span>×{cart[item.id]}</span>
                  <strong>{money(item.price * cart[item.id])}</strong>
                </div>
              ))}
              <div className="review-total">
                <span>Items total <small>· shared fee added when confirmed</small></span>
                <b>{money(subtotal)}</b>
              </div>
            </div>
          </div>
          <aside className="queue-aside">
            <div className="aside-tip">
              <img src={resolveImg('invite-friends')} alt="Invite hostel friends" className="tip-thumb" />
              <span className="section-kicker">GOOD THINGS TRAVEL TOGETHER</span>
              <h3>Know a hungry neighbour?</h3>
              <p>Invite your Amrita hostel mates to drop everyone&apos;s delivery fee down to ₹10.</p>
              <button className="button button-outline" onClick={onOpenDemo}>Open Demo Controls <ArrowRight size={15} /></button>
            </div>
            <div className="aside-slot">
              <Clock3 size={17} />
              <div><b>Night Slot</b><small>Tonight · 7:00–8:00 PM</small></div>
              <span>LIVE</span>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}

function QueueProgress({ queueCount }) {
  const percent = Math.min(100, (queueCount / 10) * 100)
  const needed = Math.max(0, 10 - queueCount)
  return (
    <section className={`queue-progress-card ${queueCount >= 10 ? 'queue-full' : ''}`}>
      <div className="progress-top">
        <div>
          <span className="section-kicker">{queueCount >= 10 ? 'GROUP MINIMUM REACHED' : 'YOUR CAMPUS IS JOINING IN'}</span>
          <h2>{queueCount} <span>of 10 students</span> joined!</h2>
          <p>{queueCount >= 10 ? 'The minimum group is here. Your slot is on!' : `Only ${needed} more ${needed === 1 ? 'student' : 'students'} needed to activate delivery!`}</p>
        </div>
        <div className="people-stack">
          {Array.from({ length: Math.min(4, queueCount) }, (_, i) => (
            <span key={i} style={{ zIndex: 5 - i, transform: `translateX(-${i * 8}px)` }}>{['A', 'R', 'S', 'K'][i]}</span>
          ))}
          {queueCount > 4 && <b>+{queueCount - 4}</b>}
        </div>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }}><span className="progress-glow" /></div>
        <span className="progress-marker" style={{ left: '100%' }}><i>10</i></span>
      </div>
      <div className="progress-ends">
        <span>Just getting started</span>
        <span><Zap size={13} /> Delivery activates at 10</span>
      </div>
    </section>
  )
}

function FeeMeter({ queueCount, compact = false }) {
  const fee = Math.max(10, 500 / queueCount)
  const studentsToMinimum = Math.max(0, 50 - queueCount)
  const levels = [
    { count: 10, fee: 50 },
    { count: 15, fee: 33.33 },
    { count: 20, fee: 25 },
    { count: 30, fee: 16.67 },
    { count: 40, fee: 12.5 },
    { count: 50, fee: 10 },
    { count: 100, fee: 10 },
  ]
  const progress = Math.min(100, ((queueCount - 1) / 49) * 100)

  const milestoneBadge = queueCount >= 50
    ? 'Unlocked: ₹10 minimum fee floor!'
    : fee < 30
      ? 'Unlocked: Delivery fee below ₹30!'
      : queueCount >= 10
        ? 'Unlocked: Delivery slot activated!'
        : null

  return (
    <section className={`fee-card ${compact ? 'fee-card-compact' : ''}`}>
      <div className="fee-card-heading">
        <div>
          <span className="section-kicker">LIVE FEE METER</span>
          <h2>More students <span>=</span> lower fee!</h2>
        </div>
        <span className="fee-sparkle"><Sparkles size={18} /></span>
      </div>
      <div className="fee-meter-main">
        <div className="fee-big">
          <small>EST. DELIVERY FEE / STUDENT</small>
          <div>{money(fee)}<span>/ person</span></div>
          <p><span className="fee-trend">↘</span> Split from a ₹500 city trip · finalizes at close</p>
        </div>
        <div className="fee-people">
          <span className="fee-people-icon"><Users size={17} /></span>
          <b>{queueCount}</b>
          <small>students<br />in pool</small>
        </div>
      </div>

      {milestoneBadge && (
        <div className="milestone-badge-pill">
          <Award size={14} /> <span>{milestoneBadge}</span>
        </div>
      )}

      <div className="fee-scale">
        <div className="fee-scale-labels">
          <span>{money(fee)} now</span>
          <span>₹10 minimum</span>
        </div>
        <div className="fee-scale-track"><div style={{ width: `${Math.max(4, progress)}%` }} /></div>
        <div className="fee-scale-foot">
          <span>Trip cost ÷ students</span>
          <span>Floor protected at ₹10</span>
        </div>
      </div>

      <div className="fee-milestones">
        {levels.map((level) => (
          <div key={level.count} className={`milestone ${queueCount >= level.count ? 'milestone-reached' : ''}`}>
            <b>{level.count}</b>
            <span>{money(level.fee)}</span>
          </div>
        ))}
      </div>

      <div className="fee-invite">
        <Sparkles size={15} />
        {studentsToMinimum > 0 ? (
          <p><b>{studentsToMinimum} more {studentsToMinimum === 1 ? 'student' : 'students'}</b> to reach the lowest ₹10 fee.</p>
        ) : (
          <p><b>50+ students reached!</b> Extra pool surplus funds a second vehicle or rider bonus.</p>
        )}
      </div>
      <div className="fee-footnote"><Users size={14} /> Invite hostel mates — fee locks when the 15-min confirm window closes.</div>
    </section>
  )
}

function ActivatedScreen({ cart, queueCount, secondsLeft, onConfirm, onCancel, onOpenDemo, onBrowse, joinFeed, autoStream, onToggleStream, onQuickAdd }) {
  const selected = catalogItems.filter((item) => cart[item.id] > 0)
  const subtotal = catalogItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  const deliveryFee = Math.max(10, 500 / queueCount)
  const total = subtotal + deliveryFee
  const min = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const sec = String(secondsLeft % 60).padStart(2, '0')

  return (
    <main className="page activated-page">
      <div className="activation-banner">
        <div className="activation-check"><Check size={23} /></div>
        <div>
          <span className="section-kicker">GOOD NEWS, AMRITA CAMPUS!</span>
          <h1>Slot is ON! Confirm within 15 minutes.</h1>
          <p>{queueCount} students are in the pool — confirm your Food &amp; Instamart order before the timer expires.</p>
        </div>
        <button className="activation-demo" onClick={onOpenDemo}><Zap size={12} /> SIMULATING LIVE</button>
      </div>

      <div className="activation-columns">
        <div className="activation-left">
          <section className="confirm-card">
            <div className="confirm-top">
              <div><span className="section-kicker">YOUR 15-MINUTE WINDOW</span><h2>Make it official.</h2></div>
              <div className="countdown-badge"><Clock3 size={16} /><b>{min}:{sec}</b><small>to confirm</small></div>
            </div>
            <div className="confirm-slot">
              <span className="slot-mini-icon"><MoonIcon /></span>
              <div><small>YOUR DELIVERY SLOT</small><b>Tonight · 7:00–8:00 PM</b></div>
              <span className="live-pill">ON</span>
            </div>
            <div className="confirm-line"><span>Campus group</span><b><Users size={15} /> {queueCount} students</b></div>
            <div className="confirm-dishes">
              <div className="confirm-subheading">
                <b>Your Food &amp; Instamart picks</b>
                <span>{selected.reduce((sum, item) => sum + cart[item.id], 0)} items</span>
              </div>
              {selected.map((item) => (
                <div className="confirm-dish" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div><b>{item.name}</b><small>{item.restaurant} · Qty {cart[item.id]}</small></div>
                  <strong>{money(item.price * cart[item.id])}</strong>
                </div>
              ))}
            </div>
            <div className="bill">
              <div><span>Items total</span><b>{money(subtotal)}</b></div>
              <div><span>Shared city trip <small>({queueCount} students)</small></span><b>{money(deliveryFee)}</b></div>
              <div className="bill-total"><span>Total to pay</span><b>{money(total)}</b></div>
            </div>
            <div className="local-pay-note"><ShieldCheck size={16} /><span>Demo checkout only — no real payment will be taken.</span></div>
            <button className="button button-orange button-full confirm-pay" onClick={() => onConfirm({ subtotal, deliveryFee, total })}>
              Confirm &amp; Pay <span>{money(total)}</span><ArrowRight size={16} />
            </button>
            <button className="cancel-order-button" onClick={onCancel}>Cancel order</button>
          </section>
          <JoinFeedCard
            joinFeed={joinFeed}
            queueCount={queueCount}
            autoStream={autoStream}
            onToggleStream={onToggleStream}
            onQuickAdd={onQuickAdd}
          />
          <div className="waitlist-note">
            <span className="waitlist-icon"><Users size={17} /></span>
            <div>
              <b>Unconfirmed orders are replaced by waitlist</b>
              <p>If you don&apos;t confirm within 15 minutes, the next student on the waitlist takes your spot so the slot stays guaranteed.</p>
            </div>
          </div>
        </div>
        <aside className="activation-right">
          <FeeMeter queueCount={queueCount} />
          <button className="browse-more-link" onClick={onBrowse}><ArrowLeft size={14} /> Add more Food or Instamart items</button>
        </aside>
      </div>
    </main>
  )
}

function ContainerLabelBox({ student, orderId }) {
  return (
    <div className="container-label-box">
      <div className="container-label-head">
        <span><Tag size={13} /> INSULATED CONTAINER LABEL</span>
        <b>#{orderId}</b>
      </div>
      <div className="container-label-grid">
        <div><small>STUDENT</small><b>{student?.name || 'Aarav Mehta'}</b></div>
        <div><small>HOSTEL</small><b>{student?.hostel || 'B-Block Boys Hostel'}</b></div>
        <div><small>ROOM / TAG</small><b>{student?.room || 'B-204'}</b></div>
        <div><small>DROP POINT</small><b>Hostel Gate</b></div>
      </div>
    </div>
  )
}

function TrackingScreen({ order, trackingStep, onOpenDemo, onPickup, student }) {
  const stage = trackingStages[trackingStep]
  const restaurants = [...new Set(order.items.map((item) => item.restaurant))]
  return (
    <main className="page tracking-page">
      <div className="tracking-header">
        <div>
          <span className="section-kicker">ORDER #{order.id}</span>
          <h1>Good things are on the way.</h1>
          <p>Your Food &amp; Instamart batch is moving from city kitchens to Amrita Chennai.</p>
        </div>
        <span className="tracking-status"><Truck size={13} /> {stage}</span>
      </div>
      <div className="tracking-layout">
        <section className="tracking-card">
          <div className="tracking-route">
            <div className="route-point city"><img src={resolveImg('city-skyline')} alt="City restaurants" className="route-thumb" /></div>
            <div className="route-path">
              <div className="route-progress" style={{ height: `${Math.max(8, (trackingStep / (trackingStages.length - 1)) * 100)}%` }} />
              <span className="route-vehicle" style={{ top: `${Math.max(4, (trackingStep / (trackingStages.length - 1)) * 100)}%` }}><Truck size={17} /></span>
            </div>
            <div className={`route-point campus ${trackingStep === 6 ? 'route-arrived' : ''}`}>
              <img src={resolveImg('campus-gate')} alt="Campus gate" className="route-thumb" />
            </div>
            <div className="route-labels">
              <div><b>City Kitchens &amp; Instamart Pods</b><small>Batched from {restaurants.length} {restaurants.length === 1 ? 'partner' : 'partners'}</small></div>
              <div><b>Amrita Hostel Gate</b><small>Labelled container · OTP pickup</small></div>
            </div>
          </div>

          <div className="eta-banner">
            <span className="eta-icon"><Clock3 size={17} /></span>
            <div><small>ESTIMATED ARRIVAL WINDOW</small><b>Tonight, 7:40 – 8:00 PM</b></div>
            <span className="eta-slot">NIGHT SLOT</span>
          </div>

          <div className="timeline">
            <span className="section-kicker">YOUR ORDER&apos;S JOURNEY</span>
            {trackingStages.map((label, index) => (
              <div key={label} className={`timeline-item ${index < trackingStep ? 'is-done' : ''} ${index === trackingStep ? 'is-current' : ''}`}>
                <div className="timeline-icon">{index < trackingStep ? <Check size={13} /> : <span>{index + 1}</span>}</div>
                <div className="timeline-copy">
                  <b>{label}</b>
                  {index === trackingStep && (
                    <small>{index === 6 ? 'Head to the Hostel Gate desk with your OTP.' : 'Live Campus Pool batch update.'}</small>
                  )}
                </div>
                {index === trackingStep && <span className="timeline-now">NOW</span>}
              </div>
            ))}
          </div>

          {trackingStep === 6 && (
            <button className="button button-orange button-full pickup-cta" onClick={onPickup}>
              Collect your order <ArrowRight size={16} />
            </button>
          )}
          <div className="tracking-disclaimer"><Info size={14} /> Simulated Campus Pool transit timeline for demonstration.</div>
        </section>

        <aside className="tracking-aside">
          <ContainerLabelBox student={student} orderId={order.id} />
          <div className="order-details-card">
            <div className="card-title"><div><span className="section-kicker">ORDER DETAILS</span><h3>Pool summary</h3></div><PackageCheck size={20} /></div>
            <div className="detail-row"><span>Order number</span><b>#{order.id}</b></div>
            <div className="detail-row"><span>Delivery slot</span><b>Night · 7:00–8:00 PM</b></div>
            <div className="detail-row"><span>Pickup point</span><b><MapPin size={14} /> Hostel Gate</b></div>
            <div className="detail-row"><span>Partners</span><b>{restaurants.join(', ')}</b></div>
            <div className="detail-row"><span>Paid (demo)</span><b className="paid-label">{money(order.total)}</b></div>
          </div>
          <div className="tracking-food-card">
            <span className="section-kicker">IN YOUR POOL</span>
            {order.items.map((item) => (
              <div className="tracking-food-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div><b>{item.name}</b><small>Qty {item.qty} · {item.restaurant}</small></div>
              </div>
            ))}
          </div>
          <button className="demo-next-card" onClick={onOpenDemo}>
            <span className="next-card-icon"><Zap size={18} /></span>
            <span><b>Present the next step</b><small>Advance the simulated order journey</small></span>
            <ArrowRight size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}

function PickupScreen({ order, otp, otpEntry, setOtp, onVerify, otpError, verified, student }) {
  return (
    <main className="page pickup-page">
      <div className="pickup-celebration">
        <div className="pickup-icon"><PackageCheck size={34} /></div>
        <span className="section-kicker">CAMPUS HANDOVER</span>
        <h1>{verified ? 'Pickup verified!' : 'Your Campus Pool box is ready!'}</h1>
        <p>{verified ? 'Enjoy your meal & essentials!' : 'Show your container label and verify OTP at the Hostel Gate desk.'}</p>
      </div>

      {!verified ? (
        <section className="pickup-ticket">
          <div className="ticket-top">
            <div>
              <span className="section-kicker">CAMPUS COLLECTION POINT</span>
              <h2><MapPin size={18} /> Hostel Gate · Amrita Chennai</h2>
              <p>Packed in a labelled insulated container — zero mix-ups.</p>
            </div>
            <span className="pickup-ready"><CheckCircle2 size={12} /> READY</span>
          </div>
          <div className="ticket-dash" />
          <ContainerLabelBox student={student} orderId={order.id} />
          <div className="otp-area">
            <span className="section-kicker">YOUR PICKUP OTP</span>
            <div className="otp-code" aria-label={`Demo OTP ${otp}`}>
              {otp.split('').map((digit, i) => <span key={i}>{digit}</span>)}
            </div>
            <p>Give this 4-digit code to the Campus Pool rider or coordinator.</p>
          </div>
          <form className="otp-form" onSubmit={(e) => { e.preventDefault(); onVerify() }}>
            <label htmlFor="otp-input">Enter the 4-digit OTP to confirm pickup</label>
            <div className="otp-input-row">
              <input
                id="otp-input"
                value={otpEntry}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="0000"
                inputMode="numeric"
                maxLength="4"
              />
              <button className="button button-orange" type="submit">Verify OTP <ArrowRight size={15} /></button>
            </div>
            {otpError && <p className="otp-error">{otpError}</p>}
          </form>
          <p className="otp-hint"><Info size={14} /> Demo OTP shown above: <b>{otp}</b></p>
        </section>
      ) : (
        <section className="verified-card">
          <div className="verified-check"><Check size={25} /></div>
          <h2>All yours, {student?.name?.split(' ')[0] || 'Aarav'}.</h2>
          <p>Pickup confirmed for {student?.hostel} ({student?.room}) at Hostel Gate.</p>
          <div className="verified-order">
            <span>Order #{order.id}</span>
            <span>{order.items.reduce((sum, item) => sum + item.qty, 0)} items</span>
          </div>
        </section>
      )}
    </main>
  )
}

function ExpiredScreen({ queueCount, onMenu, onReset }) {
  return (
    <main className="page cancelled-page">
      <div className="cancelled-card">
        <span className="cancelled-icon"><Users size={25} /></span>
        <span className="section-kicker">NIGHT SLOT · 7:00–8:00 PM</span>
        <h1>Your spot went to the waitlist</h1>
        <p>The 15-minute confirmation window ended, so a student on the waitlist took your place. The group of {queueCount} still goes ahead.</p>
        <div className="no-charge-box"><ShieldCheck size={19} /><div><b>No payment was charged</b><small>Your order wasn&apos;t confirmed; no money was collected.</small></div></div>
        <button className="button button-orange button-full" onClick={onMenu}>Back to catalog <ArrowRight size={16} /></button>
        <button className="cancel-reset" onClick={onReset}>Start the demo over</button>
      </div>
    </main>
  )
}

function CancelledScreen({ onMenu, onReset }) {
  return (
    <main className="page cancelled-page">
      <div className="cancelled-card">
        <span className="cancelled-icon"><Clock3 size={25} /></span>
        <span className="section-kicker">NIGHT SLOT · 7:00–8:00 PM</span>
        <h1>Slot cancelled</h1>
        <p>We didn&apos;t reach the minimum group size of 10 students before the cutoff. Nobody is charged — try the next slot.</p>
        <div className="no-charge-box"><ShieldCheck size={19} /><div><b>No payment was charged</b><small>Zero risk when joining the Campus Pool queue.</small></div></div>
        <button className="button button-orange button-full" onClick={onMenu}>Explore the catalog <ArrowRight size={16} /></button>
        <button className="cancel-reset" onClick={onReset}>Start the demo over</button>
      </div>
    </main>
  )
}

function OrdersScreen({ order, orderStatus, onOpenOrder, onExplore }) {
  return (
    <main className="page secondary-page">
      <div className="secondary-heading">
        <span className="section-kicker">YOUR CAMPUS CRAVINGS</span>
        <h1>My Orders</h1>
        <p>All your Food &amp; Instamart Campus Pool updates in one place.</p>
      </div>
      {order ? (
        <button className="order-history-card" onClick={onOpenOrder}>
          <div className="history-image-stack">{order.items.slice(0, 3).map((item) => <img src={item.image} alt={item.name} key={item.id} />)}</div>
          <div className="history-main">
            <span className="history-status"><CheckCircle2 size={12} /> {orderStatus}</span>
            <b>Campus Pool · Night Slot</b>
            <small>Order #{order.id} · Tonight, 7:00–8:00 PM</small>
            <span className="history-items">{order.items.map((item) => `${item.qty}× ${item.name}`).join(' · ')}</span>
          </div>
          <div className="history-right"><b>{money(order.total)}</b><ChevronRight size={18} /></div>
        </button>
      ) : (
        <div className="empty-orders">
          <span className="empty-orders-icon"><ShoppingBag size={26} /></span>
          <h2>No orders just yet</h2>
          <p>Your Campus Pool journey starts with a craving.</p>
          <button className="button button-orange" onClick={onExplore}>Explore Food &amp; Instamart <ArrowRight size={16} /></button>
        </div>
      )}
      <section className="orders-info">
        <div className="orders-info-icon"><Heart size={17} /></div>
        <div><b>Made for Amrita Chennai</b><p>Pool with your hostel mates and split the trip fee down to ₹10.</p></div>
      </section>
    </main>
  )
}

function ProfileScreen({ student, onReset, onExplore, onOpenLogin, analytics, dataSourceLabel }) {
  const initial = (student?.name || 'A').trim().charAt(0).toUpperCase()
  return (
    <main className="page secondary-page profile-page">
      <div className="secondary-heading">
        <span className="section-kicker">YOUR CAMPUS, YOUR CRAVINGS</span>
        <h1>Student Profile</h1>
        <p>Manage your container label details and demo telemetry.</p>
      </div>
      <section className="profile-card">
        <span className="profile-avatar-large">{initial}</span>
        <div>
          <span className="section-kicker">AMRITA CAMPUS POOL MEMBER</span>
          <h2>{student?.name || 'Aarav Mehta'}</h2>
          <p><GraduationCap size={15} /> {student?.hostel} · Room {student?.room} · +91 {student?.phone}</p>
        </div>
        <span className="demo-profile-pill">ACTIVE STUDENT</span>
      </section>

      <div className="profile-options">
        <button onClick={onOpenLogin}>
          <span><LogIn size={18} /></span>
          <div><b>Switch Student / Edit Hostel Details</b><small>Update name, phone, hostel block, room or Swiggy MCP settings</small></div>
          <ChevronRight size={18} />
        </button>
        <button onClick={onExplore}>
          <span><Utensils size={18} /></span>
          <div><b>Explore Food &amp; Instamart</b><small>Browse kitchens &amp; pods within 25 km of Amrita Vengal</small></div>
          <ChevronRight size={18} />
        </button>
        <button onClick={onReset}>
          <span><Zap size={18} /></span>
          <div><b>Reset demo experience</b><small>Reset queue to 7 students, clear cart &amp; restart demo</small></div>
          <ChevronRight size={18} />
        </button>
      </div>

      <section className="analytics-card">
        <div>
          <span className="section-kicker">LOCAL DEMO INSIGHTS</span>
          <h3>Your Campus Pool pulse</h3>
        </div>
        <div className="analytics-grid">
          <span><b>{analytics.queueJoins}</b><small>Queue joins</small></span>
          <span><b>{analytics.confirmations}</b><small>Confirmations</small></span>
          <span><b>{analytics.pickups}</b><small>Pickups</small></span>
        </div>
      </section>

      <div className="profile-about">
        <Sparkles size={18} />
        <div>
          <b>Data &amp; MCP Status</b>
          <p>{dataSourceLabel}</p>
        </div>
      </div>
    </main>
  )
}

function Footer({ onNavigate, onExplore }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>Shared city food &amp; Instamart delivery built for remote college campuses. One nightly slot, ₹10 minimum shared delivery fee.</p>
            <span className="footer-campus-badge"><GraduationCap size={14} /> Amrita Vishwa Vidyapeetham · Chennai Campus</span>
          </div>
          <div className="footer-col">
            <h4>Campus Pool</h4>
            <button type="button" onClick={() => onNavigate('home')}>Home</button>
            <button type="button" onClick={onExplore}>Food &amp; Instamart Menu</button>
            <button type="button" onClick={() => onNavigate('orders')}>My Orders</button>
            <button type="button" onClick={() => onNavigate('profile')}>Student Profile</button>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-list">
              <div className="footer-person-card">
                <a href="mailto:mithu16905@gmail.com" className="footer-person-mail"><Mail size={14} /><span><b>H Mithra</b><small>mithu16905@gmail.com</small></span></a>
                <a href="https://github.com/mithra163" target="_blank" rel="noreferrer" className="footer-person-gh"><ExternalLink size={12} /> github.com/mithra163</a>
              </div>
              <div className="footer-person-card">
                <a href="mailto:ganathavinash.gr@gmail.com" className="footer-person-mail"><Mail size={14} /><span><b>Ganath Avinash G R</b><small>ganathavinash.gr@gmail.com</small></span></a>
                <a href="https://github.com/Ganath-Avinash" target="_blank" rel="noreferrer" className="footer-person-gh"><ExternalLink size={12} /> github.com/Ganath-Avinash</a>
              </div>
              <a href="https://www.swiggy.com" target="_blank" rel="noreferrer"><Globe size={14} /><span><b>Swiggy</b><small>swiggy.com · Brand &amp; Image Credits</small></span></a>
            </div>
          </div>
        </div>
        <div className="footer-legal">
          <p>
            <strong>Copyright &amp; Attribution:</strong> Swiggy name, logo, Food &amp; Instamart trademarks, product imagery, and Swiggy MCP APIs/schemas are the intellectual property and copyright of <strong>Swiggy (Bundl Technologies Pvt. Ltd.)</strong>. Map tiles &amp; geographic data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>.
          </p>
          <p className="footer-sublegal">Academic prototype for concept evaluation · All prices and slots shown are demonstration data unless connected to live Swiggy MCP.</p>
        </div>
      </div>
    </footer>
  )
}

function NotificationToast({ toast, onClose }) {
  if (!toast) return null
  return (
    <div className="toast">
      <span className="toast-icon"><Bell size={16} /></span>
      <div><b>{toast.title}</b><small>{toast.detail}</small></div>
      <button onClick={onClose} aria-label="Close notification"><X size={15} /></button>
    </div>
  )
}

function CelebrationConfetti() {
  const pieces = Array.from({ length: 18 }, (_, index) => index)
  return (
    <div className="celebration-confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <i key={piece} style={{ '--x': `${8 + ((piece * 5.1) % 92)}%`, '--delay': `${(piece % 6) * 0.08}s`, '--rotation': `${piece * 37}deg` }} />
      ))}
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [showLogin, setShowLogin] = useState(true)
  const [student, setStudent] = useState({
    name: 'Aarav Mehta',
    phone: '9876543210',
    collegeId: AMRITA_CAMPUS.id,
    collegeName: AMRITA_CAMPUS.name,
    hostel: 'B-Block Boys Hostel',
    room: 'B-204',
  })
  const [stores, setStores] = useState(partnerStores)
  const [items, setItems] = useState(catalogItems)
  const [dataSourceLabel, setDataSourceLabel] = useState('Amrita Chennai (Vengal) · 25 km Food + Instamart Feed')

  const [soundEnabled, setSoundEnabled] = useState(false)
  const [analytics, setAnalytics] = useState({ queueJoins: 0, confirmations: 0, pickups: 0 })
  const [cart, setCart] = useState({})
  const [queueCount, setQueueCount] = useState(7)
  const [joinFeed, setJoinFeed] = useState([])
  const [autoStream, setAutoStream] = useState(false)
  const [joined, setJoined] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(900)
  const [order, setOrder] = useState(null)
  const [trackingStep, setTrackingStep] = useState(0)
  const [otp, setOtp] = useState('4826')
  const [otpEntry, setOtpEntry] = useState('')
  const [otpError, setOtpError] = useState('')
  const [verified, setVerified] = useState(false)
  const [toast, setToast] = useState(null)
  const [filterSearch, setFilterSearch] = useState('')
  const [selectedStore, setSelectedStore] = useState('')

  const activeScreens = ['queue', 'activated', 'tracking', 'pickup', 'verified']
  const activeDemo = activeScreens.includes(screen)
  const feePerStudent = useMemo(() => Math.max(10, 500 / Math.max(queueCount, 1)), [queueCount])

  useEffect(() => {
    if (screen !== 'activated' || secondsLeft <= 0) return undefined
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [screen, secondsLeft])

  useEffect(() => {
    if (screen === 'activated' && secondsLeft === 0) {
      setScreen('expired')
      setJoined(false)
      setAutoStream(false)
    }
  }, [screen, secondsLeft])

  // Auto-stream simulated student joins for 3-minute demo video
  useEffect(() => {
    if (!autoStream) return undefined
    const timer = window.setInterval(() => {
      addStudents(1)
    }, 1400)
    return () => window.clearInterval(timer)
  })

  const playTone = (frequency = 660) => {
    if (!soundEnabled) return
    try {
      const context = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(0.035, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.16)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.16)
    } catch {
      setSoundEnabled(false)
    }
  }

  const handleLoginSubmit = async (profile, mcpConfig) => {
    setStudent(profile)
    const result = await fetchCampusCatalog({
      collegeId: profile.collegeId,
      maxRadiusKm: AMRITA_CAMPUS.maxRadiusKm,
      mcpConfig,
    })
    setStores(result.stores)
    setItems(result.items)
    setDataSourceLabel(result.sourceLabel)
    setShowLogin(false)
    setToast({
      title: `Loaded ${result.stores.length} partners for ${AMRITA_CAMPUS.shortName}`,
      detail: 'Food & Instamart within 25 km are ready to pool.',
    })
  }

  const navigate = (target) => {
    if (target === 'pool') {
      if (['queue', 'activated', 'tracking', 'pickup', 'verified'].includes(screen)) return setScreen(screen)
      return setScreen('menu')
    }
    if (target === 'home' || target === 'orders' || target === 'profile') setScreen(target)
  }

  const explore = (search = '') => {
    setSelectedStore('')
    setFilterSearch(typeof search === 'string' ? search : '')
    setScreen('menu')
  }

  const openStoreMenu = (storeName) => {
    setFilterSearch('')
    setSelectedStore(storeName)
    setScreen('menu')
  }

  const changeQty = (id, qty) => setCart((current) => ({ ...current, [id]: Math.max(0, qty) }))

  const joinQueue = () => {
    setJoined(true)
    setAnalytics((value) => ({ ...value, queueJoins: value.queueJoins + 1 }))
    playTone(520)
    if (queueCount >= 10) {
      setScreen('activated')
      setToast({ title: 'Slot is ON! Confirm within 15 minutes', detail: `${queueCount} students joined · Fee ${money(feePerStudent)}` })
    } else {
      setScreen('queue')
    }
  }

  const addStudents = (amount) => {
    setQueueCount((prev) => {
      const next = Math.min(100, prev + amount)
      if (next === prev) {
        setAutoStream(false)
        return prev
      }
      const nextFee = Math.max(10, 500 / next)
      const countAdded = next - prev
      const newEntries = Array.from({ length: Math.min(countAdded, 3) }, (_, idx) => {
        const sample = demoHostelRoster[(prev + idx) % demoHostelRoster.length]
        return {
          id: `${Date.now()}-${prev + idx}`,
          name: sample.name,
          hostel: sample.hostel,
          item: sample.item,
          feeAfter: nextFee,
        }
      })
      setJoinFeed((curr) => [...newEntries, ...curr].slice(0, 10))

      if (joined && prev < 10 && next >= 10) {
        playTone(760)
        setScreen('activated')
        setToast({
          title: 'Slot is ON! Confirm within 15 minutes.',
          detail: `10+ students reached · Delivery fee is now ${money(nextFee)}`,
        })
      } else if (prev < 50 && next >= 50) {
        playTone(840)
        setToast({
          title: '₹10 Minimum Fee Unlocked!',
          detail: '50+ students joined. Extra funds support an additional vehicle or rider bonus.',
        })
      }
      if (next >= 60) setAutoStream(false)
      return next
    })
  }

  const confirmOrder = ({ subtotal }) => {
    setAutoStream(false)
    const selected = catalogItems.filter((item) => cart[item.id] > 0).map((item) => ({ ...item, qty: cart[item.id] }))
    const id = String(Math.floor(100000 + Math.random() * 900000))
    setOrder({
      id,
      items: selected,
      subtotal,
      deliveryFee: feePerStudent,
      total: subtotal + feePerStudent,
      students: queueCount,
      status: 'Order confirmed',
    })
    setAnalytics((value) => ({ ...value, confirmations: value.confirmations + 1 }))
    playTone(720)
    setTrackingStep(0)
    setScreen('tracking')
  }

  const cancelOrder = () => {
    setAutoStream(false)
    setOrder(null)
    setJoined(false)
    setScreen('menu')
  }

  const advanceTracking = () => {
    setTrackingStep((current) => {
      const next = Math.min(trackingStages.length - 1, current + 1)
      if (next === trackingStages.length - 1) setTimeout(() => setScreen('pickup'), 900)
      return next
    })
  }

  const verifyOtp = () => {
    if (otpEntry === otp) {
      setOtpError('')
      setVerified(true)
      setAnalytics((value) => ({ ...value, pickups: value.pickups + 1 }))
      playTone(880)
      setScreen('verified')
      if (order) setOrder({ ...order, status: 'Pickup complete' })
    } else {
      setOtpError('That code does not match. Please enter the demo OTP shown above.')
    }
  }

  const resetDemo = () => {
    setAutoStream(false)
    setScreen('home')
    setCart({})
    setQueueCount(7)
    setJoinFeed([])
    setJoined(false)
    setSecondsLeft(900)
    setOrder(null)
    setTrackingStep(0)
    setOtp('4826')
    setOtpEntry('')
    setOtpError('')
    setVerified(false)
    setDemoOpen(false)
    setSelectedStore('')
    setAnalytics({ queueJoins: 0, confirmations: 0, pickups: 0 })
  }

  const currentNav = screen === 'home'
    ? 'home'
    : ['menu', 'queue', 'activated', 'cancelled', 'expired'].includes(screen)
      ? 'pool'
      : ['tracking', 'pickup', 'verified'].includes(screen)
        ? 'orders'
        : screen

  const orderStatus = order ? (screen === 'verified' ? 'Pickup complete' : trackingStages[trackingStep]) : ''
  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  return (
    <div className="app-shell">
      {showLogin && <StudentLogin initialProfile={student} onSubmit={handleLoginSubmit} LogoComponent={Logo} />}
      {(screen === 'activated' || verified) && <CelebrationConfetti />}
      <Header
        student={student}
        onHome={() => navigate('home')}
        onPool={() => navigate('pool')}
        onOrders={() => navigate('orders')}
        onNotify={() => setToast({ title: 'Campus Pool is live tonight!', detail: 'Night Slot (7–8 PM) covers Food & Instamart within 25 km.' })}
        onProfile={() => navigate('profile')}
        onOpenLogin={() => setShowLogin(true)}
        onExploreCart={() => (totalCartItems > 0 ? setScreen('queue') : navigate('pool'))}
        cartCount={totalCartItems}
        active={currentNav}
      />
      <div className="app-main">
        {screen === 'home' && (
          <HomeScreen
            onExplore={explore}
            onOpenStore={openStoreMenu}
            stores={stores}
            dataSourceLabel={dataSourceLabel}
            student={student}
          />
        )}
        {screen === 'menu' && (
          <MenuScreen
            cart={cart}
            onChangeQty={changeQty}
            onJoin={joinQueue}
            onHome={() => navigate('home')}
            initialQuery={filterSearch}
            initialStore={selectedStore}
            items={items}
            stores={stores}
          />
        )}
        {screen === 'queue' && (
          <QueueScreen
            cart={cart}
            queueCount={queueCount}
            joined={joined}
            onJoin={joinQueue}
            onOpenDemo={() => setDemoOpen(true)}
            joinFeed={joinFeed}
            autoStream={autoStream}
            onToggleStream={() => setAutoStream((v) => !v)}
            onQuickAdd={addStudents}
          />
        )}
        {screen === 'activated' && (
          <ActivatedScreen
            cart={cart}
            queueCount={queueCount}
            secondsLeft={secondsLeft}
            onConfirm={confirmOrder}
            onCancel={cancelOrder}
            onOpenDemo={() => setDemoOpen(true)}
            onBrowse={() => setScreen('menu')}
            joinFeed={joinFeed}
            autoStream={autoStream}
            onToggleStream={() => setAutoStream((v) => !v)}
            onQuickAdd={addStudents}
          />
        )}
        {screen === 'tracking' && order && (
          <TrackingScreen
            order={order}
            trackingStep={trackingStep}
            onOpenDemo={() => setDemoOpen(true)}
            onPickup={() => setScreen('pickup')}
            student={student}
          />
        )}
        {(screen === 'pickup' || screen === 'verified') && order && (
          <PickupScreen
            order={order}
            otp={otp}
            otpEntry={otpEntry}
            setOtp={setOtpEntry}
            onVerify={verifyOtp}
            otpError={otpError}
            verified={verified}
            student={student}
          />
        )}
        {screen === 'cancelled' && <CancelledScreen onMenu={() => explore()} onReset={resetDemo} />}
        {screen === 'expired' && <ExpiredScreen queueCount={queueCount} onMenu={() => explore()} onReset={resetDemo} />}
        {screen === 'orders' && (
          <OrdersScreen
            order={order}
            orderStatus={orderStatus}
            onOpenOrder={() => setScreen(verified ? 'verified' : trackingStep === 6 ? 'pickup' : 'tracking')}
            onExplore={() => explore()}
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen
            student={student}
            onReset={resetDemo}
            onExplore={() => explore()}
            onOpenLogin={() => setShowLogin(true)}
            analytics={analytics}
            dataSourceLabel={dataSourceLabel}
          />
        )}
      </div>
      <Footer onNavigate={navigate} onExplore={() => explore()} />
      <BottomNav active={currentNav} onNavigate={navigate} />
      <DemoPanel
        open={demoOpen}
        onToggle={() => setDemoOpen(!demoOpen)}
        onAdd={addStudents}
        autoStream={autoStream}
        onToggleStream={() => setAutoStream((v) => !v)}
        onReset={resetDemo}
        onCutoff={() => { setAutoStream(false); setJoined(false); setScreen('cancelled') }}
        onExpire={() => { setAutoStream(false); setSecondsLeft(0); setScreen('expired'); setJoined(false) }}
        onAdvance={advanceTracking}
        onJumpLogin={() => setShowLogin(true)}
        onJumpMenu={() => explore()}
        canAdvance={screen === 'tracking' && trackingStep < trackingStages.length - 1}
        canCutoff={screen === 'queue'}
        isActive={activeDemo}
        queueCount={queueCount}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((value) => !value)}
      />
      <NotificationToast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
