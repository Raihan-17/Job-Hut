
import { createBrowserRouter } from 'react-router';

const router = createBrowserRouter([

{
    path:"/",
    element: <h1>home coming</h1>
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