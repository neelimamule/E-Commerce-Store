import { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, X
} from 'lucide-react';

const products = [
  { id: 1, name: 'Arc desk lamp', category: 'Home', price: 6490, oldPrice: 7990, badge: 'BESTSELLER', color: 'Matte charcoal', image: 'photo-1507473885765-e6ed057f782c', tone: 'cream' },
  { id: 2, name: 'Market carry bag', category: 'Carry', price: 3290, color: 'Natural kraft', image: 'photo-1544816155-12df9643f363', tone: 'sage' },
  { id: 3, name: 'Form smart watch', category: 'Wear', price: 8990, oldPrice: 10990, badge: 'NEW', color: 'Silver / white', image: 'photo-1523275335684-37898b6baf30', tone: 'sand' },
  { id: 4, name: 'Sunday ceramic vases', category: 'Home', price: 4490, color: 'Pair · chalk', image: 'photo-1490312278390-ab64016e0aa9', tone: 'peach' },
  { id: 5, name: 'Studio headphones', category: 'Objects', price: 7290, color: 'Matte black', image: 'photo-1505740420928-5e560c06d30e', tone: 'lavender' },
  { id: 6, name: 'Motion running shoes', category: 'Wear', price: 5890, oldPrice: 6990, color: 'Graphite', image: 'photo-1491553895911-0055eca6402d', tone: 'pink' },
  { id: 7, name: 'Classic digital camera', category: 'Objects', price: 11490, badge: 'LOW STOCK', color: 'Matte black', image: 'photo-1516035069371-29a1b244cc32', tone: 'blue' },
  { id: 8, name: 'Woven shoulder bag', category: 'Carry', price: 2790, color: 'Warm tan', image: 'photo-1590874103328-eac38a683ce7', tone: 'tan' },
  { id: 9, name: 'Oak studio stool', category: 'Home', price: 3990, badge: 'NEW', color: 'Natural wood', image: 'photo-1503602642458-232111445657', tone: 'sand' },
  { id: 10, name: 'Oval sun frames', category: 'Wear', price: 2490, color: 'Gold / smoke', image: 'photo-1511499767150-a48a237f0083', tone: 'cream' },
  { id: 11, name: 'Sage ceramic vessel', category: 'Home', price: 2190, color: 'Deep sage', image: 'photo-1602143407151-7111542de6e8', tone: 'sage' },
  { id: 12, name: 'Instant film camera', category: 'Objects', price: 8490, badge: 'NEW', color: 'Silver / black', image: 'photo-1526170375885-4d8ecf77b99f', tone: 'blue' },
  { id: 13, name: 'Everyday shell chair', category: 'Home', price: 9990, color: 'Cloud white', image: 'photo-1517705008128-361805f42e86', tone: 'lavender' },
  { id: 14, name: 'Studio sketchbook', category: 'Objects', price: 990, color: 'Natural paper', image: 'photo-1523726491678-bf852e717f6a', tone: 'tan' },
  { id: 15, name: 'Heritage leather watch', category: 'Wear', price: 7490, color: 'Brown leather', image: 'photo-1524592094714-0f0654e20314', tone: 'peach' },
  { id: 16, name: 'Cove reading lamp', category: 'Home', price: 5290, color: 'Charcoal metal', image: 'photo-1494438639946-1ebd1d20bf85', tone: 'sage' },
  { id: 17, name: 'Stone glow table lamp', category: 'Home', price: 5790, badge: 'NEW', color: 'Warm stone', image: 'pexels-33460656', tone: 'sand' },
  { id: 18, name: 'Forma ceramic vessels', category: 'Home', price: 3290, badge: 'NEW', color: 'Soft ivory', image: 'pexels-6070129', tone: 'cream' },
  { id: 19, name: 'Meadow draped saree', category: 'Wear', style: 'Traditional', price: 7490, badge: 'NEW', color: 'Rose / cream', image: 'pexels-14664844', tone: 'peach', position: 'center 30%' },
  { id: 20, name: 'Anaya kurta & dupatta', category: 'Wear', style: 'Traditional', price: 6290, color: 'Ivory / red', image: 'pexels-20788501', tone: 'cream', position: 'center 25%' },
  { id: 21, name: 'Heritage Nehru kurta', category: 'Wear', style: 'Traditional', price: 5690, color: 'Ivory / forest', image: 'pexels-13222257', tone: 'sage', position: 'center 25%' },
  { id: 22, name: 'Celebration sherwani', category: 'Wear', style: 'Traditional', price: 12990, badge: 'NEW', color: 'Champagne', image: 'pexels-17405200', tone: 'sand', position: 'center 25%' },
  { id: 23, name: 'Onyx relaxed tee', category: 'Wear', style: 'Tees', price: 1290, color: 'Black', image: 'pexels-18794659', tone: 'blue', position: 'center 25%' },
  { id: 24, name: 'Cloud cotton tee', category: 'Wear', style: 'Tees', price: 1190, color: 'White', image: 'pexels-9558713', tone: 'cream', position: 'center' },
  { id: 25, name: 'Light wash denim jeans', category: 'Wear', style: 'Denim', price: 2990, color: 'Light blue', image: 'pexels-17428639', tone: 'blue', position: 'center 35%' },
  { id: 26, name: 'Classic straight jeans', category: 'Wear', style: 'Denim', price: 3490, color: 'Dark blue', image: 'pexels-914472', tone: 'blue', position: 'center 65%' },
  { id: 27, name: 'Ivory gold handbag', category: 'Carry', price: 4590, badge: 'NEW', color: 'White / gold', image: 'pexels-4015638', tone: 'cream' },
  { id: 28, name: 'Noir leather handbag', category: 'Carry', price: 4990, badge: 'NEW', color: 'Black', image: 'pexels-38925556', tone: 'sand' },
];

