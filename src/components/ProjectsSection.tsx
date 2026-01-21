import React from 'react';
import { ProjectCard } from './ProjectCard';
import { motion } from 'motion/react';

export function ProjectsSection() {
  const featuredProjects = [
    {
      title: 'HPB Web App (v1)',
      description:
        'Full-stack e-commerce web app with production deployment, authentication, and admin-ready workflows. Built to mirror real business operations.',
      image:
        'projects/ecommerce.png',
      githubUrl: 'https://github.com/FHernandez08/hpb-ecommerce-app',
      websiteUrl: 'https://hpb-ecommerce-app.vercel.app',
      // videoUrl intentionally omitted for now
      skills: ['React', 'Node.js', 'PostgreSQL', 'Auth', 'Payments']
    },
    {
      title: 'Expense Tracker API (AWS)',
      description:
        'AWS-backed API built with production patterns: cloud infrastructure, authentication, and API documentation via Swagger UI.',
      image:
        'projects/expense-tracker.png',
      githubUrl: 'https://github.com/FHernandez08/expense-tracker-api',
      websiteUrl: 'https://nll100bzb7.execute-api.us-east-1.amazonaws.com/docs',
      skills: ['AWS', 'API Gateway', 'Lambda', 'Cognito', 'TypeScript']
    }
  ];

  const additionalProjects = [
    {
      title: 'Tenzies',
      description:
        'Interactive React game built to practice state management, component design, and UI polish.',
      image:
        'projects/tenzies.png',
      githubUrl: 'https://github.com/FHernandez08/tenzies',
      websiteUrl: 'https://tenzies-ten-omega.vercel.app/',
      skills: ['React', 'UI', 'State']
    },
    {
      title: 'Meme Generator',
      description:
        'Client-side meme generator with dynamic inputs and live preview to reinforce React fundamentals.',
      image:
        'projects/meme-generator.png',
      githubUrl: 'https://github.com/FHernandez08/meme-generator',
      websiteUrl: 'meme-generator-beta-sand.vercel.app',
      skills: ['React', 'APIs', 'Components']
    },
  ];


  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl text-center mb-6 bg-gradient-to-r from-teal-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
            Projects & Skills
          </h2>
          <p className="text-center text-slate-400 mb-16 text-xl max-w-2xl mx-auto">
            Explore each project's repo, live demo, and walkthrough (when available).
          </p>
        </motion.div>
        
        {/* Featured Projects Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl mb-8 text-white flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-teal-400 via-purple-400 to-orange-400 rounded-full"></span>
              Featured Projects
            </h3>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Projects Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl mb-8 text-white flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-orange-400 via-purple-400 to-teal-400 rounded-full"></span>
              Additional Projects
            </h3>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}