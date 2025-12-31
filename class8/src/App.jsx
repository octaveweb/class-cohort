import React from 'react'
import { useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [userName, setUserName] = useState("")
  const [userRoll, setUserRoll] = useState("")
  const [userImgUrl, setUserImgUrl] = useState("")


  const LocalData = JSON.parse(localStorage.getItem("all-user")) || []

  const [AllUser, setAllUser] = useState(LocalData)




  const submitHanddler = (e) => {
    e.preventDefault()
    const oldUser = [...AllUser]

    oldUser.push({ userName, userImgUrl, userRoll })
    console.log(oldUser);

    setUserName("")
    setUserRoll("")
    setUserImgUrl("")

    setAllUser(oldUser)
    localStorage.setItem("all-user", JSON.stringify(oldUser))


    console.log("Form Submmited");

  }
  function deleteElment(index) {
    let copyAllUser = [...AllUser]

    copyAllUser.splice(index, 1)
    setAllUser(copyAllUser)
    localStorage.setItem("all-user", JSON.stringify(copyAllUser))
  }


  return (
    <div className='h-screen bg-black text-white'>
      <form className=' w-full p-2 flex flex-wrap justify-center' onSubmit={submitHanddler}>
        <input
          className='border-2 px-5 py-2 rounded m-2 w-[45%]'
          type="text"
          placeholder='Enter your name'
          value={userName}
          required
          onChange={(e) => {
            setUserName(e.target.value)
          }}
        />
        <input
          className='border-2 px-5 py-2 rounded m-2 w-[45%]'
          type="text"
          placeholder="Image URL"
          value={userImgUrl}
          required
          onChange={(e) => {
            setUserImgUrl(e.target.value)
          }}
        />
        <input
          className='border-2 px-5 py-2 rounded m-2 w-[45%]'
          type="text"
          placeholder='Enter Role'
          value={userRoll}
          required
          onChange={(e) => {
            setUserRoll(e.target.value)
          }}
        />
        <button className='px-5 py-2 bg-emerald-700 rounded m-2 w-[92%] cursor-pointer active:scale-95 transition-transform'>
          Create User
        </button>
      </form>

      <div className="allCards flex gap-2 flex-wrap justify-center ">
        {AllUser.map((elm, idx) => {
          return <Card
            id={idx}
            username={elm.userName}
            image={elm.userImgUrl}
            role={elm.userRoll}
            funDeleteElm={deleteElment}
          />
        })}
      </div>
    </div>
  )
}

export default App
