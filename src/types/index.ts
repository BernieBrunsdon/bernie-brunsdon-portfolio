export interface Project {
  id: string
  name: string
  description: string
  longDescription: string
  image: string
  techStack: string[]
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export interface Skill {
  name: string
  category: 'frontend' | 'backend' | 'ai' | 'tools' | 'database'
  icon: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar?: string
}

export interface TimelineEvent {
  year: string
  title: string
  description: string
  type: 'education' | 'career' | 'achievement'
}

