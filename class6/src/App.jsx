import React from 'react'
import { useState } from 'react'

const App = () => {
  const [marks, setMarks] = useState([70,20,80,60,33,19,40,25,29])
  const gressMarks = ()=>{
    const gressMarksArray = marks.map(elm=>{
      return elm+5
    })
    setMarks(gressMarksArray)
  }
  return (
    <div>
      {marks.map((elm)=>{
        return <h1>Marks: {elm} {elm>33? "pass" : "fail"}</h1>
      })}

      <button className='px-[20px] py-[10px] bg-blue-500 text-white rounded mt-2' 
      onClick={gressMarks}>Give them gress</button>
    </div>
  )
}

export default App
