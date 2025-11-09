import React from 'react';

const skillsData = [
  { 
    category: "Frontend", 
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "HTML/CSS", level: 95 },
    ]
  },
  { 
    category: "Backend", 
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 82 },
      { name: "Express", level: 85 }
    ]
  },
  { 
    category: "Database & Tools", 
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "SQL", level: 80 },
      { name: "Git", level: 90 }
    ]
  }
];

const SkillBar = ({ name, level }) => (
  <div id='skills' className='mb-4'>
    <div className='flex justify-between mb-2'>
      <span className='text-gray-300 font-medium'>{name}</span>
      <span className='text-purple-400'>{level}%</span>
    </div>
    <div className='bg-gray-700 rounded-full h-2'>
      <div 
        className='bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-1000'
        style={{ width: `${level}%` }}
      ></div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id='skills' className='py-20 bg-gray-900'>
      <div className='container mx-auto px-6'>
        <div data-aos="fade-up" className='text-center mb-16'>
          <span className='text-purple-400 font-semibold'>My Skills</span>
          <h1 className='text-4xl md:text-5xl font-bold text-white mt-2'>
            Technical <span className='text-purple-400'>Expertise</span>
          </h1>
          <p className='text-gray-400 mt-4 max-w-2xl mx-auto'>
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="200" className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {skillsData.map((category, index) => (
            <div key={index} className='bg-gray-800 p-6 rounded-lg hover:transform hover:scale-105 transition-all duration-300'>
              <h3 className='text-xl font-semibold text-white mb-6 text-center'>{category.category}</h3>
              <div className='space-y-4'>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar key={skillIndex} name={skill.name} level={skill.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;