"use client"

import { motion } from 'framer-motion'
import { Calendar, Code, TrendingUp, Users } from 'lucide-react'
import { TimelineEvent } from '@/types'

const timelineEvents: TimelineEvent[] = [
  {
    year: '2024',
    title: 'Full-Stack Developer Transition',
    description: 'Completed intensive self-study program focusing on modern web development, AI tools, and automation technologies.',
    type: 'career'
  },
  {
    year: '2023',
    title: 'AI Tools Mastery',
    description: 'Became proficient with Cursor, GitHub Copilot, and other AI-powered development tools for rapid prototyping.',
    type: 'achievement'
  },
  {
    year: '2022',
    title: 'Sales to Tech Bridge',
    description: 'Started learning programming while maintaining sales role, building automation tools for business processes.',
    type: 'career'
  },
  {
    year: '2014-2023',
    title: '10 Years in Sales',
    description: 'Built expertise in understanding business needs, client relationships, and problem-solving in various industries.',
    type: 'career'
  }
]

const stats = [
  { icon: Code, label: 'Projects Built', value: '15+' },
  { icon: TrendingUp, label: 'AI Automations', value: '50+' },
  { icon: Users, label: 'Happy Clients', value: '12+' },
  { icon: Calendar, label: 'Years Learning', value: '2+' }
]

export function AboutMe() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                After a successful 10-year career in sales, I made the bold decision to transition 
                into technology. What started as curiosity about automation tools quickly evolved 
                into a passion for building solutions that bridge business needs with technical innovation.
              </p>
              
              <p>
                My sales background gives me a unique perspective on understanding client requirements 
                and translating business problems into technical solutions. I've always been fascinated 
                by how technology can streamline processes and create value.
              </p>
              
              <p>
                Today, I specialize in building AI-powered automations and full-stack applications 
                using modern tools like Cursor, React, and Next.js. I believe in the power of AI 
                to accelerate development while maintaining high code quality and user experience standards.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 rounded-lg bg-card border border-border"
                >
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h3 className="text-2xl font-bold mb-8 text-center">My Journey</h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />
              
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm relative z-10">
                    {event.year.slice(-2)}
                  </div>
                  
                  {/* Content */}
                  <div className="ml-6 flex-1">
                    <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {event.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {event.description}
                      </p>
                      
                      {/* Event Type Badge */}
                      <div className="mt-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          event.type === 'career' 
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                            : event.type === 'achievement'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                        }`}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">
              Ready to work together?
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm always excited to collaborate on new projects and help bring innovative 
              ideas to life through technology.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Let's Connect
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

