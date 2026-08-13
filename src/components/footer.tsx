"use client"

import { Github, Linkedin, Mail } from 'lucide-react'

const GITHUB = 'https://github.com/BernieBrunsdon'
const LINKEDIN = 'https://www.linkedin.com/in/bernie-brunsdon-4920a523a'
const EMAIL = 'mailto:bernie@appifyai.com'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-md">
            <p className="font-display text-xl font-medium mb-3">
              Bernie Brunsdon
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Frontend developer and AI automation builder. Self taught,
              practical, and looking for a first professional software role.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-3">
                Navigate
              </p>
              <ul className="space-y-2 text-sm">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About', href: '#about' },
                  { name: 'Work', href: '#work' },
                  { name: 'Skills', href: '#skills' },
                  { name: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-3">
                Connect
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: GITHUB, label: 'GitHub' },
                  { icon: Linkedin, href: LINKEDIN, label: 'LinkedIn' },
                  { icon: Mail, href: EMAIL, label: 'Email' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      social.href.startsWith('mailto:')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="p-2 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Bernie Brunsdon
          </p>
        </div>
      </div>
    </footer>
  )
}
