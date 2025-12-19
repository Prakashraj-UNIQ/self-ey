import './App.css'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider, 
} from 'react-router-dom'
import Home from './pages/Home' 
import MainLayout from './layouts/MainLayout'
import ContactPage from './pages/ContactPage'
import AboutUs from './pages/AboutUs'
import NotFound from './pages/NotFound'

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path='contact-us' element={<ContactPage />} />
        <Route path='about-us' element={<AboutUs />} />
        <Route path="*" element={<NotFound />} />
      </Route>

    )
  )

  return (
    <RouterProvider router={router} />
  )
}

export default App
