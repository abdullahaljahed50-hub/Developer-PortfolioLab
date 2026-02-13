import { motion } from 'framer-motion';
import { FiMail, FiSend, FiCheckCircle } from 'react-icons/fi';

const projectTypes = [
  "Landing Page",
  "E-commerce Website",
  "LMS Website",
  "Portfolio Website",
  "Tour Website",
  "Local Business Website",
  "Business/Agency Website",
  "Blog Website",
  "News Website",
  "Event Website",
  "Nonprofit Website",
  "SaaS Website",
  "Real Estate Website",
  "Restaurant Website",
  "Membership Website",
  "Educational Website",
  "Photography Website",
  "Corporate Website",
  "App Landing Page"
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-black relative overflow-hidden">
       {/* Background decoration */}
       <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-gradient-accent">Collaborate</span></h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Ready to start your next project? I'm currently available for freelance opportunities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="md:col-span-2 space-y-8">
              <div className="glass-card p-8 rounded-3xl shadow-lg h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="shrink-0 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600 dark:text-cyan-400 border border-blue-100 dark:border-blue-800">
                      <FiMail size={28} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Email Me</h3>
                      <a href="mailto:officialacc213@gmail.com" className="block text-lg font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors break-all">
                        officialacc213@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 dark:border-slate-800 my-8" />

                  <h4 className="font-semibold mb-6 text-slate-900 dark:text-white text-lg">Why Hire Me?</h4>
                  <ul className="space-y-4">
                    {[
                      "Fast Response Time",
                      "Quality Code & Design",
                      "On-Time Delivery",
                      "Post-Project Support"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center text-slate-600 dark:text-slate-300">
                        <FiCheckCircle className="text-green-500 mr-3 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 text-center">
                  Based in Dhaka, Bangladesh
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-3">
              <form className="glass-card p-8 md:p-10 rounded-3xl shadow-lg border border-white/20 dark:border-white/5 space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-400"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-400"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="project-type" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                    Project Type
                  </label>
                  <div className="relative">
                    <select
                      id="project-type"
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none cursor-pointer text-slate-700 dark:text-slate-200"
                      defaultValue=""
                    >
                      <option value="" disabled>Select a project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none placeholder:text-slate-400"
                    placeholder="Tell me about your project details..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <FiSend />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
