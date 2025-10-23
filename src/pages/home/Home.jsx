import React from 'react'
import Header from '../../components/header/Header'
import Banner from '../../components/banner/Banner'
import Reduce from '../../components/reduce/Reduce'
import Work from '../../components/work/Work'
import Footer from '../../components/footer/Footer'

const Home = () => {
  return (
    <div>
      <Header/>
      <Banner/>
      <Reduce/>
      <Work/>
      <Footer/>
    </div>
  )
}

export default Home