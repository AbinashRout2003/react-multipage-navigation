import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import Layout from './layout.jsx'
import Home from './components/home.jsx'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'
import User from './components/user.jsx'
import Github from './components/github.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="user/:id" element={<User />} />
          <Route path="github" element={<Github />} />

        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//    <BrowserRouter>
//    <Routes>
//     <Route path="/" element={<Layout/>}>
//     <Route path="/home" element={<Home/>}/>
//     <Route path="/about" element={<About/>}/>
//     <Route path="/contact" element={<Contat/>}/>
//     <Route path="user/:id" element={<User />} />
//     <Route path="github" element={<Github />} />
//     </Route>
//    </Routes>
//    </BrowserRouter>
//   </StrictMode>
// )
