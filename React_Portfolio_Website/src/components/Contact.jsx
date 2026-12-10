
import React from 'react'
import { motion } from 'framer-motion'
import { contactInfo, socialLinks } from '../assets/assets'

const Contact = () => {

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.2 }}
            id='contact'
            className='py-20 bg-dark-200'
        >
            <div className='container mx-auto px-6 text-white'>

                {/* Heading */}
                <h2 className='text-3xl md:text-4xl font-bold text-center mb-4'>
                    Get In <span className='text-purple'>Touch</span>
                </h2>

                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                    Feel free to reach out for job opportunities,
                    collaborations, or just to connect!
                </p>

                <div className='max-w-3xl mx-auto'>

                    {/* Contact Information */}
                    
<div className='bg-dark-300 rounded-2xl p-8 md:p-10'>

    <div className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center'>

        {/* Left: Contact Information */}
        <div className='space-y-8'>

            {contactInfo.map((item, index) => {
                const Icon = item.icon

                return (
                    <div key={index} className='flex items-center gap-5'>

                        <div className='w-14 h-14 shrink-0 rounded-xl bg-purple/20 flex items-center justify-center text-purple text-2xl'>
                            <Icon />
                        </div>

                        <div>
                            <h3 className='text-lg font-semibold mb-1'>
                                {item.title}
                            </h3>

                            {item.link ? (
                                <a
                                    href={item.link}
                                    className='text-gray-400 hover:text-purple transition duration-300 break-all'
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <p className='text-gray-400'>
                                    {item.value}
                                </p>
                            )}
                        </div>

                    </div>
                )
            })}

        </div>

        {/* Divider */}
        <div className='hidden md:block w-px h-52 bg-gray-600'></div>
        <div className='md:hidden w-full h-px bg-gray-600'></div>

        {/* Right: Connect With Me */}
        <div className='flex flex-col items-center justify-center text-center'>

            <h3 className='text-xl font-semibold mb-3'>
                Connect With Me
            </h3>

            <p className='text-gray-400 text-sm mb-6'>
                Let's connect and grow together.
            </p>

            <div className='flex gap-3'>

                {socialLinks.map((social, index) => {
                    const Icon = social.icon

                    return (
                        <a
                            key={index}
                            href={social.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label={social.title}
                            className='w-14 h-14 rounded-xl bg-dark-200 flex items-center justify-center text-purple text-2xl hover:bg-purple hover:text-white hover:-translate-y-2 transition-all duration-300'
                        >
                            <Icon />
                        </a>
                    )
                })}

            </div>

        </div>

    </div>

</div>

                </div>
            </div>
        </motion.div>
    )
}

export default Contact
