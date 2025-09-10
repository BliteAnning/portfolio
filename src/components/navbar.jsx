import {Button} from '@mui/material';
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="text-xl text-amber-500 font-bold bg-gradient-primary bg-clip-text">
            BliteQood
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('intro')}
              className="text-foreground cursor-pointer text-white  hover:text-amber-600 transition-all ease-in-out duration-500 hover:text-primary  "
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-foreground cursor-pointer text-white   hover:text-amber-600 transition-all ease-in-out duration-500 "
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="text-foreground cursor-pointer text-white  hover:text-amber-600 transition-all ease-in-out duration-500 hover:text-primary  "
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-foreground cursor-pointer text-white  hover:text-amber-600 transition-all ease-in-out duration-500 hover:text-primary "
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-foreground cursor-pointer text-white  hover:text-amber-600 transition-all ease-in-out duration-500 hover:text-primary"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
           
           
            className="sm:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 text-black bg-white border-b border-border">
            <div className="flex flex-col space-y-4 p-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;