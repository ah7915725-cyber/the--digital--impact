import React from "react";
import './Service.css';
const Service = () => {
    return (
        <>
            <div className="divide">
                <h1 className="services"><i>My Services</i></h1>
                <p className="cont">Look At My Service And Give Me Your  <br /> Feedback</p>
            </div>
            <div className="father">
                <div className="line"><hr /></div>
                <div className="danger">
                    <p className="none">01
                        <span className="flag">Designer  <br />Illustration Design</span>
                        Duis aute irure dolor in reprehenderit in voluptate velit  <br /> esse cillum dolore eu fugiat nulla pariatur. sunt in culpa  <br />qui officia deserunt mollit</p>
                    <button className="arrow">→</button>
                </div>
                 <div className="line"><hr /></div>
                <div className="danger">
                    <p className="none">02
                        <span className="flag">Branding  <br />Business Branding</span>
                        Duis aute irure dolor in reprehenderit in voluptate velit  <br /> esse cillum dolore eu fugiat nulla pariatur. sunt in culpa  <br />qui officia deserunt mollit
                    </p>
                    <button className="arrow">→</button>
                </div>
                 <div className="line"><hr /></div>
                <div className="danger">
                    <p className="none">03
                        <span className="flag">UI/UX Design <br />Web UI/UX Design</span>
                        Duis aute irure dolor in reprehenderit in voluptate velit  <br /> esse cillum dolore eu fugiat nulla pariatur. sunt in culpa  <br />qui officia deserunt mollit
                    </p>
                    <button className="arrow">→</button>
                </div>
                 <div className="line"><hr /></div>
                <div className="danger">
                    <p className="none">04
                        <span className="flag">Web Design <br />Application Design</span>
                        Duis aute irure dolor in reprehenderit in voluptate velit  <br /> esse cillum dolore eu fugiat nulla pariatur. sunt in culpa  <br />qui officia deserunt mollit
                    </p>
                    <button className="arrow">→</button>
                </div>
            </div>
        </>
    )
}
export default Service;
