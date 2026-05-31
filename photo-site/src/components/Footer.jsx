import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black py-8 mt-12">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-center text-sm text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} LensMastery. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
