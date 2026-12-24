import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Media } from './Media'
const meta = (c) => [c.category, c.issuer || 'Issuer belum diisi', c.year].filter(Boolean).join(', ')
export function Certificates({ items, pending }) {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  useEffect(() => { if (selected) dialog.current.showModal() }, [selected])
  return <section className="section-wrap section-block" id="certificates">
    <div className="cert-head"><h2>Certificates</h2><p>Sertifikat yang sudah dimiliki dipisahkan dari yang masih menunggu penerbitan.</p></div>
    <h3 className="cert-group">Supporting Certifications</h3>
    <div className="certificate-grid">{items.map(c => <button type="button" className="certificate-card" key={c.title} onClick={() => setSelected(c)}>
      <div className="certificate-image"><Media src={c.image} alt="" label="Gambar belum diunggah"/></div>
      <h4>{c.title}</h4><p>{meta(c)}</p><span className="view">Lihat sertifikat</span></button>)}</div>
    <h3 className="cert-group">Professional Development / Training in Progress</h3>
    <ul className="pending-list">{pending.map(p => <li key={p.title}><div><strong>{p.title}</strong><span>{p.issuer}</span></div><em>Certificate Pending · Awaiting Issuance</em></li>)}</ul>
    {selected && <dialog ref={dialog} className="certificate-modal" aria-label={selected.title} onClose={() => setSelected(null)} onClick={e => e.target === dialog.current && dialog.current.close()}>
      <div className="modal-body"><button type="button" className="modal-close" onClick={() => dialog.current.close()} aria-label="Tutup"><X/></button>
      <Media src={selected.image} alt={`Sertifikat ${selected.title}`} label="Gambar belum diunggah"/><h3>{selected.title}</h3><p>{meta(selected)}</p></div>
    </dialog>}
  </section>
}
