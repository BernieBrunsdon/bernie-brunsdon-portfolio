"use client"

import { motion } from 'framer-motion'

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
              I&apos;m a self taught developer. I started building websites and
              applications because I wanted to solve real business problems, not
              just to learn syntax.
            </p>
            <p>
              Since then I&apos;ve built websites, full applications, AI powered
              tools and automation systems. Some of that work is for real
              businesses, including a live countertop company site and sales
              tools used in outbound workflows.
            </p>
            <p>
              Before focusing on software, I worked in SaaS sales and business
              development. That background helps me understand customer
              problems, lead generation, CRM workflows and commercial outcomes,
              which is why I tend to build practical software rather than
              throwaway demos.
            </p>
            <p className="text-foreground">
              I&apos;m now looking for my first formal role in software
              development, frontend development or AI automation.
            </p>

            <div className="pt-6 mt-2 border-t border-border">
              <h3 className="text-sm font-medium text-foreground mb-3">
                How I use AI coding tools
              </h3>
              <p className="text-sm md:text-base">
                I use modern AI coding tools as part of my development workflow
                to accelerate implementation, research unfamiliar technologies,
                troubleshoot problems and iterate quickly. I still review, test,
                debug and adapt the code and take responsibility for the final
                implementation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
