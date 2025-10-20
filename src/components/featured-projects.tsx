"use client"

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Project } from '@/types'

const projects: Project[] = [
  {
    id: '1',
    name: 'AppifyAI',
    description: 'Voice agent builder using OpenAI API',
    longDescription: 'A comprehensive platform for creating custom voice agents powered by OpenAI\'s latest models. Features include real-time voice processing, custom personality training, and seamless API integration.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
    techStack: ['React', 'Next.js', 'OpenAI API', 'WebRTC', 'TypeScript'],
    tags: ['AI', 'Voice', 'API Integration', 'Real-time'],
    liveUrl: 'https://appifyai.example.com',
    githubUrl: 'https://github.com/berniebrunsdon/appifyai',
    featured: true
  },
  {
    id: '2',
    name: 'TaskFlow',
    description: 'Full-stack task automation app',
    longDescription: 'An intelligent task management system with AI-powered automation workflows. Includes team collaboration features, deadline tracking, and automated task prioritization.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    techStack: ['Next.js', 'Supabase', 'Prisma', 'Tailwind CSS', 'Framer Motion'],
    tags: ['Full Stack', 'Automation', 'Database', 'Real-time'],
    liveUrl: 'https://taskflow.example.com',
    githubUrl: 'https://github.com/berniebrunsdon/taskflow',
    featured: true
  },
  {
    id: '3',
    name: 'InsightHub',
    description: 'Dashboard for AI data analysis',
    longDescription: 'A powerful analytics dashboard that processes large datasets using AI algorithms. Features include real-time data visualization, predictive analytics, and custom report generation.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    techStack: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
    tags: ['Data Science', 'AI', 'Visualization', 'Analytics'],
    liveUrl: 'https://insighthub.example.com',
    githubUrl: 'https://github.com/berniebrunsdon/insighthub',
    featured: true
  },
  {
    id: '4',
    name: 'AutoFlow',
    description: 'No-code automation platform',
    longDescription: 'A visual workflow builder that allows users to create complex automations without coding. Integrates with 100+ popular services and includes AI-powered workflow suggestions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    techStack: ['Vue.js', 'Node.js', 'MongoDB', 'WebSocket', 'Docker'],
    tags: ['No-Code', 'Automation', 'Integration', 'Workflow'],
    liveUrl: 'https://autoflow.example.com',
    githubUrl: 'https://github.com/berniebrunsdon/autoflow',
    featured: true
  }
]

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my latest work in AI automation, full-stack development, 
            and innovative solutions that solve real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Overlay Links */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4 text-white" />
                    </motion.a>
                  )}
                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <Github className="h-4 w-4 text-white" />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                      +{project.techStack.length - 3} more
                    </span>
                  )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      className="flex-1 group/btn"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      View Live
                      <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group/btn"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="group"
          >
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

