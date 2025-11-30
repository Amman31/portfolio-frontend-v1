import { Routes, Route, Navigate, HashRouter } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ProtectedRoutes from './pages/ProtectedRoutes';
import { auth_key } from './config/config';
import AOS from 'aos'
import { useEffect } from 'react'
import 'aos/dist/aos.css'

function App() {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <HashRouter>
            <Routes>
                <Route
                    path='/login'
                    element={localStorage.getItem('auth') !== auth_key ? <LoginPage /> : <Navigate to='/' />}
                />
                <Route
                    path='/dashboard'
                    element={
                        <ProtectedRoutes >
                            <Dashboard />
                        </ProtectedRoutes>
                    }
                />
                <Route path='/' element={<HomePage />} />
            </Routes>
        </HashRouter>
    )
}

export default App;