import { portfolioData as data } from './data/portfolio'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Certificates } from './components/Certificates'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Lewati ke konten</a>
      <Navbar data={data.personal} />
      <main id="main">
        <Hero data={data.personal} />
        <About data={data.personal} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience items={data.experience} education={data.education} />
        <Certificates items={data.certificates} pending={data.pending} />
        <Contact data={data.personal} />
      </main>
      <Footer data={data.personal} />
    </>
  )
}
