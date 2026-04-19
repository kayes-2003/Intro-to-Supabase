import Dashboard from './components/Dashboard';
import Header from './Header';
import Signin from './components/Signin';
import { createBrowserRouter } from 'react-router-dom';


export const router = createBrowserRouter([
    {
        path: '/',
        element: <Signin />,
    },
    {
        path: '/dashboard',
        element: (
            <>
                <Header />
                <Dashboard />
            </>
        ),
    },
    
]);