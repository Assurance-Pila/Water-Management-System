import { C } from '../constants/colors';

function TableRow({ cells, even }) {
  return (
    <tr style={{ background: even ? C.pageBg : C.white }}>
      {cells.map((c, i) => (
        <td key={i} style={{
          padding: "8px 10px", fontSize: 10, color: C.textPrimary,
          borderBottom: `0.5px solid ${C.borderDefault}`,
        }}>{c}</td>
      ))}
    </tr>
  );
}

export default TableRow;
