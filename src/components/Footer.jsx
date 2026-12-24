import { ArrowUp } from 'lucide-react'
export function Footer({ data }) {
  return <footer className="footer section-wrap"><a className="brand" href="#home">{data.initials}</a><span>© {new Date().getFullYear()} {data.name}</span>
    <a href="#home" className="back-top">Back to top <ArrowUp size={14}/></a></footer>
}
