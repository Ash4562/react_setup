import React from 'react'

const Child = ({info,subject}) => {
    console.log("subject",subject);
    
  return (
    <div>
      <h1>this info form parent component {info.name}</h1>
      <h1>this info form parent component {info.name}</h1>

    </div>
  )
}

export default Child
