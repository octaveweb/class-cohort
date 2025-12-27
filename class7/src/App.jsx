import React from 'react'

const App = () => {
  const submitHandeller = (e)=>{
    e.preventDefault()
    console.log("Form submitted",e);
    
  }
  return (
    <div>
      <form className='p-5 flex gap-2' onSubmit={submitHandeller}>
        <input type="text" placeholder='Enter name' className='py-[10px] px-[20px] outline-1 border-2  rounded'/>
        <button type='submit' className='py-[10px] px-[20px] bg-blue-400 rounded cursor-pointer' >Submit</button>
      </form>
    </div>
  )
}

export default App
