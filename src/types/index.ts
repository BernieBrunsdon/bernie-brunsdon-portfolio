export interface Project {
  id: string
  name: string
  tagline: string
  problem: string
  whatIBuilt: string
  image: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}
