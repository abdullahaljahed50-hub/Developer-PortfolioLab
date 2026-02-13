import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: "Merkil Agency",
    category: "Digital Agency",
    description: "A premium digital agency website showcasing services and portfolio. Built with a focus on clean aesthetics, smooth animations, and optimal user experience.",
    tech: ["WordPress", "Elementor Pro", "Responsive"],
    link: "https://dev-elite-pixel.pantheonsite.io/",
    color: "from-purple-500/20 to-indigo-600/20",
    textColor: "text-indigo-600 dark:text-indigo-400"
  },
  {
    title: "AmarMarket",
    category: "eCommerce Platform",
    description: "A fully functional e-commerce platform featuring robust product management, secure cart functionality, and seamless payment gateway integration.",
    tech: ["WooCommerce", "Payment Gateway", "SEO"],
    link: "https://dev-amar-market.pantheonsite.io/",
    color: "from-blue-500/20 to-cyan-500/20",
    textColor: "text-blue-600 dark:text-cyan-400"
  },
  {
    title: "TutorBloom",
    category: "LMS Platform",
    description: "A comprehensive Learning Management System designed for online education, featuring course listings, student dashboards, and automated enrollment.",
    tech: ["LMS Plugin", "Membership", "Elementor"],
    link: "https://dev-tutor-bloom.pantheonsite.io/",
    color: "from-emerald-500/20 to-teal-600/20",
    textColor: "text-emerald-600 dark:text-emerald-400"
  },
  {
    title: "Local Marketing Audit",
    category: "Business Tool",
    description: "A strategic business website designed to help companies audit their local marketing efforts, generate leads, and improve search visibility.",
    tech: ["Landing Page", "Lead Gen", "Speed Opt"],
    link: "https://localmarketingaudit.com/",
    color: "from-orange-500/20 to-red-600/20",
    textColor: "text-orange-600 dark:text-orange-400"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Featured <span className="text-gradient-accent">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            A curated selection of my recent work in WordPress development, highlighting functionality and design.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass-card hover:shadow-2xl transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative flex flex-col h-full z-10">
                 {/* Image Placeholder */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.color} flex items-center justify-center border-b border-white/10`}>
                   <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 text-slate-800 dark:text-white font-medium shadow-sm">
                      {project.title} Preview
                   </div>
                </div>

                <div className="p-8 md:p-10 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                    <span className={`text-sm font-bold uppercase tracking-wider mb-2 block ${project.textColor}`}>
                      {project.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="p-3 bg-white dark:bg-black rounded-full shadow-sm group-hover:scale-110 transition-transform">
                     <FiExternalLink className="text-slate-900 dark:text-white" />
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold px-3 py-1.5 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-full text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-semibold rounded-xl hover:opacity-90 transition-all hover:-translate-y-1 shadow-lg"
                  >
                    View Live Project
                  </a>
                </div>
              </div>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
