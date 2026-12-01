import { useCallback, useState } from 'react'
import type { Project } from './data/projects'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import { Notes } from './components/Notes'
import { Works } from './components/Works'

interface LightboxState {
  project: Project
  slideIndex: number
}

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const openLightbox = useCallback((project: Project, slideIndex: number) => {
    setLightbox({ project, slideIndex })
  }, [])

  const closeLightbox = useCallback(() => {
    setLightbox(null)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        跳到正文
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Works onOpen={openLightbox} />
        <Notes />
        <About />
        <Contact />
      </main>

      <Footer />

      {lightbox ? (
        <Lightbox
          project={lightbox.project}
          initialIndex={lightbox.slideIndex}
          onClose={closeLightbox}
        />
      ) : null}
    </>
  )
}
