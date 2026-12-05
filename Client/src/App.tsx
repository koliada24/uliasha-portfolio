import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PhilosophyPage from './pages/PhilosophyPage'
import PortfolioPage from './pages/PortfolioPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

// Matches Vite's `base` (e.g. "/uliasha-portfolio/" on GitHub Pages, "/" locally)
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'soul-bloom', element: <PhilosophyPage /> },
      { path: 'portfolio', element: <PortfolioPage /> },
      { path: 'portfolio/:slug', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
], { basename })

function App() {
  return <RouterProvider router={router} />
}

export default App
