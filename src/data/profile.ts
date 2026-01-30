export type SocialLink = {
  label: string
  href: string
}

export type ExperienceItem = {
  company: string
  title: string
  location?: string
  start: string
  end: string
  bullets: string[]
}

export type ProjectItem = {
  name: string
  description: string
  tech: string[]
  links?: {
    github?: string
    live?: string
  }
}

export type EducationItem = {
  school: string
  degree: string
  location?: string
  start?: string
  end?: string
  details?: string[]
}

export type SkillGroup = {
  group: string
  skills: string[]
}

export type Profile = {
  name: string
  headline: string
  location?: string
  summary: string
  about?: string[]
  socials: SocialLink[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
  education: EducationItem[]
  skills: SkillGroup[]
  contactEmail?: string
}

// Replace this placeholder content with your own.
export const profile: Profile = {
  name: 'Abhinav Krishna Narvaneni',
  headline: 'Software Engineer',
  location: 'Sunnyvale, CA',
  summary:
    'I am a software engineer with a passion for building scalable and efficient systems.',
  about: [
    'I am a Full-Stack Software Engineer with a Master’s in Data Science, specializing in architecting scalable distributed systems and responsive user interfaces . My technical expertise combines robust backend development in Java, Python, and Go with frontend proficiency in React.js and TypeScript . Passionate about cloud infrastructure and automation, I deliver high-performance, resilient solutions that drive business impact .'
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/nabhinav828' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhinavnarvaneni/' },
  ],
  experience: [
    {
      company: 'Experian',
      title: 'Software Engineer',
      location: 'Remote, USA',
      start: 'AUG 2024',
      end: 'NOV 2025',
      bullets: [
        'Developed and maintained robust backend services for Feature Builder, a data platform that automates the transformation of raw data into predictive features, enhancing the accuracy of ML models used for critical decisioning.',
        'Provided technical leadership in designing scalable RESTful APIs and GraphQL services using Python, Flask, and SQLAlchemy, standardizing API documentation.',
        'Drove the adoption of a microservices architecture using Docker and Kubernetes, optimizing the technology stack to support critical business processes and ensure low latency.',
        'Improved developer productivity and code quality by enhancing Jenkins-based CI/CD pipelines, integrating automated testing to reduce deployment failures by 20% and accelerate release cycles by 10%.',
        'Automated infrastructure provisioning with Terraform and Ansible and implemented serverless logic using AWS Lambda, improving reliability and reducing manual operations by 30%.',
        'Conducted performance analysis using Splunk and Dynatrace, identifying the root cause of bottlenecks and resolving critical issues to improve platform reliability by 25%.',
        'Achieved 90%+ unit test coverage and conducted static analysis with SonarQube and Veracode to maintain a secure, compliant, and testable codebase.',
        'Managed optimized PostgreSQL queries and enforced transactional integrity, designing normalized schemas to ensure data consistency across complex workflows.',
        'Leveraged GitHub Copilot to accelerate development velocity by 30%, automating boilerplate code generation and enabling a stronger focus on complex business logic and architectural design.',
        'Owned the full development lifecycle of backend services in a cross-functional product team, translating business requirements into high-quality, scalable technical solutions. Actively participated in the full Agile lifecycle, including sprint planning, code reviews.',
      ],
    },
    {
      company: 'Knackhook',
      title: 'Software Engineer',
      location: 'Remote, USA',
      start: 'JUN 2023',
      end: 'MAY 2024',
      bullets: [
        'Built and maintained scalable application services and RESTful APIs using Java, optimizing the workflow for data validation logic and resilience.',       
        'Refactored legacy code using Object-Oriented Programming (OOP) and Design Patterns to improve system scalability and performance, ensuring high-quality code standards.',
        'Wrote and maintained automated tests using JUnit to ensure high system reliability, integrating them into the CI pipeline to catch regressions in real-time. Collaborated with the engineering team on architecture discussions and code reviews, optimizing SQL queries and ensuring data consistency across distributed modules.',
      ],
    },
  ],
  projects: [
    {
      name: 'AI-Powered Personal Finance Platform',
      description:
        'Designed a scalable full stack application and microservices backend using Python (FastAPI) and PostgreSQL, implementing a monorepo structure. Developed a responsive frontend with React and TypeScript, enhancing user experience and implementing localization features to visualize complex financial data. Engineered an automated financial coach by integrating Google Gemini LLM, utilizing prompt engineering to automatecontent production and personalized financial strategies.',
      tech: ['React', 'TypeScript', 'Python', 'Flask', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'Git', 'Jenkins'],
      links: {
        github: 'https://github.com/nabhinav828/AI-powered-personal-finance-platform',
      },
    },
    {
      name: 'High-Performance URL Shortener Service (Go)',
      description:
        'Built a high-concurrency distributed URL shortener in Go, utilizing Redis for caching and PostgreSQL for persistent storage to handle 10k+ requests per second. Implemented a token bucket algorithm for rate limiting and deployed via Docker containers to ensure consistent performance under load.',
      tech: ['Go', 'Redis', 'PostgreSQL', 'Docker', 'Kubernetes', 'Git', 'Jenkins'],
      links: {
        github: 'https://github.com/nabhinav828/Scalable-URL-Shortening-Service-with-Go',
      },
    },
    {
      name: 'Full-Stack Churn Prediction Application',
      description:
        'Architected and deployed a scalable, containerized REST API using Python and Flask to serve real-time predictions. The service was fully containerized with Docker and deployed as an independent microservice on Render, demonstrating a complete production pipeline. Built a responsive React frontend for submitting customer data and receiving live predictions, orchestrating the full deployment pipeline by containerizing the application with Docker, managing model artifacts with Git LFS, and deploying independent services on Render.',
      tech: ['React', 'TypeScript', 'Python', 'Flask', 'Docker', 'Kubernetes', 'Git', 'Jenkins', 'Render'],
      links: {
        github: 'https://github.com/nabhinav828/full-stack-ml-churn-prediction-application',
      },
    },
    {
      name: 'FlashEvent: High-Concurrency Distributed Ticketing Engine',
      description:
        'Designed a distributed microservices system capable of handling "thundering herd" traffic spikes (10k+ req/sec) for flash sales without overbooking. The system solves critical concurrency challenges by replacing standard database locking with Redis Lua scripting for atomic, non-blocking inventory management. It utilizes the Saga Pattern (Choreography) to manage distributed transactions across isolated inventory and payment services, ensuring eventual consistency even during service failures.',      
      tech: ["Java 21", "Spring Boot 3.4", "Virtual Threads", "PostgreSQL", "Redis", "Apache Kafka", "Docker Compose", "Testcontainers", "K6", "OpenTelemetry", "Zipkin"],
      links: {
        github: 'https://github.com/nabhinav828/FlashEvent',
      },
    },
    {
      name: 'CineStream: High-Performance Streaming Interface',
      description:
        'Engineered a production-grade streaming UI that prioritizes Core Web Vitals and perceived performance. The application features a custom horizontal virtualization engine to render heavy media lists at 60fps by only mounting visible DOM nodes. It implements Next.js Intercepting Routes to allow modal-based navigation that preserves deep-linking capabilities (URL updates without page reloads). Additionally, it uses Optimistic UI patterns to provide instant feedback for user actions like "Add to Watchlist" before server confirmation.',
      tech: ["Next.js 15", "TypeScript", "React Server Components", "Tailwind CSS", "Framer Motion", "Zustand", "TanStack Query", "React Virtual", "Radix UI", "Axios"],
      links: {
        github: 'https://github.com/nabhinav828/CineStream',
      },
    },
  ],
  education: [
    {
      school: 'Indiana University Bloomington',
      degree: 'Master of Science in Data Science',
      location: 'Bloomington, IN', 
      start: 'AUG 2022',
      end: 'MAY 2024',
    },
  ],
  skills: [
    { group: 'Languages', skills: ['C', 'Python', 'Java', 'GO', 'C++', 'R', 'Scala', 'SQL', 'JavaScript', 'TypeScript'] },
    { group: 'Frameworks & Development Tools', skills: ['Spring Boot', 'Flask', 'React.js', 'Django', 'Git', 'Jenkins', 'Docker', 'Kubernetes', 'VIM'] },
    { group: 'Cloud & Infrastructure', skills: ['Firebase', 'GitHub Actions', 'Docker', 'AWS (IAM, CloudFormation, SSM)', 'GCP', 'Azure', 'Terraform', 'Ansible', 'Kubernetes'] },
    { group: 'Databases & Messaging', skills: ['PostgreSQL', 'MySQL', 'Redis', 'Apache Kafka', 'MongoDB', 'Oracle', 'Apache Hadoop'] },
    { group: 'ML & Monitoring', skills: ['TensorFlow', 'Keras', 'scikit-learn', 'NumPy', 'Pandas', 'SonarQube', 'Veracode', 'Splunk', 'Dynatrace'] },
  ],
  contactEmail: 'nabhinav828@gmail.com',
}

