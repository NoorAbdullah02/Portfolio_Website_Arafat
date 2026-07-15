export default function Timeline({ items }) {
  return (
    <div className="tl">
      {items.map((item, i) => (
        <div className="tl-item" key={i}>
          <div className="tl-meta">{item.meta}</div>
          <div className="tl-title">{item.title}</div>
          <div className="tl-sub">{item.sub}</div>
          {item.thesis && (
            <div className="tl-body"><b>Thesis:</b> {item.thesis}</div>
          )}
          {item.findings && (
            <ul className="tl-findings">
              {item.findings.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
