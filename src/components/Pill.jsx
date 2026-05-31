import { C } from '../constants/colors';

function Pill({ status }) {
  const map = {
    Paid: { bg: C.greenBg, color: C.greenText },
    Approved: { bg: C.greenBg, color: C.greenText },
    Resolved: { bg: C.greenBg, color: C.greenText },
    Pending: { bg: C.amberBg, color: C.amberText },
    "In Progress": { bg: C.amberBg, color: C.amberText },
    "In Review": { bg: C.amberBg, color: C.amberText },
    Overdue: { bg: C.redBg, color: C.redText },
    Critical: { bg: C.redBg, color: C.redText },
    Failed: { bg: C.redBg, color: C.redText },
    Open: { bg: C.redBg, color: C.redText },
    High: { bg: C.amberBg, color: C.amberText },
    Normal: { bg: C.blueLight, color: C.blueDark },
    Low: { bg: C.pageBg, color: C.textMuted },
    Success: { bg: C.greenBg, color: C.greenText },
    "Pending Approval": { bg: C.amberBg, color: C.amberText },
  };
  const style = map[status] || { bg: C.blueLight, color: C.blueDark };
  return (
    <span style={{
      background: style.bg, color: style.color,
      borderRadius: 20, padding: "2px 9px",
      fontSize: 10, fontWeight: 500, whiteSpace: "nowrap",
    }}>{status}</span>
  );
}

export default Pill;
