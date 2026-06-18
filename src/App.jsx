import { useEffect, useRef, useState } from "react";
import "./App.css";

/* ── LINE icon SVG path ── */
const LINE_ICON = "M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314";

function LineIcon() {
  return (
    <svg viewBox="0 0 24 24"><path d={LINE_ICON} /></svg>
  );
}

/* ── Scroll fade-in component ── */
function FadeIn({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    obs.observe(el);

    /* Mark above-the-fold elements visible immediately */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          setVisible(true);
        }
      });
    });

    return () => obs.disconnect();
  }, []);

  const delayClass = delay === 1 ? "delay-1" : delay === 2 ? "delay-2" : delay === 3 ? "delay-3" : "";

  return (
    <div ref={ref} className={`fade-in ${visible ? "visible" : ""} ${delayClass} ${className}`}>
      {children}
    </div>
  );
}

/* ── Data ── */
const PORTFOLIO_ITEMS = [
  { cls: "p1", label: "極光漸層", delay: 0 },
  { cls: "p2", label: "手繪花卉", delay: 1 },
  { cls: "p3", label: "法式變形", delay: 2 },
  { cls: "p4", label: "貓眼石紋", delay: 1 },
  { cls: "p5", label: "暈染大理石", delay: 2 },
  { cls: "p6", label: "季節限定", delay: 3 },
];

const PRICING_ITEMS = [
  { name: "基礎單色凝膠", price: "NT$800" },
  { name: "漸層 / 暈染設計", price: "NT$1,200" },
  { name: "手繪設計（每甲）", price: "NT$150 起" },
  { name: "卸甲 + 基礎保養", price: "NT$400" },
];

const BOOKING_ROWS = [
  {
    icon: <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />,
    text: "採全預約制，請透過 LINE 預約",
  },
  {
    icon: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
    text: "週二至週六 10:00–19:00",
    sub: "週日、週一公休",
  },
  {
    icon: <><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><circle cx="12" cy="11" r="3" /></>,
    text: "台北市中山區南京東路二段 XX 巷 X 號 2F",
  },
  {
    icon: <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />,
    text: "LINE ID：@petalnails",
  },
];

/* ── Main Component ── */
export default function PetalNails() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 80);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ═══ NAV ═══ */}
      <nav className={`top-nav${scrolled ? " scrolled" : ""}`}>
        <a href="#" className="nav-logo">指尖花語</a>
        <a href="#cta" className="nav-cta">預約</a>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="hero" id="hero">
        <FadeIn><div className="hero-brand-en">Private Nail Studio</div></FadeIn>
        <FadeIn delay={1}><h1 className="hero-title">指尖花語</h1></FadeIn>
        <FadeIn delay={1}><p className="hero-subtitle-en">Petal Nails</p></FadeIn>
        <FadeIn delay={2}><p className="hero-tagline">預約制私人美甲<span>·</span>每次只為你一人服務</p></FadeIn>
        <FadeIn delay={3}>
          <a href="#cta" className="btn-line">
            <LineIcon />
            LINE 預約
          </a>
        </FadeIn>
        <div className="hero-scroll-hint">SCROLL</div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="about" id="about">
        <div className="container">
          <FadeIn>
            <div className="section-divider" />
            <p className="section-label">About</p>
            <h2 className="section-title">關於花語</h2>
          </FadeIn>
          <FadeIn delay={1}>
            <div className="about-content">
              <p className="about-quote">
                「我相信美甲不只是裝飾，<br />
                而是一段<em>專屬於你的安靜時光</em>。<br /><br />
                在這裡沒有排隊、沒有催促，<br />
                只有你喜歡的音樂、一杯熱茶，<br />
                和兩個小時完全屬於自己的時間。」
              </p>
              <p className="about-detail">
                藏在公寓二樓的預約制私人空間<br />
                一位美甲師 · 一位客人 · 專注日式凝膠美甲與手繪設計
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ PORTFOLIO ═══ */}
      <section className="portfolio" id="portfolio">
        <div className="container">
          <FadeIn>
            <div className="section-divider" />
            <p className="section-label">Works</p>
            <h2 className="section-title">作品集</h2>
          </FadeIn>
          <div className="portfolio-grid">
            {PORTFOLIO_ITEMS.map((item, i) => (
              <FadeIn key={i} delay={item.delay}>
                <div className="portfolio-item">
                  <div className={`portfolio-placeholder ${item.cls}`}>
                    <span className="overlay-text">客戶實拍照</span>
                  </div>
                  <p className="portfolio-label">{item.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section className="pricing" id="pricing">
        <div className="container">
          <FadeIn>
            <div className="section-divider" />
            <p className="section-label">Menu</p>
            <h2 className="section-title">價目表</h2>
          </FadeIn>
          <FadeIn delay={1}>
            <ul className="pricing-list">
              {PRICING_ITEMS.map((item, i) => (
                <li key={i} className="pricing-item">
                  <span className="pricing-name">{item.name}</span>
                  <span className="pricing-dots" />
                  <span className="pricing-price">{item.price}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={2}>
            <p className="pricing-note">＊ 實際費用依設計複雜度調整，歡迎諮詢</p>
          </FadeIn>
        </div>
      </section>

      {/* ═══ BOOKING ═══ */}
      <section className="booking" id="booking">
        <div className="container">
          <FadeIn>
            <div className="section-divider" />
            <p className="section-label">Reservation</p>
            <h2 className="section-title">預約資訊</h2>
          </FadeIn>
          <FadeIn delay={1}>
            <div className="booking-card">
              <ul className="booking-list">
                {BOOKING_ROWS.map((row, i) => (
                  <li key={i} className="booking-row">
                    <svg className="booking-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {row.icon}
                    </svg>
                    <div className="booking-value">
                      <span>{row.text}</span>
                      {row.sub && <span className="booking-sub">{row.sub}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cta" id="cta">
        <div className="container">
          <FadeIn><h2 className="cta-title">預約你的專屬時光</h2></FadeIn>
          <FadeIn delay={1}><p className="cta-sub">每次只為一位客人服務，請提前預約</p></FadeIn>
          <FadeIn delay={2}>
            <a href="https://line.me/R/ti/p/@petalnails" className="btn-line" target="_blank" rel="noopener noreferrer">
              <LineIcon />
              LINE 預約
            </a>
          </FadeIn>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="footer">
        <p className="footer-brand">指尖花語 Petal Nails</p>
        <p className="footer-info">
          台北市中山區南京東路二段 XX 巷 X 號 2F<br />
          © 2025 Petal Nails. All rights reserved.
        </p>
      </footer>
    </>
  );
}
