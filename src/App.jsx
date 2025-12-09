import { useState } from 'react'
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
