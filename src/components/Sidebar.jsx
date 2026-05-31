import { C } from '../constants/colors';
import { LayoutGrid, Users, BarChart3, FileText, CreditCard, AlertTriangle, HardHat, TrendingUp, Shield, Settings } from 'lucide-react';

function Sidebar({ active, onSelect }) {
  const items = [
    { label: "Dashboard", icon: LayoutGrid },
    { label: "Subscribers", icon: Users },
    { label: "Meter Readings", icon: BarChart3 },
    { label: "Billing", icon: FileText },
    { label: "Payments", icon: CreditCard },
    { label: "Faults", icon: AlertTriangle },
    { label: "Field Agents", icon: HardHat },
    { label: "Reports", icon: TrendingUp },
    { label: "Audit Log", icon: Shield },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div style={{
      width: 180, background: C.white,
      borderRight: `0.5px solid ${C.borderDefault}`,
      paddingTop: 12, flexShrink: 0,
    }}>
      {items.map(item => (
        <div key={item.label} onClick={() => onSelect && onSelect(item.label)} style={{
          height: 34, padding: "0 14px",
          display: "flex", alignItems: "center", gap: 8,
          cursor: "pointer",
          background: active === item.label ? C.blueLight : "transparent",
          borderLeft: active === item.label ? `2px solid ${C.bluePrimary}` : "2px solid transparent",
          color: active === item.label ? C.blueDark : C.textMuted,
          fontWeight: active === item.label ? 500 : 400,
          fontSize: 11,
        }}>
          <item.icon size={16} />
          {item.label}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
