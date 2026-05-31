import { C } from '../constants/colors';

function StatCard({ label, value, sub, icon, accent }) {
  return (
    <div style={{
      background: C.pageBg, borderRadius: 8, padding: "10px 14px",
      display: "flex", flexDirection: "column", gap: 2,
    }}>
      <span style={{ fontSize: 10, color: C.textMuted, fontWeight: 500 }}>{icon} {label}</span>
      <span style={{ fontSize: 22, fontWeight: 500, color: accent ? C.bluePrimary : C.textPrimary }}>{value}</span>
      {sub && <span style={{ fontSize: 9, color: C.textMuted }}>{sub}</span>}
    </div>
  );
}

export default StatCard;
