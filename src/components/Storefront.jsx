"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  Award,
  BadgeCheck,
  BatteryCharging,
  BatteryFull,
  BatteryMedium,
  Bell,
  Bluetooth,
  Box,
  Cable,
  Camera,
  Car,
  CarFront,
  Cctv,
  ChartNoAxesCombined,
  Check,
  CheckCircle2,
  ChevronRight,
  ChevronsUpDown,
  CloudSun,
  Cpu,
  CreditCard,
  DollarSign,
  Download,
  Facebook,
  Fan,
  Filter,
  Gift,
  Globe2,
  Headphones,
  Heart,
  Home,
  Instagram,
  LampDesk,
  LayoutDashboard,
  LayoutGrid,
  Lightbulb,
  Link as LinkIcon,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic2,
  Minus,
  MoreHorizontal,
  Package,
  PackageCheck,
  PackageSearch,
  PanelTop,
  PenTool,
  Phone,
  PhoneCall,
  Plug,
  PlugZap,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Speaker,
  Star,
  Store,
  Tag,
  ThermometerSun,
  Trash2,
  TrendingUp,
  Truck,
  Tv,
  Unplug,
  UserRound,
  Users,
  Watch,
  Wind,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { categories, featuredProducts, formatPrice, getCategory, products } from "../data/products";

const Icons = {
  Aperture, ArrowLeft, ArrowRight, ArrowUpRight, AudioWaveform, Award, BadgeCheck,
  BatteryCharging, BatteryFull, BatteryMedium, Bell, Bluetooth, Box, Cable, Camera,
  Car, CarFront, Cctv, ChartNoAxesCombined, Check, CheckCircle2, ChevronRight,
  ChevronsUpDown, CloudSun, Cpu, CreditCard, DollarSign, Download, Facebook, Fan,
  Filter, Gift, Globe2, Headphones, Heart, Home, Instagram, LampDesk, LayoutDashboard,
  LayoutGrid, Lightbulb, Link: LinkIcon, LockKeyhole, LogOut, Mail, MapPin, Menu,
  MessageCircle, Mic2, Minus, MoreHorizontal, Package, PackageCheck, PackageSearch,
  PanelTop, PenTool, Phone, PhoneCall, Plug, PlugZap, Plus, RotateCcw, Search, SearchX,
  Settings, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Smartphone,
  Sparkles, Speaker, Star, Store, Tag, ThermometerSun, Trash2, TrendingUp, Truck, Tv,
  Unplug, UserRound, Users, Watch, Wind, X, Youtube, Zap,
};

function Link({ to, href, ...props }) {
  return <NextLink href={href || to} {...props} />;
}

function NavLink({ to, end = false, className = "", ...props }) {
  const pathname = usePathname();
  const active = end ? pathname === to : pathname.startsWith(to);
  return <Link to={to} className={`${className} ${active ? "active" : ""}`.trim()} {...props} />;
}

const orderRows = [
  { id: "#AIO-1048", customer: "Olivia Martin", total: 126.97, status: "Delivered", date: "Jun 12, 2026" },
  { id: "#AIO-1047", customer: "Noah Wilson", total: 79.99, status: "Shipped", date: "Jun 12, 2026" },
  { id: "#AIO-1046", customer: "Emma Davis", total: 148.96, status: "Processing", date: "Jun 11, 2026" },
  { id: "#AIO-1045", customer: "Liam Anderson", total: 54.99, status: "Delivered", date: "Jun 10, 2026" },
  { id: "#AIO-1044", customer: "Sophia Brown", total: 97.98, status: "Processing", date: "Jun 10, 2026" },
];

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch {
      setValue(initialValue);
    }
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (ready) localStorage.setItem(key, JSON.stringify(value));
  }, [key, ready, value]);

  return [value, setValue];
}

function Icon({ name, ...props }) {
  const Component = Icons[name] || Icons.Package;
  return <Component {...props} />;
}

function ProductVisual({ product, compact = false, eager = false }) {
  const catalogProduct = products.find((item) => item.id === product.id);
  const image = product.image || catalogProduct?.image;

  return (
    <div
      className={`product-visual ${compact ? "compact" : ""}`}
      style={{ "--product-color": product.color, "--product-soft": product.softColor }}
    >
      <Image
        src={image}
        alt={product.name}
        fill
        sizes={compact ? "(max-width: 560px) 100vw, 280px" : "(max-width: 800px) 100vw, 560px"}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}

function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), [pathname]);
  return null;
}

