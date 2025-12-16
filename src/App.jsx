import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function Navbar(){
  return(
    <div id='nav'>
     <h1>Welcome to my website</h1>
    </div>
  )
}

export default Navbar

export function Sidebar(){
  return(
  <div id='siderbar'>
    <h1>MENU</h1>
    <a href="">link</a>
  </div>
  )
}
export function Content(){
  return(
  <div id='content'>
    <h1>This is content </h1>

  </div>
  )
}
export function Fotter(){
  return(
<div id='foot'>
  <h1>Copyrights 2025</h1>
</div>
  )
}
let name = "fruit"
export function  Listitem(){
  return(
    <div>
        <li>apple</li>
        <li>banana</li>
        <li>cherry</li>
        <li>watermelon</li>
        <li>pineapple</li>
    </div>
  )
}

export function Orderlist(){
  return(
   <>
    <h1>{name}</h1>
    <ol>
    <Listitem/>
    </ol>
   </>
  )
}
export function  Unorderlist(){
  return(
    <>
    <h1>{name}</h1>
    <ul>
      <Listitem/>
    </ul>
    </>
  )
}
export function Collect(){
 

      async  function getdata(){
      try{ 
      let url= await fetch("https://api.escuelajs.co/api/v1/products")
      let convert=await url.json();
      setproducts=convert
      console.log(convert)
    
      }

        catch(error){
        console.log(error)}
   }  
   getdata();
  return(
    <h1>
    {products.map(ele => ele)}
    </h1>
  
  )
}

const students = [
  {
    id: 1,
    name: "Arjun",
    age: 20,
    course: "B.Tech",
    city: "Hyderabad"
  },
  {
    id: 2,
    name: "Kavya",
    age: 19,
    course: "B.Sc",
    city: "Bangalore"
  },
  {
    id: 3,
    name: "Raj",
    age: 21,
    course: "B.Com",
    city: "Chennai"
  },
  {
    id: 4,
    name: "Sneha",
    age: 22,
    course: "MBA",
    city: "Mumbai"
  },
  {
    id: 5,
    name: "Vikram",
    age: 20,
    course: "BA",
    city: "Delhi"
  }
];

export function Data(){
 return(
  <div>
    {
  students.map(ele => 
    <p key={ele.id}>
   { ele.id},
   {ele.name},
   {ele.age},
   {ele.course},
   {ele.city}
     </p>
  )}
  </div>
 )

 


}