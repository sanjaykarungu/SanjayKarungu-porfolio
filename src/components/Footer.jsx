import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-gray-800 border-t border-gray-700 py-8'>
      <div className='container mx-auto px-6'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
          <div className='mb-4 md:mb-0'>
            <h1 className='text-2xl font-bold text-white italic'>Sanjaykarungu</h1>
            <p className='text-gray-400 text-sm mt-2'>Mernstack Developer</p>
          </div>
          
          <div className='flex gap-6 mb-4 md:mb-0'>
            {['github', 'linkedin', 'instagram', 'facebook'].map((platform) => (
              <a key={platform} href="#" className='text-gray-400 hover:text-purple-400 transition-colors'>
                <img src={`/${platform}.png`} alt={platform} className='w-5 h-5' />
              </a>
            ))}
          </div>
          
          <div className='text-center md:text-right'>
            <p className='text-gray-400 text-sm'>
              © {currentYear} Sanjaykarungu. All rights reserved.
            </p>
            <p className='text-gray-500 text-xs mt-1'>
              Crafted with passion and attention to detail
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer