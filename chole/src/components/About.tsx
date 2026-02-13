import { motion } from 'framer-motion';

const skills = [
  "WordPress",
  "Elementor Pro",
  "WooCommerce",
  "HTML5",
  "CSS3",
  "JavaScript (ES2025)",
  "Responsive Design",
  "On-Page SEO Basics",
  "Website Maintenance"
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-zinc-900/30 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">About <span className="text-gradient-accent">Me</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">My Journey</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-loose text-lg">
                I have built a strong foundation in WordPress development, mastering tools like Elementor Pro and WooCommerce to create functional, beautiful websites. 
                My focus goes beyond just design; I ensure every site is speed-optimized and follows standard SEO practices.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-loose text-lg">
                As a fresh talent in the industry, I bring a continuous learning mindset and an eagerness to tackle new challenges. 
                Whether it's a simple landing page or a complex e-commerce store, I approach every project with dedication and attention to detail.
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white">Technical Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500 dark:hover:border-cyan-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
