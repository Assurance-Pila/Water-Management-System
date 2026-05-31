import { C } from '../constants/colors';

function Btn({ children, variant = "primary", style: s, onClick }) {
  const variants = {
    primary: { background: C.bluePrimary, color: C.white, border: "none" },
    outline: { background: C.white, color: C.bluePrimary, border: `1.5px solid ${C.bluePrimary}` },
    danger: { background: C.white, color: C.redText, border: `0.5px solid #E24B4A` },
    hero: { background: C.blueMid, color: C.white, border: "none" },
    heroOutline: { background: "transparent", color: C.white, border: `0.5px solid rgba(255,255,255,0.6)` },
    navWhite: { background: C.white, color: C.bluePrimary, border: "none" },
    navOutline: { background: "transparent", color: C.white, border: `0.5px solid rgba(255,255,255,0.55)` },
    disabled: { background: C.borderDefault, color: C.textMuted, border: "none" },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button onClick={onClick} style={{
      ...v, borderRadius: 8, padding: "8px 18px",
      fontSize: 12, fontWeight: 500, cursor: "pointer",
      fontFamily: "inherit", ...s,
    }}>{children}</button>
  );
}

export default Btn;
