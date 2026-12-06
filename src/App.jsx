import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, Bell, Bike, Check, CheckCircle2, ChevronDown,
  ChevronRight, Clock3, Coffee, Gift, GraduationCap, Heart, Home, Info, MapPin,
  Menu, Minus, PackageCheck, Plus, Search, ShieldCheck, ShoppingBag, Sparkles,
  Star, TicketCheck, Truck, Users, Utensils, Volume2, VolumeX, Wallet, X, Zap
} from 'lucide-react'

const foodImages = {
  biryani: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=85',
  friedRice: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85',
  parotta: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
  paneer: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85',
  shawarma: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85',
  dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
  hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=88',
}

const menuItems = [
  { id: 'bvk-chicken-biryani', name: 'Chicken Biryani', restaurant: 'BVK Hotel', category: 'Biryani', price: 229, rating: 4.5, tag: 'Bestseller', image: foodImages.biryani, veg: false, description: 'Slow-cooked dum biryani, fragrant & full of flavour' },
  { id: 'bvk-egg-biryani', name: 'Egg Biryani', restaurant: 'BVK Hotel', category: 'Biryani', price: 189, rating: 4.3, tag: 'Popular', image: foodImages.biryani, veg: false, description: 'Fragrant basmati rice with masala egg' },
  { id: 'bvk-veg-fried-rice', name: 'Veg Fried Rice', restaurant: 'BVK Hotel', category: 'Meals', price: 169, rating: 4.2, tag: 'Travel friendly', image: foodImages.friedRice, veg: true, description: 'Wok-tossed rice with garden vegetables' },
  { id: 'bvk-chicken-shawarma', name: 'Chicken Shawarma', restaurant: 'BVK Hotel', category: 'Rolls', price: 179, rating: 4.3, tag: 'Travel friendly', image: foodImages.shawarma, veg: false, description: 'Juicy spiced chicken, wrapped for the road' },
  { id: 'bvk-samosa-box', name: 'Masala Samosa Box · 4 pcs', restaurant: 'BVK Hotel', category: 'Snacks', price: 99, rating: 4.4, tag: 'Snack time', image: foodImages.parotta, veg: true, description: 'Crisp, golden samosas with a tangy dip' },
  { id: 'bvk-gulab-jamun', name: 'Gulab Jamun Dessert Box', restaurant: 'BVK Hotel', category: 'Desserts', price: 119, rating: 4.6, tag: 'Sweet finish', image: foodImages.dessert, veg: true, description: 'A little something sweet for the whole gang' },
  { id: 'avv-veg-meals', name: 'South Indian Veg Meals', restaurant: 'Canteen AVV', category: 'Meals', price: 145, rating: 4.4, tag: 'Campus pick', image: foodImages.friedRice, veg: true, description: 'A filling rice meal with homestyle sides' },
  { id: 'avv-curd-rice', name: 'Curd Rice', restaurant: 'Canteen AVV', category: 'Meals', price: 85, rating: 4.2, tag: 'Comfort food', image: foodImages.friedRice, veg: true, description: 'Cooling curd rice with a light tempering' },
  { id: 'avv-paneer-roll', name: 'Paneer Tikka Roll', restaurant: 'Canteen AVV', category: 'Rolls', price: 149, rating: 4.3, tag: 'Popular', image: foodImages.paneer, veg: true, description: 'Smoky paneer wrapped with crunchy greens' },
  { id: 'avv-samosa', name: 'Masala Samosa · 2 pcs', restaurant: 'Canteen AVV', category: 'Snacks', price: 59, rating: 4.1, tag: 'Snack time', image: foodImages.parotta, veg: true, description: 'Crisp, golden samosas with a tangy dip' },
  { id: 'avv-dessert', name: 'Gulab Jamun', restaurant: 'Canteen AVV', category: 'Desserts', price: 49, rating: 4.3, tag: 'Sweet finish', image: foodImages.dessert, veg: true, description: 'Soft, syrup-soaked sweet bites' },
  { id: 'ambur-chicken-biryani', name: 'Ambur Chicken Biryani', restaurant: 'Ambur Star Biriyani', category: 'Biryani', price: 249, rating: 4.5, tag: 'Bestseller', image: foodImages.biryani, veg: false, description: 'Aromatic biryani with a southern-style spice mix' },
  { id: 'ambur-mutton-biryani', name: 'Mutton Biryani', restaurant: 'Ambur Star Biriyani', category: 'Biryani', price: 319, rating: 4.6, tag: 'Popular', image: foodImages.biryani, veg: false, description: 'Slow-cooked mutton with fragrant rice' },
  { id: 'ambur-egg-biryani', name: 'Egg Biryani', restaurant: 'Ambur Star Biriyani', category: 'Biryani', price: 189, rating: 4.2, tag: 'Value pick', image: foodImages.biryani, veg: false, description: 'Spiced rice served with masala egg' },
  { id: 'ambur-chicken-65', name: 'Chicken 65', restaurant: 'Ambur Star Biriyani', category: 'Snacks', price: 169, rating: 4.3, tag: 'Shareable', image: foodImages.shawarma, veg: false, description: 'Crisp, spiced chicken bites' },
  { id: 'ambur-dessert', name: 'Gulab Jamun', restaurant: 'Ambur Star Biriyani', category: 'Desserts', price: 59, rating: 4.4, tag: 'Sweet finish', image: foodImages.dessert, veg: true, description: 'Soft, syrup-soaked dessert' },
  { id: 'a2b-mini-tiffin', name: 'Mini Tiffin', restaurant: 'A2B · Siruniam', category: 'Meals', price: 159, rating: 4.4, tag: 'Combo', image: foodImages.parotta, veg: true, description: 'A little variety for a filling meal' },
  { id: 'a2b-veg-meals', name: 'South Indian Veg Meals', restaurant: 'A2B · Siruniam', category: 'Meals', price: 179, rating: 4.5, tag: 'Popular', image: foodImages.friedRice, veg: true, description: 'Rice with a selection of homestyle sides' },
  { id: 'a2b-idli-vada', name: 'Idli & Vada Combo', restaurant: 'A2B · Siruniam', category: 'Snacks', price: 89, rating: 4.2, tag: 'Classic', image: foodImages.parotta, veg: true, description: 'Soft idlis and crisp vada with chutney' },
  { id: 'a2b-paneer-roll', name: 'Paneer Tikka Roll', restaurant: 'A2B · Siruniam', category: 'Rolls', price: 149, rating: 4.3, tag: 'Popular', image: foodImages.paneer, veg: true, description: 'Paneer and greens wrapped for the journey' },
  { id: 'a2b-mysore-pak', name: 'Mysore Pak', restaurant: 'A2B · Siruniam', category: 'Desserts', price: 99, rating: 4.5, tag: 'Sweet finish', image: foodImages.dessert, veg: true, description: 'A rich, traditional sweet treat' },
  { id: 'daynight-fried-rice', name: 'Chicken Fried Rice', restaurant: 'Day Night Restaurant', category: 'Meals', price: 189, rating: 4.3, tag: 'Travel friendly', image: foodImages.friedRice, veg: false, description: 'Wok-tossed rice with chicken and vegetables' },
  { id: 'daynight-parotta', name: 'Kerala Parotta · 2 pcs', restaurant: 'Day Night Restaurant', category: 'Meals', price: 89, rating: 4.2, tag: 'Travel friendly', image: foodImages.parotta, veg: true, description: 'Flaky, layered and made fresh to order' },
  { id: 'daynight-shawarma', name: 'Chicken Shawarma', restaurant: 'Day Night Restaurant', category: 'Rolls', price: 179, rating: 4.3, tag: 'Popular', image: foodImages.shawarma, veg: false, description: 'Juicy spiced chicken wrapped for the road' },
  { id: 'daynight-samosa', name: 'Masala Samosa Box · 4 pcs', restaurant: 'Day Night Restaurant', category: 'Snacks', price: 99, rating: 4.4, tag: 'Snack time', image: foodImages.parotta, veg: true, description: 'Crisp, golden samosas with a tangy dip' },
  { id: 'daynight-dessert', name: 'Gulab Jamun Dessert Box', restaurant: 'Day Night Restaurant', category: 'Desserts', price: 119, rating: 4.6, tag: 'Sweet finish', image: foodImages.dessert, veg: true, description: 'A little something sweet for the whole gang' },
]