function Header({ cartCount, favoriteCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  const submitSearch = (event) => {
    event.preventDefault();
    if (search.trim()) router.push(`/shop?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <>
      <div className="announcement">
        <div className="container announcement-inner">
          <span><Icons.Truck size={15} /> Free shipping on orders over $75</span>
          <span className="announcement-links">
            <Link to="/support">Help Center</Link>
            <Link to="/account">Track Order</Link>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-main">
          <Link className="brand" to="/">
            <span className="brand-mark"><Icons.Zap size={25} fill="currentColor" /></span>
            <span className="brand-copy">
              <strong>ALL IN ONE</strong>
              <small>Electronic Store</small>
            </span>
          </Link>

          <form className="search-bar" onSubmit={submitSearch}>
            <Icons.Search size={19} />
            <input
              aria-label="Search products"
              placeholder="Search phones, accessories & electronics..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <div className="header-actions">
            <Link className="header-action hide-small" to="/account">
              <Icons.UserRound size={22} />
              <span><small>Hello, sign in</small><strong>My Account</strong></span>
            </Link>
            <Link className="icon-action hide-small" to="/account">
              <Icons.Heart size={22} />
              {favoriteCount > 0 && <b>{favoriteCount}</b>}
            </Link>
            <Link className="icon-action" to="/cart">
              <Icons.ShoppingBag size={22} />
              {cartCount > 0 && <b>{cartCount}</b>}
            </Link>
            <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu">
              {menuOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>
        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <div className="container nav-inner">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/shop">Shop All</NavLink>
            {categories.map((category) => (
              <NavLink key={category.id} to={`/category/${category.id}`}>{category.shortName}</NavLink>
            ))}
            <NavLink to="/support">Support</NavLink>
            <NavLink className="admin-link" to="/admin"><Icons.LayoutDashboard size={16} /> Admin</NavLink>
          </div>
        </nav>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container newsletter">
        <div>
          <span className="eyebrow light">Stay plugged in</span>
          <h2>Deals, drops and tech tips.</h2>
          <p>Join 8,000+ smart shoppers. No spam, just useful updates.</p>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <input aria-label="Email address" type="email" placeholder="Enter your email address" />
          <button className="button button-amber">Subscribe <Icons.ArrowRight size={17} /></button>
        </form>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><Icons.Zap size={25} fill="currentColor" /></span>
            <span className="brand-copy"><strong>ALL IN ONE</strong><small>Electronic Store</small></span>
          </Link>
          <p>Your trusted destination for useful tech, honest prices and support that actually helps.</p>
          <div className="socials">
            <a href="#facebook" aria-label="Facebook"><Icons.Facebook size={18} /></a>
            <a href="#instagram" aria-label="Instagram"><Icons.Instagram size={18} /></a>
            <a href="#youtube" aria-label="YouTube"><Icons.Youtube size={18} /></a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          {categories.map((category) => <Link key={category.id} to={`/category/${category.id}`}>{category.name}</Link>)}
        </div>
        <div>
          <h4>Customer Care</h4>
          <Link to="/support">Contact & Support</Link>
          <Link to="/account">Track Your Order</Link>
          <Link to="/support">Shipping & Returns</Link>
          <Link to="/support">Warranty</Link>
        </div>
        <div>
          <h4>Visit Our Store</h4>
          <p><Icons.MapPin size={17} /> 248 Tech Avenue<br />Downtown Electronics District</p>
          <p><Icons.Phone size={17} /> +1 (800) 555-0142</p>
          <p><Icons.Mail size={17} /> hello@allinone.store</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 All in One Electronic Store.</span>
        <span className="payment-row"><Icons.CreditCard size={18} /> Secure payments • Visa • Mastercard • PayPal</span>
      </div>
    </footer>
  );
}

function Rating({ product }) {
  return (
    <div className="rating">
      <Icons.Star size={15} fill="currentColor" />
      <strong>{product.rating}</strong>
      <span>({product.reviews})</span>
    </div>
  );
}

function ProductCard({ product, addToCart, toggleFavorite, isFavorite, eager = false }) {
  return (
    <article className="product-card">
      <div className="product-art-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`favorite-button ${isFavorite ? "active" : ""}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label={`Favorite ${product.name}`}
        >
          <Icons.Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <Link to={`/product/${product.id}`}><ProductVisual product={product} compact eager={eager} /></Link>
      </div>
      <div className="product-info">
        <Link className="product-category" to={`/category/${product.category}`}>
          {getCategory(product.category)?.name}
        </Link>
        <Link className="product-name" to={`/product/${product.id}`}>{product.name}</Link>
        <Rating product={product} />
        <div className="price-line">
          <div><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del></div>
          <button className="add-icon" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>
            <Icons.Plus size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title, copy, link }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {link && <Link className="text-link" to={link}>View all <Icons.ArrowUpRight size={17} /></Link>}
    </div>
  );
}

function HomePage({ addToCart, toggleFavorite, favorites }) {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><Icons.Sparkles size={15} /> Summer tech event</span>
            <h1>Smart tech.<br /><span>Simply better.</span></h1>
            <p>Discover dependable accessories and electronics selected to make every day easier, without the premium price tag.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/shop">Shop the collection <Icons.ArrowRight size={18} /></Link>
              <Link className="button button-ghost" to="/category/mobile-accessories">Explore accessories</Link>
            </div>
            <div className="hero-trust">
              <span><Icons.ShieldCheck size={19} /> 12-month warranty</span>
              <span><Icons.RotateCcw size={19} /> 30-day returns</span>
            </div>
          </div>
          <div className="hero-showcase">
            <div className="hero-glow" />
            <div className="floating-card card-a">
              <ProductVisual product={products[10]} eager />
            </div>
            <div className="floating-card card-b">
              <ProductVisual product={products[20]} compact eager />
            </div>
            <div className="deal-card">
              <span>Deal of the week</span>
              <strong>Up to 30% off</strong>
              <small>Audio & charging</small>
            </div>
            <div className="hero-rating"><Icons.Star fill="currentColor" size={17} /> 4.8/5 from 2k+ buyers</div>
          </div>
        </div>
      </section>

      <section className="benefit-strip">
        <div className="container benefit-grid">
          {[
            ["Truck", "Free shipping", "On orders over $75"],
            ["ShieldCheck", "Secure checkout", "Protected payments"],
            ["BadgeCheck", "Quality tested", "Products we trust"],
            ["Headphones", "Real support", "Here when needed"],
          ].map(([icon, title, copy]) => (
            <div className="benefit" key={title}>
              <span><Icon name={icon} size={22} /></span>
              <div><strong>{title}</strong><small>{copy}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="Find your upgrade" title="Shop by category" copy="Useful tech, organized the way you think." />
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className="category-card"
              to={`/category/${category.id}`}
              key={category.id}
              style={{ "--category-color": category.color }}
            >
              <div className="category-icon"><Icon name={category.icon} size={34} /></div>
              <span className="category-count">10 products</span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span className="category-link">Explore <Icons.ArrowRight size={17} /></span>
              <b>0{index + 1}</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="Customer favorites" title="Trending right now" copy="The upgrades shoppers are loving this week." link="/shop" />
          <div className="product-grid">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="promo-banner">
          <div className="promo-icon"><Icons.Zap size={64} fill="currentColor" /></div>
          <div>
            <span className="eyebrow light">Power up for less</span>
            <h2>Charging essentials, up to 25% off.</h2>
            <p>Fast chargers, reliable cables and power banks ready for wherever the day takes you.</p>
          </div>
          <Link className="button button-white" to="/category/power-charging">Shop power <Icons.ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="section container review-section">
        <SectionHeading eyebrow="Trusted by tech lovers" title="People are talking" />
        <div className="review-grid">
          {[
            ["“The charger is genuinely fast and feels premium. Delivery was two days earlier than expected.”", "Maya R.", "Verified buyer"],
            ["“Finally, an electronics store where the descriptions are clear and the support team actually responds.”", "Daniel K.", "Verified buyer"],
            ["“My new earbuds sound excellent. Great value and the packaging was spotless.”", "Priya S.", "Verified buyer"],
          ].map(([quote, name, label]) => (
            <article className="review-card" key={name}>
              <div className="review-stars">★★★★★</div>
              <blockquote>{quote}</blockquote>
              <div className="review-user"><span>{name[0]}</span><div><strong>{name}</strong><small><Icons.BadgeCheck size={14} /> {label}</small></div></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ShopPage({ addToCart, toggleFavorite, favorites, categoryId }) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [selectedCategory, setSelectedCategory] = useState(categoryId || "all");
  const [sort, setSort] = useState("featured");
  const [priceLimit, setPriceLimit] = useState(150);

  useEffect(() => setSelectedCategory(categoryId || "all"), [categoryId]);

  const filtered = useMemo(() => {
    let result = products.filter((product) => {
      const inCategory = selectedCategory === "all" || product.category === selectedCategory;
      const inSearch = product.name.toLowerCase().includes(query.toLowerCase());
      return inCategory && inSearch && product.price <= priceLimit;
    });
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [priceLimit, query, selectedCategory, sort]);

  const activeCategory = categoryId ? getCategory(categoryId) : null;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link><Icons.ChevronRight size={14} /><span>{activeCategory?.name || "Shop"}</span></div>
          <span className="eyebrow">{activeCategory ? "Category collection" : "Everything you need"}</span>
          <h1>{query ? `Results for “${query}”` : activeCategory?.name || "Shop all products"}</h1>
          <p>{activeCategory?.description || "Explore quality electronics and accessories at prices that make sense."}</p>
        </div>
      </section>
      <section className="container shop-layout">
        <aside className="filters">
          <div className="filter-title"><strong>Filters</strong><Icons.SlidersHorizontal size={18} /></div>
          <div className="filter-group">
            <h4>Category</h4>
            <button className={selectedCategory === "all" ? "active" : ""} onClick={() => setSelectedCategory("all")}>
              <span>All products</span><b>{products.length}</b>
            </button>
            {categories.map((category) => (
              <button
                className={selectedCategory === category.id ? "active" : ""}
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span>{category.shortName}</span><b>10</b>
              </button>
            ))}
          </div>
          <div className="filter-group price-filter">
            <h4>Max price</h4>
            <div><span>$0</span><strong>{formatPrice(priceLimit)}</strong></div>
            <input type="range" min="15" max="150" value={priceLimit} onChange={(event) => setPriceLimit(Number(event.target.value))} />
          </div>
          <div className="filter-note"><Icons.ShieldCheck size={23} /><div><strong>Buy with confidence</strong><span>12-month warranty included</span></div></div>
        </aside>

        <div className="shop-results">
          <div className="results-toolbar">
            <span><strong>{filtered.length}</strong> products found</span>
            <label>Sort by:
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>
          {filtered.length > 0 ? (
            <div className="product-grid shop-grid">
              {filtered.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                  toggleFavorite={toggleFavorite}
                  isFavorite={favorites.includes(product.id)}
                  eager={index < 3}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state"><Icons.SearchX size={45} /><h3>No matching products</h3><p>Try a different category, search, or price range.</p></div>
          )}
        </div>
      </section>
    </main>
  );
}

function ProductPage({ addToCart, toggleFavorite, favorites, productId }) {
  const product = products.find((item) => item.id === productId);
  const [quantity, setQuantity] = useState(1);
  if (!product) return <NotFoundPage />;
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <main>
      <section className="container product-detail">
        <div className="breadcrumbs"><Link to="/">Home</Link><Icons.ChevronRight size={14} /><Link to={`/category/${product.category}`}>{getCategory(product.category)?.name}</Link><Icons.ChevronRight size={14} /><span>{product.name}</span></div>
        <div className="product-detail-grid">
          <div className="detail-visual">
            {product.badge && <span className="product-badge">{product.badge}</span>}
            <ProductVisual product={product} eager />
            <div className="visual-thumbs">
              {[product.icon, "Box", "PackageCheck"].map((icon, index) => <button className={index === 0 ? "active" : ""} key={icon}><Icon name={icon} size={24} /></button>)}
            </div>
          </div>
          <div className="detail-copy">
            <span className="product-category">{getCategory(product.category)?.name}</span>
            <h1>{product.name}</h1>
            <div className="detail-rating"><Rating product={product} /><span>SKU: {product.sku}</span></div>
            <div className="detail-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del><span>Save {formatPrice(product.oldPrice - product.price)}</span></div>
            <p className="detail-description">{product.description}</p>
            <div className="selection-row"><strong>Color</strong><button><span style={{ background: product.color }} /> {product.colorName} <Icons.Check size={15} /></button></div>
            <ul className="feature-list">{product.features.map((feature) => <li key={feature}><Icons.CheckCircle2 size={18} /> {feature}</li>)}</ul>
            <div className="stock-line"><span><i /> In stock</span><small>Only {product.stock} left at this price</small></div>
            <div className="buy-row">
              <div className="quantity">
                <button onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Icons.Minus size={17} /></button>
                <strong>{quantity}</strong>
                <button onClick={() => setQuantity((value) => value + 1)}><Icons.Plus size={17} /></button>
              </div>
              <button className="button button-primary grow" onClick={() => addToCart(product, quantity)}><Icons.ShoppingBag size={18} /> Add to cart</button>
              <button className={`detail-favorite ${favorites.includes(product.id) ? "active" : ""}`} onClick={() => toggleFavorite(product.id)}>
                <Icons.Heart fill={favorites.includes(product.id) ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="delivery-box">
              <div><Icons.Truck size={21} /><span><strong>Free delivery</strong><small>On this item</small></span></div>
              <div><Icons.RotateCcw size={21} /><span><strong>30-day returns</strong><small>Simple and easy</small></span></div>
              <div><Icons.ShieldCheck size={21} /><span><strong>1-year warranty</strong><small>Included free</small></span></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="Complete your setup" title="You may also like" />
          <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} addToCart={addToCart} toggleFavorite={toggleFavorite} isFavorite={favorites.includes(item.id)} />)}</div>
        </div>
      </section>
    </main>
  );
}

function CartPage({ cart, setCart }) {
  const updateQty = (id, change) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item));
  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 8.99;

  return (
    <main className="page-main">
      <section className="container">
        <div className="simple-page-heading"><span className="eyebrow">Ready when you are</span><h1>Your shopping bag</h1><p>{cart.length} {cart.length === 1 ? "item" : "items"} reserved for you.</p></div>
        {cart.length ? (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <Link to={`/product/${item.id}`}><ProductVisual product={item} compact /></Link>
                  <div className="cart-item-copy">
                    <span>{getCategory(item.category)?.name}</span>
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                    <small>{item.colorName}</small>
                  </div>
                  <div className="quantity small">
                    <button onClick={() => updateQty(item.id, -1)}><Icons.Minus size={15} /></button><strong>{item.quantity}</strong><button onClick={() => updateQty(item.id, 1)}><Icons.Plus size={15} /></button>
                  </div>
                  <strong className="cart-price">{formatPrice(item.price * item.quantity)}</strong>
                  <button className="remove-item" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><Icons.Trash2 size={18} /></button>
                </article>
              ))}
              <Link className="text-link" to="/shop"><Icons.ArrowLeft size={17} /> Continue shopping</Link>
            </div>
            <aside className="order-summary">
              <h3>Order summary</h3>
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div><span>Shipping</span><strong>{shipping ? formatPrice(shipping) : "Free"}</strong></div>
              <div><span>Estimated tax</span><strong>{formatPrice(subtotal * 0.08)}</strong></div>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal + shipping + subtotal * 0.08)}</strong></div>
              <label className="promo-input">Promo code<input placeholder="Enter code" /><button>Apply</button></label>
              <button className="button button-primary checkout-button">Secure checkout <Icons.LockKeyhole size={17} /></button>
              <p><Icons.ShieldCheck size={16} /> Payments are encrypted and secure.</p>
            </aside>
          </div>
        ) : (
          <div className="empty-state large"><Icons.ShoppingBag size={55} /><h2>Your bag is waiting</h2><p>Explore the latest accessories and electronics, then add your favorites here.</p><Link className="button button-primary" to="/shop">Start shopping</Link></div>
        )}
      </section>
    </main>
  );
}

