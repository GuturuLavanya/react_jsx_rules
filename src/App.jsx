import React from "react"

function Profile(){
  return(
    <div>
      <h1>Lavanya</h1>
      <p>Role:Software Engineer</p>
      <p>Iam a passinate software engineer</p>
    </div>
  )
}

export default Profile 

function ListItems(){
  return(
    // <div>
    //   <ol>
    // <li>Mango</li>
    // <li>Apple</li>
    // <li>Grapes</li>
    // <li>Pineapple</li>
    // </ol>
    // </div>
  < React.Fragment>
  <ol>
    <li>Mango</li>
    <li>Apple</li>
    <li>Grapes</li>
    <li>Pineapple</li>
    </ol>
  </React.Fragment>

  )
}

export function OrderList(){
  return(
    <ol>
    {/* // <li>Mango</li>
    // <li>Apple</li>
    // <li>Grapes</li>
    // <li>Pineapple</li> */}
    
    <ListItems/>
    </ol>
  )
}

let fruits=[{id:1,name:"lavanya",marks:90},{id:2,name:"lav",marks:95}]

export function UnOrderList(){
  return(
    <ul>
    {/* <li>Mango</li>
    <li>Apple</li>
    <li>Grapes</li>
    <li>Pineapple</li> */}
    {/* <ListItems/> */}

    {fruits.map(each=>
      <div key={each.id}>
      <li>{each.name}</li>
       <li>{each.marks}</li>
      </div>
    )}
    </ul>
  )
}
