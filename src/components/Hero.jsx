import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Media } from './Media'
export function Hero({ data }) {
  return <section className="hero section-wrap" id="home">
    <div className="hero-top"><span className="eyebrow">PORTFOLIO</span><span className="availability"><i/> {data.availability}</span></div>
    <div className="hero-title">
      <p className="eyebrow">{data.name} — {data.role}</p>
      <h1>Building Digital Experiences <span>Through Code</span> <em>&amp; Creativity</em></h1>
    </div>
    <div className="hero-bottom">
      <div className="hero-copy"><p>{data.intro}</p><div className="hero-actions"><a className="button button-accent" href="#works">View My Work <ArrowUpRight size={17}/></a>{data.cv ? <a className="text-link" href={data.cv} download="CV-Rio-Arales.pdf">Download CV <ArrowDown size={14}/></a> : <span className="muted">CV belum tersedia</span>}</div></div>
      <div className="hero-portrait"><Media src={data.profileImage} alt={`Foto ${data.name}`} label="Foto profil belum diisi"/></div>
    </div>
  </section>
}
