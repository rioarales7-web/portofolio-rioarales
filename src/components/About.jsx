import { ArrowUpRight } from 'lucide-react'
export function About({ data }) {
  return <section className="section-wrap section-block" id="about">
    <div className="section-heading"><span className="eyebrow">THE PERSON</span><span className="section-index">ABOUT</span></div>
    <div className="about-grid"><h2>Curious by nature.<br/><span>Developer by craft.</span></h2><div className="about-content"><p className="lead">{data.about}</p><p className="lead">{data.designNote}</p><div className="facts"><div><span>ROLE</span><strong>{data.role}</strong></div><div><span>LOCATION</span><strong>{data.location}</strong></div><div><span>FOCUS</span><strong>Web Development</strong></div></div><a className="text-link" href="#journey">Lihat perjalanan saya <ArrowUpRight size={15}/></a></div></div>
  </section>
}
