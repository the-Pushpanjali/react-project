
import React from 'react'
import { motion } from 'framer-motion'
import { education } from '../assets/assets'

const Education = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='education'
            className='py-20 bg-dark-100'
        >
            <div className='container mx-auto px-6 text-white'>

                <h2 className='text-3xl font-bold text-center mb-4'>
                    My <span className='text-purple'>Education</span>
                </h2>

                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                    My academic background and qualifications
                </p>

                <div className='max-w-3xl mx-auto'>
                    <div className='space-y-12'>

                        {education.map((data, index) => (
                            <div
                                key={index}
                                className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-[2px] before:h-full before:bg-purple hover:-translate-y-2 transition-all duration-300"
                            >

                                {/* Timeline Dot */}
                                <div className='absolute left-[-0.5rem] top-0 w-6 h-6 rounded-full bg-purple'>
                                </div>

                                {/* Education Card */}
                                <div className='bg-dark-300 rounded-2xl p-6'>

                                    <div className='flex justify-between items-start gap-3 mb-2 flex-wrap'>

                                        <h3 className='text-xl font-semibold'>
                                            {data.degree}
                                        </h3>

                                        <span className='px-3 py-1 bg-purple/20 text-purple rounded-full text-xs md:text-sm whitespace-nowrap'>
                                            {data.duration}
                                        </span>

                                    </div>

                                    <p className='text-gray-400 mb-3'>
                                        {data.institution}
                                    </p>

                                    <span className='inline-block px-3 py-1 bg-purple/10 text-purple rounded-full text-sm'>
                                        {data.result}
                                    </span>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </motion.div>
    )
}

export default Education
