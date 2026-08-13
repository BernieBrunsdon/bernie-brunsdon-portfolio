"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Project } from '@/types'

const projects: Project[] = [
  {
    id: 'appify-ai',
    name: 'Appify AI',
    tagline:
      'A website and app where clients create accounts, design their own voice bots and speak with them directly in the app.',
    problem:
      'Businesses need a practical way to create, customise and talk to voice agents without complex setup.',
    whatIBuilt:
      'A full website and application where clients can create accounts, design their own voice bots and hold live conversations with them inside the app.',
    image: '/projects/appify-ai.png',
    techStack: ['Next.js', 'JavaScript', 'AI APIs', 'Authentication', 'Web Applications'],
    liveUrl: 'https://www.appifyai.com',
    featured: true,
  },
  {
    id: 'outbound-growth',
    name: 'Outbound Growth',
    tagline:
      'A website and app where clients can monitor and track outbound sales activity.',
    problem:
      'Outbound teams and clients need clear visibility into daily sales activity and progress.',
    whatIBuilt:
      'A business website paired with an application for monitoring and tracking activity across outbound workflows.',
    image: '/projects/outbound-growth.png',
    techStack: ['Next.js', 'JavaScript', 'Web Applications', 'Dashboards', 'Authentication'],
    liveUrl: 'https://www.outbound-growth.com',
    featured: true,
  },
  {
    id: 'sdr-tracker',
    name: 'SDR Tracker',
    tagline: 'An app businesses can use to capture and manage SDR data.',
    problem:
      'Businesses need a simple place to capture SDR activity and keep sales data organised.',
    whatIBuilt:
      'A web application built around capturing SDR data for real sales workflows. Live link coming soon.',
    image: '/projects/sdr-tracker.png',
    techStack: ['JavaScript', 'Web Applications', 'Data Tracking', 'Authentication'],
    featured: true,
  },
  {
    id: 'garden-route-countertops',
    name: 'Garden Route Countertops',
    tagline:
      'A website and app for a real countertop business, where clients can change the countertop they want.',
    problem:
      'A countertop business needed an online presence and a way for clients to explore and select countertop options.',
    whatIBuilt:
      'A business website and application for Garden Route Countertops. Clients can browse the site and use the app to change the countertop they want.',
    image: '/projects/garden-route-countertops.png',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Interactive UI', 'Responsive Design'],
    liveUrl: 'https://www.gardenroutecountertops.co.za',
    featured: true,
  },
  {
    id: 'kitchen-visualizer',
    name: 'Kitchen Visualizer',
    tagline: 'An interactive kitchen finish visualizer for exploring material options.',
    problem:
      'Customers need a clearer way to see how different kitchen finishes and materials look before deciding.',
    whatIBuilt:
      'An interactive visualizer where users can explore kitchen finish options in a simple frontend experience.',
    image: '/projects/kitchen-visualizer.png',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Interactive UI'],
    liveUrl: 'https://kitchen-visualizer-pi.vercel.app/',
    featured: true,
  },
]

function ProjectVisual({ name, image }: { name: string; image?: string }) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b lg:border-b-0 lg:border-r border-border bg-muted">
        <Image
          src={image}
          alt={`${name} screenshot`}
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
      </div>
    )
  }

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b lg:border-b-0 lg:border-r border-border bg-secondary">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--secondary))_0%,hsl(var(--muted))_100%)]" />
      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute inset-0 flex items-end justify-between p-5">
        <span className="font-display text-2xl text-foreground/80">{initials}</span>
        <span className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
          Project
        </span>
      </div>
    </div>
  )
}

export function FeaturedProjects() {
  return (
    <section id="work" className="py-20 md:py-28 border-t border-border bg-muted/40">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground mb-3">
            Work
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">
            Selected projects
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Practical work for real businesses and real workflows: websites,
            applications and AI tools I have built and deployed.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              viewport={{ once: true }}
              className="bg-card border border-border overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <ProjectVisual name={project.name} image={project.image} />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col">
                  <h3 className="font-display text-2xl font-medium tracking-tight mb-2">
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">{project.tagline}</p>

                  <div className="space-y-4 text-sm sm:text-base mb-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-1">
                        Problem
                      </p>
                      <p className="text-foreground/90 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-1">
                        What I built
                      </p>
                      <p className="text-foreground/90 leading-relaxed">
                        {project.whatIBuilt}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-2">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs border border-border text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3">
                    {project.liveUrl ? (
                      <Button size="sm" asChild>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                          <ExternalLink className="ml-2 h-3.5 w-3.5" />
                        </a>
                      </Button>
                    ) : (
                      <p className="text-sm text-muted-foreground self-center">
                        Live link coming soon
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl"
        >
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-4">
            These are a selection of the projects I&apos;ve built. I&apos;ve
            also worked on a range of smaller applications, experiments, AI
            tools and web projects while developing my skills.
          </p>
          <a
            href="https://github.com/BernieBrunsdon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            View all projects on GitHub
            <ExternalLink className="ml-2 h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