function AccountPage({ favorites, toggleFavorite, addToCart }) {
  const [tab, setTab] = useState("overview");
  const favoriteProducts = products.filter((product) => favorites.includes(product.id));
  return (
    <main className="dashboard-page">
      <div className="container dashboard-shell">
        <aside className="dashboard-sidebar user-sidebar">
          <div className="user-profile"><span>JD</span><div><strong>Jordan Davis</strong><small>jordan@example.com</small></div></div>
          <nav>
            {[
              ["overview", "LayoutGrid", "Overview"],
              ["orders", "Package", "My orders"],
              ["favorites", "Heart", `Wishlist (${favorites.length})`],
              ["addresses", "MapPin", "Addresses"],
              ["settings", "Settings", "Account settings"],
            ].map(([id, icon, label]) => <button className={tab === id ? "active" : ""} key={id} onClick={() => setTab(id)}><Icon name={icon} size={19} />{label}</button>)}
          </nav>
          <Link to="/"><Icons.LogOut size={18} /> Sign out</Link>
        </aside>
        <section className="dashboard-content">
          {tab === "overview" && (
            <>
              <div className="dashboard-heading"><div><span className="eyebrow">My account</span><h1>Welcome back, Jordan.</h1><p>Here’s what’s happening with your orders and account.</p></div><Link className="button button-primary" to="/shop">Shop new arrivals</Link></div>
              <div className="account-stats">
                <div><span><Icons.Package /></span><strong>3</strong><small>Total orders</small></div>
                <div><span><Icons.Truck /></span><strong>1</strong><small>On the way</small></div>
                <div><span><Icons.Heart /></span><strong>{favorites.length}</strong><small>Saved items</small></div>
                <div><span><Icons.Award /></span><strong>240</strong><small>Reward points</small></div>
              </div>
              <div className="dashboard-panel">
                <div className="panel-heading"><div><h3>Recent orders</h3><p>Track and manage your latest purchases.</p></div><button onClick={() => setTab("orders")}>View all</button></div>
                <OrderTable rows={orderRows.slice(0, 3)} customerHidden />
              </div>
              <div className="account-promo">
                <Icons.Gift size={38} />
                <div><span className="eyebrow light">Members only</span><h3>You have 240 reward points</h3><p>Earn 60 more points to unlock a $15 store credit.</p></div>
                <button className="button button-white">View rewards</button>
              </div>
            </>
          )}
          {tab === "orders" && <DashboardList title="My orders" copy="View status, totals and delivery progress." content={<OrderTable rows={orderRows.slice(0, 3)} customerHidden />} />}
          {tab === "favorites" && (
            <DashboardList
              title="My wishlist"
              copy="Your saved products, ready when you are."
              content={favoriteProducts.length ? <div className="product-grid account-product-grid">{favoriteProducts.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} toggleFavorite={toggleFavorite} isFavorite />)}</div> : <div className="empty-state"><Icons.Heart size={40} /><h3>No saved items yet</h3><p>Tap the heart on any product to find it here.</p></div>}
            />
          )}
          {tab === "addresses" && <DashboardList title="Saved addresses" copy="Manage your delivery and billing locations." content={<div className="address-grid"><AddressCard title="Home" /><button className="add-address"><Icons.Plus /> Add another address</button></div>} />}
          {tab === "settings" && <DashboardList title="Account settings" copy="Keep your profile and preferences up to date." content={<SettingsForm />} />}
        </section>
      </div>
    </main>
  );
}

