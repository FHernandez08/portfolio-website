import React, { useState } from 'react';
import { Github, ExternalLink, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  websiteUrl?: string;
  videoUrl?: string;
  skills: string[];
}

export function ProjectCard({ 
  title, 
  description, 
  image, 
  githubUrl, 
  websiteUrl, 
  videoUrl, 
  skills 
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group rounded-xl overflow-hidden bg-slate-800 border border-slate-700 hover:border-purple-500/50 transition-all duration-300 h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
      {/* Overlay with buttons */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-slate-900/50 flex items-center justify-center gap-4"
          >
            {/* GitHub (always) */}
            <motion.a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="p-3 bg-slate-800 hover:bg-teal-600 rounded-full border border-slate-700 hover:border-teal-500 transition-all duration-300 group/button"
            >
              <Github className="w-6 h-6" />
              <span className="sr-only">GitHub Repository</span>
            </motion.a>

            {/* Live Demo (only if provided) */}
            {websiteUrl && (
              <motion.a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="p-3 bg-slate-800 hover:bg-purple-600 rounded-full border border-slate-700 hover:border-purple-500 transition-all duration-300 group/button"
              >
                <ExternalLink className="w-6 h-6" />
                <span className="sr-only">Live Website</span>
              </motion.a>
            )}

            {/* Video / Preview (only if provided) */}
            {videoUrl && (
              <motion.a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 bg-slate-800 hover:bg-orange-600 rounded-full border border-slate-700 hover:border-orange-500 transition-all duration-300 group/button"
              >
                <Play className="w-6 h-6" />
                <span className="sr-only">Video Demo</span>
              </motion.a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      </div>
      
      {/* Project Info */}
      <div className="p-6 space-y-4">
        <h3 className="text-2xl text-white">{title}</h3>
        <p className="text-slate-400">{description}</p>
        
        {/* Skills Tags */}
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span 
              key={skill}
              className={`px-3 py-1 rounded-full text-sm border ${
                index % 3 === 0 
                  ? 'bg-teal-500/10 text-teal-300 border-teal-500/30' 
                  : index % 3 === 1 
                  ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                  : 'bg-orange-500/10 text-orange-300 border-orange-500/30'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}