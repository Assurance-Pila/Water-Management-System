import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import Pill from '../components/Pill';
import { Droplets, Camera, FileText, AlertTriangle, BarChart3, Bell, HeadphonesIcon, Check, Image, Newspaper, Star, X, Facebook, Linkedin, LogOut } from 'lucide-react';

function LandingPage({ onNavigate, user }) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.white }}>
      {/* Navbar */}
      <div className="navbar" style={{
        height: 60, background: C.blueNavbar,
        display: "flex", alignItems: "center",
        padding: "0 40px", justifyContent: "space-between",
      }}>
        <div 
          onClick={() => onNavigate && onNavigate('landing')}
          style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
        >
          <Droplets size={32} color={C.white} />
          <span style={{ fontSize: 18, fontWeight: 600, color: C.white, letterSpacing: "0.02em" }}>CAMFLOW</span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 4 }}>
          {["Home", "About", "Services", "Tariffs", "News", "Contact"].map(n => (
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "Home" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "Home" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {user ? (
            <>
              <Btn variant="navOutline" onClick={() => onNavigate && onNavigate('dashboard')}>Dashboard</Btn>
              <div 
                onClick={() => {
                  removeItem('camflow_user');
                  window.location.reload();
                }}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.3)", color: C.white, fontSize: 12, cursor: "pointer", background: "transparent" }}
              >
                <LogOut size={14} />
                Logout
              </div>
            </>
          ) : (
            <>
              <Btn variant="navOutline" onClick={() => onNavigate && onNavigate('login')}>Login</Btn>
              <Btn variant="navWhite" onClick={() => onNavigate && onNavigate('register')}>Register</Btn>
            </>
          )}
        </div>
      </div>

      {/* Hero */}
      <div className="hero-section" style={{ background: C.bluePrimary, display: "grid", gridTemplateColumns: "1fr 1.8fr", minHeight: 460, padding: "0 40px 0 40px" }}>
        <div style={{ padding: "52px 20px 44px 40px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "4px 12px", marginBottom: 20 }}>
            <Droplets size={14} color={C.white} />
            <span style={{ fontSize: 10, color: C.white }}>National Water Resource Management</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 500, color: C.white, lineHeight: 1.2, margin: "0 0 16px" }}>
            Clean Water for<br />Every Cameroonian.
          </h1>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.78)", maxWidth: 460, lineHeight: 1.7, margin: "0 0 24px" }}>
            CAMFLOW digitises water utility management for Cameroon — enabling subscribers to submit meter readings, pay bills, and report faults entirely online.
          </p>
          <div style={{ display: "flex", gap: 10, marginBottom: 32 }}>
            <Btn variant="hero" onClick={() => onNavigate && onNavigate('register')}>Get started</Btn>
            <Btn variant="heroOutline" onClick={() => onNavigate && onNavigate('about')}>Learn more</Btn>
          </div>
          <div className="stats-container" style={{ display: "flex", gap: 0 }}>
            {[["50K+", "Subscribers"], ["12", "Regions"], ["99.5%", "Uptime"], ["24/7", "Support"]].map(([val, lbl], i) => (
              <div key={i} style={{ paddingRight: 24, marginRight: 24, borderRight: i < 3 ? `0.5px solid rgba(255,255,255,0.2)` : "none" }}>
                <div style={{ fontSize: 22, fontWeight: 500, color: C.white }}>{val}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image" style={{ display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", height: 460 }}>
          <img 
            src="/water tanks.jpg" 
            alt="Water treatment facility"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div style="color: rgba(255,255,255,0.5); font-size: 12px; text-align: center;">Image unavailable</div>';
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .navbar {
            padding: 0 20px !important;
          }
          .section-padding {
            padding: 40px 20px !important;
          }
        }
      `}</style>

      {/* Features */}
      <div className="section-padding" style={{ padding: "52px 40px 48px", background: C.white }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, color: C.bluePrimary, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>WHY CAMFLOW</div>
          <h2 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: "0 0 12px" }}>Everything you need, in one place</h2>
          <p style={{ fontSize: 13, color: C.textSecondary, maxWidth: 540, margin: "0 auto", lineHeight: 1.65 }}>From AI-powered meter reading to instant mobile payments — CAMFLOW brings the water office to your fingertips.</p>
        </div>
        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            [Camera, "AI Meter Reading", "Upload a photo of your meter — our AI extracts the reading instantly with confidence scoring."],
            [FileText, "Online Billing", "View your full billing history, check amounts due, and download receipts anytime."],
            [AlertTriangle, "Fault Reporting", "Report water supply issues, pipe bursts, or meter problems directly from your phone."],
            [BarChart3, "Usage Analytics", "Track your water consumption over time with visual charts and trend analysis."],
            [Bell, "Smart Notifications", "Receive alerts for bill due dates, payment confirmations, and fault updates."],
            [HeadphonesIcon, "24/7 Support", "Reach our support team through the portal for any account or infrastructure queries."],
          ].map(([Icon, title, desc], i) => (
            <div key={i} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 10, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ width: 42, height: 42, borderRadius: 8, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <Icon size={20} color={C.bluePrimary} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>{title}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="section-padding" style={{ padding: "52px 40px 48px", background: "#FAFAFA", borderTop: `1px solid ${C.borderDefault}` }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, color: C.bluePrimary, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: 0 }}>Three simple steps</h2>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, marginBottom: 28 }}>
          {[
            ["1", "Register your account", "Sign up with your phone number, meter number, and account details. Verify with an OTP."],
            ["2", "Submit your reading", "Photograph your water meter. Our AI extracts the value automatically for your confirmation."],
            ["3", "Pay & track", "Pay bills via MTN Mobile Money, Orange Money, or bank card. Track consumption over time."],
          ].map(([num, title, desc]) => (
            <div key={num} style={{ textAlign: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: C.bluePrimary, color: C.white, fontSize: 15, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>{num}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary, marginBottom: 10 }}>{title}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <Btn onClick={() => onNavigate && onNavigate('register')}>Create your account</Btn>
        </div>
      </div>

      {/* Portal Preview */}
      <div className="section-padding" style={{ padding: "52px 40px 48px", background: C.white, borderTop: `1px solid ${C.borderDefault}` }}>
        <div className="portal-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: C.bluePrimary, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>SUBSCRIBER PORTAL</div>
            <h2 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: "0 0 14px" }}>Your account, always accessible</h2>
            <p style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.65, marginBottom: 20 }}>A fully responsive portal designed for Cameroon's connectivity landscape — fast on low-bandwidth connections.</p>
            {["View your consumption history", "Pay bills in seconds via mobile money", "Report faults with photo evidence", "Track complaint status in real time"].map(t => (
              <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                <span style={{ color: C.greenText, fontWeight: 700, marginTop: 1 }}>✓</span>
                <span style={{ fontSize: 13, color: C.textSecondary }}>{t}</span>
              </div>
            ))}
            <div style={{ marginTop: 24 }}><Btn onClick={() => onNavigate && onNavigate('dashboard')}>Explore the portal</Btn></div>
          </div>
          <div style={{ height: 300, background: C.pageBg, borderRadius: 10, border: `1px solid ${C.borderDefault}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ textAlign: "center", color: C.textMuted }}>
              <Image size={64} color={C.textMuted} />
              <div style={{ fontSize: 12, marginTop: 12 }}>Portal Preview</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Band */}
      <div style={{ background: C.bluePrimary, padding: "24px 40px 48px" }}>
        <div style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 14 }}>OUR TARGET</div>
        <div style={{ borderTop: `1px solid rgba(255,255,255,0.2)`, marginBottom: 32 }} />
        <div className="stats-band-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", textAlign: "center", gap: 28 }}>
          {[["100K+", "Subscribers served"], ["10", "Regions covered"], ["99.9%", "Billing accuracy"], ["24h", "Fault response time"]].map(([val, lbl]) => (
            <div key={lbl}>
              <div style={{ fontSize: 30, fontWeight: 500, color: C.white }}>{val}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 6 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="section-padding" style={{ padding: "52px 40px 48px", background: C.white }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, color: C.bluePrimary, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>TESTIMONIALS</div>
          <h2 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: 0 }}>What our subscribers say</h2>
        </div>
        <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            ["Marie T.", "Yaoundé", "I no longer have to queue at the CAMFLOW office. I submit my reading from home and pay instantly on my phone."],
            ["Jean-Paul N.", "Douala", "The AI meter reading is incredibly accurate. It takes seconds and I get a confirmation right away."],
            ["Aminata F.", "Bafoussam", "Reporting a pipe burst used to take days. Now I submit it through the app and a technician arrives the same day."],
          ].map(([name, loc, quote]) => (
            <div key={name} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 10, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ color: C.starYellow, marginBottom: 12, display: "flex", gap: 2 }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={C.starYellow} color={C.starYellow} />)}
              </div>
              <p style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.65, margin: "0 0 16px" }}>"{quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.blueLightest, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500, color: C.blueDark }}>{name[0]}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{name}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>{loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* News */}
      <div className="section-padding" style={{ padding: "52px 40px 48px", background: "#FAFAFA", borderTop: `1px solid ${C.borderDefault}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, color: C.bluePrimary, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>LATEST NEWS</div>
            <h2 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: 0 }}>Updates & announcements</h2>
          </div>
          <span style={{ fontSize: 13, color: C.bluePrimary, cursor: "pointer" }}>View all →</span>
        </div>
        <div className="news-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            ["System Update", "CAMFLOW Portal v2.0 Launches Across All Regions", "May 15, 2026 · 3 min read", "https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=400&h=250&fit=crop"],
            ["Announcement", "New Tariff Rates Effective June 2026", "May 10, 2026 · 2 min read", "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&h=250&fit=crop"],
            ["Maintenance", "Scheduled Maintenance: Douala North Zone", "May 5, 2026 · 1 min read", "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop"],
          ].map(([cat, title, meta, image]) => (
            <div key={title} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 10, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ height: 140, overflow: "hidden" }}>
                <img src={image} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: 16 }}>
                <Pill status="Normal" /><span style={{ display: "inline-block", margin: "0 0 0 4px" }} />
                <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, lineHeight: 1.4, margin: "10px 0 10px" }}>{title}</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>{meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Band */}
      <div className="section-padding" style={{ background: C.blueLight, borderTop: `1px solid ${C.blueLightest}`, padding: "44px 40px" }}>
        <div className="cta-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 44, alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 500, color: C.blueDark, margin: "0 0 12px" }}>Ready to manage your water account online?</h2>
            <p style={{ fontSize: 13, color: C.bluePrimary, margin: 0, lineHeight: 1.65 }}>Join thousands of subscribers who have moved from the queue to the cloud.</p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <Btn onClick={() => onNavigate && onNavigate('register')}>Create account</Btn>
            <Btn variant="outline" onClick={() => onNavigate && onNavigate('contact')}>Contact support</Btn>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="section-padding" style={{ background: C.blueDark, padding: "52px 40px 0" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 36, marginBottom: 44 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Droplets size={24} color={C.white} />
              <span style={{ fontSize: 17, fontWeight: 600, color: C.white }}>CAMFLOW</span>
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, marginBottom: 18 }}>National Water Resource Management System — bringing utility services online for every Cameroonian.</p>
            <div style={{ display: "flex", gap: 10 }}>
              {["𝕏", "f", "in"].map(s => (
                <div key={s} style={{ width: 30, height: 30, borderRadius: 6, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: C.white, cursor: "pointer" }}>{s}</div>
              ))}
            </div>
          </div>
          {[
            ["Quick Links", ["Home", "About", "Services", "Tariffs"]],
            ["Support", ["Help Centre", "Contact Us", "Fault Report", "FAQs"]],
            ["Legal", ["Terms of Use", "Privacy Policy", "Data Policy", "Cookies"]],
            ["Newsletter", null],
          ].map(([heading, links]) => (
            <div key={heading}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.white, marginBottom: 14 }}>{heading}</div>
              {links ? links.map(l => (
                <div key={l} onClick={() => onNavigate && onNavigate(l.toLowerCase().replace(' ', ''))} style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginBottom: 10, cursor: "pointer" }}>{l}</div>
              )) : (
                <div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginBottom: 12 }}>Get updates on tariffs and outages.</p>
                  <input placeholder="Email address" style={{ width: "100%", height: 36, borderRadius: 6, border: `1px solid rgba(255,255,255,0.25)`, background: "rgba(255,255,255,0.1)", padding: "0 12px", fontSize: 12, color: C.white, fontFamily: "inherit", boxSizing: "border-box", marginBottom: 10 }} />
                  <Btn variant="hero" style={{ width: "100%", padding: "8px 0" }}>Subscribe</Btn>
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid rgba(255,255,255,0.12)`, padding: "16px 0", display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>© 2026 CAMFLOW. All rights reserved.</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
