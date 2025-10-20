# Bernie Brunsdon - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This portfolio showcases Bernie Brunsdon's work as an AI automation and full-stack developer.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive across all devices
- **Dark/Light Theme**: Toggle between dark and light modes
- **AI-Focused**: Highlights AI automation and modern development skills
- **Interactive**: Smooth scroll navigation and hover effects
- **Performance**: Optimized for speed and SEO

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI primitives
- **Theme**: next-themes for dark/light mode

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   └── button.tsx
│   ├── about-me.tsx
│   ├── contact.tsx
│   ├── featured-projects.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── navbar.tsx
│   ├── tech-stack.tsx
│   ├── testimonials.tsx
│   └── theme-provider.tsx
├── lib/
│   └── utils.ts
└── types/
    └── index.ts
```

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Adding New Projects

Edit the `projects` array in `src/components/featured-projects.tsx`:

```typescript
const projects: Project[] = [
  {
    id: 'unique-id',
    name: 'Project Name',
    description: 'Brief description',
    longDescription: 'Detailed description',
    image: 'image-url',
    techStack: ['React', 'Next.js', 'TypeScript'],
    tags: ['AI', 'Full Stack'],
    liveUrl: 'https://project-url.com',
    githubUrl: 'https://github.com/username/project',
    featured: true
  }
]
```

### Updating Skills

Edit the `skills` array in `src/components/tech-stack.tsx`:

```typescript
const skills: Skill[] = [
  {
    name: 'Skill Name',
    category: 'frontend', // frontend, backend, database, ai, tools
    icon: '🎯',
    level: 'expert' // beginner, intermediate, advanced, expert
  }
]
```

### Modifying Content

- **Hero Section**: Edit `src/components/hero.tsx`
- **About Section**: Edit `src/components/about-me.tsx`
- **Contact Info**: Edit `src/components/contact.tsx` and `src/components/footer.tsx`

## 🎨 Design System

### Colors
- Primary: Blue gradient (`from-blue-600 to-blue-800`)
- Secondary: Purple accent
- Background: Light/Dark theme support

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold, gradient text for emphasis
- Body: Clean, readable text

### Animations
- Framer Motion for smooth transitions
- Hover effects on interactive elements
- Scroll-triggered animations

## 📱 Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## 🚀 Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Built with ❤️ by Bernie Brunsdon

