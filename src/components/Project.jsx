import React, { useEffect } from 'react';

const ProjectCard = ({ image, title, description, technologies, demoLink, codeLink }) => {
  return (
    <article className='bg-gray-900 rounded-xl overflow-hidden group hover:transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-700'>
      <figure className='relative overflow-hidden'>
        <img 
          src={image} 
          alt={title} 
          className='w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500' 
        />
        <div className='absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
      </figure>
      
      <div className='p-6'>
        <header className='mb-4'>
          <h3 className='text-white font-bold text-xl mb-3'>{title}</h3>
          <p className='text-gray-300 text-sm leading-relaxed'>{description}</p>
        </header>
        
        <div className='flex flex-wrap gap-2 mb-6'>
          {technologies.map((tech, index) => (
            <span 
              key={index} 
              className='bg-gray-800 text-purple-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-700'
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className='flex gap-3'>
          <a 
            href={demoLink} 
            target='_blank' 
            rel='noopener noreferrer' 
            className='flex-1 bg-purple-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-purple-700 transition-all duration-300 hover:scale-105'
          >
            Live Demo
          </a>
          <a 
            href={codeLink} 
            target='_blank' 
            rel='noopener noreferrer' 
            className='flex-1 bg-gray-700 text-white text-center py-2 rounded-lg font-semibold hover:bg-gray-600 transition-all duration-300 hover:scale-105 border border-gray-600'
          >
            View Code
          </a>
        </div>
      </div>
    </article>
  )
};

const Project = () => {
  const projects = [
    {
      image: "/hotel.png",
      title: "Hotel Booking App",
      description: "A full-featured online hotel booking platform with payment integration and admin dashboard.",
      technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      demoLink: "https://hotel-booking-system-green-delta.vercel.app/",
      codeLink: "https://github.com/sanjaykarungu/HotelBookingSystem"
    },
    {
      image: "/nostra.png",
      title: "E-Commerce Website",
      description: "Collaborative task management tool with real-time updates and team features.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demoLink: "https://sanjaykarungu.github.io/Unlimitted/",
      codeLink: "https://github.com/sanjaykarungu/Unlimitted"
    },
    {
      image: "/swiggy.png",
      title: "Food Delivery App",
      description: "Modern responsive food delivery app with smooth animations and order tracking.",
      technologies: ["React", "Tailwind CSS"],
      demoLink: "https://sanjaykarungu.github.io/we-food/",
      codeLink: "https://github.com/sanjaykarungu/we-food"
    },
    {
      image: "/coffee.png",
      title: "Coffee Shop Website",
      description: "Real-time coffee ordering application with menu management and location services.",
      technologies: ["HTML", "CSS"],
      demoLink: "https://sanjaykarungu.github.io/coffee-shop/",
      codeLink: "https://github.com/sanjaykarungu/coffee-shop"
    }
  ];

  // Smooth scroll to projects section when navigated to
  useEffect(() => {
    if (window.location.hash === '#projects') {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <section id='projects' className='py-20 bg-gray-900'>
      <div className='container mx-auto px-6'>
        <div data-aos="fade-up" className='text-center mb-16'>
          <span className='text-purple-400 font-semibold'>My Work</span>
          <h2 className='text-3xl md:text-4xl font-bold text-white mt-2 mb-4'>
            Featured <span className='text-purple-400'>Projects</span>
          </h2>
          <p className='text-gray-400 max-w-2xl mx-auto'>
            Here are some of my recent projects that showcase my skills and experience in web development
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="200" className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