function DashboardList({ title, copy, content }) {
  return <><div className="dashboard-heading"><div><span className="eyebrow">My account</span><h1>{title}</h1><p>{copy}</p></div></div><div className="dashboard-panel">{content}</div></>;
}

function AddressCard({ title }) {
  return <div className="address-card"><span><Icons.Home size={21} /></span><div><strong>{title}</strong><p>Jordan Davis<br />1428 Market Street, Apt 5B<br />San Francisco, CA 94102</p><button>Edit address</button></div><b>Default</b></div>;
}

function SettingsForm() {
  return <form className="settings-form" onSubmit={(event) => event.preventDefault()}><label>First name<input defaultValue="Jordan" /></label><label>Last name<input defaultValue="Davis" /></label><label>Email address<input defaultValue="jordan@example.com" /></label><label>Phone number<input defaultValue="+1 415 555 0198" /></label><button className="button button-primary">Save changes</button></form>;
}

function OrderTable({ rows, customerHidden = false }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Order</th>{!customerHidden && <th>Customer</th>}<th>Date</th><th>Total</th><th>Status</th><th /></tr></thead>
        <tbody>{rows.map((order) => <tr key={order.id}><td><strong>{order.id}</strong></td>{!customerHidden && <td>{order.customer}</td>}<td>{order.date}</td><td><strong>{formatPrice(order.total)}</strong></td><td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td><td><button className="table-action"><Icons.MoreHorizontal size={18} /></button></td></tr>)}</tbody>
      </table>
    </div>
  );
}

