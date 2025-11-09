import React from 'react';

const About = () => {
  
  const handleViewWorkClick = () => {
    // Navigate to projects section
    window.location.href = "#projects";
  };

  return (
    <section id='about' className='py-20 bg-gray-800'>
      <div className='container mx-auto px-6'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <article className='text-center lg:text-left'>
            <header className='mb-8'>
              <span className='text-purple-400 font-semibold'>About Me</span>
              <h1 className='text-4xl md:text-5xl font-bold text-white mt-2'>
                Crafting Digital <span className='text-purple-400'>Excellence</span>
              </h1>
            </header>
            
            <p className='text-gray-300 text-lg leading-relaxed mb-8'>
              I'm a passionate fullstack developer with expertise in modern web technologies. 
              I love turning complex problems into simple, beautiful designs. When I'm not coding, 
              you'll find me exploring new technologies, contributing to open source, or sharing knowledge with the community.
            </p>
            
            <footer>
              <button 
                onClick={handleViewWorkClick}
                className='bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300'
              >
                View My Work
              </button>
            </footer>
          </article>
          
          <figure className='relative'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-4'>
                <div className='bg-gray-700 p-4 rounded-lg hover:transform hover:scale-105 transition-all duration-300'>
                  <div className='text-purple-400 text-lg font-semibold'>Frontend</div>
                  <div className='text-gray-300'>HTML, Tailwindcss, javascript, React</div>
                </div>
                <div className='bg-gray-700 p-4 rounded-lg hover:transform hover:scale-105 transition-all duration-300'>
                  <div className='text-purple-400 text-lg font-semibold'>Backend</div>
                  <div className='text-gray-300'>Node.js, Python, Express.js</div>
                </div>
              </div>
              <div className='space-y-4 mt-8'>
                <div className='bg-gray-700 p-4 rounded-lg hover:transform hover:scale-105 transition-all duration-300'>
                  <div className='text-purple-400 text-lg font-semibold'>Database</div>
                  <div className='text-gray-300'>MongoDB, SQL</div>
                </div>
                <div className='bg-gray-700 p-4 rounded-lg hover:transform hover:scale-105 transition-all duration-300'>
                  <div className='text-purple-400 text-lg font-semibold'>Tools</div>
                  <div className='text-gray-300'>Git, Microsoft, Tally, Canva</div>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default About;