
import { createBrowserRouter } from 'react-router';  
import HomeLayout from '../layouts/HomeLayout';
import ErrorPage from '../components/ErrorPage';
import Home from '../components/Home';
import CompanyDetail from '../components/CompanyDetail';
import BuildCV from '../components/BuildCV';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../components/Login';
import Register from '../components/Register';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,  
     errorElement: <ErrorPage />,
    children: [
      {
        path:"/",
        element:<Home/>
      },
      {
        path: "/:id",
        element: <CompanyDetail></CompanyDetail>
      },
      { path: "/build-cv", 
        element: <BuildCV></BuildCV> }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path:"/auth/login",
        element:<Login></Login>
      },
      {
        path: "/auth/register",
        element:<Register></Register> 
      }
    
    ]
  },
  {
    path: "/*",
    element: <ErrorPage /> 
  }
]);

export default router;