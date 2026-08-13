import { Hero } from '@/components/hero'
import { FeaturedProjects } from '@/components/featured-projects'
import { AboutMe } from '@/components/about-me'
import { TechStack } from '@/components/tech-stack'
import { Contact } from '@/components/contact'

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <AboutMe />
      <FeaturedProjects />
      <TechStack />
      <Contact />
    </div>
  )
}
