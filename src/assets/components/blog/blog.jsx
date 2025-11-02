import React from "react";
import './Blog.css'
import mad from '../../images/opa-blog.webp'
const Blog = () =>{

    return(
        <>
        <h4 className="heads"><i>My Blogs</i></h4>
        <h1 className="local">Recent Posts</h1>
        <div><hr /></div>
        <div className="spain">
        <button className="dialect">Sept 19,2035</button>
        <h1  className="local1">Brand design that <br /> helps the company <br /> grow</h1>
        <img src={mad} alt="" />
</div>
 <div><hr /></div>
        <div className="spain">
        <button className="dialect">Sept 19,2035</button>
        <h1  className="local1">Brand design that <br /> helps the company <br /> grow</h1>
        <img src={mad} alt="" />
</div>
 <div><hr /></div>
        <div className="spain">
        <button className="dialect">Sept 19,2035</button>
        <h1  className="local1">Brand design that <br /> helps the company <br /> grow</h1>
        <img src={mad} alt="" />
</div>
        </>
    )
}
export default Blog;