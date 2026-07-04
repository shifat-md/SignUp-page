import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/Pages/Home'
import AboutUs from './components/AboutUs'
import CoreFeature from './components/CoreFeature'
import OurSpeakers from './components/OurSpeakers'
import EventSchedule from './components/EventSchedule'
import PricingPlan from './components/PricingPlan'
import Video from './components/Video'
import FAQs from './components/FAQs'
import TestiMonial from './components/TestiMonial'
import LatestBlog from './components/LatestBlog'
import Footer from './components/Footer'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Home/>
  },
  {
    path: "/about",
    element:<AboutUs/>
  },
  {
    path: "/schedule",
    element:<EventSchedule/>
  },
  {
    path: "/blog",
    element:<LatestBlog/>
  },
  {
    path: "/contact",
    element:<Footer/>
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />,
    
    
    <CoreFeature/>
    <OurSpeakers/>
    <EventSchedule/>
    <PricingPlan/>
    <Video/>
    <FAQs/>
    <TestiMonial/>
    <LatestBlog/>
    <Footer/>
  </StrictMode>
)
