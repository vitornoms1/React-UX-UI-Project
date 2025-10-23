import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-8 bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex justify-center text-center">
        <p>&copy; {currentYear} MyProduct. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;