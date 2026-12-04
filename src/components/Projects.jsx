import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const featuredProjects = [
  {
    title: 'CPMS — Court Performance & Statistical Management System',
    description:
      'Court performance and statistical management system built with Laravel authentication, a React and Tailwind CSS frontend, and a MySQL database aligned with the Ethio Telecom deployment environment.',
    techStack: 'Laravel, Laravel Authentication, React, Tailwind CSS, MySQL',
    githubLink: '',
    isPrivate: true,
    liveDemoLink: '',
  },
  {
    title: 'Startup-Investor Matching Platform',
    description:
      'Full-stack platform connecting startups and investors, featuring SSR routing with Next.js and Tailwind CSS, Express.js APIs, PostgreSQL with Prisma ORM, JWT auth, and Zod validation.',
    techStack: 'Next.js, TypeScript, Tailwind CSS, Express.js, PostgreSQL, Prisma, JWT, Zod',
    githubLink: '',
    liveDemoLink: '',
  },
  {
    title: 'Hawa Galan TVT College Landing Page',
    description:
      'Responsive landing page for Hawa Galan TVT College built with React and Tailwind CSS.',
    techStack: 'React, Tailwind CSS',
    githubLink: 'https://github.com/Gelana3225/tvetlanding_page',
    liveDemoLink: 'https://hawagalantvt.edu.et/',
  },
  {
    title: 'Hotel Management System',
    description:
      'Full booking and operations workflow to reduce manual coordination and improve daily visibility for hotel staff.',
    techStack: 'Laravel, PHP, MySQL, Blade, REST APIs',
    githubLink: 'https://github.com/Gelana3225/hotel_management_system',
    liveDemoLink: '',
  },
  {
    title: 'Pixel Position Engine',
    description:
      'Engine to track and process high-frequency positional data, enabling faster rendering and precise state updates.',
    techStack: 'Node.js, PostgreSQL, Docker, JavaScript',
    githubLink: 'https://github.com/Gelana3225/pixel-position-engine',
    liveDemoLink: '',
  },
  {
    title: 'U-Filter Setup',
    description:
      'Configurable filtering system for large datasets, making query-heavy operations easier to maintain and scale.',
    techStack: 'React, Laravel APIs, PostgreSQL, Tailwind CSS',
    githubLink: 'https://github.com/Gelana3225/u-filter-setup',
    liveDemoLink: '',
  },
  {
    title: 'Hawa Galan',
    description:
      'Full-stack Laravel 11 CMS for Haawwaa Galaan district government — deployed on Ethio Telecom server, featuring news with multi-photo galleries, admin panel, and dynamic content management in Afan Oromo.',
    techStack: 'Laravel, PHP, MySQL, Blade, Tailwindcss',
    githubLink: 'https://github.com/Gelana3225/hawagalan',
    liveDemoLink: '',
  },
  {
    title: 'Laracast',
    description:
      'A Laravel 12 web app featuring authentication, queued jobs, and mail sending, built with a modern Vite + Tailwind frontend.',
    techStack: 'React, Node.js, PostgreSQL, Docker',
    githubLink: 'https://github.com/Gelana3225/laracast_project',
    liveDemoLink: '',
  },
  // {
  //   title: 'ML Price Predictor',
  //   description:
  //     'Machine learning model and REST API for predicting product pricing based on historical sales and market trends.',
  //   techStack: 'Python, scikit-learn, FastAPI, PostgreSQL',
  //   githubLink: 'https://github.com/',
  //   liveDemoLink: '',
  // },
]

export default function Projects({ dark }) {
  return (
    <section>
      <SectionHeading title="Projects" dark={dark} />
      <div className="mb-10 flex items-end justify-between">
        <h2 className="anim-fade-up text-3xl font-bold md:text-4xl">
          Selected Work
        </h2>
        <a
          href="https://github.com/Gelana3225"
          target="_blank"
          rel="noreferrer"
          className={`anim-fade-in text-xs font-semibold tracking-widest uppercase transition-opacity hover:opacity-100
            ${dark ? 'text-white/40 hover:text-white' : 'text-black/40 hover:text-black'}`}
        >
          All Projects ↗
        </a>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} index={index} dark={dark} {...project} />
        ))}
      </div>
    </section>
  )
}
