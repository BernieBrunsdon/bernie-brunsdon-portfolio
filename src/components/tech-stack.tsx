"use client"

import { motion } from 'framer-motion'
import { SkillGroup } from '@/types'

const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Responsive web development',
    ],
  },
  {
    title: 'AI and Automation',
    skills: [
      'AI API integrations',
      'AI powered applications',
      'AI chatbots',
      'Voice agents',
      'Business and workflow automation',
      'Large language models (LLMs)',
      'Make.com',
      'n8n',
      'Vapi',
    ],
  },
  {
    title: 'Backend and Integration',
    skills: [
      'Python',
      'Node.js',
      'Firebase',
      'REST APIs',
      'Third party API integrations',
      'Webhooks',
      'Databases',
      'Authentication',
    ],
  },
  {
    title: 'Tools',
    skills: [
      'Cursor',
      'Claude Code',
      'Git',
      'GitHub',
      'Vercel',
      'AI coding tools',
    ],
  },
]

export function TechStack() {
  return (
    <section id="skills" className="py-20 md:py-28 border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground mb-3">
            Skills
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">
            Technical stack
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Technologies I use to ship websites, web apps and automation
            systems. I also hold freeCodeCamp certifications in Responsive Web
            Design and JavaScript Algorithms and Data Structures.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-medium text-foreground mb-4 pb-2 border-b border-border">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted-foreground text-sm sm:text-base"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-14 pt-10 border-t border-border max-w-3xl space-y-8"
        >
          <div>
            <h3 className="font-display text-xl md:text-2xl font-medium mb-3">
              AI tooling
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I have extensive hands on experience with large language models
              and AI coding tools. I adopted these tools early and use them
              daily across research, implementation and debugging. I am
              especially strong with Cursor, and I also work confidently
              with Claude Code and other LLM based development tools as part of a
              disciplined workflow.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl md:text-2xl font-medium mb-3">
              Business background
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Experience in SaaS sales and business development means I understand
              customer problems, requirements gathering, lead generation, CRM
              systems, sales workflows and where automation actually helps. That
              context shapes how I design and build software.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
