import React from "react";
import './Testimonial.css'
import image1 from '../../images/man.webp'
import image2 from '../../images/man1.webp'
import image3 from '../../images/man2.webp'
import image4 from '../../images/testi-arrow.webp'

const Testimonial = () => {
    return (
        <>
            <div className="parenthp">
                <h1 className="header"><i>Testimonial</i></h1>
                <p className="param">Happy Words From Happy <br /> Customer</p>
            </div>

            <img src={image1} alt="" />
            <div className="brown">

                <p className="parem">There are many variations of passages of Lorem Ipsum available, by injected humour, or  <br />randomised words which don't look even slightly believable. If you are going to use a  <br />passage of Lorem Ipsum, you need to be hidden in middle of text. All the Lorem    <br />Ipsum generators <br /><br /><br />

                    <span className="green">Shawn Beltran</span> <br />
                    Business Owner</p>
                <img src={image3} alt="" />
            </div>
            <span className="twopics">
                <img src={image2} alt="" />
                <img src={image4} alt="" />
            </span>
        </>
    )
}
export default Testimonial;