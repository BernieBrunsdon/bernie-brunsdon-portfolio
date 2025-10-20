import { Hero } from '@/components/hero'
import { FeaturedProjects } from '@/components/featured-projects'
import { AboutMe } from '@/components/about-me'
import { TechStack } from '@/components/tech-stack'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedProjects />
      <AboutMe />
      <TechStack />
      <Testimonials />
      <Contact />
    </div>
  )
}

