import React from 'react';
import './Work.css';
import img1 from'../../images/pro1.webp'
import img2 from'../../images/pro2.webp'
import img3 from'../../images/pro3.webp'
import img4 from'../../images/pro4.webp'
import img5 from'../../images/12.webp'
import img6 from '../../images/1243.webp'

const Work = () => {
    return (
        <>
        <div className='container'>
            <h5 className='heading'><i>Complete Project</i></h5>
            <p className='paragraph1'><b>Look At My Portfolio And Aive Me <br /> Your Feedback</b></p>
            <div className='baap'>
            <div className='parent'>
                <img src={img1} alt=""  className='pict'/>
                  <img src={img2} alt=""className='pict' />
                  <img src={img3} alt="" className='pict'/>
                   </div>
                   <div className='pictu'> 
                   <img src={img4} alt="" className='pict'/>  
                    <img src={img5} alt="" className='pict'/>  
                     <img src={img6} alt="" className='pict'/>  
                     </div>
                     </div>
            </div>
           
        </>

    )
}
export default Work;