const restaurantLocations = {
  'BVK Hotel': { area: 'Suggested by you · confirm exact map location', distance: '', mapUrl: 'https://www.google.com/maps/search/?api=1&query=BVK+Hotel+near+Amrita+Vishwa+Vidyapeetham+Chennai' },
  'Canteen AVV': { area: 'Vengal · on campus', distance: '0.3 km', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Canteen+AVV+Vengal' },
  'Ambur Star Biriyani': { area: 'Siruniam', distance: '14.9 km', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ambur+Star+Biriyani+Siruniam' },
  'A2B · Siruniam': { area: 'Siruniam', distance: '14.9 km', mapUrl: 'https://www.google.com/maps/search/?api=1&query=A2B+Siruniam' },
  'Day Night Restaurant': { area: 'Pattabiram', distance: '16.2 km', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Day+Night+Restaurant+Pattabiram' },
}

const futureFeatures = [
  { icon: Coffee, title: 'Afternoon Pool', detail: 'A second daily slot for lunch cravings.' },
  { icon: Users, title: 'Hostel & floor groups', detail: 'Pool with the people closest to you.' },
  { icon: Gift, title: 'Referral invitations', detail: 'Bring your campus crew along.' },
  { icon: TicketCheck, title: 'Fee milestone badges', detail: 'Celebrate every delivery-fee drop.' },
  { icon: ShieldCheck, title: 'Queue trust score', detail: 'A little love for the reliable regulars.' },
  { icon: Wallet, title: 'Campus subscription', detail: 'More perks for your monthly cravings.' },
  { icon: Truck, title: 'Live vehicle tracking', detail: 'A future peek at the ride to campus.' },
  { icon: GraduationCap, title: 'More campuses', detail: 'Taking Campus Pool places.' },
]

const trackingStages = [
  'Order confirmed',
  'Orders sent to restaurants',
  'Food being prepared',
  'Bulk pickup in progress',
  'Vehicle on the way to campus',
  'Reached campus collection point',
  'Ready for pickup',
]

const money = (amount) => `₹${Number(amount).toFixed(Number(amount) % 1 ? 2 : 0)}`

function Logo({ small = false }) {
  return <div className={`brand-mark ${small ? 'brand-mark-small' : ''}`} aria-label="Swiggy Campus Pool">
    <span className="brand-icon"><Utensils size={small ? 16 : 19} strokeWidth={2.8} /></span>
    <span className="brand-word">swiggy<span>campus pool</span></span>
  </div>
}

function Header({ onHome, onPool, onOrders, onNotify, onProfile, active }) {
  return <header className="topbar">
    <button className="logo-button" onClick={onHome}><Logo /></button>
    <button className="location-pill" onClick={onHome}>
      <MapPin size={18} />
      <span><b>Amrita Chennai</b><small>Vengal Campus</small></span>
      <ChevronDown size={16} className="location-chevron" />
    </button>
    <nav className="header-nav" aria-label="Main navigation">
      <button className={active === 'home' ? 'header-nav-link current' : 'header-nav-link'} onClick={onHome}>Home</button>
      <button className={active === 'pool' ? 'header-nav-link current' : 'header-nav-link'} onClick={onPool}>Campus Pool</button>
      <button className={active === 'orders' ? 'header-nav-link current' : 'header-nav-link'} onClick={onOrders}>My Orders</button>
    </nav>
    <div className="header-actions">
      <button className="icon-button notification-button" aria-label="Notifications" onClick={onNotify}><Bell size={19} /><i /></button>
      <button className="profile-chip" onClick={onProfile}><span className="avatar">A</span><span className="profile-name">Aarav</span></button>
    </div>
  </header>
}

function BottomNav({ active, onNavigate }) {
  const nav = [
    { key: 'home', title: 'Home', icon: Home },
    { key: 'pool', title: 'Campus Pool', icon: Utensils },
    { key: 'orders', title: 'My Orders', icon: ShoppingBag },
    { key: 'profile', title: 'Profile', icon: Menu },
  ]
  return <nav className="bottom-nav" aria-label="Main navigation">
    {nav.map(({ key, title, icon: Icon }) => <button key={key} className={active === key ? 'nav-item active' : 'nav-item'} onClick={() => onNavigate(key)}>
      <Icon size={20} strokeWidth={active === key ? 2.5 : 2} /><span>{title}</span>
    </button>)}
  </nav>
}

function DemoPanel({ open, onToggle, onAdd, onReset, onCutoff, onExpire, onAdvance, canAdvance, canCutoff, isActive, soundEnabled, onToggleSound }) {
  const [showScript, setShowScript] = useState(false)
  return <div className={`demo-panel ${open ? 'demo-panel-open' : ''}`}>
    <button className="demo-toggle" onClick={onToggle}><span className="demo-dot" />Demo Mode <ChevronDown size={15} className={open ? 'rotate-icon' : ''} /></button>
    {open && <div className="demo-content">
      <div className="demo-heading"><div><strong>Presentation controls</strong><small>Simulation only · no real orders</small></div><button className="icon-button subtle-icon" onClick={onToggle} aria-label="Close demo controls"><X size={16} /></button></div>
      <div className="demo-actions">
        <button onClick={() => onAdd(1)}><Plus size={14} />1 Student</button>
        <button onClick={() => onAdd(3)}><Plus size={14} />3 Students</button>
        <button onClick={() => onAdd(10)}><Plus size={14} />10 Students</button>
      </div>
      {isActive && <div className="demo-actions demo-secondary">
        {canCutoff ? <button onClick={onCutoff}><Clock3 size={14} />Simulate cutoff</button> : <button onClick={onExpire}><Clock3 size={14} />Expire 15 min</button>}
        {canAdvance && <button onClick={onAdvance}><ArrowRight size={14} />Next tracking step</button>}
      </div>}
      <button className="demo-script-toggle" onClick={() => setShowScript(!showScript)}><Sparkles size={13} /> {showScript ? 'Hide pitch script' : 'Show pitch script'} <ChevronDown size={13} /></button>
      {showScript && <ol className="demo-script">
        <li><b>1.</b> Open Home and add two dishes.</li>
        <li><b>2.</b> Join the queue at 7 students.</li>
        <li><b>3.</b> Use +3 to activate the slot.</li>
        <li><b>4.</b> Use +10 to lower the fee.</li>
        <li><b>5.</b> Confirm, pay and advance tracking.</li>
        <li><b>6.</b> Enter OTP 4826 to verify pickup.</li>
      </ol>}
      <button className="demo-sound-toggle" onClick={onToggleSound}>{soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />} {soundEnabled ? 'Presentation sounds on' : 'Presentation sounds off'}</button>
      <button className="demo-reset" onClick={onReset}>Reset demo</button>
    </div>}
  </div>
}

function HomeScreen({ onExplore, onNavigate }) {
  const [query, setQuery] = useState('')
  const categories = [
    { name: 'Biryani', emoji: '🍛', color: '#fff0e3' },
    { name: 'Rice & Meals', emoji: '🍚', color: '#fff5db' },
    { name: 'Rolls', emoji: '🌯', color: '#eaf5e9' },
    { name: 'Snacks', emoji: '🥟', color: '#fff0ec' },
    { name: 'Desserts', emoji: '🍨', color: '#f4efff' },
  ]
  return <main className="page home-page">
    <div className="search-wrap"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search restaurants or dishes" onKeyDown={(e) => e.key === 'Enter' && onExplore(query)} /><span className="search-shortcut">⌘ K</span></div>
    <section className="hero-card">
      <div className="hero-copy">
        <span className="eyebrow"><span className="live-dot" /> ONLY AT YOUR CAMPUS</span>
        <h1>Craving city food?</h1>
        <p>Get it delivered together with <b>Campus Pool.</b></p>
        <div className="hero-promise"><Users size={16} /> More students <span>=</span> Lower delivery fee!</div>
        <button className="button button-white" onClick={() => onExplore()}><span>Explore Campus Pool</span><ArrowRight size={17} /></button>
      </div>
      <div className="hero-art">
        <div className="hero-photo" role="img" aria-label="A table of delicious food" />
        <div className="floating-tag"><span className="floating-icon">↘</span><span><b>₹50</b><small>delivery at 10 students</small></span></div>
        <div className="hero-sparkle sparkle-one">✦</div><div className="hero-sparkle sparkle-two">✳</div>
      </div>
      <div className="hero-decoration" />
    </section>

    <section className="slots-row">
      <button className="slot-card slot-live" onClick={() => onExplore()}>
        <div className="slot-icon"><MoonIcon /></div><div className="slot-copy"><span className="slot-caption"><span className="live-dot" /> LIVE TONIGHT</span><b>Night Slot</b><small>7:00 PM – 8:00 PM</small></div><ChevronRight size={19} />
      </button>
      <div className="slot-card slot-soon">
        <div className="slot-icon afternoon-icon">☀</div><div className="slot-copy"><span className="slot-caption">COMING SOON</span><b>Afternoon Slot</b><small>Lunch, but make it a pool</small></div><span className="soon-pill">Soon</span>
      </div>
    </section>

    <section className="section-block categories-section">
      <div className="section-heading"><div><span className="section-kicker">THE GOOD STUFF</span><h2>What are you craving?</h2></div><button className="text-link" onClick={() => onExplore()}>View menu <ArrowRight size={15} /></button></div>
      <div className="category-list">{categories.map((category, i) => <button key={category.name} className="category-item" onClick={() => onExplore(category.name)}><span className="category-emoji" style={{ backgroundColor: category.color }}>{category.emoji}</span><b>{category.name}</b></button>)}</div>
    </section>

    <section className="distance-card">
      <div className="distance-illustration"><div className="distance-sun">☀</div><div className="distance-road"><span>🏙️</span><i /><i /><span>🎓</span></div></div>
      <div className="distance-copy"><span className="section-kicker">MADE FOR FAR-FLUNG CRAVINGS</span><h3>Great food, even when the city feels miles away.</h3><p>We bring orders from the city together, so your campus gets one smoother, smarter delivery.</p></div>
      <div className="distance-stat"><b>One trip.</b><span>Shared by your campus.</span></div>
    </section>
    <CampusRestaurantSection />
    <ComingSoon />
  </main>
}

function MoonIcon() { return <span className="moon-icon">☾</span> }

function CampusRestaurantSection() {
  const campusMapUrl = 'https://www.google.com/maps?q=restaurants+near+Amrita+Vishwa+Vidyapeetham+Chennai+Campus+Vengal&output=embed'
  const extendedRestaurantSearch = 'https://www.google.com/maps/search/restaurants+within+20+km+of+Amrita+Vishwa+Vidyapeetham+Chennai+Campus/'

  return <section className="campus-map-section">
    <div className="section-heading">
      <div><span className="section-kicker">CAMPUS & LOCAL FOOD</span><h2>Find restaurants around campus</h2></div>
      <a className="text-link" href={extendedRestaurantSearch} target="_blank" rel="noreferrer">Explore restaurants up to 20 km away <ArrowRight size={15} /></a>
    </div>
    <div className="campus-map-grid">
      <div className="campus-map-card">
        <iframe
          title="Restaurants near Amrita Vishwa Vidyapeetham Chennai Campus"
          src={campusMapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="campus-map-label">
          <span className="campus-map-pin"><MapPin size={16} /></span>
          <div><b>Restaurants near Amrita Vishwa Vidyapeetham</b><small>Chennai Campus · Vengal</small></div>
        </div>
      </div>
      <div className="nearby-restaurants">
        <div className="nearby-restaurants-heading">
          <span className="section-kicker">RESTAURANTS & FOOD</span>
          <b>Pick a local favourite</b>
          <p>Browse nearby places on the map, check their menus, and choose where you’d like to order from.</p>
        </div>
        <a className="restaurant-option" href="https://www.google.com/maps/search/?api=1&query=Canteen+AVV+Vengal" target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><Utensils size={16} /></span><div><b>Canteen AVV</b><small>Vengal · on campus · about 0.3 km</small></div><ChevronRight size={16} />
        </a>
        <a className="restaurant-option" href="https://www.google.com/maps/search/?api=1&query=BVK+Hotel+near+Amrita+Vishwa+Vidyapeetham+Chennai" target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><MapPin size={16} /></span><div><b>BVK Hotel</b><small>Suggested nearby · check exact location</small></div><ChevronRight size={16} />
        </a>
        <a className="restaurant-option" href="https://www.google.com/maps/search/?api=1&query=Ambur+Star+Biriyani+Siruniam" target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><Utensils size={16} /></span><div><b>Ambur Star Biriyani</b><small>Siruniam · about 14.9 km</small></div><ChevronRight size={16} />
        </a>
        <a className="restaurant-option" href="https://www.google.com/maps/search/?api=1&query=A2B+Siruniam" target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><Utensils size={16} /></span><div><b>A2B · Siruniam</b><small>Siruniam · about 14.9 km</small></div><ChevronRight size={16} />
        </a>
        <a className="restaurant-option" href="https://www.google.com/maps/search/?api=1&query=Day+Night+Restaurant+Pattabiram" target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><Utensils size={16} /></span><div><b>Day Night Restaurant</b><small>Pattabiram · about 16.2 km</small></div><ChevronRight size={16} />
        </a>
        <a className="restaurant-option" href={extendedRestaurantSearch} target="_blank" rel="noreferrer">
          <span className="restaurant-option-icon"><Search size={16} /></span><div><b>More places to order from</b><small>Expand your search up to 20 km</small></div><ChevronRight size={16} />
        </a>
      </div>
    </div>
    <p className="restaurant-data-note">Restaurant locations are mapped listings; distances are approximate straight-line estimates. Menus and prices in this prototype are samples. Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>.</p>
  </section>
}

function ComingSoon() {
  return <section className="section-block coming-section">
    <div className="section-heading"><div><span className="section-kicker">A LITTLE MORE TO LOOK FORWARD TO</span><h2>Coming Soon</h2></div><span className="future-label"><Sparkles size={14} /> On our wishlist</span></div>
    <div className="future-grid">{futureFeatures.map(({ icon: Icon, title, detail }) => <article className="future-card" key={title}><span className="future-icon"><Icon size={17} /></span><div><b>{title}</b><p>{detail}</p></div><span className="future-soon">SOON</span></article>)}</div>
    <p className="future-footnote"><Info size={14} /> These ideas are in the works and aren't available just yet.</p>
  </section>
}

function MenuScreen({ cart, onChangeQty, onJoin, onHome, initialQuery }) {
  const safeQuery = typeof initialQuery === 'string' ? initialQuery : ''
  const [selectedRestaurant, setSelectedRestaurant] = useState(() => safeQuery ? 'All restaurants' : '')
  const [filter, setFilter] = useState(() => ({ Biryani: 'Biryani', 'Rice & Meals': 'Meals', Rolls: 'Rolls', Snacks: 'Snacks', Desserts: 'Desserts' }[safeQuery] || 'All items'))
  const [search, setSearch] = useState(() => {
    if (['Biryani', 'Rice & Meals', 'Rolls'].includes(safeQuery)) return ''
    if (safeQuery === 'Desserts') return 'dessert'
    if (safeQuery === 'Snacks') return 'samosa'
    return safeQuery
  })
  const categories = ['All items', 'Biryani', 'Meals', 'Snacks', 'Rolls', 'Desserts']
  const restaurants = [...new Set(menuItems.map((item) => item.restaurant))].map((restaurant) => ({
    name: restaurant,
    items: menuItems.filter((item) => item.restaurant === restaurant),
    location: restaurantLocations[restaurant],
  }))
  const filtered = menuItems.filter((item) => {
    const matchesSearch = `${item.name} ${item.restaurant} ${item.category}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = filter === 'All items' || item.category === filter
    return matchesSearch && matchesCategory
  })
  const restaurantItems = selectedRestaurant === 'All restaurants'
    ? filtered
    : filtered.filter((item) => item.restaurant === selectedRestaurant)
  const restaurantGroups = [...new Set(restaurantItems.map((item) => item.restaurant))].map((restaurant) => ({
    restaurant,
    items: restaurantItems.filter((item) => item.restaurant === restaurant),
  }))
  const menuSections = ['Biryani', 'Meals', 'Snacks', 'Rolls', 'Desserts']
  const itemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const subtotal = menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  return <main className="page menu-page">
    <button className="back-link" onClick={onHome}><ArrowLeft size={16} /> Back to home</button>
    <section className="menu-top">
      <div><span className="eyebrow-dark"><span className="live-dot" /> TONIGHT'S CAMPUS POOL</span><h1>One campus.<br /><span>One delicious delivery.</span></h1><p>Order from the city with your campus crew. The more who join, the less you pay to get it here.</p></div>
      <div className="menu-slot-card"><span className="slot-caption"><span className="live-dot" /> NEXT DELIVERY SLOT</span><b><MoonIcon /> Night Slot</b><strong>7:00 – 8:00 PM</strong><small><Clock3 size={14} /> Orders close in <CountdownCompact /></small></div>
    </section>
    <div className="menu-notice"><span className="notice-icon"><Info size={17} /></span><div><b>A little note about the journey</b><p>It's a longer trip from the city, so your food may arrive warm or at room temperature. We've picked travel-friendly favourites for the ride.</p></div><span className="travel-tag">GOOD FOR TRAVEL <ArrowDown size={12} /></span></div>
    <section className="menu-content">
      {!selectedRestaurant ? <>
        <div className="menu-heading"><div><span className="section-kicker">NEAR YOUR CAMPUS</span><h2>Choose a restaurant</h2><p>Select a place to see its available Campus Pool dishes.</p></div></div>
        <div className="restaurant-catalog-grid">{restaurants.map(({ name, items, location }) => <article className="restaurant-catalog-card" key={name}>
          <button className="restaurant-catalog-select" onClick={() => setSelectedRestaurant(name)}>
            <img src={items[0].image} alt="" />
            <span className="restaurant-catalog-info"><b>{name}</b><small>{location.area}</small><small>{location.distance || 'Open map to confirm location'} · {items.length} sample dishes</small></span>
            <ChevronRight size={18} />
          </button>
          <a className="restaurant-map-link" href={location.mapUrl} target="_blank" rel="noreferrer">View map</a>
        </article>)}</div>
        <p className="restaurant-demo-note"><Info size={13} /> Menus, prices and ratings are illustrative demo data. Please confirm actual availability with each restaurant.</p>
      </> : <>
        <button className="restaurant-back-link" onClick={() => setSelectedRestaurant('')}><ArrowLeft size={15} /> All restaurants</button>
        <div className="menu-heading"><div><span className="section-kicker">{selectedRestaurant === 'All restaurants' ? 'PICK YOUR HAPPY' : 'RESTAURANT MENU'}</span><h2>{selectedRestaurant === 'All restaurants' ? "Tonight's menu" : selectedRestaurant}</h2><p>{selectedRestaurant === 'All restaurants' ? 'From campus-loved kitchens across the city' : 'Choose dishes from this restaurant for your Campus Pool order.'}</p></div><div className="menu-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a dish" /></div></div>
        <div className="filter-row">{categories.map((category) => <button onClick={() => setFilter(category)} className={`filter-chip ${filter === category ? 'selected' : ''}`} key={category}>{category}</button>)}</div>
        <div className="restaurant-menu-list">{restaurantGroups.map(({ restaurant, items }) => <section className="restaurant-menu-group" key={restaurant}>
          {selectedRestaurant === 'All restaurants' && <div className="restaurant-menu-heading"><div><span className="section-kicker">RESTAURANT</span><h3>{restaurant}</h3></div></div>}
          {menuSections.map((category) => {
            const categoryItems = items.filter((item) => item.category === category)
            if (!categoryItems.length) return null
            return <section className="menu-category-section" key={category}>
              <div className="menu-category-heading"><h3>{category}</h3><span>{categoryItems.length} {categoryItems.length === 1 ? 'item' : 'items'}</span></div>
              <div className="food-grid">{categoryItems.map((item) => <FoodCard key={item.id} item={item} quantity={cart[item.id] || 0} onChange={(qty) => onChangeQty(item.id, qty)} />)}</div>
            </section>
          })}
        </section>)}</div>
        {!restaurantItems.length && <div className="empty-search"><Search size={24} /><b>No dishes found</b><span>Try another dish or category.</span></div>}
      </>}
    </section>
    {itemCount > 0 && <div className="cart-bar"><div className="cart-summary"><span className="cart-bag"><ShoppingBag size={18} /></span><div><b>{itemCount} {itemCount === 1 ? 'item' : 'items'} <span>·</span> {money(subtotal)}</b><small>Food total · delivery fee shared later</small></div></div><button className="button button-orange" onClick={onJoin}>Review & join <ArrowRight size={17} /></button></div>}
  </main>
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
  return <article className="food-card">
    <div className="food-image-wrap"><img src={item.image} alt={item.name} /><span className={`veg-indicator ${item.veg ? 'is-veg' : ''}`}><i /></span><span className="food-badge">{item.tag}</span></div>
    <div className="food-info"><div className="food-title-row"><h3>{item.name}</h3><span className="rating"><Star size={12} fill="currentColor" /> {item.rating}</span></div><p>{item.description}</p><div className="food-bottom"><b>{money(item.price)}</b>{quantity === 0 ? <button className="add-button" onClick={() => onChange(1)}>ADD <Plus size={13} /></button> : <div className="quantity-control"><button aria-label={`Remove one ${item.name}`} onClick={() => onChange(quantity - 1)}><Minus size={13} /></button><b>{quantity}</b><button aria-label={`Add one ${item.name}`} onClick={() => onChange(quantity + 1)}><Plus size={13} /></button></div>}</div></div>
  </article>
}

function QueueScreen({ cart, queueCount, onJoin, joined, onOpenDemo }) {
  const selected = menuItems.filter((item) => cart[item.id] > 0)
  const subtotal = menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  return <main className="page queue-page">
    <div className="page-title-row"><div><span className="section-kicker">TONIGHT · 7:00–8:00 PM</span><h1>{joined ? 'The campus queue' : 'One last look'}</h1><p>{joined ? 'Your group is coming together. Every extra student brings the fee down.' : 'Review your picks before joining the campus queue.'}</p></div><span className="slot-status"><span className="live-dot" /> NIGHT SLOT LIVE</span></div>
    {!joined && <section className="review-layout">
      <div className="review-card"><div className="card-title"><div><span className="section-kicker">YOUR ORDER</span><h2>Looking good.</h2></div><span className="review-count">{selected.reduce((sum, item) => sum + cart[item.id], 0)} items</span></div>
        <div className="review-items">{selected.map((item) => <div className="review-item" key={item.id}><img src={item.image} alt="" /><div><b>{item.name}</b><small>{item.restaurant}</small></div><span>×{cart[item.id]}</span><strong>{money(item.price * cart[item.id])}</strong></div>)}</div>
        <div className="review-total"><span>Food total</span><b>{money(subtotal)}</b></div>
        <div className="review-slot"><span className="slot-mini-icon"><MoonIcon /></span><div><small>DELIVERY SLOT</small><b>Night Slot · 7:00–8:00 PM</b></div><CheckCircle2 size={18} /></div>
        <div className="no-payment"><span><ShieldCheck size={17} /></span><div><b>No payment required yet.</b><small>You'll only confirm once the group reaches its minimum.</small></div></div>
        <button className="button button-orange button-full" onClick={onJoin}>Join Campus Queue <ArrowRight size={17} /></button>
      </div>
      <FeeMeter queueCount={queueCount} compact />
    </section>}
    {joined && <div className="queue-layout"><div className="queue-main">
      <QueueProgress queueCount={queueCount} />
      <FeeMeter queueCount={queueCount} />
      <section className="waitlist-note"><span className="waitlist-icon"><Users size={17} /></span><div><b>Your place is in good company</b><p>If anyone doesn't confirm in 15 minutes, we'll invite students from the waitlist to take their spot.</p></div></section>
      <div className="queue-order-card"><div className="card-title"><div><span className="section-kicker">YOUR ORDER</span><h2>Waiting together</h2></div><span className="pending-pill"><span /> In the queue</span></div>{selected.map((item) => <div className="review-item" key={item.id}><img src={item.image} alt="" /><div><b>{item.name}</b><small>{item.restaurant}</small></div><span>×{cart[item.id]}</span><strong>{money(item.price * cart[item.id])}</strong></div>)}<div className="review-total"><span>Food total <small> · delivery fee added when confirmed</small></span><b>{money(subtotal)}</b></div></div>
    </div><aside className="queue-aside"><div className="aside-tip"><span className="tip-emoji">💌</span><span className="section-kicker">GOOD THINGS TRAVEL TOGETHER</span><h3>Know a hungry neighbour?</h3><p>Invite your hostel mates to lower your delivery fee. Every student makes a difference.</p><button className="button button-outline" onClick={onOpenDemo}>Show demo controls <ArrowRight size={15} /></button></div><div className="aside-slot"><Clock3 size={17} /><div><b>Night Slot</b><small>Tonight · 7:00–8:00 PM</small></div><span>LIVE</span></div></aside></div>}
  </main>
}

function QueueProgress({ queueCount }) {
  const percent = Math.min(100, (queueCount / 10) * 100)
  const needed = Math.max(0, 10 - queueCount)
  return <section className={`queue-progress-card ${queueCount >= 10 ? 'queue-full' : ''}`}>
    <div className="progress-top"><div><span className="section-kicker">{queueCount >= 10 ? 'GROUP MINIMUM REACHED' : 'YOUR CAMPUS IS JOINING IN'}</span><h2>{queueCount} <span>of 10 students</span> joined!</h2><p>{queueCount >= 10 ? 'The minimum group is here. Your slot is on!' : `Only ${needed} more ${needed === 1 ? 'student' : 'students'} needed to activate delivery!`}</p></div><div className="people-stack">{Array.from({ length: Math.min(4, queueCount) }, (_, i) => <span key={i} style={{ zIndex: 5 - i, transform: `translateX(-${i * 8}px)` }}>{['A', 'R', 'M', 'S'][i]}</span>)}{queueCount > 4 && <b>+{queueCount - 4}</b>}</div></div>
    <div className="progress-track"><div className="progress-fill" style={{ width: `${percent}%` }}><span className="progress-glow" /></div><span className="progress-marker" style={{ left: '100%' }}><i>10</i></span></div>
    <div className="progress-ends"><span>Just getting started</span><span><Zap size={13} /> Delivery activates at 10</span></div>
  </section>
}

function FeeMeter({ queueCount, compact = false }) {
  const fee = Math.max(10, 500 / queueCount)
  const studentsToMinimum = Math.max(0, Math.ceil(500 / 10) - queueCount)
  const levels = [
    { count: 10, fee: 50 }, { count: 15, fee: 33.33 }, { count: 20, fee: 25 },
    { count: 30, fee: 16.67 }, { count: 40, fee: 12.5 }, { count: 50, fee: 10 }, { count: 100, fee: 10 },
  ]
  const progress = Math.min(100, ((queueCount - 1) / 49) * 100)
  return <section className={`fee-card ${compact ? 'fee-card-compact' : ''}`}>
    <div className="fee-card-heading"><div><span className="section-kicker">THE MORE, THE MERRIER</span><h2>More students <span>=</span> lower fee!</h2></div><span className="fee-sparkle"><Sparkles size={18} /></span></div>
    <div className="fee-meter-main"><div className="fee-big"><small>EST. DELIVERY FEE / STUDENT</small><div>{money(fee)}<span>/ person</span></div><p><span className="fee-trend">↘</span> Split from a ₹500 city trip</p></div><div className="fee-people"><span className="fee-people-icon"><Users size={17} /></span><b>{queueCount}</b><small>students<br />in the pool</small></div></div>
    <div className="fee-scale"><div className="fee-scale-labels"><span>₹{money(fee).replace('₹', '')} now</span><span>₹10 minimum</span></div><div className="fee-scale-track"><div style={{ width: `${Math.max(4, progress)}%` }} /></div><div className="fee-scale-foot"><span>Trip cost ÷ students</span><span>Floor protected at ₹10</span></div></div>
    <div className="fee-milestones">{levels.map((level) => <div key={level.count} className={`milestone ${queueCount >= level.count ? 'milestone-reached' : ''}`}><b>{level.count}</b><span>{money(level.fee)}</span></div>)}</div>
    <div className="fee-invite"><span>✦</span>{studentsToMinimum > 0 ? <p><b>{studentsToMinimum} more {studentsToMinimum === 1 ? 'student' : 'students'}</b> to unlock the lowest ₹10 fee.</p> : <p><b>You've reached the ₹10 minimum!</b> Fee won't go any lower.</p>}</div>
    <div className="fee-footnote"><Users size={14} /> Invite your hostel mates to lower your delivery fee!</div>
  </section>
}

function ActivatedScreen({ cart, queueCount, secondsLeft, onConfirm, onCancel, onOpenDemo, onBrowse }) {
  const selected = menuItems.filter((item) => cart[item.id] > 0)
  const subtotal = menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  const deliveryFee = Math.max(10, 500 / queueCount)
  const total = subtotal + deliveryFee
  const min = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const sec = String(secondsLeft % 60).padStart(2, '0')
  return <main className="page activated-page">
    <div className="activation-banner"><div className="activation-check"><Check size={23} /></div><div><span className="section-kicker">GOOD NEWS, CAMPUS!</span><h1>Your Campus Pool slot is ON!</h1><p>Minimum group reached. Confirm your order!</p></div><button className="activation-demo" onClick={onOpenDemo}><span className="live-dot" /> SIMULATING LIVE</button></div>
    <div className="activation-columns"><div className="activation-left">
      <section className="confirm-card"><div className="confirm-top"><div><span className="section-kicker">YOUR 15-MINUTE WINDOW</span><h2>Make it official.</h2></div><div className="countdown-badge"><Clock3 size={16} /><b>{min}:{sec}</b><small>to confirm</small></div></div>
        <div className="confirm-slot"><span className="slot-mini-icon"><MoonIcon /></span><div><small>YOUR DELIVERY SLOT</small><b>Tonight · 7:00–8:00 PM</b></div><span className="live-pill">ON</span></div>
        <div className="confirm-line"><span>Campus group</span><b><Users size={15} /> {queueCount} students</b></div>
        <div className="confirm-dishes"><div className="confirm-subheading"><b>Your delicious picks</b><span>{selected.reduce((sum, item) => sum + cart[item.id], 0)} items</span></div>{selected.map((item) => <div className="confirm-dish" key={item.id}><img src={item.image} alt="" /><div><b>{item.name}</b><small>{item.restaurant} · Qty {cart[item.id]}</small></div><strong>{money(item.price * cart[item.id])}</strong></div>)}</div>
        <div className="bill"><div><span>Food total</span><b>{money(subtotal)}</b></div><div><span>Shared city trip <small>({queueCount} students)</small></span><b>{money(deliveryFee)}</b></div><div className="bill-total"><span>Total to pay</span><b>{money(total)}</b></div></div>
        <div className="local-pay-note"><ShieldCheck size={16} /><span>Demo checkout only — no real payment will be taken.</span></div>
        <button className="button button-orange button-full confirm-pay" onClick={() => onConfirm({ subtotal, deliveryFee, total })}>Confirm & Pay <span>{money(total)}</span><ArrowRight size={16} /></button>
        <button className="cancel-order-button" onClick={onCancel}>Cancel order</button>
      </section>
      <div className="waitlist-note"><span className="waitlist-icon"><Users size={17} /></span><div><b>Unconfirmed orders may be replaced</b><p>Students on the waitlist can take the spot if you don't confirm within 15 minutes.</p></div></div>
    </div><aside className="activation-right"><FeeMeter queueCount={queueCount} /><button className="browse-more-link" onClick={onBrowse}><ArrowLeft size={14} /> Add something else to your order</button></aside></div>
  </main>
}

function TrackingScreen({ order, trackingStep, onOpenDemo, onPickup }) {
  const stage = trackingStages[trackingStep]
  const restaurants = [...new Set(order.items.map((item) => item.restaurant))]
  return <main className="page tracking-page">
    <div className="tracking-header"><div><span className="section-kicker">ORDER #{order.id}</span><h1>Good things are on the way.</h1><p>Your food is making its way from the city to campus.</p></div><span className="tracking-status"><i /> {stage}</span></div>
    <div className="tracking-layout"><section className="tracking-card">
      <div className="tracking-route"><div className="route-point city"><span>🏙️</span></div><div className="route-path"><div className="route-progress" style={{ height: `${Math.max(8, trackingStep / (trackingStages.length - 1) * 100)}%` }} /><span className="route-vehicle" style={{ top: `${Math.max(4, trackingStep / (trackingStages.length - 1) * 100)}%` }}><Truck size={17} /></span></div><div className={`route-point campus ${trackingStep === 6 ? 'route-arrived' : ''}`}><span>🎓</span></div><div className="route-labels"><div><b>City restaurants</b><small>Orders from {restaurants.length} {restaurants.length === 1 ? 'restaurant' : 'restaurants'}</small></div><div><b>Hostel Gate</b><small>Campus collection point</small></div></div></div>
      <div className="eta-banner"><span className="eta-icon"><Clock3 size={17} /></span><div><small>ESTIMATED ARRIVAL WINDOW</small><b>Tonight, 7:40 – 8:00 PM</b></div><span className="eta-slot">NIGHT SLOT</span></div>
      <div className="timeline"><span className="section-kicker">YOUR ORDER'S JOURNEY</span>{trackingStages.map((label, index) => <div key={label} className={`timeline-item ${index < trackingStep ? 'is-done' : ''} ${index === trackingStep ? 'is-current' : ''}`}><div className="timeline-icon">{index < trackingStep ? <Check size={13} /> : <span>{index + 1}</span>}</div><div className="timeline-copy"><b>{label}</b>{index === trackingStep && <small>{index === 6 ? 'Head to the Hostel Gate to collect your meal.' : 'We’ll keep you posted as things move along.'}</small>}</div>{index === trackingStep && <span className="timeline-now">NOW</span>}</div>)}</div>
      {trackingStep === 6 && <button className="button button-orange button-full pickup-cta" onClick={onPickup}>Collect your order <ArrowRight size={16} /></button>}
      <div className="tracking-disclaimer"><Info size={14} /> This is a simulated status update, not live GPS tracking.</div>
    </section><aside className="tracking-aside">
      <div className="order-details-card"><div className="card-title"><div><span className="section-kicker">ORDER DETAILS</span><h3>All the good stuff</h3></div><PackageCheck size={20} /></div><div className="detail-row"><span>Order number</span><b>#{order.id}</b></div><div className="detail-row"><span>Delivery slot</span><b>Night · 7:00–8:00 PM</b></div><div className="detail-row"><span>Pickup location</span><b><MapPin size={14} /> Hostel Gate</b></div><div className="detail-row"><span>Restaurants</span><b>{restaurants.join(', ')}</b></div><div className="detail-row"><span>Paid (demo)</span><b className="paid-label">{money(order.total)}</b></div></div>
      <div className="tracking-food-card"><span className="section-kicker">IN YOUR POOL</span>{order.items.map((item) => <div className="tracking-food-item" key={item.id}><img src={item.image} alt="" /><div><b>{item.name}</b><small>Qty {item.qty} · {item.restaurant}</small></div></div>)}</div>
      <button className="demo-next-card" onClick={onOpenDemo}><span className="next-card-icon"><Zap size={18} /></span><span><b>Present the next step</b><small>Advance the simulated order journey</small></span><ArrowRight size={16} /></button>
    </aside></div>
  </main>
}

function PickupScreen({ order, otp, otpEntry, setOtp, onVerify, otpError, verified }) {
  return <main className="page pickup-page">
    <div className="pickup-celebration"><div className="confetti confetti-a">✦</div><div className="confetti confetti-b">✳</div><div className="pickup-icon"><PackageCheck size={34} /></div><span className="section-kicker">THE BEST PART IS HERE</span><h1>{verified ? 'Pickup verified!' : 'Your food is ready!'}</h1><p>{verified ? 'Enjoy your meal!' : 'Your campus craving has made it all the way.'}</p></div>
    {!verified ? <section className="pickup-ticket">
      <div className="ticket-top"><div><span className="section-kicker">CAMPUS COLLECTION POINT</span><h2><MapPin size={18} /> Hostel Gate</h2><p>Look for the Campus Pool pickup table.</p></div><span className="pickup-ready"><i /> READY</span></div>
      <div className="ticket-dash" />
      <div className="ticket-order"><div><small>ORDER ID</small><b>#{order.id}</b></div><div><small>COLLECTION SLOT</small><b>Tonight · 7–8 PM</b></div></div>
      <div className="otp-area"><span className="section-kicker">YOUR PICKUP OTP</span><div className="otp-code" aria-label={`Demo OTP ${otp}`}>{otp.split('').map((digit, i) => <span key={i}>{digit}</span>)}</div><p>Show this code at the pickup point. It's demo-only, just like this whole lovely prototype.</p></div>
      <form className="otp-form" onSubmit={(e) => { e.preventDefault(); onVerify() }}><label htmlFor="otp-input">Enter the 4-digit OTP to confirm pickup</label><div className="otp-input-row"><input id="otp-input" value={otpEntry} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="0000" inputMode="numeric" maxLength="4" /><button className="button button-orange" type="submit">Verify OTP <ArrowRight size={15} /></button></div>{otpError && <p className="otp-error">{otpError}</p>}</form>
      <p className="otp-hint"><Info size={14} /> For this demo, enter the OTP shown above.</p>
    </section> : <section className="verified-card"><div className="verified-check"><Check size={25} /></div><h2>All yours, Aarav.</h2><p>Pickup confirmed at Hostel Gate. Thanks for pooling in!</p><div className="verified-order"><span>Order #{order.id}</span><span>{order.items.reduce((sum, item) => sum + item.qty, 0)} delicious items</span></div></section>}
  </main>
}

function ExpiredScreen({ queueCount, onMenu, onReset }) {
  return <main className="page cancelled-page"><div className="cancelled-card"><span className="cancelled-icon"><Users size={25} /></span><span className="section-kicker">NIGHT SLOT · 7:00–8:00 PM</span><h1>Your spot went to the waitlist</h1><p>The 15-minute confirmation window ended, so a student on the waitlist took your place. The group of {queueCount} can still go ahead.</p><div className="no-charge-box"><ShieldCheck size={19} /><div><b>No payment was charged</b><small>Your order wasn't confirmed; no money was collected.</small></div></div><button className="button button-orange button-full" onClick={onMenu}>Back to the menu <ArrowRight size={16} /></button><button className="cancel-reset" onClick={onReset}>Start the demo over</button></div></main>
}

function CancelledScreen({ onMenu, onReset }) {
  return <main className="page cancelled-page"><div className="cancelled-card"><span className="cancelled-icon"><Clock3 size={25} /></span><span className="section-kicker">NIGHT SLOT · 7:00–8:00 PM</span><h1>Slot cancelled</h1><p>We didn’t reach the minimum group size of 10 students before the cutoff. We’ll save you a seat for next time.</p><div className="no-charge-box"><ShieldCheck size={19} /><div><b>No payment was charged</b><small>Your order was never confirmed, so your money stayed put.</small></div></div><button className="button button-orange button-full" onClick={onMenu}>Explore the menu <ArrowRight size={16} /></button><button className="cancel-reset" onClick={onReset}>Start the demo over</button></div></main>
}

function OrdersScreen({ order, orderStatus, onOpenOrder, onExplore }) {
  return <main className="page secondary-page">
    <div className="secondary-heading"><span className="section-kicker">YOUR CAMPUS CRAVINGS</span><h1>My Orders</h1><p>All your Campus Pool updates, in one place.</p></div>
    {order ? <button className="order-history-card" onClick={onOpenOrder}><div className="history-image-stack">{order.items.slice(0, 3).map((item) => <img src={item.image} alt="" key={item.id} />)}</div><div className="history-main"><span className="history-status"><i />{orderStatus}</span><b>Campus Pool · Night Slot</b><small>Order #{order.id} · Tonight, 7:00–8:00 PM</small><span className="history-items">{order.items.map((item) => `${item.qty}× ${item.name}`).join(' · ')}</span></div><div className="history-right"><b>{money(order.total)}</b><ChevronRight size={18} /></div></button> : <div className="empty-orders"><span className="empty-orders-icon"><ShoppingBag size={26} /></span><h2>No orders just yet</h2><p>Your Campus Pool journey starts with a craving.</p><button className="button button-orange" onClick={onExplore}>Explore Campus Pool <ArrowRight size={16} /></button></div>}
    <section className="orders-info"><div className="orders-info-icon"><Heart size={17} /></div><div><b>Made for your campus</b><p>Pool with your hostel mates and make city food a little closer.</p></div></section>
  </main>
}

function ProfileScreen({ onReset, onExplore, analytics }) {
  return <main className="page secondary-page profile-page">
    <div className="secondary-heading"><span className="section-kicker">YOUR CAMPUS, YOUR CRAVINGS</span><h1>Profile</h1><p>A little home base for your Campus Pool demo.</p></div>
    <section className="profile-card"><span className="profile-avatar-large">A</span><div><span className="section-kicker">CAMPUS POOL EXPLORER</span><h2>Aarav Mehta</h2><p><GraduationCap size={15} /> Your Campus · Hostel Zone</p></div><span className="demo-profile-pill"><span className="live-dot" /> DEMO PROFILE</span></section>
    <div className="profile-options"><button onClick={onExplore}><span><Utensils size={18} /></span><div><b>Explore Campus Pool</b><small>See tonight's city menu</small></div><ChevronRight size={18} /></button><button onClick={onReset}><span><Zap size={18} /></span><div><b>Reset demo experience</b><small>Start fresh from the home screen</small></div><ChevronRight size={18} /></button></div>
    <section className="analytics-card"><div><span className="section-kicker">LOCAL DEMO INSIGHTS</span><h3>Your Campus Pool pulse</h3></div><div className="analytics-grid"><span><b>{analytics.queueJoins}</b><small>Queue joins</small></span><span><b>{analytics.confirmations}</b><small>Confirmations</small></span><span><b>{analytics.pickups}</b><small>Pickups</small></span></div></section>
    <div className="profile-about"><Sparkles size={18} /><div><b>Swiggy Campus Pool</b><p>A proposed way to bring city food closer to campuses — together.</p></div></div>
  </main>
}

function NotificationToast({ show, onClose }) {
  if (!show) return null
  return <div className="toast"><span className="toast-icon"><Bell size={16} /></span><div><b>You're all caught up!</b><small>Campus Pool updates will show up here.</small></div><button onClick={onClose}><X size={15} /></button></div>
}

function IntroOverlay({ onClose }) {
  return <div className="intro-overlay" role="dialog" aria-label="Campus Pool introduction">
    <div className="intro-card">
      <div className="intro-logo"><Logo /></div>
      <span className="intro-kicker">A HACKATHON PRESENTATION PROTOTYPE</span>
      <h1>City food. <span>Campus together.</span></h1>
      <p>Meet Campus Pool — one shared trip, one lower delivery fee.</p>
      <button className="button button-orange" onClick={onClose}>Start the demo <ArrowRight size={16} /></button>
    </div>
  </div>
}

function CelebrationConfetti() {
  const pieces = Array.from({ length: 18 }, (_, index) => index)
  return <div className="celebration-confetti" aria-hidden="true">{pieces.map((piece) => <i key={piece} style={{ '--x': `${8 + (piece * 5.1) % 92}%`, '--delay': `${(piece % 6) * 0.08}s`, '--rotation': `${piece * 37}deg` }} />)}</div>
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [showIntro, setShowIntro] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [analytics, setAnalytics] = useState({ queueJoins: 0, confirmations: 0, pickups: 0 })
  const [cart, setCart] = useState({})
  const [queueCount, setQueueCount] = useState(7)
  const [joined, setJoined] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(900)
  const [order, setOrder] = useState(null)
  const [trackingStep, setTrackingStep] = useState(0)
  const [otp, setOtp] = useState('4826')
  const [otpEntry, setOtpEntry] = useState('')
  const [otpError, setOtpError] = useState('')
  const [verified, setVerified] = useState(false)
  const [toast, setToast] = useState(false)
  const [filterSearch, setFilterSearch] = useState('')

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
    }
  }, [screen, secondsLeft])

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

  const navigate = (target) => {
    if (target === 'pool') {
      if (screen === 'queue' || screen === 'activated' || screen === 'tracking' || screen === 'pickup' || screen === 'verified') return setScreen(screen)
      return setScreen('menu')
    }
    if (target === 'home' || target === 'orders' || target === 'profile') setScreen(target)
  }
  const explore = (search = '') => { setFilterSearch(typeof search === 'string' ? search : ''); setScreen('menu') }
  const changeQty = (id, qty) => setCart((current) => ({ ...current, [id]: Math.max(0, qty) }))
  const joinQueue = () => { setJoined(true); setAnalytics((value) => ({ ...value, queueJoins: value.queueJoins + 1 })); playTone(520); setScreen(queueCount >= 10 ? 'activated' : 'queue') }
  const addStudents = (amount) => {
    const next = Math.min(100, queueCount + amount)
    setQueueCount(next)
    if (joined && queueCount < 10 && next >= 10) { playTone(760); setScreen('activated') }
  }
  const confirmOrder = ({ subtotal, deliveryFee, total }) => {
    const selected = menuItems.filter((item) => cart[item.id] > 0).map((item) => ({ ...item, qty: cart[item.id] }))
    const id = String(Math.floor(100000 + Math.random() * 900000))
    setOrder({ id, items: selected, subtotal, deliveryFee: feePerStudent, total: subtotal + feePerStudent, students: queueCount, status: 'Order confirmed' })
    setAnalytics((value) => ({ ...value, confirmations: value.confirmations + 1 }))
    playTone(720)
    setTrackingStep(0)
    setScreen('tracking')
  }
  const cancelOrder = () => { setOrder(null); setJoined(false); setScreen('menu') }
  const advanceTracking = () => {
    setTrackingStep((current) => {
      const next = Math.min(trackingStages.length - 1, current + 1)
      if (next === trackingStages.length - 1) setTimeout(() => setScreen('pickup'), 900)
      return next
    })
  }
  const verifyOtp = () => {
    if (otpEntry === otp) { setOtpError(''); setVerified(true); setAnalytics((value) => ({ ...value, pickups: value.pickups + 1 })); playTone(880); setScreen('verified'); if (order) setOrder({ ...order, status: 'Pickup complete' }) }
    else setOtpError('That code doesn’t match. Please check the demo OTP above and try again.')
  }
  const resetDemo = () => {
    setScreen('home'); setCart({}); setQueueCount(7); setJoined(false); setSecondsLeft(900)
    setOrder(null); setTrackingStep(0); setOtp('4826'); setOtpEntry(''); setOtpError(''); setVerified(false); setDemoOpen(false)
    setAnalytics({ queueJoins: 0, confirmations: 0, pickups: 0 })
  }
  const currentNav = screen === 'home' ? 'home' : ['menu', 'queue', 'activated', 'cancelled', 'expired'].includes(screen) ? 'pool' : ['tracking', 'pickup', 'verified'].includes(screen) ? 'orders' : screen
  const orderStatus = order ? (screen === 'verified' ? 'Pickup complete' : trackingStages[trackingStep]) : ''

  return <div className="app-shell">
    {showIntro && <IntroOverlay onClose={() => setShowIntro(false)} />}
    {(screen === 'activated' || verified) && <CelebrationConfetti />}
    <Header onHome={() => navigate('home')} onPool={() => navigate('pool')} onOrders={() => navigate('orders')} onNotify={() => setToast(true)} onProfile={() => navigate('profile')} active={currentNav} />
    {screen === 'home' && <HomeScreen onExplore={explore} onNavigate={navigate} />}
    {screen === 'menu' && <MenuScreen cart={cart} onChangeQty={changeQty} onJoin={joinQueue} onHome={() => navigate('home')} initialQuery={filterSearch} />}
    {screen === 'queue' && <QueueScreen cart={cart} queueCount={queueCount} joined={joined} onJoin={joinQueue} onOpenDemo={() => setDemoOpen(true)} />}
    {screen === 'activated' && <ActivatedScreen cart={cart} queueCount={queueCount} secondsLeft={secondsLeft} onConfirm={confirmOrder} onCancel={cancelOrder} onOpenDemo={() => setDemoOpen(true)} onBrowse={() => setScreen('menu')} />}
    {screen === 'tracking' && order && <TrackingScreen order={order} trackingStep={trackingStep} onOpenDemo={() => setDemoOpen(true)} onPickup={() => setScreen('pickup')} />}
    {(screen === 'pickup' || screen === 'verified') && order && <PickupScreen order={order} otp={otp} otpEntry={otpEntry} setOtp={setOtpEntry} onVerify={verifyOtp} otpError={otpError} verified={verified} />}
    {screen === 'cancelled' && <CancelledScreen onMenu={() => explore()} onReset={resetDemo} />}
    {screen === 'expired' && <ExpiredScreen queueCount={queueCount} onMenu={() => explore()} onReset={resetDemo} />}
    {screen === 'orders' && <OrdersScreen order={order} orderStatus={orderStatus} onOpenOrder={() => setScreen(verified ? 'verified' : trackingStep === 6 ? 'pickup' : 'tracking')} onExplore={() => explore()} />}
    {screen === 'profile' && <ProfileScreen onReset={resetDemo} onExplore={() => explore()} analytics={analytics} />}
    <footer className="site-footer"><span>© Swiggy Campus Pool · A concept prototype</span><span>Made for hungry campuses <span className="footer-heart">♥</span></span></footer>
    <BottomNav active={currentNav} onNavigate={navigate} />
    <DemoPanel open={demoOpen} onToggle={() => setDemoOpen(!demoOpen)} onAdd={addStudents} onReset={resetDemo} onCutoff={() => { setJoined(false); setScreen('cancelled') }} onExpire={() => { setSecondsLeft(0); setScreen('expired'); setJoined(false) }} onAdvance={advanceTracking} canAdvance={screen === 'tracking' && trackingStep < trackingStages.length - 1} canCutoff={screen === 'queue'} isActive={activeDemo} soundEnabled={soundEnabled} onToggleSound={() => setSoundEnabled((value) => !value)} />
    <NotificationToast show={toast} onClose={() => setToast(false)} />
  </div>
}
