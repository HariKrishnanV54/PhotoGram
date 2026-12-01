import React from 'react'

function PreLoading() {
  return (
    <div className='flex justify-center items-center w-full h-screen'>
      <img 
        className="w-36 h-36 object-contain" 
        src="https://i.pinimg.com/originals/19/21/8b/19218b4641e4b90faf32508ba94c0522.gif" 
        alt="Loading..." 
      />
    </div>
  )
}

export default PreLoading