function AdminPage() {
  const [tab, setTab] = useState("overview");
  const [productSearch, setProductSearch] = useState("");
  const listedProducts = products.filter((product) => product.name.toLowerCase().includes(productSearch.toLowerCase())).slice(0, 12);
  return (
    <main className="admin-page">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <Link className="brand brand-light" to="/"><span className="brand-mark"><Icons.Zap size={24} fill="currentColor" /></span><span className="brand-copy"><strong>ALL IN ONE</strong><small>Store Admin</small></span></Link>
          <nav>
            <small>MANAGEMENT</small>
            {[
              ["overview", "LayoutDashboard", "Overview"],
              ["products", "PackageSearch", "Products"],
              ["orders", "ShoppingCart", "Orders"],
              ["customers", "Users", "Customers"],
              ["analytics", "ChartNoAxesCombined", "Analytics"],
            ].map(([id, icon, label]) => <button className={tab === id ? "active" : ""} key={id} onClick={() => setTab(id)}><Icon name={icon} size={19} />{label}{id === "orders" && <b>5</b>}</button>)}
            <small>STORE</small>
            <button><Icons.Tag size={19} />Discounts</button>
            <button><Icons.Settings size={19} />Settings</button>
          </nav>
          <div className="admin-user"><span>AD</span><div><strong>Alex Doe</strong><small>Administrator</small></div><Icons.ChevronsUpDown size={16} /></div>
        </aside>
        <section className="admin-content">
          <header className="admin-topbar">
            <div className="admin-search"><Icons.Search size={18} /><input placeholder="Search anything..." /></div>
            <div><button><Icons.Bell size={20} /><b /></button><Link to="/" className="button button-outline"><Icons.Store size={17} /> View store</Link></div>
          </header>
          <div className="admin-body">
            {tab === "overview" && (
              <>
                <div className="admin-heading"><div><span>Sunday, June 14, 2026</span><h1>Good morning, Alex.</h1><p>Here’s what’s happening with your store today.</p></div><button className="button button-primary"><Icons.Plus size={18} /> Add product</button></div>
                <div className="admin-stats">
                  <AdminStat icon="DollarSign" label="Total revenue" value="$18,942.60" change="+12.5%" color="#3972f6" />
                  <AdminStat icon="ShoppingBag" label="Total orders" value="1,248" change="+8.2%" color="#8a5cf5" />
                  <AdminStat icon="Users" label="Customers" value="3,860" change="+5.7%" color="#11a87d" />
                  <AdminStat icon="PackageCheck" label="Products sold" value="2,105" change="+9.1%" color="#f59e0b" />
                </div>
                <div className="admin-grid">
                  <div className="dashboard-panel sales-panel">
                    <div className="panel-heading"><div><h3>Revenue overview</h3><p>Sales performance this month</p></div><select><option>Last 7 days</option><option>Last 30 days</option></select></div>
                    <div className="chart">
                      {[38, 57, 45, 72, 61, 84, 77, 92, 68, 88, 79, 96].map((height, index) => <div key={index}><span style={{ height: `${height}%` }} /><small>{["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21", "23"][index]}</small></div>)}
                    </div>
                  </div>
                  <div className="dashboard-panel category-sales">
                    <div className="panel-heading"><div><h3>Sales by category</h3><p>Top performing collections</p></div></div>
                    {categories.map((category, index) => <div className="category-sale" key={category.id}><span style={{ background: category.color }}><Icon name={category.icon} size={18} /></span><div><strong>{category.shortName}</strong><div><i style={{ width: `${[88, 72, 64, 55][index]}%`, background: category.color }} /></div></div><b>{[34, 27, 22, 17][index]}%</b></div>)}
                  </div>
                </div>
                <div className="admin-grid lower">
                  <div className="dashboard-panel">
                    <div className="panel-heading"><div><h3>Recent orders</h3><p>Latest activity across the store</p></div><button onClick={() => setTab("orders")}>View all</button></div>
                    <OrderTable rows={orderRows} />
                  </div>
                  <div className="dashboard-panel low-stock">
                    <div className="panel-heading"><div><h3>Low stock</h3><p>Products needing attention</p></div></div>
                    {products.filter((product) => product.stock < 12).slice(0, 4).map((product) => <div key={product.id}><ProductVisual product={product} compact /><span><strong>{product.name}</strong><small>{product.stock} units remaining</small></span><button><Icons.MoreHorizontal size={18} /></button></div>)}
                  </div>
                </div>
              </>
            )}
            {tab === "products" && (
              <AdminSubPage title="Products" copy={`Manage all ${products.length} items in your catalog.`} action="Add product">
                <div className="dashboard-panel">
                  <div className="product-admin-toolbar"><div><Icons.Search size={18} /><input value={productSearch} onChange={(event) => setProductSearch(event.target.value)} placeholder="Search products..." /></div><button><Icons.Filter size={17} /> Filter</button><button><Icons.Download size={17} /> Export</button></div>
                  <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th /></tr></thead><tbody>{listedProducts.map((product) => <tr key={product.id}><td><div className="table-product"><ProductVisual product={product} compact /><span><strong>{product.name}</strong><small>{product.sku}</small></span></div></td><td>{getCategory(product.category)?.shortName}</td><td><strong>{formatPrice(product.price)}</strong></td><td><span className={product.stock < 12 ? "stock-low" : ""}>{product.stock} units</span></td><td>★ {product.rating}</td><td><button className="table-action"><Icons.MoreHorizontal size={18} /></button></td></tr>)}</tbody></table></div>
                </div>
              </AdminSubPage>
            )}
            {tab === "orders" && <AdminSubPage title="Orders" copy="Review and fulfill customer orders." action="Export orders"><div className="dashboard-panel"><OrderTable rows={orderRows} /></div></AdminSubPage>}
            {["customers", "analytics"].includes(tab) && <AdminSubPage title={tab[0].toUpperCase() + tab.slice(1)} copy={`A clear view of your store ${tab}.`} action="Download report"><div className="empty-state admin-empty"><Icon name={tab === "customers" ? "Users" : "ChartNoAxesCombined"} size={48} /><h3>{tab === "customers" ? "3,860 active customers" : "Analytics are looking healthy"}</h3><p>This dashboard module is ready for your live store data connection.</p></div></AdminSubPage>}
          </div>
        </section>
      </div>
    </main>
  );
}

