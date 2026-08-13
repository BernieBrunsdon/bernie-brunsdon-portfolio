"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

const GITHUB = 'https://github.com/BernieBrunsdon'
const LINKEDIN = 'https://www.linkedin.com/in/bernie-brunsdon-4920a523a'
const EMAIL = 'mailto:bernie@appifyai.com'

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-20 pb-16"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_hsl(40_20%_96%)_0%,_hsl(var(--background))_55%)] dark:bg-[radial-gradient(ellipse_at_top,_hsl(220_14%_14%)_0%,_hsl(var(--background))_55%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.2] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-foreground mb-5">
            Bernie Brunsdon
          </h1>

          <p className="text-lg sm:text-xl text-foreground/85 mb-2">
            Frontend Developer
          </p>
          <p className="text-lg sm:text-xl text-muted-foreground mb-6">
            AI Automation Builder
          </p>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-10 text-balance">
            I build modern web applications and AI powered automation systems
            that solve real business problems.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10">
            <Button
              size="lg"
              onClick={() => scrollToSection('#work')}
              className="group"
            >
              View My Work
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>

            <Button size="lg" variant="outline" asChild>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#contact')}
            >
              Contact Me
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={EMAIL}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