const categories = ['Everything', 'Home', 'Wear', 'Carry', 'Objects'];
const imageUrl = (photo) => `${import.meta.env.BASE_URL}images/${photo}.jpg`;
const collections = [
  { title: 'Living spaces', caption: 'Furniture & home accents', category: 'Home', image: 'photo-1487530811176-3780de880c2d' },
  { title: 'On the move', caption: 'Bags for everyday plans', category: 'Carry', image: 'photo-1590874103328-eac38a683ce7' },
  { title: 'The creative desk', caption: 'Objects for your workspace', category: 'Objects', image: 'photo-1497366811353-6870744d04b2' },
];
const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

function App() {
  const [category, setCategory] = useState('Everything');
  const [wearStyle, setWearStyle] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Featured');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'Everything' || product.category === category;
      const term = query.trim().toLowerCase();
      const matchesStyle = category !== 'Wear' || wearStyle === 'All' || product.style === wearStyle;
      return matchesCategory && matchesStyle && (!term || `${product.name} ${product.category} ${product.color} ${product.style || ''}`.toLowerCase().includes(term));
    });
    if (sort === 'Price: low to high') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'Name: A to Z') filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [category, wearStyle, query, sort]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function announce(message) {
    setToast(message);
    window.clearTimeout(announce.timer);
    announce.timer = window.setTimeout(() => setToast(''), 2200);
  }

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    announce(`${product.name} added to your bag`);
  }

  function changeQuantity(id, change) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function scrollToShop() {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  }

  function shopCollection(nextCategory) {
    setCategory(nextCategory);
    setWearStyle('All');
    setQuery('');
    scrollToShop();
  }

  return (
    <div className="storefront">
      <div className="announcement"><span>GOOD THINGS, DELIVERED FREE</span><span className="announcement-divider">✳</span><span>FREE SHIPPING OVER ₹4,000</span><a href="#shop">SHOP THE EDIT <ArrowUpRight size={12} /></a></div>

      <header className="site-header">
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
        <a className="wordmark" href="#top" aria-label="Morrow home"><span className="wordmark-dot">m</span>orrow<span className="wordmark-period">.</span></a>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
          <button onClick={() => shopCollection('Everything')}>Shop all</button>
          <button onClick={() => shopCollection('Home')}>Home & living</button>
          <button onClick={() => shopCollection('Wear')}>Wear</button>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our point of view</a>
        </nav>
        <div className="header-actions">
          <button className="header-action search-action" onClick={() => { scrollToShop(); document.getElementById('search-field')?.focus(); }} aria-label="Search products"><Search size={19} /></button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={19} /><span>Bag</span><b>{cartCount}</b></button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-rule" /> OBJECTS FOR A LIFE WELL LIVED</div>
            <h1>Live a little<br /><em>lighter.</em></h1>
            <p>Thoughtfully chosen pieces that make the everyday feel like something.</p>
            <button className="button button-dark" onClick={scrollToShop}>Explore the edit <ArrowRight size={16} /></button>
            <div className="hero-footnote"><span>01 — 08</span><span>SMALL BATCH. BIG FEELING.</span></div>
          </div>
          <div className="hero-visual">
            <img src={imageUrl('photo-1600210492486-724fe5c67fb0', 1500)} alt="Sunlit, calm living room with thoughtful furniture" />
            <div className="hero-image-label"><span>THE SLOW LIVING EDIT</span><span>01 / 04</span></div>
            <div className="hero-stamp"><span>GOOD<br />THINGS<br />TAKE<br /><i>time.</i></span><span className="stamp-star">✳</span></div>
          </div>
        </section>

        <section className="ticker" aria-label="Store promise"><div className="ticker-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>MADE TO BE KEPT <b>✳</b> FOUND, NOT FOLLOWED <b>✳</b> A LITTLE MORE CONSIDERED <b>✳</b></span>)}</div></section>

        <section className="collection-section" aria-labelledby="collection-title">
          <div className="collection-heading">
            <div><div className="eyebrow"><span className="eyebrow-rule" /> CURATED FOR YOU</div><h2 id="collection-title">Shop the <em>collections.</em></h2></div>
            <p>Three ways to find your next favorite.</p>
          </div>
          <div className="collection-grid">
            {collections.map((collection, index) => <button className="collection-card" key={collection.title} onClick={() => shopCollection(collection.category)}>
              <img src={imageUrl(collection.image)} alt="" loading="lazy" />
              <span className="collection-shade" />
              <span className="collection-number">0{index + 1} / 03</span>
              <span className="collection-text"><span><strong>{collection.title}</strong><small>{collection.caption}</small></span><span className="collection-arrow"><ArrowUpRight size={19} /></span></span>
            </button>)}
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-rule" /> THE GOOD STUFF</div><h2>Find your <em>everyday.</em></h2></div>
            <p>Useful things, made beautifully.<br />Keep what feels like you.</p>
          </div>

          <div className="shop-tools">
            <div className="category-tabs" role="tablist" aria-label="Filter by category">
              {categories.map((item) => <button key={item} className={category === item ? 'category-tab active' : 'category-tab'} onClick={() => { setCategory(item); setWearStyle('All'); }}>{item}</button>)}
            </div>
            <div className="shop-controls">
              <label className="search-box"><Search size={16} /><input id="search-field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find something good" /><kbd>⌘ K</kbd></label>
              <label className="sort-box"><SlidersHorizontal size={15} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option><option>Name: A to Z</option></select><ChevronDown size={14} /></label>
            </div>
          </div>

          {category === 'Wear' && <div className="wear-filters" aria-label="Filter clothing styles">
            {['All', 'Traditional', 'Tees', 'Denim'].map((style) => <button key={style} aria-pressed={wearStyle === style} className={wearStyle === style ? 'wear-filter selected' : 'wear-filter'} onClick={() => setWearStyle(style)}>{style}</button>)}
          </div>}

          <div className="result-line"><span>{visibleProducts.length} THINGS TO LOVE</span><span>DESIGNED FOR THE LONG HAUL <ArrowDown size={12} /></span></div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product, index) => <article className="product-card" key={product.id} style={{ '--delay': `${index * 55}ms` }}>
              <div className={`product-photo tone-${product.tone}`}>
                <img src={imageUrl(product.image)} alt={product.name} loading="lazy" style={product.position ? { objectPosition: product.position } : undefined} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <button className={favorites.includes(product.id) ? 'favorite-button favorited' : 'favorite-button'} aria-label={favorites.includes(product.id) ? 'Remove from favorites' : 'Add to favorites'} onClick={() => toggleFavorite(product.id)}><Heart size={17} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                <button className="quick-add" onClick={() => addToCart(product)}>Add to bag <Plus size={14} /></button>
                <button className="quick-view" onClick={() => setSelected(product)}>Quick view <ArrowUpRight size={13} /></button>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.color}</p></div><div className="product-price">{product.oldPrice && <del>{money(product.oldPrice)}</del>}<b>{money(product.price)}</b></div></div>
              <div className="product-category">{product.category.toUpperCase()}</div>
            </article>)}
          </div> : <div className="empty-search"><span>Nothing here just yet.</span><button onClick={() => { setQuery(''); setCategory('Everything'); }}>Clear your filters</button></div>}
          <button className="button button-outline all-products" onClick={() => { setCategory('Everything'); setQuery(''); }}>See everything <ArrowRight size={16} /></button>
        </section>

        <section className="feature-banner" id="story">
          <div className="feature-image"><img src={imageUrl('photo-1484101403633-562f891dc89a')} alt="A sunlit living room with a sofa and art" loading="lazy" /><span className="image-caption">A MOMENT, JUST FOR YOU — 02 / 04</span></div>
          <div className="feature-copy"><span className="feature-asterisk">✳</span><div className="eyebrow">A NOTE FROM MORROW</div><h2>Less, but<br /><em>lovelier.</em></h2><p>We believe the things around us should earn their place. So we look for the thoughtful detail, the honest material, the piece you'll reach for years from now.</p><a href="#shop" className="text-link">A little about us <ArrowUpRight size={15} /></a><span className="feature-index">02 — 04</span></div>
        </section>

        <section className="values-row">
          <div><span className="value-icon">✳</span><b>Thoughtfully found</b><p>Small makers. Good materials. No noise.</p></div>
          <div><span className="value-icon">↗</span><b>Made to stay</b><p>Quality you can feel, built to be kept.</p></div>
          <div><span className="value-icon">♡</span><b>Good from the start</b><p>Kind choices, made with care.</p></div>
        </section>

        <section className="newsletter">
          <div className="newsletter-spark">✳</div><span className="eyebrow">A LETTER, NOT A BLAST</span><h2>A little good<br /><em>in your inbox.</em></h2><p>New finds, slow notes, and 10% off your first order.</p>
          {subscribed ? <div className="subscribe-success"><Check size={18} /> You’re on the list. Look out for a little hello.</div> : <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); if (email.includes('@')) setSubscribed(true); }}><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" aria-label="Your email address" /><button type="submit" aria-label="Subscribe"><ArrowRight size={18} /></button></form>}
          <small>By subscribing, you agree to receive the occasional note from Morrow.</small>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-dot">m</span>orrow<span className="wordmark-period">.</span></a><p>Good things for ordinary days.<br />Based somewhere sunny.</p><div className="footer-social"><a href="#story">Instagram <ArrowUpRight size={13} /></a><a href="#story">Pinterest <ArrowUpRight size={13} /></a></div></div>
        <div className="footer-bottom"><span>© 2026 MORROW GOODS CO.</span><div><a href="#story">Shipping & returns</a><a href="#story">Contact</a><a href="#story">Privacy</a></div><span>MADE WITH A LITTLE HEART <b>♡</b></span></div>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" aria-label="Shopping bag">
          <div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE COLLECTION</span><h2>Your bag <span>({cartCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X /></button></div>
          {cart.length ? <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={imageUrl(item.image, 260)} alt={item.name} /><div className="cart-item-info"><h3>{item.name}</h3><p>{item.color}</p><b>{money(item.price)}</b><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button></div></div><button className="remove-item" onClick={() => setCart((current) => current.filter((row) => row.id !== item.id))}>Remove</button></div>)}</div><div className="cart-summary"><p><span>Subtotal</span><b>{money(subtotal)}</b></p><small>Shipping and taxes calculated at checkout.</small><button className="button button-dark checkout-button" onClick={() => announce('Checkout demo — thanks for shopping Morrow!')}>Continue to checkout <ArrowRight size={16} /></button><button className="continue-shopping" onClick={() => setCartOpen(false)}><ArrowLeft size={14} /> Keep looking</button></div></> : <div className="empty-cart"><div className="empty-bag-icon"><ShoppingBag size={24} /></div><h3>Your bag is taking a slow morning.</h3><p>When something feels like you, it’ll be right here.</p><button className="button button-dark" onClick={() => { setCartOpen(false); scrollToShop(); }}>Find your everyday <ArrowRight size={15} /></button></div>}
        </aside>
      </div>}

      {selected && <div className="overlay modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="quick-modal" role="dialog" aria-modal="true" aria-label={selected.name}><button className="icon-button modal-close" onClick={() => setSelected(null)} aria-label="Close quick view"><X /></button><div className={`modal-photo tone-${selected.tone}`}><img src={imageUrl(selected.image, 1000)} alt={selected.name} /></div><div className="modal-info"><span className="eyebrow">{selected.category.toUpperCase()} / MORROW SELECT</span><h2>{selected.name}</h2><p className="modal-price">{money(selected.price)} {selected.oldPrice && <del>{money(selected.oldPrice)}</del>}</p><p className="modal-desc">A considered everyday essential, made with honest materials and a little extra care. Designed to feel right at home, wherever you are.</p><div className="modal-color"><span>COLOR</span><b>{selected.color}</b><i /></div><button className="button button-dark modal-add" onClick={() => { addToCart(selected); setSelected(null); }}>Add to bag <span>{money(selected.price)}</span><Plus size={16} /></button><p className="modal-shipping">Free shipping over ₹4,000 · Easy 14-day returns</p></div></section></div>}

      {toast && <div className="toast"><Check size={16} /> {toast}</div>}
    </div>
  );
}

export default App;
