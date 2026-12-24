import { Code2, Database, Terminal, Layers } from 'lucide-react'
const icons = [Code2, Layers, Database, Terminal]
export function Skills({ skills }) {
  return <section className="section-wrap section-block" id="expertise">
    <div className="section-heading"><span className="eyebrow">WHAT I DO</span><span className="section-index">EXPERTISE</span></div>
    <div className="skills-intro"><h2>Tools of<br/><em>the trade.</em></h2><p>Teknologi yang saya pelajari dan gunakan untuk membangun pengalaman digital dari antarmuka hingga pengelolaan data.</p></div>
    <div className="skill-grid">{skills.map((group,i) => {const Icon=icons[i%icons.length]; return <article className="skill-card" key={group.group}><div className="skill-card-top"><Icon/><span>0{i+1}</span></div><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>})}</div>
  </section>
}
