import React from 'react';
import { Code2, Palette, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutSection() {
  const skills = [
    { icon: Code2, title: 'Clean Code', description: 'Writing maintainable and scalable solutions' },
    { icon: Palette, title: 'Design Focus', description: 'Creating beautiful user experiences' },
    { icon: Zap, title: 'Performance', description: 'Optimized and lightning-fast applications' },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl text-center mb-16 bg-gradient-to-r from-teal-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 via-purple-500 to-orange-500 rounded-2xl blur-2xl opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGRldmVsb3BlcnxlbnwxfHx8fDE3NjU5MjA2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Developer portrait"
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-slate-300 space-y-6"
          >
            <h3 className="text-3xl text-white">Hey, I'm Fidel Hernandez</h3>
            <p className="text-lg leading-relaxed">
              I'm a passionate software developer with a love for creating innovative solutions that make a difference. 
              With expertise in full-stack development, I bring ideas to life through clean code and intuitive design.
            </p>
            <p className="text-lg leading-relaxed">
              My journey in software development has been driven by curiosity and a commitment to continuous learning. 
              I thrive on challenging projects that push the boundaries of what's possible and love collaborating with 
              teams to build products that users truly enjoy.
            </p>
            <p className="text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community.
            </p>
          </motion.div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <skill.icon className="w-12 h-12 text-purple-400 mb-4 group-hover:text-orange-400 transition-colors" />
              <h4 className="text-xl text-white mb-2">{skill.title}</h4>
              <p className="text-slate-400">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}