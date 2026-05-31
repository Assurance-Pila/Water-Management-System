import { C } from '../constants/colors';

function MiniBarChart({ data, months }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 80 }}>
      {data.map((v, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, flex: 1 }}>
          <div style={{
            background: C.bluePrimary, borderRadius: "2px 2px 0 0",
            width: "100%", height: `${(v / max) * 60}px`,
          }} />
          <span style={{ fontSize: 7, color: C.textMuted }}>{months[i]}</span>
        </div>
      ))}
    </div>
  );
}

export default MiniBarChart;
