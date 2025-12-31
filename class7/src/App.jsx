import { useState } from 'react';

const App = () => {
  const [username, setUsername] = useState("")
  const [allUser, setAllUser] = useState([])

  const submitHandeller = (e)=>{
    e.preventDefault()

    let newUser = [...allUser]
    newUser.push(username)

    console.log("name:", username, allUser);
    
    setUsername(newUser)
    
  }

  return (
    <div>
      <form className='p-5 flex gap-2 bg-gray-600' onSubmit={submitHandeller}>
        <input type="text" placeholder='Enter name' className='py-[10px] px-[20px] outline-1 border-2  rounded'
          required
          value={username}
          onChange={(e)=>{
            setUsername(e.target.value);
            
          }}
        />
        <button type='submit' className='py-[10px] px-[20px] bg-blue-400 rounded cursor-pointer' >Submit</button>
      </form>
    </div>
  )
}

export default App
