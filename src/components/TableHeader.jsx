import { C } from '../constants/colors';

function TableHeader({ cols }) {
  return (
    <tr style={{ background: C.bluePrimary }}>
      {cols.map((c, i) => (
        <th key={i} style={{
          padding: "6px 10px", fontSize: 9, fontWeight: 500,
          color: C.white, textAlign: "left", whiteSpace: "nowrap",
        }}>{c}</th>
      ))}
    </tr>
  );
}

export default TableHeader;
