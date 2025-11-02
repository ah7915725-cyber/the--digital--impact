import { Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './assets/components/navbar/nav'
import Home from './assets/components/Home/home'
import About from './assets/components/About/about'
import Work from './assets/components/Work/work'
import Testimonial from './assets/components/Testimonial/Testimonial'
import Blog from './assets/components/blog/blog'
import Service from './assets/components/Services/service'

function App() {
  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/work' element={<Work />} />
          <Route path='/services' element={<Service />} />
          <Route path='/testimonial' element={<Testimonial />} />
          <Route path='/blog' element={<Blog />} />
        </Routes>
      </div>

    </>
  )
}

export default App;
