import { createBrowserRouter } from 'react-router'
import PageLayout from './layouts/PageLayout'
import About from './pages/About'
import Contact from './pages/Contact'
import Donate from './pages/Donate'
import Events from './pages/Events'
import Home from './pages/Home'
import Programs from './pages/Programs'
import Volunteer from './pages/Volunteer'

export const router = createBrowserRouter([
  {
    Component: PageLayout,
    children: [
      {
        index: true,
        Component: Home,
        handle: {
          title: 'Home',
          description: 'Helping Hands of Peel connects volunteers, resources, and programs to strengthen communities across Peel.',
        },
      },
      {
        path: 'about',
        Component: About,
        handle: {
          title: 'About Us',
          description: 'Learn about Helping Hands of Peel, our purpose, values, and the people behind our community work.',
        },
      },
      {
        path: 'programs',
        Component: Programs,
        handle: {
          title: 'Programs',
          description: 'Explore food support, youth programs, senior support, and community events from Helping Hands of Peel.',
        },
      },
      {
        path: 'volunteer',
        Component: Volunteer,
        handle: {
          title: 'Volunteer',
          description: 'Volunteer with Helping Hands of Peel and make a meaningful difference in your local community.',
        },
      },
      {
        path: 'events',
        Component: Events,
        handle: {
          title: 'Events',
          description: 'Find upcoming community events, gatherings, and opportunities to connect across Peel.',
        },
      },
      {
        path: 'donate',
        Component: Donate,
        handle: {
          title: 'Donate',
          description: 'Your donation helps Helping Hands of Peel provide practical support and lasting connection locally.',
        },
      },
      {
        path: 'contact',
        Component: Contact,
        handle: {
          title: 'Contact',
          description: 'Contact Helping Hands of Peel to ask a question, share an idea, or connect with our community team.',
        },
      },
    ],
  },
])
