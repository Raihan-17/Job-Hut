
import { createBrowserRouter } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';

const router = createBrowserRouter([

{
    path:"/",
    element: <HomeLayout></HomeLayout>
},
{
    path:"/auth",
    element: <h1>authentication</h1>
},
{
    path:"/*",
    element: <h1>error 404</h1>
},


]);

export default router;