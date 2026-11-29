import { RecipeApp } from './pages/RecipeApp.jsx'
import { Signup } from './pages/Signup.jsx'
import { Login } from './pages/Login.jsx'
export const routes = [
  {
    path: '/',
    element: <RecipeApp />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/login',
    element: <Login />,
  },
]
