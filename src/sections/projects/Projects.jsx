import { useState } from 'react'
import { velvetSpaceConnect as project } from '../../data/projects'
import Lightbox from '../../components/ui/Lightbox'
import SectionHeading from '../../components/ui/SectionHeading'
import ProjectOverview from './ProjectOverview'
import TechStack from './TechStack'
import FeatureTabs from './FeatureTabs'
import TechHighlights from './TechHighlights'
import ScreenshotGallery from './ScreenshotGallery'

// Only screenshots that exist can be opened in the lightbox
const viewableShots = project.screenshots.filter((s) => s.src)

export default function Projects() {
  // Index of the screenshot open in the lightbox, or null when closed
  const [openShot, setOpenShot] = useState(null)

  const openByIndex = (galleryIndex) => {
    const shot = project.screenshots[galleryIndex]
    setOpenShot(viewableShots.indexOf(shot))
  }

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Featured Project" title={project.name} description={project.tagline} />

        <div className="mt-12 space-y-24 sm:space-y-28">
          <ProjectOverview project={project} onOpenCover={() => openByIndex(0)} />
          <ScreenshotGallery screenshots={project.screenshots} onOpen={openByIndex} />
          <FeatureTabs features={project.features} />
          <TechStack stack={project.stack} />
          <TechHighlights highlights={project.highlights} />
        </div>
      </div>

      <Lightbox images={viewableShots} index={openShot} onClose={() => setOpenShot(null)} onChange={setOpenShot} />
    </section>
  )
}
