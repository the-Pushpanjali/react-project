
import React from 'react'
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className='py-8 bg-dark-300 border-t border-white/5'>
            <div className='container mx-auto px-6'>

                <div className='flex flex-col md:flex-row justify-between items-center gap-5'>

                    {/* Copyright */}
                    <p className='text-gray-400 text-sm text-center'>
                        © {currentYear} <span className='text-purple font-semibold'>Pushpanjali</span>.
                        All Rights Reserved.
                    </p>

                    {/* Made With */}
                    <p className='text-gray-400 text-sm flex items-center gap-2'>
                        Made with <FaHeart className='text-purple' /> and Code
                    </p>

                    {/* Social Links */}
                    <div className='flex items-center gap-5'>
                        <a
                            href='https://github.com/'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='GitHub'
                            className='text-gray-400 hover:text-purple transition duration-300 text-xl'
                        >
                            <FaGithub />
                        </a>

                        <a
                            href='https://www.linkedin.com/in/pushpanjali-379291215/'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='LinkedIn'
                            className='text-gray-400 hover:text-purple transition duration-300 text-xl'
                        >
                            <FaLinkedin />
                        </a>
                    </div>

                </div>

            </div>
        </footer>
    )
}

export default Footer
