import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { Media } from './Media'
const filters = ['All','Frontend','Fullstack','Backend','Design']
export function Projects({ projects }) {
  const [active,setActive] = useState('All')
  const visible = active==='All' ? projects : projects.filter(p=>p.categories.includes(active))
  return <section className="section-wrap section-block" id="works">
    <div className="section-heading"><span className="eyebrow">SELECTED WORK</span><span className="section-index">PROJECTS</span></div>
    <div className="projects-head"><h2>Ideas into<br/><em>interfaces.</em></h2><div className="filter-list">{filters.filter(f=>f==='All'||projects.some(p=>p.categories.includes(f))).map(f=><button className={active===f?'active':''} onClick={()=>setActive(f)} key={f} aria-pressed={active===f}>{f}</button>)}</div></div>
    {!visible.length && <p className="muted">Belum ada proyek di kategori ini.</p>}<div className="project-grid">{visible.map(p=><article className="project-card" key={p.title}><div className="project-image"><Media src={p.image} alt={`Tampilan ${p.title}`} label={`${p.title}: gambar belum diunggah`}/><span className="image-label">{p.categories.join(' / ')}</span></div><div className="project-info"><div><h3>{p.title}</h3><p>{p.description}</p><div className="stack-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div><div className="project-links">{p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo ${p.title}`}><ArrowUpRight/></a>}{p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub ${p.title}`}><Github/></a>}</div>{!p.demo && !p.github && p.note !== false && <span className="muted">{p.note || 'Tautan belum ada'}</span>}</div></article>)}</div>
  </section>
}
