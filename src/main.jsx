import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router'
import Home from './pages/Home.jsx'
import Company from './pages/Compony.jsx'
import Projects from './pages/Projects.jsx'
import Comment from './pages/Comment.jsx'
import ErrorPage from './components/ErrorPage.jsx'




const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
        index: true

      },
      {
        path: "company",
        element: <Company />
      },
      {
        path: 'projects',
        element: <Projects />
      }, {
        path: "comments",
        element: <Comment />
      },
      {
        path : "*",
        element: <ErrorPage/>
      }
    ]
  }
])




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
