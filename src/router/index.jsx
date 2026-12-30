import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import About from '../pages/About'
import ErrorPage from '../pages/ErrorPage'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
