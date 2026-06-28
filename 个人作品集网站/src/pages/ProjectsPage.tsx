import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section className="min-h-screen pt-24 pb-16" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent-start via-accent-middle to-accent-end bg-clip-text text-transparent">
              项目展示
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            按时间顺序展示我参与的项目，从最新到最旧
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-start via-accent-middle to-accent-end transform -translate-x-1/2" />

          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              <div
                className={`w-1/2 ${
                  index % 2 === 0 ? 'pr-12' : 'pl-12'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-dark-card rounded-xl overflow-hidden border border-white/10 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                      <span className="px-3 py-1 bg-accent-start/20 text-accent-middle text-xs rounded-full">
                        {project.category === 'frontend' && '前端'}
                        {project.category === 'backend' && '后端'}
                        {project.category === 'fullstack' && '全栈'}
                        {project.category === 'mobile' && '移动端'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <motion.a
                        href={project.link}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-1 text-accent-middle hover:text-accent-start transition-colors"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">项目链接</span>
                      </motion.a>
                      {project.github && (
                        <motion.a
                          href={project.github}
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                        >
                          <Github size={16} />
                          <span className="text-sm">GitHub</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-accent-start to-accent-middle flex items-center justify-center text-white font-bold text-sm shadow-lg"
                >
                  {projects.length - index}
                </motion.div>
              </div>

              <div className={`w-1/2 ${index % 2 === 0 ? 'pl-12' : 'pr-12'}`}>
                <motion.div
                  style={{ y }}
                  className="text-center"
                >
                  <span className="text-5xl font-bold bg-gradient-to-r from-accent-start to-accent-end bg-clip-text text-transparent opacity-10">
                    {project.date.split('-')[0]}
                  </span>
                  <p className="text-gray-500 mt-2">{project.date}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