function AdminSubPage({ title, copy, action, children }) {
  return <><div className="admin-heading"><div><span>Store management</span><h1>{title}</h1><p>{copy}</p></div><button className="button button-primary"><Icons.Plus size={18} /> {action}</button></div>{children}</>;
}

function AdminStat({ icon, label, value, change, color }) {
  return <div className="admin-stat"><span style={{ "--stat-color": color }}><Icon name={icon} size={22} /></span><div><small>{label}</small><strong>{value}</strong><b><Icons.TrendingUp size={14} /> {change}</b></div><button><Icons.MoreHorizontal size={18} /></button></div>;
}

function SupportPage() {
  const faqs = ["How long does delivery take?", "Can I return an opened product?", "What does the warranty cover?", "How can I track my order?"];
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <main>
      <section className="support-hero"><div className="container"><span className="eyebrow light">We’re here to help</span><h1>How can we help you?</h1><p>Find quick answers or get in touch with our friendly support team.</p><div className="support-search"><Icons.Search /><input placeholder="Search help articles..." /><button>Search</button></div></div></section>
      <section className="section container">
        <div className="support-cards">
          {[
            ["MessageCircle", "Chat with us", "Average reply in under 5 minutes", "Start a chat"],
            ["PhoneCall", "Call our team", "Mon–Sat, 9:00 AM–7:00 PM", "+1 (800) 555-0142"],
            ["Mail", "Send an email", "We’ll reply within one business day", "hello@allinone.store"],
          ].map(([icon, title, copy, action]) => <article key={title}><span><Icon name={icon} /></span><h3>{title}</h3><p>{copy}</p><button>{action} <Icons.ArrowRight size={16} /></button></article>)}
        </div>
      </section>
      <section className="section section-tint"><div className="container faq-layout"><div><span className="eyebrow">Quick answers</span><h2>Frequently asked questions</h2><p>Everything you need to know about shopping with All in One.</p></div><div className="faq-list">{faqs.map((faq, index) => <article className={openFaq === index ? "open" : ""} key={faq}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><strong>{faq}</strong><Icons.Plus size={20} /></button>{openFaq === index && <p>Most orders are processed within one business day. Standard delivery takes 3–5 business days, and every order includes email tracking updates.</p>}</article>)}</div></div></section>
    </main>
  );
}

