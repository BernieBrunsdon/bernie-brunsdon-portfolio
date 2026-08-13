"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const certifications = [
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'September 2023',
    image: '/certifications/responsive-web-design.png',
    url: 'https://freecodecamp.org/certification/berniebrunsdon/responsive-web-design',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'October 2023',
    image: '/certifications/javascript-algorithms.png',
    url: 'https://freecodecamp.org/certification/berniebrunsdon/javascript-algorithms-and-data-structures',
  },
]

export function AboutMe() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground mb-3">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
              Built for real problems
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            viewport={{ once: true }}
            className="lg:col-span-8 space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I&apos;m a self taught developer who started my journey in 2023,
              when I completed courses in HTML, CSS and JavaScript. Around the
              same time, I became interested in AI and started experimenting
              with it very early in its development.
            </p>
            <p>
              Since then, I&apos;ve been building and shipping websites,
              applications, AI powered tools and automation projects alongside
              my full time work. What started as something I was learning in my
              spare time has grown into a genuine passion for software
              development and AI.
            </p>
            <p className="text-foreground">
              I&apos;m now looking to make the transition into software
              development professionally. My background in SaaS sales and
              business development has given me a strong understanding of how
              businesses operate and the problems technology can solve, while
              the projects I&apos;ve built have given me practical experience
              turning those ideas into working software.
            </p>

            <div className="pt-6 mt-2 border-t border-border">
              <h3 className="text-sm font-medium text-foreground mb-4">
                Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-border bg-card overflow-hidden hover:border-foreground/25 transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-muted border-b border-border">
                      <Image
                        src={cert.image}
                        alt={`${cert.title} certificate from ${cert.issuer}`}
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 640px) 100vw, 30vw"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {cert.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {cert.issuer}, {cert.date}
                      </p>
                      <p className="inline-flex items-center text-xs text-muted-foreground mt-3 group-hover:text-foreground transition-colors">
                        View certificate
                        <ExternalLink className="ml-1.5 h-3 w-3" />
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-2 border-t border-border space-y-5">
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">
                  How I use AI coding tools
                </h3>
                <p className="text-sm md:text-base">
                  I was early to adopt large language models and AI coding tools,
                  and I have used them extensively across my development work.
                  That includes Cursor, Claude Code and a wide range of LLMs for
                  building, researching unfamiliar technologies, troubleshooting
                  and iterating quickly. I still review, test, debug and adapt
                  the code and take responsibility for the final implementation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
