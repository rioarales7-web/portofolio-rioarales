export function Experience({ items, education }) {
  return <section className="section-wrap section-block" id="journey">
    <div className="section-heading"><span className="eyebrow">THE JOURNEY</span><span className="section-index">EXPERIENCE</span></div>
    <div className="journey-grid"><h2>Learning.<br/><em>Building.</em><br/>Growing.</h2><div className="timeline">{items.map((item,i)=><article className="timeline-item" key={i}><span className="timeline-period">{item.period}</span><div><h3>{item.role}</h3><strong>{item.organization}</strong><p>{item.detail}</p></div></article>)}<h3 className="timeline-subhead" id="education">Education</h3>{education.map(item=><article className="timeline-item" key={item.title}><span className="timeline-period">{item.period}</span><div><h3>{item.title}</h3><strong>{item.program}</strong><p>{item.detail}</p></div></article>)}</div></div>
  </section>
}
