import React from 'react'
import Curosel from '../Components/Curosel'
import HeaderBanner from '../Components/HeaderBanner'
import Features from '../Components/Features'
import Footer from '../Components/Footer'

function Home() {
  return (
    <div className='overflow-x-hidden'>
      <Curosel/>
      <HeaderBanner/>
      <Features/>
   
    </div>
  )
}

export default Home