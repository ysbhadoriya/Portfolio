import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter , createRoutesFromElements , Route , RouterProvider}from "react-router-dom"
import './index.css'
import App from './App.jsx'
import Layout from './App.jsx'
import { ThemeProvider } from './Context/ThemeContext.jsx'
import Overview from './pages/Overview/Overview.jsx'
import Blog from './pages/Blog/Blog.jsx'
import Projects from './pages/Projects/Projects.jsx'
import DocReadme from './ReadProject/DocReadme/DocReadme.jsx'
import GymPro from './ReadProject/GymReadme/GymPro.jsx'
import ForReadme from './ReadProject/ForReadme/ForReadme.jsx'
import SpoReadme from './ReadProject/SpoReadme/SpoReadme.jsx'
import GitReadme from './ReadProject/GitReadme/GitReadme.jsx'
import Achieve from './pages/Achievements/Achieve.jsx'
import Experience from './pages/Experience/Experience.jsx'
import Consistency from './pages/Consistency/Consistency.jsx'
import Contact from './pages/Contact/Contact.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} > 
       <Route index element={<Overview />}/>
       <Route path='blogs' element={<Blog />}/>
       <Route path="projects" element={<Projects/>}/>
       <Route path='doc-appointment' element={<DocReadme/>}/>
       <Route path='gym-management' element={<GymPro/>}/>
       <Route path='forever' element={<ForReadme/>}/>
       <Route path='spotify' element={<SpoReadme/>}/>
       <Route path='gitfinder' element={<GitReadme/>}/>
       <Route path="achieve" element={<Achieve />} />
       <Route path="experience" element={<Experience />} />
      <Route path='consistency' element={<Consistency/>} />
      <Route path="contact" element={<Contact/>} />
    </Route>

  )
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
    <RouterProvider router={router}/>
    </ThemeProvider>
  </StrictMode>

)
