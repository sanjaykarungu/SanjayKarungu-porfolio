import React from "react";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      
      <Navbar />
      
      <main className="container mx-auto px-6 flex flex-col items-center justify-center text-center relative z-10">
        <section className="max-w-4xl">
          <div className="mb-2">
            <span className="text-purple-400 font-semibold">Hello, I'm</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Sanjay<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">karungu</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-purple-300 mb-6 font-light">
            Fullstack Developer & Problem Solver
          </h2>
          
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            I craft digital experiences that blend beautiful design with robust functionality. 
            Passionate about creating solutions that make a difference through clean code and user-centric approach.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a href="#contact" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300">
              Get In Touch
            </a>
            <a href="/Sanjaykarungu.M.pdf" download className="border-2 border-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-500/10 transition-all duration-300">
              Download CV
            </a>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <a 
              href="https://github.com/sanjaykarungu" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition-colors duration-300"
            >
              <img src="/github.png" alt="GitHub" className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/sanjay-karungu-4b52a3291/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition-colors duration-300"
            >
              <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
            </a>
            <a 
              href="https://www.instagram.com/_.sr._.03/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition-colors duration-300"
            >
              <img src="/instagram.png" alt="Instagram" className="w-6 h-6" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Hero;