function NotFoundPage() {
  return <main className="page-main"><div className="container empty-state large"><Icons.Unplug size={55} /><h1>Page not found</h1><p>That page may have moved, but the best tech is still right here.</p><Link className="button button-primary" to="/">Back to home</Link></div></main>;
}

function Toast({ message }) {
  return <div className={`toast ${message ? "show" : ""}`}><Icons.CheckCircle2 size={19} />{message}</div>;
}

export default function Storefront() {
  const [cart, setCart] = useStoredState("aio-cart", []);
  const [favorites, setFavorites] = useStoredState("aio-favorites", []);
  const [toast, setToast] = useState("");
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__aioToast);
    window.__aioToast = window.setTimeout(() => setToast(""), 2200);
  };

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...product, quantity }];
    });
    notify(`${product.name} added to your bag`);
  };

  const toggleFavorite = (id) => {
    const product = products.find((item) => item.id === id);
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    notify(favorites.includes(id) ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const segments = pathname.split("/").filter(Boolean);
  let page;

  if (pathname === "/") {
    page = <HomePage addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />;
  } else if (pathname === "/shop") {
    page = <ShopPage addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />;
  } else if (segments[0] === "category" && segments[1] && getCategory(segments[1])) {
    page = <ShopPage addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} categoryId={segments[1]} />;
  } else if (segments[0] === "product" && segments[1]) {
    page = <ProductPage addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} productId={segments[1]} />;
  } else if (pathname === "/cart") {
    page = <CartPage cart={cart} setCart={setCart} />;
  } else if (pathname === "/account") {
    page = <AccountPage favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />;
  } else if (pathname === "/admin") {
    page = <AdminPage />;
  } else if (pathname === "/support") {
    page = <SupportPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="app">
      <ScrollToTop />
      {!isAdmin && <Header cartCount={cartCount} favoriteCount={favorites.length} />}
      {page}
      {!isAdmin && <Footer />}
      <Toast message={toast} />
    </div>
  );
}
