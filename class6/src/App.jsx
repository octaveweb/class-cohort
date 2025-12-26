import { useState } from "react"

const App = () => {
  
  const [num, setNum] = useState(10)
  let btnIncress = () => {
    setNum(num+1)
  }
  let btnDecress = () => {
    setNum(num-1)
  }
  let btnIncressBy5 = () => {
    setNum(num+5)
  }
  return (



    <div>
      <h1 className="text-5xl  w-fit p-8 rounded-2xl">{num}</h1>
      <button className="px-2 py-3 bg-blue-100 m-1 rounded cursor-pointer"
        onClick={btnIncress}>
          incress
      </button>
      <button className="px-2 py-3 bg-blue-200 m-1 rounded cursor-pointer"
      onClick={btnDecress}>decress</button>
      <button className="px-2 py-3 bg-blue-300 m-1 rounded cursor-pointer"
      onClick={btnIncressBy5}>incress by 5</button>
    </div>
  )
}

export default App
