import Header from '@/components/Header'
import MissionGallery from '@/components/MissionGallery'
import {
  Access,
  Collaborations,
  Engineering,
  Flagship,
  Footer,
  Hero,
  Newsroom,
  Platforms,
  PressBar,
  Resources,
} from '@/components/sections'

export default function HomePage() {
  return (
    <>
      <span id="top" />
      <Header />
      <main id="main">
        {/* 01 */} <Hero />
        {/* 01 */} <PressBar />
        {/* 02 */} <Flagship />
        {/* 03 */} <Access />
        {/* 04 */} <Engineering />
        {/* 05 */} <Platforms />
        {/* 06 */} <MissionGallery />
        {/* 07 */} <Newsroom />
        {/* 08 */} <Collaborations />
        {/* 09 */} <Resources />
      </main>
      <Footer />
    </>
  )
}
