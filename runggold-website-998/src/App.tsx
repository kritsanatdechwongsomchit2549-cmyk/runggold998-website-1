import * as React from 'react';
import { 
  Phone, 
  MessageCircle, 
  Facebook, 
  Music2, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Users, 
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  Star,
  Menu,
  X,
  MapPin,
  Clock,
  ExternalLink,
  RefreshCw,
  Share2,
  User,
  Bell,
  } from 'lucide-react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useSpring} from 'motion/react';
import { fetchGoldPrices, ProcessedGoldPrices } from './services/goldService';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PriceAlertsTrigger, PriceAlertsModal } from './components/PriceAlerts';
import { useGoldPriceMonitor } from './hooks/useGoldPriceMonitor';
import { ThemeProvider} from './contexts/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { CommentSection } from './components/CommentSection';
import { ProfileSettings } from './components/ProfileSettings';

import imgTrading1 from './assets/images/regenerated_image_1778211679391.jpg';
import imgProdCat1_1 from './assets/images/regenerated_image_1785494027997.png';
import imgProdCat1_2 from './assets/images/regenerated_image_1785494033624.png';
import imgProdCat1_3 from './assets/images/regenerated_image_1785494040065.png';
import imgProdCat1_4 from './assets/images/regenerated_image_1778208276809.jpg';
import imgProdCat1_5 from './assets/images/regenerated_image_1785494043771.png';
import imgProdCat1_6 from './assets/images/regenerated_image_1785494250658.png';
import imgProdCat2_1 from './assets/images/regenerated_image_1785494046698.png';
import imgProdCat2_2 from './assets/images/regenerated_image_1778208297833.jpg';

import imgProdCat3_1 from './assets/images/regenerated_image_1778391252132.jpg';
import imgProdCat3_2 from './assets/images/regenerated_image_1777624386644.webp';
import imgProdCat4_1 from './assets/images/regenerated_image_1777626030063.jpg';
import imgProdCat4_2 from './assets/images/regenerated_image_1777623062583.jpg';
import imgProdCat4_3 from './assets/images/regenerated_image_1777623070487.jpg';
import imgProdCat4_4 from './assets/images/regenerated_image_1777623072106.jpg';
import imgProdCat5_1 from './assets/images/regenerated_image_1777623451534.jpg';
import imgProdCat5_2 from './assets/images/regenerated_image_1777623452304.jpg';

import imgBlog1 from './assets/images/regenerated_image_1785494051663.png';
import imgBlog2 from './assets/images/regenerated_image_1778208293749.webp';
import imgBlog3 from './assets/images/regenerated_image_1785494056652.png';
import imgQRLine from './assets/images/regenerated_image_1779787106902.png';
import imgTrading2 from './assets/images/regenerated_image_1777626030063.jpg';
import imgSocial1 from './assets/images/regenerated_image_1777626030063.jpg';
import imgSocial2 from './assets/images/regenerated_image_1779778851065.jpg';
import imgSocial3 from './assets/images/regenerated_image_1779778853745.jpg';
import imgLogoNav from './assets/images/new_rung_gold_logo_1780896908608.png';
import imgLogoFooter from './assets/images/new_rung_gold_logo_1780896908608.png';
import imgStaticMap from './assets/images/static_map_placeholder_1780904838531.png';

const blogImage1 = imgBlog1;
const blogImage2 = imgBlog2;
const blogImage3 = imgBlog3;

// --- Error Boundary ---

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center p-8 text-center">
          <div className="max-w-md">
            <h2 className="text-3xl font-serif gold-text-gradient mb-6">ขออภัย เกิดข้อผิดพลาดบางอย่าง</h2>
            <p className="text-white/60 mb-8">กรุณาลองรีเฟรชหน้าใหม่อีกครั้ง หรือติดต่อเจ้าหน้าที่หากปัญหายังคงอยู่</p>
            <button 
              onClick={() => window.location.reload()}
              className="gold-gradient text-premium-red px-8 py-3 rounded-full font-bold"
            >
              รีเฟรชหน้าเว็บ
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- Animation Helpers ---

const ScrollProgress = () => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 gold-gradient z-[100] origin-left"
      style={{ scaleX }}
    />
  );
};

