import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black py-12 border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-slate-900 dark:text-white font-bold text-lg mb-1">Abdullah Al Jahed</p>
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            <FiGithub size={20} />
          </a>
          <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            <FiLinkedin size={20} />
          </a>
          <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            <FiTwitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
