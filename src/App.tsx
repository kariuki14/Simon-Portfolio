import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { Projects } from './components/Projects'

export default function App() {
  const [dark, setDark] = useState(false)
  return (
    <div className={`app-shell${dark ? ' theme-dark' : ''}`}>
      <Navigation dark={dark} onToggleTheme={() => setDark((value) => !value)} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
