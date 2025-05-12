
import { createBrowserRouter } from 'react-router';  
import HomeLayout from '../layouts/HomeLayout';
import ErrorPage from '../components/ErrorPage';
import Home from '../components/Home';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,  
     errorElement: <ErrorPage />,
    children: [
      {
        path:"",
        element:<Home/>
      }
    ]
  },
  {
    path: "/auth",
    element: <h1>authentication</h1>
  },
  {
    path: "/*",
    element: <ErrorPage /> 
  }
]);

export default router;