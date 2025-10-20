"use client"

import { motion } from 'framer-motion'
import { 
  Code2, 
  Database, 
  Brain, 
  Wrench, 
  Server, 
  Globe,
  Zap,
  Cpu,
  Layers,
  GitBranch
} from 'lucide-react'
import { Skill } from '@/types'

const skills: Skill[] = [
  // Frontend
  { name: 'JavaScript', category: 'frontend', icon: 'JS', level: 'expert' },
  { name: 'TypeScript', category: 'frontend', icon: 'TS', level: 'expert' },
  { name: 'React', category: 'frontend', icon: '⚛️', level: 'expert' },
  { name: 'Next.js', category: 'frontend', icon: '▲', level: 'expert' },
  { name: 'HTML5', category: 'frontend', icon: '🌐', level: 'expert' },
  { name: 'CSS3', category: 'frontend', icon: '🎨', level: 'expert' },
  { name: 'Tailwind CSS', category: 'frontend', icon: '💨', level: 'expert' },
  { name: 'Framer Motion', category: 'frontend', icon: '🎬', level: 'advanced' },
  
  // Backend
  { name: 'Node.js', category: 'backend', icon: '🟢', level: 'advanced' },
  { name: 'Python', category: 'backend', icon: '🐍', level: 'intermediate' },
  { name: 'Express.js', category: 'backend', icon: '⚡', level: 'advanced' },
  { name: 'FastAPI', category: 'backend', icon: '🚀', level: 'intermediate' },
  { name: 'REST APIs', category: 'backend', icon: '🔗', level: 'expert' },
  { name: 'GraphQL', category: 'backend', icon: '📊', level: 'intermediate' },
  
  // Database
  { name: 'PostgreSQL', category: 'database', icon: '🐘', level: 'advanced' },
  { name: 'MongoDB', category: 'database', icon: '🍃', level: 'intermediate' },
  { name: 'Supabase', category: 'database', icon: '⚡', level: 'advanced' },
  { name: 'Prisma', category: 'database', icon: '🔧', level: 'advanced' },
  
  // AI & Automation
  { name: 'OpenAI API', category: 'ai', icon: '🤖', level: 'expert' },
  { name: 'Cursor AI', category: 'ai', icon: '🎯', level: 'expert' },
  { name: 'GitHub Copilot', category: 'ai', icon: '👨‍💻', level: 'expert' },
  { name: 'n8n', category: 'ai', icon: '🔄', level: 'advanced' },
  { name: 'Zapier', category: 'ai', icon: '⚡', level: 'advanced' },
  { name: 'LangChain', category: 'ai', icon: '🔗', level: 'intermediate' },
  
  // Tools
  { name: 'Git', category: 'tools', icon: '📝', level: 'expert' },
  { name: 'Docker', category: 'tools', icon: '🐳', level: 'intermediate' },
  { name: 'Vercel', category: 'tools', icon: '▲', level: 'expert' },
  { name: 'AWS', category: 'tools', icon: '☁️', level: 'intermediate' },
  { name: 'Figma', category: 'tools', icon: '🎨', level: 'intermediate' },
  { name: 'Postman', category: 'tools', icon: '📮', level: 'advanced' }
]

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  ai: Brain,
  tools: Wrench
}

const categoryColors = {
  frontend: 'from-blue-500 to-cyan-500',
  backend: 'from-green-500 to-emerald-500',
  database: 'from-orange-500 to-red-500',
  ai: 'from-purple-500 to-pink-500',
  tools: 'from-gray-500 to-slate-500'
}

const levelColors = {
  beginner: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  intermediate: 'bg-yellow-200 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-300',
  advanced: 'bg-blue-200 text-blue-800 dark:bg-blue-700 dark:text-blue-300',
  expert: 'bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-300'
}

export function TechStack() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications 
            with a focus on AI integration and automation.
          </p>
        </motion.div>

        {/* Skills by Category */}
        {Object.entries(categoryIcons).map(([category, Icon], categoryIndex) => {
          const categorySkills = skills.filter(skill => skill.category === category)
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${categoryColors[category as keyof typeof categoryColors]} mr-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold capitalize">
                  {category === 'ai' ? 'AI & Automation' : category}
                </h3>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {categorySkills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: skillIndex * 0.05,
                      type: "spring",
                      stiffness: 100
                    }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2
                    }}
                    className="group relative bg-card rounded-lg p-4 border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{skill.icon}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                          {skill.name}
                        </h4>
                        <div className="flex items-center mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${levelColors[skill.level]}`}>
                            {skill.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}

        {/* Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">
                Always Learning & Growing
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm constantly exploring new technologies and frameworks. Currently diving deeper into 
                AI/ML integration, advanced automation patterns, and cloud architecture.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {['Rust', 'Go', 'Kubernetes', 'TensorFlow', 'WebAssembly'].map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-background/50 rounded-full text-sm font-medium border border-border hover:border-primary/50 transition-colors"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