const Reveal = ({ children, delay = 0, direction = 'up', width = "fit-content" }: { children: React.ReactNode, delay?: number, direction?: 'up' | 'down' | 'left' | 'right', width?: "fit-content" | "100%" }) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0
    },
    visible: { opacity: 1, y: 0, x: 0 }
  };

  return (
    <div style={{ position: 'relative', width, overflow: 'hidden' }}>
      <motion.div
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const ParallaxImage = ({ src, alt, className, imgClassName = "", scale = 1.2, speed = 0.1 }: { src: string, alt: string, className?: string, imgClassName?: string, scale?: number, speed?: number }) => {
  const ref = React.useRef(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `-${speed * 100}%`]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={mounted ? { y, scale } : { y: "0%", scale }}
        className={`max-w-full w-full h-full object-cover ${imgClassName}`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

// --- Components ---

const CoinFlip = () => (
  <div className="flex justify-center py-20 relative">
    <div className="absolute top-1/2 left-0 right-0 h-px bg-gold/10 -translate-y-1/2 z-0" />
    <motion.div
      initial={{ y: 0, rotateY: 0 }}
      whileInView={{
        y: [0, -150, 0],
        rotateY: [0, 720, 1440],
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 2.5,
        ease: "easeOut",
        times: [0, 0.5, 1]
      }}
      className="relative z-10 w-20 h-20"
    >
      <div className="w-full h-full rounded-full gold-gradient shadow-[0_0_40px_rgba(212,175,55,0.4)] flex items-center justify-center border-4 border-gold p-1">
        <div className="w-full h-full rounded-full border-2 border-gold/50 flex items-center justify-center bg-[var(--theme-bg)]">
          <span className="text-gold font-serif font-black text-xl italic tracking-tighter">B</span>
        </div>
      </div>
      
      {/* Sparkles around landing */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: [0, 1, 0], scale: [0, 1.5, 2] }}
        viewport={{ once: true }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute inset-0 pointer-events-none"
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-1 h-1 bg-gold rounded-full"
            style={{
              transform: `rotate(${i * 60}deg) translate(40px)`
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  </div>
);

const TopBar = () => (
  <div className="bg-theme-header-bg transition-colors text-[10px] py-3 px-6 lg:px-12 border-b border-theme-border">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-8">
        <span className="flex items-center gap-2 opacity-40 uppercase tracking-[0.2em] font-bold text-theme-text transition-colors">
          <ShieldCheck size={12} className="text-gold" />
          มาตรฐานสากล
        </span>
        <span className="flex items-center gap-2 opacity-40 uppercase tracking-[0.2em] font-bold text-theme-text transition-colors">
          <Phone size={12} className="text-gold" />
          092-874-9556
        </span>
      </div>
      <div className="flex items-center gap-8 uppercase tracking-[0.2em] font-bold text-theme-text transition-colors">
        <a href="https://lin.ee/92Ug9H3" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-all flex items-center gap-2 opacity-40 hover:opacity-100">
          <MessageCircle size={12} /> ไลน์
        </a>
        <a href="https://www.facebook.com/profile.php?id=61584154834667" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-all flex items-center gap-2 opacity-40 hover:opacity-100">
          <Facebook size={12} /> เฟซบุ๊ก
        </a>
        <a href="https://www.tiktok.com/@runggold9889" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-all flex items-center gap-2 opacity-40 hover:opacity-100">
          <Music2 size={12} /> ติ๊กต็อก
        </a>
      </div>
    </div>
  </div>
);

type MobilePage = 'home' | 'about' | 'products' | 'blog' | 'faq' | 'contact';
const MobileNavigationContext = React.createContext<{
  mobilePage: MobilePage;
  setMobilePage: (page: MobilePage) => void;
}>({ mobilePage: 'home', setMobilePage: () => {} });
const useMobileNav = () => React.useContext(MobileNavigationContext);

const Header = () => {
  const { user, profile, signIn } = useAuth();
  const { setMobilePage } = useMobileNav();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's a mobile page, we update state and prevent default on mobile
    if (window.innerWidth < 1024) {
      if (href === '#about') { e.preventDefault(); setMobilePage('about'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
      if (href === '#products') { e.preventDefault(); setMobilePage('products'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
      if (href === '#blog') { e.preventDefault(); setMobilePage('blog'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
      if (href === '#faq') { e.preventDefault(); setMobilePage('faq'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
      if (href === '#contact') { e.preventDefault(); setMobilePage('contact'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
      if (href === '#') { e.preventDefault(); setMobilePage('home'); setIsMenuOpen(false); window.scrollTo(0, 0); return; }
    }
    // Default behavior for other links or desktop
    setMobilePage('home'); // Reset just in case
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: 'หน้าแรก', href: '#' },
    { name: 'เกี่ยวกับเรา', href: '#about' },
    { name: 'สินค้า', href: '#products' },
    { name: 'บทความ', href: '#blog' },
    { name: 'FAQ', href: '#faq' },
    { name: 'ติดต่อเรา', href: '#contact' },
  ];

  return (
    <header 
      className={`sticky-header transition-colors ${isMenuOpen ? '!bg-[var(--theme-bg)] shadow-xl' : ''}`}
      style={isMenuOpen ? { backgroundColor: 'var(--theme-bg)', backdropFilter: 'none', WebkitBackdropFilter: 'none' } : {}}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-5"
        >
          <a href="#" onClick={(e) => handleNavClick(e, '#')} className="w-14 h-14 relative group">
            <div className="absolute inset-0 gold-gradient rounded-full blur-xl opacity-20 group-hover:opacity-50 transition-all duration-700" />
            <div className="relative w-full h-full gold-gradient rounded-full flex items-center justify-center p-0.5">
               <img 
                 src={imgLogoNav} 
                 alt="โลโก้ รุ้งโกลด์" 
                 className="w-full h-full rounded-full object-cover border-2 border-theme-bg transition-all duration-500"
                 referrerPolicy="no-referrer"
               />
            </div>
          </a>
          <div>
            <div className="text-2xl font-serif font-bold gold-text-gradient tracking-tight leading-tight mb-1.5 pt-1">รุ้งโกลด์</div>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold text-theme-text transition-colors">ความเป็นเลิศด้านการหลอมทอง</p>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-12">
          {navItems.map((item, i) => (
            <motion.li 
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <a href={item.href} className="text-[11px] font-bold uppercase tracking-[0.25em] hover:text-gold transition-all relative group opacity-60 hover:opacity-100 text-theme-text">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-6">
          <ThemeToggle />
          
          {user ? (
            <button 
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-3 p-1.5 pr-5 bg-[var(--theme-panel)] border border-gold/20 rounded-full hover:bg-gold/10 hover:border-gold/30 transition-all group"
            >
              <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center p-[2px]">
                <div className="w-full h-full rounded-full bg-theme-bg flex items-center justify-center transition-colors">
                  <User size={16} className="text-gold" />
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-theme-text group-hover:text-gold transition-colors">{profile?.displayName || 'โปรไฟล์'}</span>
            </button>
          ) : (
            <button 
              onClick={signIn}
              className="text-[10px] font-bold uppercase tracking-widest text-theme-text opacity-40 hover:opacity-100 hover:text-gold transition-all"
            >
              เข้าสู่ระบบ
            </button>
          )}

          <a 
            href="#contact"
            className="gold-gradient text-premium-red px-8 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500 block text-center"
          >
            ประเมินราคา
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          aria-label="Toggle Menu"
          className="lg:hidden text-gold"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <AnimatePresence>
          {isProfileOpen && (
            <ProfileSettings isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[var(--theme-bg)] border-t border-gold/10 overflow-hidden"
            style={{ backgroundColor: 'var(--theme-bg)' }}
          >
            <ul className="flex flex-col p-4 gap-4">
              {user && (
                <li className="mb-4">
                  <button 
                    onClick={() => {
                      setIsProfileOpen(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-4 p-4 bg-[var(--theme-bg)] rounded-2xl border border-gold/20"
                  >
                    <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center p-[2px]">
                      <div className="w-full h-full rounded-full bg-theme-bg flex items-center justify-center transition-colors">
                        <User size={18} className="text-gold" />
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-theme-text">{profile?.displayName || 'โปรไฟล์ของคุณ'}</p>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest">{profile?.email}</p>
                    </div>
                  </button>
                </li>
              )}
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="block text-lg font-medium py-2 border-b border-gold/5 text-theme-text"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              {!user && (
                <li className="mt-4">
                  <button 
                    onClick={signIn}
                    className="w-full gold-gradient text-premium-red py-4 rounded-2xl text-xs font-bold uppercase tracking-widest"
                  >
                    เข้าสู่ระบบด้วย Google
                  </button>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const GoldPriceBoard = ({ onAlertClick }: { onAlertClick?: () => void }) => {
  const [data, setData] = React.useState<ProcessedGoldPrices | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadPrices = async () => {
    try {
      setLoading(true);
      const prices = await fetchGoldPrices();
      setData(prices);
      setError(null);
    } catch (err) {
      setError('ไม่สามารถดึงข้อมูลราคาทองได้');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadPrices();
    // Refresh every 5 minutes
    const interval = setInterval(loadPrices, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !data) {
    return (
      <div className="card-premium w-full max-w-md h-[450px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw size={32} className="text-gold animate-spin opacity-50" />
          <p className="text-sm opacity-50">กำลังโหลดราคาทอง...</p>
        </div>
      </div>
    );
  }

  const prices = data ? [
    { label: 'ทองคำแท่ง 96.5%', buy: data.goldBar.buy, sell: data.goldBar.sell },
    { label: 'ทองรูปพรรณ 96.5%', buy: data.goldOrnament.buy, sell: data.goldOrnament.sell },
  ] : [];

  const buyPrices = data ? [
    { label: 'ทอง 18K', price: data.gold18k },
    { label: 'ทอง 14K', price: data.gold14k },
    { label: 'ทอง 9K', price: data.gold9k },
    { label: 'เงิน (Silver)', price: '1,200 / บาท' },
  ] : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium h-full shadow-2xl shadow-gold/5 flex flex-col relative overflow-hidden group"
    >
      {/* Decorative Golden Corner Shine */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-gold/15 transition-all duration-700" />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 pb-6 border-b border-gold/10">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-[10px] text-red-400 font-bold tracking-[0.2em] uppercase">ตรวจสอบราคาสด</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-white flex items-center gap-2">
            <TrendingUp size={22} className="text-gold" /> 
            <span className="gold-text-gradient">ราคาทองวันนี้</span>
            <span className="flex items-center gap-1 ml-1.5">
              <button 
                onClick={loadPrices} 
                disabled={loading}
                className="p-1.5 rounded-full bg-gold/10 hover:bg-gold/20 text-gold transition-all duration-300 disabled:opacity-50 hover:rotate-180"
                title="รีเฟรชข้อมูล"
              >
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              </button>
              {onAlertClick && (
                <button 
                  onClick={onAlertClick}
                  className="p-1.5 rounded-full bg-gold/10 hover:bg-gold/20 text-gold transition-all duration-300 relative group/bell"
                  title="ตั้งเตือนราคาทองคำ"
                >
                  <Bell size={13} className="group-hover/bell:animate-bounce" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                </button>
              )}
            </span>
          </h3>
          {data?.updateTime?.includes('ไม่พร้อมใช้งาน') && (
            <span className="text-[9px] text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20 inline-block w-fit max-w-[200px]">
              กำลังแสดงราคาคาดการณ์/ข้อมูลสำรอง
            </span>
          )}
        </div>
        
        <div className="flex flex-col items-start sm:items-end text-left sm:text-right shrink-0">
          <span className="text-[9px] opacity-40 uppercase tracking-widest font-bold">อัปเดตล่าสุด ณ สมาคมฯ</span>
          <span className="text-xs font-bold text-gold-light mt-0.5 leading-tight">{data?.updateTime || '...'}</span>
          <span className="text-[8px] opacity-30 mt-1">อ้างอิง: สมาคมค้าทองคำแห่งประเทศไทย</span>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg mb-4 text-[10px] text-red-400 text-center flex items-center justify-between">
          <span>{error}</span>
          <button onClick={loadPrices} className="text-gold hover:underline">ลองใหม่</button>
        </div>
      )}

      <div className="space-y-4 mb-auto">
        {prices.map((p) => (
          <div key={p.label} className="bg-[var(--theme-bg)] p-5 rounded-2xl border border-gold/10 group/item hover:border-gold/30 transition-colors relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gold opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
            <p className="text-xs font-bold mb-3 opacity-50 uppercase tracking-widest">{p.label}</p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] uppercase opacity-40 mb-1">รับซื้อคืน (บาท)</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-2xl font-serif font-bold text-gold">{p.buy}</p>
                  <span className="text-[10px] text-green-400 font-bold animate-pulse">▲</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase opacity-40 mb-1">ขายออก (บาท)</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-2xl font-serif font-bold text-white">{p.sell}</p>
                  <span className="text-[10px] text-red-400 font-bold opacity-60">▼</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gold/10">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-4 flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-gold inline-block" /> ทองคำและเงินอื่นๆ
        </h4>
        <div className="grid grid-cols-2 gap-3 bg-[var(--theme-bg)] p-4 rounded-2xl border border-gold/10">
          {buyPrices.map((p) => (
            <div key={p.label} className="flex flex-col text-xs group/other">
              <span className="opacity-40 text-[9px] uppercase tracking-widest font-bold mb-0.5">{p.label}</span>
              <span className="font-bold text-gold-light group-hover/other:text-gold transition-colors">{p.price}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gold/10 text-center">
        <p className="text-[9px] opacity-35 italic leading-relaxed max-w-[280px] mx-auto text-theme-text transition-colors">
          * ข้อมูลราคาทองอ้างอิงจากสมาคมค้าทองคำแห่งประเทศไทยผ่าน API ราคามีความผันผวนตามกลไกตลาดโลก นี่เป็นการอ้างอิงเบื้องต้น โปรดตรวจสอบราคาหน้าร้านอีกครั้ง
        </p>
      </div>
    </motion.div>
  );
};

const Hero = ({ onAlertClick }: { onAlertClick?: () => void }) => (
  <section className="min-h-screen pt-32 pb-20 relative flex items-center justify-center overflow-hidden">
    {/* Background Parallax */}
    <ParallaxImage 
      src="https://cdn.phototourl.com/free/2026-04-23-6385c799-be02-47cd-973b-e52d1d9e3b07.png" 
      alt="Luxury Gold Background" 
      className="absolute inset-0 w-full h-full hidden lg:block lg:opacity-40 object-cover"
      imgClassName="object-cover"
      speed={-0.1}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-premium-red/40 to-premium-red" />
    
    {/* Animated Background Elements */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 blur-[120px] rounded-full animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 blur-[120px] rounded-full animate-pulse delay-1000" />

    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center justify-center h-full">
      <Reveal direction="down">
        <div className="flex items-center justify-center gap-4 mb-4 -mt-10 lg:mt-0">
          <div className="h-px w-8 lg:w-16 bg-gold/50" />
          <span className="text-gold text-xs lg:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.5em] text-center w-full max-w-[200px] md:max-w-none">
            ยินดีต้อนรับสู่
          </span>
          <div className="h-px w-8 lg:w-16 bg-gold/50" />
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <h1 className="text-[18vw] sm:text-[6rem] md:text-[22vw] lg:text-[11rem] font-serif font-bold leading-[1.3] tracking-tight mb-2 md:mb-6 py-4">
          <span className="gold-text-gradient block whitespace-nowrap drop-shadow-[0_10px_40px_rgba(212,175,55,0.3)]">รุ้งโกลด์</span>
        </h1>
      </Reveal>

      <Reveal delay={0.4}>
        <div className="relative inline-block max-w-full mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-serif font-bold text-white mb-4 leading-snug md:leading-tight">
            ร้านหลอมทองชลบุรี <br className="lg:hidden" />
            <span className="text-gold-light italic drop-shadow-md">ให้ราคาสูงสุด เปลี่ยนทองเป็นเงินสด</span>
          </h2>
          <p className="text-sm sm:text-base md:text-xl lg:text-xl font-light text-white/80 tracking-wide leading-relaxed max-w-3xl mx-auto break-words whitespace-normal px-4">
            รับซื้อ-หลอมทอง และโลหะมีค่าทุกชนิด ตรวจเช็คฟรีด้วยเครื่อง <span className="font-medium text-gold-light">X-Ray มาตรฐานโลก</span> <br className="hidden md:block"/>น้ำหนักเป๊ะ ไม่มีกดราคา
          </p>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 md:w-32 lg:w-32 h-1 gold-gradient rounded-full opacity-60" />
        </div>
      </Reveal>

      <Reveal delay={0.6}>
        <div className="flex flex-col md:flex-col lg:flex-row items-center justify-center gap-4 md:gap-6 lg:gap-6 mt-12 md:mt-16 lg:mt-16 max-w-[90vw] md:max-w-2xl lg:max-w-4xl mx-auto">
          <a 
            href="#contact"
            className="gold-gradient text-premium-red font-bold px-6 py-4 md:px-12 md:py-6 lg:px-12 lg:py-8 rounded-full flex items-center justify-center gap-3 lg:gap-4 shadow-2xl group transition-all hover:scale-105 hover:shadow-[0_20px_40px_rgba(212,175,55,0.3)] w-full md:w-[80%] lg:w-auto text-center lg:text-left"
          >
            <Phone size={28} className="group-hover:rotate-12 transition-transform shrink-0 md:w-10 md:h-10 lg:w-8 lg:h-8" />
            <div className="flex flex-col leading-[1.1] items-center lg:items-start text-center lg:text-left">
              <span className="text-sm md:text-xl lg:text-lg uppercase tracking-widest font-black">ประเมินราคาฟรี</span>
              <span className="text-[11px] md:text-sm lg:text-sm font-bold opacity-80 mt-1.5 uppercase tracking-wider">โทร: 092-874-9556</span>
              <span className="text-[9px] md:text-[10px] lg:text-[10px] opacity-60 mt-1 uppercase tracking-widest block font-medium">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</span>
            </div>
          </a>

          <motion.a
            href="https://lin.ee/92Ug9H3"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex px-6 py-4 md:px-12 md:py-6 lg:px-12 lg:py-8 rounded-full border border-gold/30 hover:bg-gold/10 transition-all items-center justify-center gap-3 lg:gap-4 group w-full md:w-[80%] lg:w-auto text-center lg:text-left bg-[var(--theme-panel)]"
          >
            <MessageCircle size={28} className="text-gold group-hover:scale-110 transition-transform shrink-0 md:w-10 md:h-10 lg:w-8 lg:h-8" />
            <div className="flex flex-col leading-[1.1] text-gold-light items-center lg:items-start text-center lg:text-left">
              <span className="text-sm md:text-xl lg:text-lg font-bold uppercase tracking-widest">ปรึกษาผู้เชี่ยวชาญ</span>
              <span className="text-[11px] md:text-sm lg:text-sm font-light opacity-80 mt-1.5 tracking-wider">line id:@999runggold</span>
            </div>
          </motion.a>

          <motion.a
            href="https://www.facebook.com/profile.php?id=61584154834667"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex px-6 py-4 md:px-12 md:py-6 lg:px-12 lg:py-8 rounded-full border border-blue-500/30 hover:bg-blue-600/20 transition-all items-center justify-center gap-3 lg:gap-4 group w-full md:w-[80%] lg:w-auto text-center lg:text-left mx-auto lg:mx-0 bg-blue-900/20"
          >
            <Facebook size={28} className="text-blue-400 group-hover:scale-110 transition-transform shrink-0 md:w-10 md:h-10 lg:w-8 lg:h-8" />
            <div className="flex flex-col leading-snug text-blue-300 items-center lg:items-start text-center lg:text-left break-words">
              <span className="text-sm md:text-xl lg:text-lg font-bold uppercase tracking-widest">ประเมินราคาฟรีผ่าน Facebook</span>
              <span className="text-[11px] md:text-[13px] lg:text-sm font-medium opacity-90 mt-1 sm:mt-1.5 tracking-wider leading-relaxed">รุ้งโกลด์ ร้านหลอมทอง ดอนหัวฬ่อ อมตะ ชลบุรี</span>
              <span className="text-[9px] md:text-[10px] lg:text-[10px] opacity-60 mt-1 uppercase tracking-widest block font-medium text-blue-200">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</span>
            </div>
          </motion.a>
        </div>
      </Reveal>
      
      {/* Trust Badges */}
      <Reveal delay={0.8}>
        <div className="mt-16 md:mt-24 lg:mt-24 hidden md:flex flex-wrap justify-center lg:grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 opacity-90 max-w-5xl mx-auto px-4">
          <div className="flex flex-col items-center bg-[var(--theme-panel)] p-4 md:p-6 lg:p-4 border border-gold/20 hover:border-gold transition-colors rounded-2xl md:rounded-[2rem] lg:rounded-2xl group w-[45%] lg:w-full">
            <div className="w-12 h-12 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-gold/10 flex items-center justify-center rounded-full mb-3 md:mb-5 lg:mb-3 group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} className="text-gold md:w-8 md:h-8 lg:w-6 lg:h-6" />
            </div>
            <span className="text-xs md:text-sm lg:text-xs uppercase tracking-widest font-bold text-center">ตาชั่งผ่านการรับรอง</span>
          </div>
          <div className="flex flex-col items-center bg-[var(--theme-panel)] p-4 md:p-6 lg:p-4 border border-gold/20 hover:border-gold transition-colors rounded-2xl md:rounded-[2rem] lg:rounded-2xl group w-[45%] lg:w-full">
             <div className="w-12 h-12 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-gold/10 flex items-center justify-center rounded-full mb-3 md:mb-5 lg:mb-3 group-hover:scale-110 transition-transform">
              <Zap size={24} className="text-gold md:w-8 md:h-8 lg:w-6 lg:h-6" />
            </div>
            <span className="text-xs md:text-sm lg:text-xs uppercase tracking-widest font-bold text-center">X-ray ยี่ห้อระดับโลก</span>
          </div>
          <div className="flex flex-col items-center bg-[var(--theme-panel)] p-4 md:p-6 lg:p-4 border border-gold/20 hover:border-gold transition-colors rounded-2xl md:rounded-[2rem] lg:rounded-2xl group w-[45%] lg:w-full">
             <div className="w-12 h-12 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-gold/10 flex items-center justify-center rounded-full mb-3 md:mb-5 lg:mb-3 group-hover:scale-110 transition-transform">
              <CheckCircle2 size={24} className="text-gold md:w-8 md:h-8 lg:w-6 lg:h-6" />
            </div>
            <span className="text-xs md:text-sm lg:text-xs uppercase tracking-widest font-bold text-center">เช็คเปอร์เซ็นต์แม่นยำ</span>
          </div>
          <div className="flex flex-col items-center bg-[var(--theme-panel)] p-4 md:p-6 lg:p-4 border border-gold/20 hover:border-gold transition-colors rounded-2xl md:rounded-[2rem] lg:rounded-2xl group w-[45%] lg:w-full">
             <div className="w-12 h-12 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-gold/10 flex items-center justify-center rounded-full mb-3 md:mb-5 lg:mb-3 group-hover:scale-110 transition-transform">
              <TrendingUp size={24} className="text-gold md:w-8 md:h-8 lg:w-6 lg:h-6" />
            </div>
            <span className="text-xs md:text-sm lg:text-xs uppercase tracking-widest font-bold text-center">รับประกันราคาสูง</span>
          </div>
        </div>
      </Reveal>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] opacity-30 font-bold">เลื่อนดูเพิ่มเติม</span>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-px h-12 bg-gradient-to-b from-gold to-transparent"
      />
    </motion.div>
  </section>
);

const TradingViewWidget = () => {
  const container = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const currentContainer = container.current;
    if (!currentContainer) return;
    
    if (currentContainer.querySelector("script")) return; // Prevent multiple initializations

    // Create the required widget div
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.height = "100%";
    widgetDiv.style.width = "100%";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    
    // Add crossOrigin handling to prevent "Script error"
    script.crossOrigin = "anonymous";

    const handleScriptError = () => {
      console.error("TradingView script failed to load");
      if (currentContainer) {
        currentContainer.innerHTML = `
          <div class="flex flex-col items-center justify-center h-full text-white/40 text-sm p-8 text-center">
            <p className="mb-4">ไม่สามารถโหลดกราฟได้</p>
            <p className="text-[10px] opacity-50 underline cursor-pointer" onClick={() => window.location.reload()}>ลองใหม่อีกครั้ง</p>
          </div>
        `;
      }
    };

    script.onerror = handleScriptError;
    
    // Use a try-catch for innerHTML setting to avoid security issues in some environments
    try {
      script.innerHTML = JSON.stringify({
        "autosize": true,
        "symbol": "OANDA:XAUUSD",
        "interval": "D",
        "timezone": "Etc/UTC",
        "theme": "dark",
        "style": "1",
        "locale": "th",
        "enable_publishing": false,
        "allow_symbol_change": true,
        "calendar": false,
        "support_host": "https://www.tradingview.com"
      });
    } catch (e) {
      console.error("Error setting TradingView script content:", e);
      handleScriptError();
      return;
    }

    // Clear and build structure
    currentContainer.innerHTML = "";
    currentContainer.appendChild(widgetDiv);
    currentContainer.appendChild(script);

  }, []);

  return (
    <div className="tradingview-widget-container overflow-hidden rounded-3xl" ref={container} style={{ height: "100%", width: "100%" }} />
  );
};

const TradingViewSection = ({ onAlertClick }: { onAlertClick?: () => void }) => (
  <section className="bg-[var(--theme-bg)] py-24 relative overflow-hidden">
    {/* Background Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
    
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
        <Reveal>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-gold text-xs font-bold uppercase tracking-[0.3em]">ข้อมูลตลาดสดแบบเรียลไทม์</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-serif font-light">วิเคราะห์ตลาด <span className="gold-text-gradient font-medium italic">แบบเรียลไทม์</span></h2>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="opacity-50 max-w-sm text-sm leading-relaxed">
            ติดตามความเคลื่อนไหวของราคาทองคำโลกและราคาสมาคมแบบวินาทีต่อวินาที เพื่อการตัดสินใจที่แม่นยำที่สุด
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* TradingView Chart */}
        <div className="lg:col-span-1 lg:col-span-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full aspect-video min-h-[400px] lg:min-h-[600px] rounded-3xl overflow-hidden border border-gold/20 shadow-2xl relative bg-[var(--theme-panel)]"
          >
            <TradingViewWidget />
          </motion.div>
        </div>

        {/* Price Board as Side Panel */}
        <div className="lg:col-span-1 lg:col-span-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full"
          >
            <GoldPriceBoard onAlertClick={onAlertClick} />
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => {
  return (
    <section id="about" className="section-padding grid lg:grid-cols-2 gap-16 lg:gap-20 lg:gap-32 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        className="relative group w-full"
      >
        <div className="absolute -inset-10 gold-gradient opacity-5 blur-[100px] rounded-full group-hover:opacity-15 transition-opacity duration-1000"></div>
        <div className="relative aspect-[4/5] sm:aspect-[2/3] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl bg-[var(--theme-panel)] w-full">
          <React.Fragment>
            <ParallaxImage 
              src="https://cdn.phototourl.com/free/2026-04-23-06480b4f-666c-4c6e-b4f8-f804ae9ec6a0.jpg" 
              alt="ผู้เชี่ยวชาญด้านทองคำ รุ้งโกลด์" 
              className="w-full h-full transition-all duration-1000 ease-out animate-fade-in"
              imgClassName="object-center"
              scale={1.0}
              speed={0.03}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-premium-red/60 via-transparent to-transparent opacity-40" />
          </React.Fragment>
        </div>
        
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="absolute -bottom-10 -right-10 bg-[var(--theme-bg)] p-10 rounded-[2.5rem] border border-gold/30 shadow-[0_30px_60px_rgba(0,0,0,0.5)] hidden lg:block"
        >
          <p className="text-6xl font-serif font-bold gold-text-gradient mb-2">24+</p>
          <p className="text-[11px] uppercase tracking-[0.3em] opacity-50 font-bold">เดือนแห่งความไว้วางใจ</p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-16 bg-gold/40" />
          <span className="text-gold text-[11px] font-bold uppercase tracking-[0.4em] opacity-70">ทำไมต้องเลือกเรา</span>
        </div>
        
        <h2 className="text-5xl lg:text-7xl font-serif font-light mb-10 leading-[1.1]">
          มาตรฐานแห่ง <br />
          <span className="gold-text-gradient font-medium italic">ความจริงใจ</span>
        </h2>
        
        <p className="text-xl opacity-60 mb-16 leading-relaxed font-light text-balance">
          เราคือผู้เชี่ยวชาญด้านการรับซื้อและหลอมทองคำที่ได้รับความไว้วางใจสูงสุดในย่านดอนหัวฬ่อ อมตะนคร ชลบุรี 
          ด้วยระบบการทำงานที่โปร่งใสและยุทีธรรม พร้อมเทคโนโลยีที่ทันสมัยที่สุด
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-12">
          {[
            { title: 'ตรวจเช็คทองฟรี', desc: 'วิเคราะห์ด้วยเครื่อง X-Ray ทันสมัย แม่นยำ ทราบผลทันที', icon: <TrendingUp size={24} className="text-gold" /> },
            { title: 'มีหน้าร้านจริง', desc: 'เชื่อมั่นได้ มีหน้าร้านชัดเจน บริการโปร่งใส ตรวจสอบได้ทุกขั้นตอน', icon: <ShieldCheck size={24} className="text-gold" /> },
            { title: 'ราคายุติธรรม', desc: 'ตีราคารวดเร็ว ให้ราคาสูงตามน้ำหนักจริง ไม่กดราคาแน่นอน', icon: <Zap size={24} className="text-gold" /> },
            { title: 'บริการด้วยใจ', desc: 'ซื้อขายตรงไปตรงมา ลูกค้าประจำเพียบ เดินทางสะดวก', icon: <Users size={24} className="text-gold" /> },
          ].map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="group cursor-pointer flex flex-col bg-[var(--theme-panel)] sm:bg-transparent p-6 sm:p-0 rounded-3xl border border-gold/10 sm:border-transparent hover:bg-gold/10 transition-all duration-300 active:scale-95"
            >
              <div className="w-12 h-12 rounded-2xl border border-gold/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-gold/10 group-hover:border-gold/50 transition-all duration-500">
                {item.icon}
              </div>
              <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-gold transition-colors duration-500">{item.title}</h4>
              <p className="text-[13px] sm:text-sm opacity-60 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};




const Products = () => {
  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>({});

  const toggleCategory = (catName: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  const categories = [
    {
      name: 'ทอง (Gold) - รับซื้อทอง หลอมทอง',
      items: [
        { name: 'ทองแท้ 96.5%', desc: 'ทองคำแท่ง มาตรฐานสมาคม', image: imgProdCat1_1 },
        { name: 'ทอง 18K / 14K / 9K', desc: 'ทองเค ทองอิตาลี ทุกเปอร์เซ็นต์', image: imgProdCat1_2 },
        { name: 'ทองเก่า / ทองชำรุด', desc: 'ทองขาด ชำรุด สามารถนำมาหลอมใหม่ได้', image: imgProdCat1_3 },
        { name: 'เหรียญทองคำ', desc: 'เหรียญกษาปณ์ เหรียญที่ระลึก', image: imgProdCat1_4 },
        { name: 'ทองรูปพรรณ', desc: 'ทองที่ถูกออกแบบมาอย่างสวยงามไม่ว่าจะเป็นสร้อยคอ แหวน หรือต่างหู เข็มขัด', image: imgProdCat1_5 },
        { name: 'กรอบทอง', desc: 'เศษทองหรือกรอบพระที่ทำจากทองมีคุณค่าแม้ในขนาดเล็ก เหมาะสำหรับการหลอมใหม่', image: imgProdCat1_6 },
      ]
    },
    {
      name: 'เงิน (Silver) - รับซื้อเงินทุกชนิด',
      items: [
        { name: 'เงินแท้ 92.5% (Sterling)', desc: 'เครื่องประดับเงิน สร้อย แหวน กำไล เครื่องเงินเก่า ขันเงิน พานเงิน เงินขาด เครื่องถม', image: imgProdCat2_1 },
        { name: 'แท่งเงิน / เงินผสม', desc: 'แท่งเงินจากเมืองจีน เศษเงินจากโรงงาน', image: imgProdCat2_2 },
      ]
    },
    {
      name: 'นาก (Pink Gold)',
      items: [
        { name: 'ทองนาค / ทองชมพู', desc: 'แหวนคู่ แหวนแต่งงาน สร้อย กำไล เข็มขัดนาก', image: imgProdCat3_1 },
        { name: 'นาฬิกาข้อมือหรู', desc: 'นาฬิกาแบรนด์เนมผสมทองนาค', image: imgProdCat3_2 },
      ]
    },
    {
      name: 'ของโบราณ - รับเช่า/รับซื้อ',
      items: [
        { name: 'เบญจรงค์ / ลายคราม', desc: 'เครื่องกระเบื้องลายคราม ชุดน้ำชา', image: imgProdCat4_2 },
        { name: 'กระเพาะปลาเก่า', desc: 'รับซื้อกระเพาะปลาเก่าให้ราคาสูง', image: imgProdCat4_3 },
        { name: 'ของสะสมหายาก', desc: 'เหล้าเก่า เหล้าจีน โสม ธนบัตรไทย-จีน', image: imgProdCat4_4 },
      ]
    },
    {
      name: 'ตั๋วจำนำ',
      items: [
        { name: 'รับซื้อตั๋วจำนำ', desc: 'ให้ราคาสูง ปิดยอดไว ได้เงินทันที', image: imgProdCat5_1 },
        { name: 'ข้อมูลที่ต้องใช้', desc: 'หมายเลขตั๋ว, ชื่อผู้จำนำ, จำนวนเงิน, วันครบกำหนด, ดอกเบี้ย', image: imgProdCat5_2 },
      ]
    }
  ];

  return (
    <section id="products" className="section-padding bg-[var(--theme-panel)]">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="text-gold text-[11px] font-bold uppercase tracking-[0.4em] opacity-70">สินค้าที่รับซื้อ</span>
          </div>
          <h2 className="text-5xl lg:text-7xl font-serif font-light leading-tight">หมวดหมู่ <span className="gold-text-gradient font-medium italic">โลหะมีค่า</span></h2>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="opacity-50 max-w-md text-base leading-relaxed font-light text-balance"
        >
          เรารับซื้อโลหะมีค่าและของสะสมทุกชนิด ให้ราคาสูงตามมาตรฐานสากลและราคาตลาดโลกแบบเรียลไทม์
        </motion.p>
      </div>

      <div className="space-y-32">
        {categories.map((cat) => {
          const isExpanded = expandedCategories[cat.name];
          const initialShowCount = 2;
          const visibleItems = isExpanded ? cat.items : cat.items.slice(0, initialShowCount);
          const hasMore = cat.items.length > initialShowCount;

          return (
          <div key={cat.name}>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-serif font-bold gold-text-gradient mb-12 flex items-center gap-6"
            >
              <span className="w-12 h-[1px] bg-gold/30"></span>
              {cat.name}
            </motion.h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {visibleItems.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.1} direction="up" width="100%">
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start p-6 sm:p-8 bg-[var(--theme-bg)] rounded-[2.5rem] border border-white/5 hover:border-gold/30 hover:bg-gold/5 transition-all duration-500 group h-full">
                    <div className="w-full aspect-square sm:aspect-auto sm:w-80 sm:h-80 rounded-[2rem] overflow-hidden shrink-0 border border-gold/10 group-hover:border-gold/40 transition-colors duration-500 shadow-2xl">
                      <img 
                        src={item.image || `https://picsum.photos/seed/${item.name}/600/600`} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="pt-4 text-center sm:text-left">
                      <h4 className="font-bold text-2xl mb-4 group-hover:text-gold transition-colors duration-500 tracking-tight">{item.name}</h4>
                      <p className="text-base opacity-40 leading-relaxed font-light group-hover:opacity-80 transition-opacity duration-500">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => toggleCategory(cat.name)}
                  className="px-10 py-4 rounded-full border border-gold/40 text-gold text-sm font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all hover:scale-105 active:scale-95"
                >
                  {isExpanded ? 'ดูน้อยลง' : `ดูเพิ่มเติม (${cat.items.length - initialShowCount})`}
                </button>
              </div>
            )}
          </div>
        )})}
      </div>
    </section>
  );
};

const Blog = () => {
  const [selectedPost, setSelectedPost] = React.useState<any | null>(null);
  const [showCopyToast, setShowCopyToast] = React.useState(false);

  const posts = [
    {
      id: 'pawn-reclaim',
      title: '5 เหตุผลที่คุณต้อง ไถ่ตั๋วจำนำ ก่อนจะเสียดายไปตลอดกาล',
      date: '1 ก.พ. 2569',
      desc: 'การตัดสินใจปล่อยให้ "ทรัพย์หลุดจำนำ" เพียงเพราะเสียดายค่าดอกเบี้ย อาจเป็นการตัดสินใจที่ผิดพลาดที่สุด...',
      image: blogImage1,
      content: (
        <div className="space-y-16 text-white/80 text-lg lg:text-xl leading-[2] font-normal tracking-wide">
          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">ทำไมต้อง ไถ่ตั๋วจำนำ</h3>
            <p>ตั๋วจำนำในมือสำหรับหลายคนอาจดูเหมือนใบแจ้งหนี้ที่น่าปวดหัว เป็นสัญลักษณ์ของภาระที่ต้องจ่าย แต่ในความเป็นจริงแล้ว กระดาษแผ่นเล็กๆ นี้คือ “กุญแจ” ที่สามารถไขไปสู่โอกาสทางการเงินและมูลค่าที่ซ่อนอยู่ซึ่งหลายคนอาจไม่เคยรู้มาก่อน การตัดสินใจปล่อยให้ “ทรัพย์หลุดจำนำ” เพียงเพราะเสียดายค่าดอกเบี้ยที่จ่ายไป อาจเป็นการตัดสินใจที่ผิดพลาดที่สุดครั้งหนึ่งในชีวิตทางการเงินของคุณเลยก็ได้</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">ลบภาพจำเก่าๆ ดอกเบี้ยไม่ใช่เงินที่เสียเปล่า</h4>
            <p>ความคิดแรกที่ทำให้คนส่วนใหญ่ท้อใจและไม่อยากไป ไถ่ตั๋วจำนำ ก็คือ “เสียดายดอกเบี้ยที่จ่ายไปตั้งเยอะ” แต่ในโลกการเงินแล้ว นี่คือมุมมองที่อาจจะผิดพลาดไปหน่อย ดอกเบี้ยที่คุณจ่ายให้กับโรงรับจำนำ ไม่ใช่เงินที่สูญเปล่า แต่มันคือ “ค่าบริการ” สำหรับการเข้าถึงเงินสดฉุกเฉินในวันที่คุณต้องการมันมากที่สุด มันคือค่าเช่าสภาพคล่องทางการเงินที่ช่วยให้คุณผ่านพ้นวิกฤตมาได้</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">กำไรจากส่วนต่างราคาทอง</h4>
            <p>นี่คือเหตุผลข้อที่ทรงพลังที่สุดและเป็นสิ่งที่คนส่วนใหญ่มองข้ามไปโดยสิ้นเชิง โดยเฉพาะกับสินทรัพย์อย่าง “ทองคำ” ตั๋วจำนำส่วนใหญ่มีอายุ 4 เดือน บวกกับระยะเวลาผ่อนผันอีก 30 วัน รวมๆ แล้วเกือบครึ่งปี ซึ่งเป็นเวลาที่นานพอที่ราคาทองในตลาดโลกจะผันผวนและอาจพุ่งสูงขึ้นอย่างมหาศาล</p>
            <div className="bg-[var(--theme-bg)] p-8 rounded-3xl border border-gold/20 my-8">
              <p className="font-bold text-gold text-2xl mb-4 italic">ตัวอย่างสถานการณ์:</p>
              <p>ถ้าคุณจำนำทองไว้ที่บาทละ 28,000 บาท เมื่อ 5 เดือนก่อน แต่ราคาวันนี้พุ่งไปที่ 40,000 บาท การไถ่ถอนออกมาแล้วนำไปขายทันที จะทำให้คุณได้กำไรส่วนต่างนับหมื่นบาท แม้จะหักลบค่าดอกเบี้ยแล้วก็ตาม!</p>
            </div>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">มูลค่าทางใจที่เงินซื้อคืนไม่ได้</h4>
            <p>ไม่ใช่ทรัพย์สินทุกชิ้นที่จะวัดค่าเป็นตัวเงินได้เสมอไป ของบางอย่างมีมูลค่าทางจิตใจที่ประเมินค่าไม่ได้ เช่น แหวนแต่งงานวงแรก หรือมรดกตกทอดจากครอบครัว เมื่อไหร่ก็ตามที่มัน “หลุดจำนำ” ไปแล้ว มันจะถูกนำออกขายทอดตลาด และคุณจะไม่มีโอกาสได้มันกลับคืนมาอีกเลยตลอดชีวิต</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">ตาข่ายนิรภัยทางกฎหมายที่คุณอาจไม่เคยรู้</h4>
            <p>ตามพระราชบัญญัติโรงรับจำนำ พ.ศ. 2505 หากทรัพย์สินหลุดจำนำและถูกขายทอดตลาดได้ราคาสูงกว่าหนี้สิน (เงินต้น + ดอกเบี้ย) ส่วนต่างที่เหลือจะต้องตกเป็นของคุณ อย่างไรก็ตาม กระบวนการติดตามขอรับเงินคืนอาจมีความยุ่งยากซับซ้อน ดังนั้นการไป ไถ่ตั๋วจำนำ ด้วยตัวเองจึงเป็นทางเลือกที่คุ้มค่าที่สุด</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">ทองคือเครื่องมือทางการเงินฉุกเฉิน</h4>
            <p>การมีทองคำอยู่ในมือเหมือนมี “กองทุนฉุกเฉินสำรอง” ในวันที่คุณจำเป็นต้องใช้เงินด่วนอีกครั้งในอนาคต คุณก็สามารถนำทรัพย์สินชิ้นเดิมนี้กลับไปใช้บริการได้อีก แต่ถ้าปล่อยให้หลุดจำนำไป คุณก็ได้ทำลายเครื่องมือทางการเงินชิ้นสำคัญของคุณทิ้งไปอย่างถาวร</p>
          </section>

          <p className="font-bold text-gold italic mt-12 text-2xl">ดังนั้น ครั้งต่อไปที่คุณมองตั๋วจำนำในมือ อย่ามองว่ามันเป็นแค่ใบแจ้งหนี้ แต่จงมองว่ามันคือบัตรเชิญให้คุณกลับไปคว้าโอกาสทางการเงินและสมบัติล้ำค่าของคุณกลับคืนมา</p>
        </div>
      )
    },
    {
      id: 'gold-melting-benefit',
      title: 'หลอมทองขายคุ้มกว่าจริงไหม? ต่างกับขายที่ร้านทองยังไง',
      date: '10 เม.ย. 2569',
      desc: 'เจาะลึกข้อดีและข้อเสียของการหลอมทองก่อนขาย ทำไมถึงได้ราคาต่างกับการขายที่ร้านทองปกติ...',
      image: blogImage2,
      content: (
        <div className="space-y-16 text-white/80 text-lg lg:text-xl leading-[2] font-normal tracking-wide">
          <section className="space-y-6">
            <p>เมื่อถึงคราวต้องเปลี่ยนทองรูปพรรณในมือให้เป็นเงินสด คำถามสุดคลาสสิกที่ผุดขึ้นมาในหัวก็คือ ควรจะเดินตรงเข้าร้านทองที่คุ้นเคย หรือจะลองเอาไป “หลอม” ที่โรงหลอมตามที่เขาว่ากันดี? หลายคนอาจเคยได้ยินมาว่าการหลอมทองอาจให้ราคาที่ดีกว่า แต่ในขณะเดียวกันก็มีความเสี่ยงที่ซ่อนอยู่ วันนี้เราจะมาผ่าลึกถึงแก่นของทั้งสองวิธีนี้ เพื่อตอบคำถามที่ว่า หลอมทองขายคุ้มกว่าจริงไหม</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">ขายที่ร้านทอง: วิธีมาตรฐานที่คุ้นเคย</h3>
            <p>นี่คือวิธีที่ตรงไปตรงมาและคนส่วนใหญ่เลือกใช้ กระบวนการไม่มีอะไรซับซ้อน พนักงานจะนำทองของคุณไปชั่งน้ำหนัก ตรวจสอบตราประทับหรือโลโก้ของร้านผู้ผลิต แล้วแจ้งราคาที่จะรับซื้อคืน</p>
            <p className="mt-4">ร้านทองจะใช้ “ราคารับซื้อคืนทองคำแท่ง” เป็นฐานในการคำนวณเสมอ แต่สำหรับทองรูปพรรณ จะมีการหักค่าใช้จ่ายที่เรียกว่า “ค่าหลอม” หรือ “ค่าดำเนินการ” ซึ่งตามประกาศของสมาคมค้าทองคำกำหนดไว้ว่าสามารถหักได้สูงสุดไม่เกิน 5%</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">หลอมทองขาย คืออะไร</h3>
            <p>คือการนำทองของเราไปที่ “โรงหลอม” โดยตรง กระบวนการหลอมคือการนำทองรูปพรรณไปให้ความร้อนสูงกว่า 1,000 องศาเซลเซียส จนละลายกลายเป็นของเหลว จากนั้นจะถูกเทออกมาเป็น “ก้อนทอง” แล้วโรงหลอมจะนำก้อนทองนั้นไปทำการวิเคราะห์เพื่อหา “เปอร์เซ็นต์ทองที่แท้จริง”</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">เดิมพันวัดเปอร์เซ็นต์ทอง</h4>
            <p>ทองรูปพรรณ 96.5% ไม่ได้หมายความว่ามีเนื้อทองคำบริสุทธิ์อยู่ 96.5% เป๊ะๆ ทั้งเส้น เพราะต้องมี "น้ำประสานทอง" เมื่อนำไปหลอม โลหะเจือปนเหล่านี้จะถูกเผาไหม้และระเหยไป ทำให้เปอร์เซ็นต์ทองที่วัดได้มักจะอยู่ที่ประมาณ 93-94% เท่านั้น</p>
          </section>

          <section className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white mb-4">จุดพิจารณาที่ห้ามพลาด เมื่อทองถูกหลอม</h4>
            <ul className="list-disc pl-8 space-y-4">
              <li><span className="text-gold font-bold">การถูกมัดมือชก:</span> เมื่อทองกลายเป็นก้อนไร้รูปทรง คุณแทบไม่มีทางเลือกอื่นนอกจากต้องขายให้กับโรงหลอมนั้นๆ</li>
              <li><span className="text-gold font-bold">ร้านทองไม่รับซื้อ:</span> ไม่มีร้านทองที่ไหนอยากเสี่ยงรับซื้อ “ก้อนทอง” ที่ไม่รู้ที่มาที่ไปและตรวจสอบได้ยาก</li>
              <li><span className="text-gold font-bold">มูลค่าแบรนด์หายไป:</span> ตราประทับหรือโลโก้ที่เป็นเครื่องหมายการันตีคุณภาพหายไปพร้อมกับการหลอม</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">สรุปแล้ว หลอมทองขายคุ้มกว่าจริงไหม?</h3>
            <p>สำหรับทองรูปพรรณ 96.5% ทั่วไป คำตอบคือ <span className="text-red-400 font-bold">“ไม่คุ้ม และเสี่ยงกว่ามาก”</span> การขายคืนที่ร้านทองเป็นการขาย “สถานะความเป็นทองรูปพรรณที่มีแบรนด์” ซึ่งมีความแน่นอนกว่า</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">แล้วเมื่อไหร่ที่ควรนำทองไปหลอม?</h3>
            <p>การหลอมทองจะคุ้มค่าในกรณีที่เป็นทองประเภทที่ไม่ใช่มาตรฐาน 96.5%:</p>
            <ul className="list-disc pl-8 space-y-4 mt-6">
              <li><span className="text-white font-bold">ทองเปอร์เซ็นต์ต่ำ:</span> เช่น กรอบพระทอง 90, แหวนรุ่นเก่า</li>
              <li><span className="text-white font-bold">เครื่องประดับที่มีส่วนประกอบอื่น:</span> เช่น แหวนพลอย, แหวนเพชร</li>
              <li><span className="text-white font-bold">ทอง K และนาค (Nak):</span> เพื่อตรวจสอบสัดส่วนทองคำที่แท้จริง</li>
            </ul>
          </section>
        </div>
      )
    },
    {
      id: 'gold-price-trends-2026',
      title: 'ราคาทอง 2569 จะไปถึงไหน? เจาะลึกปัจจัยหนุนราคาทองคำโลก',
      date: '15 เม.ย. 2569',
      desc: 'วิเคราะห์ทิศทางราคาทองคำปี 2569 ปัจจัยเงินเฟ้อ ดอกเบี้ย และความต้องการจากธนาคารกลางทั่วโลก...',
      image: blogImage3,
      content: (
        <div className="space-y-16 text-white/80 text-lg lg:text-xl leading-[2] font-normal tracking-wide">
          <section className="space-y-6">
            <p>คำถามที่ว่า ราคาทอง 2569 จะไปถึงไหน กลายเป็นหัวข้อสนทนาสุดฮิต ยิ่งเห็นราคาขยับขึ้นทำสถิติใหม่แทบไม่เว้นวัน ก็ยิ่งทำให้ใจสั่นว่าทองในมือเราจะพุ่งทะยานไปไกลแค่ไหน การจะคาดเดาอนาคตของทองคำได้นั้น ไม่ใช่เรื่องของโชคชะตา แต่มันคือการทำความเข้าใจ “เกมใหญ่” ที่กำลังเกิดขึ้นบนเวทีโลก</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">เงินในกระเป๋าเล็กลง แต่ทำไมทองในตู้เซฟถึงโตขึ้น?</h3>
            <p>ปรากฏการณ์นี้เรียกว่า “เงินเฟ้อ” ซึ่งคือภาวะที่ค่าของเงินกระดาษลดลงเรื่อยๆ ตามกาลเวลา ทองคำถูกยอมรับมานานหลายพันปีในฐานะ “เงินที่แท้จริง” (Real Money) ที่ไม่สามารถพิมพ์เพิ่มขึ้นมาได้ตามใจชอบ ผู้คนจึงมองหาสินทรัพย์ที่จะช่วย “รักษามูลค่า” ความมั่งคั่งของตัวเองไว้ ซึ่งไม่มีอะไรจะดีไปกว่าทองคำ</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">เกมดอกเบี้ยของธนาคารกลาง ทำไมเราต้องแคร์?</h3>
            <p>การตัดสินใจเรื่อง “ดอกเบี้ย” ของธนาคารกลางสหรัฐฯ (The Fed) ส่งผลต่อราคาทองคำโดยตรง:</p>
            <ul className="list-disc pl-8 space-y-4 mt-6">
              <li><span className="text-white font-bold">ถ้าดอกเบี้ยสูง:</span> เงินจะชอบไปนอนนิ่งๆ ในธนาคาร ทองคำจะดูไม่น่าสนใจเพราะไม่มีดอกเบี้ย</li>
              <li><span className="text-white font-bold">ถ้าดอกเบี้ยต่ำ:</span> ผู้คนจะย้ายเงินออกจากธนาคารมาซื้อทองเก็บไว้เพื่อรักษามูลค่า ทำให้ราคาทองพุ่งตาม</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">ใครบ้างที่กำลังกว้านซื้อทอง?</h3>
            <p>ไม่ใช่แค่ประชาชนทั่วไป แต่มี “ผู้เล่นรายใหญ่” ที่กำลังไล่เก็บทองอย่างต่อเนื่อง:</p>
            <ul className="list-disc pl-8 space-y-4 mt-6">
              <li><span className="text-gold font-bold">ธนาคารกลางทั่วโลก:</span> โดยเฉพาะจีน อินเดีย และตุรกี ที่ต้องการลดการพึ่งพาสกุลเงินดอลลาร์</li>
              <li><span className="text-gold font-bold">อุตสาหกรรมไฮเทค:</span> ทองคำเป็นส่วนประกอบสำคัญในสมาร์ทโฟนและรถยนต์ไฟฟ้า</li>
              <li><span className="text-gold font-bold">วัฒนธรรมและเทศกาล:</span> โดยเฉพาะในอินเดียและจีนที่ใช้ทองคำในพิธีสำคัญอย่างสม่ำเสมอ</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">ทองในโลกมีจำกัด แล้วเขาขุดเพิ่มทันไหม?</h3>
            <p>เรากำลังเข้าสู่จุดที่เรียกว่า “Peak Gold” หรือจุดที่ปริมาณการผลิตทองคำจากเหมืองทั่วโลกถึงจุดสูงสุดและจะเริ่มลดลง เนื่องจากหาเหมืองใหม่ยากขึ้น ต้นทุนการขุดสูงขึ้น และใช้เวลาพัฒนานานนับสิบปี เมื่อของมีจำกัดแต่คนอยากได้เยอะขึ้น ราคาย่อมมีแนวโน้มสูงขึ้นในระยะยาว</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-gold mb-6">สรุปแล้ว ราคาทองจะพุ่งไหม?</h3>
            <p>ทองคำมีปัจจัยพื้นฐานที่แข็งแกร่งรองรับหลายด้าน ทำให้แนวโน้มระยะยาวยังคงดูสดใส เหมาะสำหรับการ “ถือยาว” เพื่อรักษามูลค่าความมั่งคั่งจากเงินเฟ้อ มากกว่าการเก็งกำไรระยะสั้น</p>
          </section>
        </div>
      )
    }
  ];
  const handleShare = async (title: string, text: string) => {
    const shareData = {
      title: `รุ้งโกลด์: ${title}`,
      text: text,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 3000);
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <section id="blog" className="section-padding relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {showCopyToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-gold text-premium-red px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2"
          >
            <Share2 size={18} /> คัดลอกลิงก์เรียบร้อยแล้ว!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
        <Reveal>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-bold uppercase tracking-widest">คลังความรู้</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-serif font-light">บทความ <span className="gold-text-gradient font-medium italic">& สาระน่ารู้</span></h2>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <button 
            className="text-gold font-bold flex items-center gap-2 hover:gap-4 transition-all group"
            aria-label="ดูบทความทั้งหมด"
          >
            <span>ดูทั้งหมด</span> <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {posts.map((post, i) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer flex flex-col"
            onClick={() => setSelectedPost(post)}
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-8 border border-gold/10 relative">
              <img 
                src={post.image.includes('/') || post.image.includes('data:') ? post.image : `https://picsum.photos/seed/${post.image}/800/600`} 
                alt={post.title} 
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-red-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare(post.title, post.desc);
                  }}
                  className="w-12 h-12 rounded-full bg-[var(--theme-bg)] border border-gold/30 text-gold flex items-center justify-center hover:bg-gold hover:text-premium-red transition-all shadow-2xl"
                  title="แชร์บทความ"
                >
                  <Share2 size={20} />
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] px-3 py-1 bg-gold/10 rounded-full border border-gold/20">{post.date}</span>
              <div className="h-px flex-grow bg-gold/10" />
            </div>
            
            <h4 className="text-2xl font-serif font-bold mb-4 group-hover:text-gold transition-colors leading-tight">{post.title}</h4>
            <p className="text-sm opacity-50 line-clamp-2 leading-relaxed mb-6 font-light">{post.desc}</p>
            
            <div className="mt-auto pt-6 border-t border-gold/10 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-gold transition-colors">
                อ่านบทความ <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 lg:p-8 bg-[var(--theme-bg)]"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-theme-bg w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold/30 shadow-2xl transition-colors duration-500"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[var(--theme-header-bg)] p-4 lg:p-6 border-b border-gold/10 flex justify-between items-center z-10 transition-colors">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="flex items-center gap-2 text-gold font-bold hover:text-white transition-colors"
                  >
                    <ArrowLeft size={20} /> กลับ
                  </button>
                  <div className="h-6 w-px bg-gold/20 hidden sm:block"></div>
                  <p className="text-xs text-gold/60 font-bold uppercase tracking-widest hidden sm:block transition-colors">กำลังอ่าน: {selectedPost.title}</p>
                </div>
                <div className="flex gap-2 text-theme-text transition-colors">
                  <button 
                    onClick={() => handleShare(selectedPost.title, selectedPost.desc)}
                    className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center hover:bg-gold/20 transition-colors"
                    title="แชร์บทความ"
                  >
                    <Share2 size={20} />
                  </button>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="w-10 h-10 rounded-full bg-[var(--theme-panel)] text-white flex items-center justify-center hover:bg-gold hover:text-black border border-gold/10 transition-colors"
                    title="ปิด"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-6 lg:p-12">
                <img 
                  src={selectedPost.image.includes('/') || selectedPost.image.includes('data:') ? selectedPost.image : `https://picsum.photos/seed/${selectedPost.image}/1200/600`} 
                  alt={selectedPost.title} 
                  className="w-full aspect-video object-cover rounded-2xl mb-8 border border-gold/10 shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <p className="text-gold font-bold uppercase tracking-widest mb-4">{selectedPost.date} • บทความ</p>
                <h2 className="text-3xl lg:text-5xl font-bold mb-8 leading-tight gold-text-gradient">{selectedPost.title}</h2>
                <div className="prose prose-invert max-w-none text-theme-text transition-colors">
                  {selectedPost.content}
                </div>
                
                <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col lg:flex-row justify-between items-center gap-6">
                  <div className="text-center lg:text-left transition-colors">
                    <p className="text-gold font-bold mb-1">สนใจขายทองหรือไถ่ถอนตั๋วจำนำ?</p>
                    <p className="text-sm opacity-60 text-theme-text transition-colors">ติดต่อเราเพื่อประเมินราคาที่ดีที่สุดได้ทันที</p>
                  </div>
                  <div className="flex gap-4">
                    <button className="gold-gradient text-premium-red font-bold px-6 py-3 rounded-full shadow-lg shadow-gold/20 hover:scale-105 transition-transform">
                      โทรเลย
                    </button>
                    <button className="bg-[#06C755] text-white font-bold px-8 py-3 rounded-full flex items-center justify-center gap-3 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(6,199,85,0.5)]">
                      <MessageCircle size={18} />
                      แอดไลน์
                    </button>
                  </div>
                </div>

                {/* Comment Section Integration */}
                <CommentSection postId={selectedPost.id} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: 'Wasu',
      text: 'เดินทางสะดวก ร้านได้มาตรฐานมากๆ ราคาไม่มีบวก กด ได้ราคาดีตามราคาทองที่นำมา ลองรวดเร็วสะดวกมากๆ เลยครับ แนะนำสำหรับคนที่อยู่แถวชลบุรีหรืออมตะนครครับ บริการเป็นกันเองมาก',
      rating: 5,
       role: 'ลูกค้าจริง'
    },
    {
      name: 'Duangphon',
      text: 'บริการดี พนักงานน่ารัก ประทับใจมาก สมกับที่เดินทางมาไกล ไม่ผิดหวังเลย มาร้านนี้เลยค่ะ ให้ราคาดีกว่าที่อื่นจริงๆ ค่ะ ประทับใจการบริการที่ยิ้มแย้มแจ่มใส',
      rating: 5,
      role: 'ลูกค้าจริง'
    },
    {
      name: 'นิรรัตน์',
      text: 'ที่นี่พนักงานบริการดีมากนะ สุภาพ ราคาดีด้วย มีเครื่องตรวจเปอร์เซ็นต์ให้เราดูในตรวจด้วย ทำให้เรามั่นใจในคุณภาพทองของเราจริงๆ ไม่มีการกดราคาแน่นอน',
      rating: 5,
      role: 'ลูกค้าจริง'
    },
    {
      name: 'Somchai',
      text: 'ประทับใจมากครับ ให้ราคาสูงกว่าร้านอื่นในย่านนี้ บริการรวดเร็วทันใจมาก แนะนำเลยครับ ใครมีทองเก่าหรือชำรุดเอามาขายที่นี่ได้ราคาดีแน่นอน',
      rating: 5,
      role: 'ลูกค้าจริง'
    },
    {
      name: 'Kanya',
      text: 'ร้านสวย สะอาด พนักงานต้อนรับดีมากค่ะ มาขายทองเคที่นี่ได้ราคาดีกว่าที่คิดไว้เยอะเลย ขอบคุณมากนะคะสำหรับคำแนะนำดีๆ',
      rating: 5,
      role: 'ลูกค้าจริง'
    }
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
    setExpandedIndex(null);
  };
  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setExpandedIndex(null);
  };

  return (
    <section className="section-padding overflow-hidden bg-[var(--theme-bg)] relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.05),transparent_50%)]" />
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8 relative z-10">
        <Reveal>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-bold uppercase tracking-widest">รีวิวจากลูกค้า</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-serif font-light">เสียงตอบรับ <span className="gold-text-gradient font-medium italic">ที่ไว้วางใจ</span></h2>
          </div>
        </Reveal>
        
        <Reveal delay={0.2} direction="right">
          <div className="flex flex-col items-end gap-6">
            <div className="flex items-center gap-4 bg-[var(--theme-panel)] px-6 py-3 rounded-full border border-gold/20">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
              </div>
              <span className="text-sm font-bold">คะแนน 4.9/5</span>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-premium-red transition-all group"
              >
                <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-premium-red transition-all group"
              >
                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative z-10">
        <div 
          className="flex gap-8 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ transform: `translateX(-${activeIndex * (100 / (!mounted ? 3 : ((typeof window !== 'undefined' ? window.innerWidth : 1024) >= 1024 ? 3 : 1)))}%)` }}
        >
          {reviews.map((review, i) => (
            <div key={i} className="min-w-full lg:min-w-[calc(33.333%-21.33px)] card-premium flex flex-col p-10">
              <div className="mb-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className={`text-lg font-light leading-relaxed italic opacity-80 ${expandedIndex === i ? '' : 'line-clamp-4'}`}>
                  "{review.text}"
                </p>
                {review.text.length > 120 && (
                  <button 
                    onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                    className="text-gold text-xs font-bold mt-4 hover:underline"
                  >
                    {expandedIndex === i ? 'แสดงน้อยลง' : 'อ่านรีวิวฉบับเต็ม'}
                  </button>
                )}
              </div>
              
              <div className="mt-auto pt-8 border-t border-gold/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-serif text-xl font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gold/60">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-3 mt-16">
          {reviews.map((_, i) => (
            <button 
              key={i}
              onClick={() => {
                setActiveIndex(i);
                setExpandedIndex(null);
              }}
              className={`h-1 rounded-full transition-all duration-500 ${activeIndex === i ? 'w-12 bg-gold' : 'w-4 bg-gold/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProofGallery = () => {
  const images = [
    { src: imgSocial1, title: 'รับเงินสดเต็มจำนวน' },
    { src: imgSocial2, title: 'บริการสุดประทับใจ' },
    { src: imgSocial3, title: 'ตรวจเช็คเปอร์เซ็นต์ทอง' }
  ];

  return (
    <section className="section-padding py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gold/5 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 text-gold mb-6 text-xs uppercase tracking-widest font-bold">
            <CheckCircle2 size={14} />
            Real Authenticity
          </div>
          <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tight mb-4">
             ภาพบรรยากาศ<span className="text-gold">ผู้ใช้บริการจริง</span>
          </h2>
          <p className="text-sm lg:text-base opacity-70 max-w-2xl mx-auto">
             มั่นใจได้ในทุกธุรกรรม เสียงตอบรับและรอยยิ้มจากลูกค้าจริงที่นำทองมาประเมิน ขาย หรือจำนำกับรุ้งโกลด์
          </p>
        </motion.div>

        {/* Horizontal Scroll on Mobile, Grid on Desktop */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-2 lg:grid-cols-3 gap-6 pb-8 lg:pb-0 hide-scrollbar snap-x snap-mandatory">
          {images.map((img, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="relative group w-72 lg:w-auto h-56 lg:h-72 rounded-2xl overflow-hidden border border-gold/20 flex-shrink-0 snap-center cursor-pointer"
             >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-75 group-hover:brightness-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                   <div className="flex items-center gap-2">
                       <CheckCircle2 size={14} className="text-gold" />
                       <span className="text-sm font-bold text-white tracking-wider">{img.title}</span>
                   </div>
                   <div className="h-0.5 w-12 bg-gold/50 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    {
      question: "ต้องเตรียมเอกสารอะไรบ้างในการขายทอง?",
      answer: "เพียงใช้บัตรประชาชนตัวจริง (หรือพาสปอร์ตสำหรับชาวต่างชาติ) เพื่อทำธุรกรรมตามกฎหมายครับ เราเก็บรักษาข้อมูลลูกค้าเป็นความลับสูงสุด"
    },
    {
      question: "ทองขาด ทองดำ ทองลอก หรือไม่มีใบเสร็จ รับไหม?",
      answer: "รับครับ! เรารับซื้อทองทุกสภาพ ไม่ว่าจะขาด ดำ ลอก หรือชำรุด เพราะเราประเมินที่เนื้อทองบริสุทธิ์ 100% ด้วยเครื่อง X-ray ไม่จำเป็นต้องมีใบรับประกันก็ขายได้เลย"
    },
    {
      question: "ร้านทั่วไปให้ราคาต่างกับที่นี่ (ร้านหลอมทอง) ยังไง?",
      answer: "ร้านทองทั่วไปมักหักค่ากำเหน็จและเปอร์เซ็นต์ยิบย่อย เพราะเขาต้องนำไปส่งหลอมต่ออีกทอด แต่ที่รุ้งโกลด์ เราเป็น 'ร้านหลอมทอง' โดยตรง คุณจะได้ราคาเต็มๆ เนื้อทองเน้นๆ ไม่มีหักค่าใช้จ่ายแอบแฝง ได้เงินเยอะกว่าแน่นอน!"
    },
    {
      question: "ขั้นตอนการประเมินราคานานไหม?",
      answer: "รวดเร็วมากครับ ปกติใช้เวลาเพียง 5-10 นาที โดยผู้เชี่ยวชาญจะตรวจสอบเปอร์เซ็นต์ทองด้วยเครื่องมือทันสมัยต่อหน้าคุณ พร้อมอธิบายรายละเอียดทุกขั้นตอน"
    },
    {
      question: "ได้รับเงินช่องทางไหนบ้าง?",
      answer: "คุณสามารถเลือกรับเป็นเงินสดทันที หรือโอนเข้าบัญชีธนาคารทุกสาขาโดยไม่มีค่าธรรมเนียม เพื่อความสะดวกและปลอดภัยของคุณครับ"
    }
  ];

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <Reveal>
            <span className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-4 block">คำถามที่พบบ่อย</span>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="text-4xl lg:text-6xl font-serif font-light mb-6">
              สิ่งที่คุณ <span className="gold-text-gradient italic">อยากรู้</span>
            </h2>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/40 max-w-xl mx-auto font-light">
              รวบรวมคำถามที่ลูกค้าสอบถามเข้ามาบ่อยที่สุด เพื่อความชัดเจนและโปร่งใสในการให้บริการของเรา
            </p>
          </Reveal>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group rounded-3xl border transition-all duration-500 overflow-hidden ${
                openIndex === i 
                  ? 'bg-[var(--theme-panel)] border-gold/30 shadow-2xl shadow-gold/5' 
                  : 'bg-[var(--theme-bg)] border-white/5 hover:border-gold/20'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-7 flex items-center justify-between text-left"
              >
                <span className={`text-lg lg:text-xl font-medium transition-colors duration-300 ${openIndex === i ? 'text-gold' : 'text-white/80'}`}>
                  {faq.question}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
                  openIndex === i ? 'bg-gold border-gold text-premium-red rotate-180' : 'bg-[var(--theme-panel)] border-gold/10 text-gold'
                }`}>
                  <ChevronDown size={20} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="px-8 pb-8 text-white/60 leading-relaxed font-light text-lg">
                      <div className="h-px w-12 bg-gold/30 mb-6" />
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LineCTA = () => (
  <section className="section-padding">
    <div className="relative bg-[var(--theme-panel)] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold/5 blur-[100px] rounded-full" />
      
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 lg:gap-20 items-center p-8 lg:p-24 relative z-10">
        <Reveal direction="right" width="100%">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-bold uppercase tracking-widest">ประเมินราคาทันที</span>
            </div>
            
            <h2 className="text-4xl lg:text-7xl font-serif font-light mb-8 leading-tight">
              พร้อมเปลี่ยนทองเป็น <br />
              <span className="gold-text-gradient font-medium italic">เงินสดหรือยัง?</span>
            </h2>
            
            <p className="text-lg opacity-60 mb-12 max-w-md leading-relaxed font-light">
              เราให้ราคาที่สูงและรวดเร็ว สามารถรอรับเงินสดได้ทันที ติดต่อเราวันนี้เพื่อเริ่มต้นการประเมินราคาทองคำของคุณแบบออนไลน์
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <motion.a 
                href="https://lin.ee/92Ug9H3" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 25px rgba(6, 199, 85, 0.6)",
                }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#06C755] text-white font-bold px-8 py-5 rounded-full flex items-center justify-center gap-4 transition-all shadow-2xl shadow-green-500/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="bg-white p-2 rounded-full shadow-lg group-hover:bg-white transition-colors">
                  <MessageCircle size={22} className="text-[#06C755] group-hover:rotate-12 transition-transform" /> 
                </div>
                <div className="flex flex-col items-start leading-none relative z-10">
                  <span className="text-[10px] uppercase tracking-widest font-black mb-1 group-hover:text-white transition-colors">แอดไลน์</span>
                  <span className="text-xl tracking-tight">@999runggold</span>
                </div>
              </motion.a>

              <motion.a 
                href="tel:0928749556" 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(212, 175, 55, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="gold-gradient text-premium-red font-bold px-8 py-5 rounded-full flex items-center justify-center gap-4 transition-all shadow-2xl shadow-gold/20 group"
              >
                <div className="bg-white p-2 rounded-full shadow-lg shrink-0 group-hover:bg-white transition-colors">
                  <Phone size={22} className="text-premium-red group-hover:rotate-12 transition-transform" /> 
                </div>
                <div className="flex flex-col items-start leading-none whitespace-nowrap relative z-10">
                  <span className="text-[10px] uppercase tracking-widest font-black mb-1 opacity-80">โทรเลย</span>
                  <span className="text-xl tracking-tight">092-874-9556</span>
                </div>
              </motion.a>

              {/* Facebook Button */}
              <motion.a 
                href="https://www.facebook.com/profile.php?id=61584154834667" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 25px rgba(37, 99, 235, 0.6)",
                }}
                whileTap={{ scale: 0.98 }}
                className="col-span-1 sm:col-span-2 lg:col-span-2 bg-blue-600 text-white font-bold px-8 py-5 rounded-full flex items-center justify-center gap-4 transition-all shadow-2xl shadow-blue-600/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="bg-white p-2 rounded-full shadow-lg group-hover:bg-white transition-colors">
                  <Facebook size={22} className="text-blue-600 group-hover:rotate-12 transition-transform" /> 
                </div>
                <div className="flex flex-col items-center leading-none relative z-10 text-center">
                  <span className="text-[10px] uppercase tracking-widest font-black mb-1 group-hover:text-white transition-colors">ประเมินราคาฟรีผ่าน</span>
                  <span className="text-xl tracking-tight">Facebook</span>
                </div>
              </motion.a>
            </div>
          </div>
        </Reveal>

        <div className="relative flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, rotate: 0 }}
            className="relative w-full max-w-sm group cursor-pointer"
          >
            <div className="absolute -inset-8 gold-gradient opacity-10 blur-[60px] rounded-full group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white p-8 rounded-[3rem] shadow-2xl border-[12px] border-premium-red-dark transform -rotate-3 group-hover:rotate-0 transition-transform duration-700">
              <div className="text-center mb-8">
                <p className="text-premium-red font-serif font-bold text-3xl italic mb-1">รุ้งโกลด์</p>
                <p className="text-premium-red/40 text-[10px] uppercase tracking-widest font-bold">บัญชีไลน์อย่างเป็นทางการ</p>
              </div>
              
              <div className="relative overflow-hidden group/qr">
                <div className="aspect-square bg-gray-50 rounded-3xl mb-8 flex items-center justify-center overflow-hidden border border-gray-100 transition-all group-hover/qr:scale-[1.02]">
                  <img 
                    src={imgQRLine} 
                    alt="คิวอาร์โค้ด ไลน์" 
                    className="w-full h-full p-6 transition-transform duration-500 group-hover/qr:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/qr:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
                      <ExternalLink size={20} className="text-green-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-2 flex flex-col items-center gap-1">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-green-500/10 rounded-full border border-green-500/20 mb-2">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-green-600 text-[11px] font-bold uppercase tracking-widest">แสกนเพื่อประเมินราคาฟรี</p>
                </div>
                <p className="text-[11px] text-green-500/60 font-bold uppercase tracking-widest">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</p>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 bg-[var(--theme-bg)] p-6 rounded-3xl shadow-2xl border border-gold/30 hidden lg:block"
            >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-premium-red shadow-lg shadow-gold/20">
                   <Zap size={24} />
                 </div>
                 <div>
                   <p className="text-white font-bold text-xl leading-none mb-1">การันตี</p>
                   <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">ตอบกลับใน 5 นาที</p>
                 </div>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const BranchCard = ({ branch, handleCopy }: { branch: any, handleCopy: (text: string) => void }) => {
  const [showInteractiveMap, setShowInteractiveMap] = React.useState(false);

  return (
    <div className="group">
      <div className="card-premium p-8 h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h4 className="text-xl font-bold text-white group-hover:text-gold transition-colors">{branch.name}</h4>
          <a 
            href={branch.mapUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gold hover:bg-gold hover:text-premium-red transition-all"
          >
            <ExternalLink size={18} />
          </a>
        </div>
        
        <div className="space-y-4 mb-8 flex-grow">
          <div className="flex gap-4 cursor-pointer group/address" onClick={() => handleCopy(branch.address)}>
            <MapPin size={18} className="text-gold shrink-0 mt-1" />
            <p className="text-sm opacity-50 leading-relaxed group-hover/address:opacity-100 group-hover/address:text-gold transition-all">{branch.address}</p>
          </div>
          <div className="flex gap-4 cursor-pointer group/hours" onClick={() => handleCopy(branch.hours)}>
            <Clock size={18} className="text-gold shrink-0 mt-1" />
            <p className="text-sm opacity-50 group-hover/hours:opacity-100 group-hover/hours:text-gold transition-all">{branch.hours}</p>
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-4 mt-auto">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">แผ่นที่ (Map)</span>
          <button 
            aria-label="Toggle Interactive Map"
            onClick={() => setShowInteractiveMap(!showInteractiveMap)}
            className="text-[10px] uppercase tracking-wider font-bold bg-white/5 hover:bg-gold/20 text-gold px-4 py-2 rounded-full transition-all border border-gold/10"
          >
            {showInteractiveMap ? 'ซ่อนแผนที่นำทาง' : 'เปิดแผนที่นำทาง (Interactive)'}
          </button>
        </div>

        <div className="aspect-video rounded-2xl overflow-hidden border border-gold/10 transition-all duration-700 relative bg-black/20 group-hover:border-gold/30">
          <AnimatePresence mode="wait">
            {showInteractiveMap ? (
              <motion.div 
                key="interactive" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <iframe 
                  title={`แผนที่สาขา ${branch.name}`}
                  src={branch.embedUrl}
                  className="w-full h-full border-0 absolute inset-0"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            ) : (
              <motion.div 
                key="static" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                transition={{ duration: 0.5 }}
                className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
                onClick={() => setShowInteractiveMap(true)}
              >
                <img 
                  src={imgStaticMap} 
                  alt={`แผนที่เส้นทางสาขา ${branch.name}`} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/20 backdrop-blur-md flex items-center justify-center border border-gold/30">
                      <MapPin size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gold">แตะเพื่อนำทาง</p>
                      <p className="text-[10px] text-white/50">เปิด Google Maps แบบโต้ตอบ</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  const { mobilePage } = useMobileNav();
  const [showCopyToast, setShowCopyToast] = React.useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setShowCopyToast(true);
      setTimeout(() => setShowCopyToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const branches = [
    {
      name: 'สาขา 1: ดอนหัวฬ่อ',
      address: '68 20 ม.5 ดอนหัวฬ่อ เมือง ชลบุรี 20000',
      hours: 'เปิดทุกวัน: 09:00 - 18:00 น.',
      mapUrl: 'https://maps.app.goo.gl/nH1XFuNNB1nc3ndu7',
      embedUrl: 'https://maps.google.com/maps?q=%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%A3%E0%B8%B8%E0%B9%89%E0%B8%87%E0%B9%82%E0%B8%81%E0%B8%A5%E0%B8%94%E0%B9%8C%20%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%AD%E0%B8%A1%E0%B8%97%E0%B8%AD%E0%B8%87%20%E0%B8%94%E0%B8%AD%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%AC%E0%B9%88%E0%B8%AD%20%E0%B8%AD%E0%B8%A1%E0%B8%95%E0%B8%B0%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
      name: 'สาขา 2: หนองข้างคอก',
      address: '82J3+6RP ตำบล หนองข้างคอก อำเภอเมืองชลบุรี ชลบุรี 20000',
      hours: 'เปิดจันทร์ - เสาร์: 08:30 - 17:30 น.',
      mapUrl: 'https://maps.app.goo.gl/AFr8u5Xaov7w7fWX7',
      embedUrl: 'https://maps.google.com/maps?q=%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%AD%E0%B8%A1%E0%B8%97%E0%B8%AD%E0%B8%87%20%E0%B8%AB%E0%B8%99%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B8%AD%E0%B8%81%20%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5&t=&z=15&ie=UTF8&iwloc=&output=embed'
    }
  ];

  const bgClass = mobilePage !== 'home' ? 'bg-[var(--theme-panel)]' : 'bg-[var(--theme-bg)]';

  return (
    <footer id="contact" className={`${bgClass} pt-32 pb-12 relative overflow-hidden`}>
      <AnimatePresence>
        {showCopyToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-28 lg:bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-gold text-premium-red px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 pointer-events-none"
          >
            <CheckCircle2 size={18} /> คัดลอกสำเร็จ!
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          {/* Brand Info */}
          <div className="lg:col-span-1 lg:col-span-5">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center p-0.5">
                <img src={imgLogoFooter} alt="โลโก้" className="w-full h-full rounded-full object-cover border-2 border-premium-red-dark" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h2 className="text-3xl font-serif font-bold gold-text-gradient leading-tight mb-1">รุ้งโกลด์</h2>
                <p className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold">ความเป็นเลิศด้านการหลอมทอง</p>
              </div>
            </div>
            
            <p className="text-lg opacity-50 mb-12 leading-relaxed font-light max-w-md">
              ศูนย์รับซื้อทองและโลหะมีค่ามาตรฐานสากล มุ่งมั่นให้บริการด้วยความโปร่งใสและเทคโนโลยีที่ทันสมัยที่สุด เพื่อมูลค่าที่แท้จริงของคุณ
            </p>
            
            <div className="flex gap-6">
              <a href="https://www.facebook.com/profile.php?id=61584154834667" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors">
                <Facebook size={20} className="text-gold" />
              </a>
              <a href="https://www.tiktok.com/@runggold9889" aria-label="TikTok" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors">
                <Music2 size={20} className="text-gold" />
              </a>
              <a href="https://lin.ee/92Ug9H3" aria-label="Line" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors">
                <MessageCircle size={20} className="text-gold" />
              </a>
            </div>
          </div>

          {/* Contact Details & Hours */}
          <div className="lg:col-span-1 lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-12">
              <div className="space-y-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mb-6">ติดต่อเรา</p>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 group cursor-pointer" onClick={() => handleCopy('0928749556')}>
                      <a href="tel:0928749556" onClick={(e) => e.stopPropagation()} className="w-12 h-12 rounded-full bg-[var(--theme-panel)] flex items-center justify-center group-hover:bg-gold group-hover:text-black transition-all duration-500 shadow-lg border border-gold/10 shrink-0">
                        <Phone size={20} className="text-gold group-hover:text-premium-red" />
                      </a>
                      <span className="text-xl font-bold group-hover:text-gold transition-colors">092-874-9556</span>
                    </div>
                    <a href="https://lin.ee/92Ug9H3" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-[var(--theme-panel)] flex items-center justify-center group-hover:bg-[#06C755] group-hover:text-white transition-all duration-500 shadow-lg border border-gold/10">
                        <MessageCircle size={20} className="text-gold group-hover:text-white" />
                      </div>
                      <span className="text-xl font-bold group-hover:text-gold transition-colors">@999runggold</span>
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61584154834667" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-[var(--theme-panel)] flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg border border-gold/10">
                        <Facebook size={20} className="text-gold group-hover:text-white" />
                      </div>
                      <span className="text-xl font-bold group-hover:text-gold transition-colors">รุ้งโกลด์ ร้านหลอมทอง ดอนหัวฬ่อ อมตะ ชลบุรี</span>
                    </a>
                    <a href="https://www.tiktok.com/@runggold9889" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-[var(--theme-panel)] flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500 shadow-lg border border-gold/10">
                        <Music2 size={20} className="text-gold group-hover:text-white" />
                      </div>
                      <span className="text-xl font-bold group-hover:text-gold transition-colors">ติดตามผ่าน TikTok</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mb-6">เวลาทำการ (Opening Hours)</p>
                  <div className="card-premium p-6 border-gold/10 space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                          <Clock size={14} className="text-gold" />
                        </div>
                        <span className="text-sm font-bold">สาขา 1 (ดอนหัวฬ่อ)</span>
                      </div>
                      <span className="text-sm text-gold">ทุกวัน: 09:00 - 19:00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                          <Clock size={14} className="text-gold" />
                        </div>
                        <span className="text-sm font-bold">สาขา 2 (หนองข้างคอก)</span>
                      </div>
                      <span className="text-sm opacity-60">จ. - ส.: 09:00 - 18:00</span>
                    </div>
                  </div>
                  <p className="mt-4 text-[10px] opacity-30 italic text-center">* วันหยุดนักขัตฤกษ์โปรดตรวจสอบผ่านหน้าเพจ Facebook</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Branch Locations */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-12 bg-gold/30" />
            <h3 className="text-2xl font-serif font-bold gold-text-gradient">ที่ตั้งของเรา</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {branches.map((branch) => (
              <BranchCard key={branch.name} branch={branch} handleCopy={handleCopy} />
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-gold/10 flex flex-col lg:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 font-bold">
            © 2026 รุ้งโกลด์ หลอมทอง. สงวนลิขสิทธิ์.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] opacity-30 font-bold">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold transition-colors">นโยบายความเป็นส่วนตัว</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold transition-colors">ข้อกำหนดการใช้งาน</a>
          </div>
        </div>

        {/* Hidden SEO Metadata Landmarks for SEO Local Search Relevance */}
        <div className="sr-only opacity-0 absolute pointer-events-none select-none h-0 w-0 overflow-hidden" aria-hidden="true">
          <h2>ร้านหลอมทองใกล้ฉัน - รุ้งโกลด์ (ใกล้ อมตะนคร, ใกล้นิคมดอนหัวฬ่อ)</h2>
          <p>หากคุณกำลังมองหา ร้านรับซื้อทองใกล้ฉัน หรือ ร้านหลอมทองใกล้ฉัน เพื่อตรวจสอบเปอร์เซ็นต์ทองคำและขายทองได้ราคาสูงที่สุด รุ้งโกลด์ ยินดีให้บริการประเมินราคาฟรีโดยไม่มีค่าใช้จ่ายแอบแฝง ร้านตั้งอยู่ในทำเลที่เดินทางสะดวกสบายเป็นอย่างยิ่ง:</p>
          <ul>
            <li>ใกล้ อมตะนคร (นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี Phase 1, 2, 3, 4)</li>
            <li>ใกล้นิคมดอนหัวฬ่อ</li>
            <li>ใกล้สี่แยกดอนหัวฬ่อ</li>
            <li>ใกล้จุดขึ้นลงมอเตอร์เวย์ ดอนหัวฬ่อ ชลบุรี (ด่านพานทอง / ด่านดอนหัวฬ่อ)</li>
            <li>ใกล้ห้างสรรพสินค้า โรบินสันไลฟ์สไตล์ ชลบุรี (Robinson Lifestyle Chonburi)</li>
            <li>ใกล้ทางด่วนบูรพาวิถี (บางนา-ชลบุรี)</li>
            <li>ใกล้เทศบาลตำบลดอนหัวฬ่อ</li>
            <li>ตรงข้ามหรือใกล้กับจุดสังเกตสำคัญในเขตนิคมอุตสาหกรรมอมตะนคร ชลบุรี</li>
          </ul>
          <p>คำค้นหาที่เกี่ยวข้อง: ร้านหลอมทองชลบุรี, ร้านรับซื้อเศษทอง ดอนหัวฬ่อ, ตรวจสอบเปอร์เซ็นต์ทอง อมตะนคร, ร้านรับซื้อทองคำแท่ง ชลบุรี, ร้านรับซื้อทองเคดอนหัวฬ่อ, ตรวจสอบทองคำด้วยเครื่อง X-ray ดอนหัวฬ่อ, ร้านทองดอนหัวฬ่อ, ร้านหลอมทองอมตะนคร</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const TradingProcess = () => {
  const steps1 = [
    {
      id: '01',
      title: 'รับสินค้าจากลูกค้า',
      desc: 'รับสินค้าจากลูกค้า และสอบถามรายละเอียดเบื้องต้นเพิ่มเติมเกี่ยวกับความเป็นมาของสินค้าและให้เจ้าหน้าที่ของเราตรวจสอบทองคำของคุณ',
    },
    {
      id: '02',
      title: 'แจ้งเงื่อนไขการให้บริการ',
      desc: 'แจ้งเงื่อนไขการให้บริการ แจ้งราคา และค่าบริการทั้งหมด เพื่อให้ลูกค้าตัดสินใจก่อนเริ่มดำเนินการ',
    },
    {
      id: '03',
      title: 'หลอมทอง',
      desc: 'เมื่อลูกค้าตกลง ทางทีมช่างจะทำการหลอมทองให้',
    },
  ];

  const steps2 = [
    {
      id: '04',
      title: 'เช็คเปอร์เซ็นต์ทอง',
      desc: 'เช็ค % ทอง และชั่งน้ำหนักทองคำที่หลอมได้ ด้วยขั้นตอนที่ได้มาตรฐาน และเครื่องมือทันสมัย มั่นใจเรื่องความแม่นยำได้ในระดับสากล',
    },
    {
      id: '05',
      title: 'แจ้งราคารับซื้อ',
      desc: 'แจ้งผลลัพธ์และแจ้งราคารับซื้อให้กับลูกค้า',
    },
    {
      id: '06',
      title: 'ออกบิลรับซื้อ',
      desc: 'ออกบิล และเอกสารรับซื้อ พร้อมแนบบัตรประชาชนลูกค้า',
    },
    {
      id: '07',
      title: 'รับเงินสด',
      desc: 'หลังเสร็จสิ้นทุกขั้นตอน ทางเราพร้อมจ่ายเงินสดให้ลูกค้าได้ทันที',
    },
  ];

  return (
    <section className="section-padding bg-[var(--theme-panel)] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <Reveal>
            <p className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">รุ้งโกลด์</p>
            <h2 className="text-5xl lg:text-7xl font-serif font-light mb-8">วิธีการ <span className="gold-text-gradient font-medium italic">ซื้อขาย</span></h2>
            <p className="text-white/40 max-w-2xl mx-auto text-sm lg:text-base leading-relaxed font-light">
              เราให้บริการรับซื้อ หลอมทองคำและโลหะมีค่าทุกชนิด เรารับซื้อเองโดยตรง ตรวจเช็ค % ทอง <br className="hidden lg:block" />
              หลังการหลอมด้วยเครื่องมือได้อย่างแม่นยำ ไม่ผ่านคนกลางใดๆ มั่นใจว่าได้ราคาสูง ได้ราคาดี ไม่มีกดราคา
            </p>
          </Reveal>
        </div>

        {/* Section 1: Steps 01-03 */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 lg:mb-32">
          <div className="space-y-6 order-2 lg:order-1">
            {steps1.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group p-8 rounded-3xl bg-[var(--theme-bg)] border border-white/10 hover:border-gold/30 hover:bg-gold/10 transition-all duration-500 relative overflow-hidden"
              >
                <div className="flex gap-6 items-start">
                  <span className="text-4xl font-serif font-black text-white/10 group-hover:text-gold/40 transition-colors duration-500">{step.id}</span>
                  <div>
                    <h4 className="text-xl font-bold mb-3 group-hover:text-gold transition-colors duration-500">{step.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-light group-hover:text-white/60 transition-colors duration-500">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl">
              <img 
                src={imgTrading1} 
                alt="ตรวจสอบทองคำ" 
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-red/80 via-transparent to-transparent" />
            </div>
            {/* Magnifying Glass Overlay Decorative */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 backdrop-blur-3xl rounded-full border border-gold/30 flex items-center justify-center p-8 hidden lg:flex"
            >
              <div className="w-full h-full border-2 border-gold/50 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-gold rounded-full shadow-[0_0_20px_rgba(212,175,55,1)]" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <Reveal width="100%">
          <CoinFlip />
        </Reveal>

        {/* Section 2: Steps 04-07 */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl">
              <img 
                src={imgTrading2} 
                alt="ทองคำในกล่อง" 
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-red/80 via-transparent to-transparent" />
            </div>
          </motion.div>
          <div className="space-y-6">
            {steps2.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group p-8 rounded-3xl bg-[var(--theme-bg)] border border-white/10 hover:border-gold/30 hover:bg-gold/10 transition-all duration-500 relative overflow-hidden"
              >
                <div className="flex gap-6 items-start">
                  <span className="text-4xl font-serif font-black text-white/10 group-hover:text-gold/40 transition-colors duration-500">{step.id}</span>
                  <div>
                    <h4 className="text-xl font-bold mb-3 group-hover:text-gold transition-colors duration-500">{step.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-light group-hover:text-white/60 transition-colors duration-500">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MobilePageView = () => {
  const { mobilePage, setMobilePage } = useMobileNav();
  if (mobilePage === 'home') return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[var(--theme-panel)] overflow-y-auto block lg:hidden">
      <div className="sticky top-0 bg-[var(--theme-panel)] z-[210] border-b border-white/5 flex items-center p-4">
        <button onClick={() => { setMobilePage('home'); window.scrollTo(0, 0); }} className="flex items-center gap-2 text-gold font-bold bg-[var(--theme-bg)] border border-gold/20 px-4 py-2 rounded-full hover:bg-gold/10 transition-colors">
          <ArrowLeft size={16} /> กลับหน้าแรก
        </button>
      </div>
      <div className="pb-24 pt-4">
        {mobilePage === 'about' && <WhyChooseUs />}
        {mobilePage === 'products' && <Products />}
        {mobilePage === 'blog' && <Blog />}
        {mobilePage === 'faq' && <FAQ />}
        {mobilePage === 'contact' && <Footer />}
      </div>
    </div>
  );
};

const AppContent = ({ initialUrl }: { initialUrl?: string }) => {
  const [isAlertsOpen, setIsAlertsOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const [mobilePage, setMobilePage] = React.useState<MobilePage>(() => {
    const currentPath = initialUrl || (typeof window !== 'undefined' ? window.location.pathname : '/');
    if (currentPath === '/contact' || currentPath.endsWith('/contact') || currentPath.endsWith('/contact/')) return 'contact';
    return 'home';
  });
  
  // Initialize price monitoring
  useGoldPriceMonitor();

  return (
    <MobileNavigationContext.Provider value={{ mobilePage, setMobilePage }}>
      <div className="min-h-screen selection:bg-gold selection:text-premium-red pb-[70px] lg:pb-0">
        <ScrollProgress />
        <TopBar />
        <Header />
        
        <main className={`pb-20 lg:pb-0 ${mobilePage !== 'home' ? 'hidden lg:block' : ''}`}>
          <Hero onAlertClick={() => setIsAlertsOpen(true)} />
          <TradingViewSection onAlertClick={() => setIsAlertsOpen(true)} />
          
          <WhyChooseUs />
          <TradingProcess />
          
          <div className="hidden lg:block"><Products /></div>
          
          <Testimonials />
          <SocialProofGallery />
          
          <div className="hidden lg:block"><Blog /></div>
          <div className="hidden lg:block"><FAQ /></div>
          
          <LineCTA />
        </main>

        <div className={mobilePage !== 'home' ? 'hidden lg:block' : ''}>
          <Footer />
        </div>

        {/* Floating Price Alerts Trigger */}
        <div className={mobilePage !== 'home' ? 'hidden lg:block' : ''}>
          <PriceAlertsTrigger onClick={() => setIsAlertsOpen(true)} />
        </div>
        
        <AnimatePresence>
          {isAlertsOpen && (
            <PriceAlertsModal isOpen={isAlertsOpen} onClose={() => setIsAlertsOpen(false)} />
          )}
        </AnimatePresence>

        <MobilePageView />

        {/* Mobile Bottom Bar */}
      {mounted && (
        <div className="lg:hidden fixed bottom-0 left-0 w-full z-[60] flex shadow-[0_-20px_40px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom)]">
          <a href="tel:0928749556" className="flex-1 bg-zinc-900 text-white flex flex-col items-center justify-center py-3 active:bg-zinc-800 transition-colors">
            <Phone size={20} className="mb-1 text-gold" />
            <span className="font-bold text-[10px] uppercase tracking-wider text-gold">โทรสอบถาม</span>
          </a>
          <a href="https://www.facebook.com/profile.php?id=61584154834667" target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#1877F2] text-white flex flex-col items-center justify-center py-3 active:bg-[#166fe5] transition-colors border-x border-white/10">
            <Facebook size={20} className="mb-1 text-white" />
            <span className="font-bold text-[10px] uppercase tracking-wider text-white">Facebook</span>
          </a>
          <a href="https://lin.ee/92Ug9H3" target="_blank" rel="noopener noreferrer" className="flex-[1.5] bg-[#06C755] text-white flex flex-col items-center justify-center py-3 active:bg-[#05b34c] transition-colors">
            <MessageCircle size={20} className="mb-1 animate-bounce" />
            <span className="font-bold text-[11px] uppercase tracking-wider">ประเมินราคาฟรี</span>
            <span className="text-[7px] opacity-80 font-medium tracking-widest mt-0.5">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</span>
          </a>
        </div>
      )}

      {/* Desktop Floating Contact Group */}
      {mounted && (
        <div className="hidden lg:flex fixed bottom-10 right-32 z-50 flex-col items-end gap-4">
          {/* Phone Button */}
          <motion.a
            href="tel:0928749556"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 lg:w-16 lg:h-16 bg-[var(--theme-panel)] border border-gold/20 rounded-full flex items-center justify-center text-gold shadow-2xl group"
          >
            <Phone size={24} className="group-hover:rotate-12 transition-transform" />
          </motion.a>

          {/* Main LINE Button */}
          <motion.a
            href="https://lin.ee/92Ug9H3"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gold-gradient text-premium-red px-6 py-4 lg:px-8 lg:py-5 rounded-full font-bold shadow-[0_20px_50px_rgba(212,175,55,0.4)] flex items-center gap-4 group border border-white/20"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--theme-panel)]/30 rounded-full blur-md animate-pulse" />
              <MessageCircle size={24} className="relative group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex flex-col items-start leading-none text-left">
              <span className="uppercase tracking-[0.2em] text-[10px] mb-1 opacity-70">ประเมินราคาฟรี</span>
              <span className="text-sm lg:text-lg font-serif">ติดต่อผ่านไลน์</span>
              <span className="text-[9px] opacity-60 mt-1.5 uppercase tracking-widest block font-medium">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</span>
            </div>
          </motion.a>

          {/* Facebook Button */}
          <motion.a
            href="https://www.facebook.com/profile.php?id=61584154834667"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-6 py-4 lg:px-8 lg:py-5 rounded-full font-bold shadow-[0_20px_50px_rgba(37,99,235,0.4)] flex items-center justify-start gap-4 group border border-white/20 w-full"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-full blur-md animate-pulse" />
              <Facebook size={24} className="relative group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex flex-col items-start leading-none text-left">
              <span className="uppercase tracking-[0.2em] text-[10px] mb-1 opacity-90 text-white/90">ประเมินราคาฟรี</span>
              <span className="text-sm lg:text-lg font-serif whitespace-nowrap">ผ่าน Facebook</span>
              <span className="text-[9px] opacity-80 mt-1.5 uppercase tracking-widest block font-medium text-white/80">ทักประเมินให้ฟรี ไม่มีข้อผูกมัด</span>
            </div>
          </motion.a>
        </div>
      )}
    </div>
    </MobileNavigationContext.Provider>
  );
};

export default function App({ initialUrl }: { initialUrl?: string }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AppContent initialUrl={initialUrl} />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
