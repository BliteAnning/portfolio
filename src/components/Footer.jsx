import {  Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-purple-600 mb-4">BliteQood</h3>
            <p className="text-primary-foreground/80 mb-4">
              Crafting digital experiences through innovative mobile and web development.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/BliteAnning" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
              >
                Github
              </a>
              <a 
                href="www.linkedin.com/in/bright-anning-3779a9262" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
              >
                LinkedIn
              </a>
              <a 
                href="mailto:anningbright578@gmail.com"
                className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300 "
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
                >
                  Skills
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
                >
                  Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 cursor-pointer hover:text-purple-700 transition-all ease-in-out duration-300"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 ">
              <li>Mobile App Development</li>
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>Consultation</li>
              <li>Contact me: +233 551956879</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80 flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-red-400" /> by BliteQood
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;