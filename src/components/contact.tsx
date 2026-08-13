"use client"

import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'

const EMAIL = 'bernie@appifyai.com'
const GITHUB = 'https://github.com/BernieBrunsdon'
const LINKEDIN = 'https://www.linkedin.com/in/bernie-brunsdon-4920a523a'

const links = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'Bernie Brunsdon',
    href: LINKEDIN,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'BernieBrunsdon',
    href: GITHUB,
    icon: Github,
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border bg-muted/40">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">
              Have a project or opportunity?
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-2">
              Let&apos;s talk.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m open to junior frontend, web and software development
              roles, as well as AI automation work. The fastest way to reach me
              is email or LinkedIn.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-3"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  link.href.startsWith('mailto:')
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 border border-border bg-card hover:border-foreground/25 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <link.icon className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-foreground truncate">{link.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
