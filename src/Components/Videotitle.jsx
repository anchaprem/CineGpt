import React from 'react'

const Videotitle = ({title, overview}) => {
  return (
    <div className='absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 md:p-8 lg:p-12 z-10'>
      <div className='max-w-4xl mx-auto w-full'>
        <h1 className='text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-2xl'>
          {title}
        </h1>
        
        <p className='text-sm md:text-lg lg:text-xl text-gray-200 mb-6 max-w-2xl leading-relaxed drop-shadow-lg'>
          {overview}
        </p>
        
        <div className='flex flex-col sm:flex-row gap-3 md:gap-4'>
          <button className='bg-white hover:bg-gray-200 text-black font-semibold px-6 py-3 md:px-8 md:py-4 rounded-lg text-sm md:text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Play
          </button>
          
          <button className='bg-gray-600/80 hover:bg-gray-500/80 text-white font-semibold px-6 py-3 md:px-8 md:py-4 rounded-lg text-sm md:text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl backdrop-blur-sm flex items-center justify-center gap-2'>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  )
}

export default Videotitle