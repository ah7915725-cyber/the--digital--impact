import React from "react";
import im8 from '../../images/banner-man.webp'
import './Home.css'


const Home = () => {
  return (
    <>
    <div className="parent2">
      <p className="paragraph"> Currently available for freelance  <br />worldwide </p>
      <h1 className='heading'>Creative Visual <br />Designer </h1>
    </div>
    <img src={im8 } alt="error"  className="oldman"/>
   
   </>
  )
}

export default Home;
