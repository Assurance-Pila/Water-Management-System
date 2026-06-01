import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import Pill from '../components/Pill';
import { Droplets, Calendar, Clock, ArrowRight, LogOut } from 'lucide-react';

function News({ onNavigate, user }) {
  const newsItems = [
    {
      category: "System Update",
      title: "CAMFLOW Portal v2.0 Launches Across All Regions",
      excerpt: "We're excited to announce the rollout of CAMFLOW Portal v2.0, bringing enhanced features and improved user experience to subscribers nationwide.",
      date: "May 15, 2026",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=400&h=250&fit=crop",
    },
    {
      category: "Announcement",
      title: "New Tariff Rates Effective June 2026",
      excerpt: "Updated water tariff rates will be effective from June 1, 2026. Learn about the changes and how they affect your billing.",
      date: "May 10, 2026",
      readTime: "2 min read",
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&h=250&fit=crop",
    },
    {
      category: "Maintenance",
      title: "Scheduled Maintenance: Douala North Zone",
      excerpt: "Planned maintenance work will be conducted in the Douala North Zone on May 20-21, 2026. Service may be temporarily affected.",
      date: "May 5, 2026",
      readTime: "1 min read",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop",
    },
    {
      category: "Feature",
      title: "AI Meter Reading Accuracy Improves to 98%",
      excerpt: "Our AI-powered meter reading system has achieved 98% accuracy following recent model improvements and training data expansion.",
      date: "April 28, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=250&fit=crop",
    },
    {
      category: "Community",
      title: "CAMFLOW Expands to Buea and Limbe",
      excerpt: "We're proud to announce that CAMFLOW services are now available in Buea and Limbe, bringing digital water management to more communities.",
      date: "April 15, 2026",
      readTime: "2 min read",
      image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=400&h=250&fit=crop",
    },
    {
      category: "Security",
      title: "Enhanced Security Features Added",
      excerpt: "New security measures including two-factor authentication and encrypted data transmission have been implemented to protect subscriber accounts.",
      date: "April 2, 2026",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=250&fit=crop",
    },
  ];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.white }}>
      {/* Navbar */}
      <div style={{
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
        <div style={{ display: "flex", gap: 4 }}>
          {["Home", "About", "Services", "Tariffs", "News", "Contact"].map(n => (
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "News" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "News" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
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
      <div style={{ background: C.bluePrimary, padding: "72px 40px 64px", textAlign: "center" }}>
        <h1 style={{ fontSize: 38, fontWeight: 500, color: C.white, margin: "0 0 18px" }}>News & Updates</h1>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", maxWidth: 620, margin: "0 auto", lineHeight: 1.6 }}>
          Stay informed about the latest developments, announcements, and updates from CAMFLOW.
        </p>
      </div>

      {/* News Grid */}
      <div style={{ padding: "56px 40px 48px", background: C.white }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, maxWidth: 1200, margin: "0 auto" }}>
          {newsItems.map((item, i) => (
            <div key={i} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 10, overflow: "hidden", cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ height: 180, overflow: "hidden" }}>
                <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ marginBottom: 14 }}>
                  <Pill status={item.category === "System Update" || item.category === "Announcement" ? "Success" : item.category === "Maintenance" ? "Pending" : "Normal"} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 500, color: C.textPrimary, margin: "0 0 14px", lineHeight: 1.4 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.65, margin: "0 0 18px" }}>{item.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 12, color: C.textMuted }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Calendar size={14} />
                    {item.date}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={14} />
                    {item.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: C.blueLight, padding: "56px 40px 48px", textAlign: "center" }}>
        <h2 style={{ fontSize: 26, fontWeight: 500, color: C.blueDark, margin: "0 0 14px" }}>Subscribe to updates</h2>
        <p style={{ fontSize: 15, color: C.bluePrimary, margin: "0 0 28px", lineHeight: 1.6 }}>Get the latest news delivered to your inbox.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", maxWidth: 420, margin: "0 auto" }}>
          <input 
            type="email" 
            placeholder="Enter your email"
            style={{
              flex: 1,
              height: 46,
              borderRadius: 8,
              border: `1px solid ${C.borderDefault}`,
              background: C.white,
              padding: "0 16px",
              fontSize: 14,
              fontFamily: "inherit",
            }}
          />
          <Btn>Subscribe</Btn>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: C.blueDark, padding: "40px" }}>
        <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
          © 2026 CAMFLOW. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default News;
