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
import SignUp from './components/SignUp'
import RootLayout from './components/RootLayout'

let router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: AboutUs },
      { path: "schedule", Component: EventSchedule },
      { path: "blog", Component: LatestBlog },
      { path: "contact", Component: SignUp },
      { path: "pages", Component: Video  },
      
    ],
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />,
    
    {/* <SignUp/> */}
     {/* <CoreFeature/> */}
    {/* <OurSpeakers/> */}
    {/* <EventSchedule/> */}
    {/* <PricingPlan/> */}
    {/* <Video/> */}
    {/* <FAQs/> */}
    {/* <TestiMonial/> */}
    {/* <LatestBlog/>  */}
    {/* <Footer/> */}
  </StrictMode>
)
