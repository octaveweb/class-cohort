import React from 'react'

const Card = ({data}) => {
   let c1 = Math.floor(Math.random()*105)
   let c2 = Math.floor(Math.random()*105)
   let c3 = Math.floor(Math.random()*105)

  return (
    <div className='card' style={{backgroundColor:`rgb(${c1},${c2},${c3})`}}>
      <h2>{data.name}</h2>
      <p>{data.website}</p>
    </div>
  )
}

export default Card
