import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-white dark:bg-dark border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6 text-center">
        <p className="flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
          Made with <FaHeart className="text-red-500" /> by Pritam Kumar Sharma © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;