import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-black text-white flex justify-center px-4 h-16 items-center'>
      <p className='text-center'>Copyright &copy; {currentYear} Get me A Chai - Fund your projects with chai</p>
    </footer>
  )
}

export default Footer