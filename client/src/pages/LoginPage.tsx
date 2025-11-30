import { FormEvent, useState } from 'react';
import { auth } from '../Firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import './LoginPage.css'
import { auth_key } from '../config/config';


const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const loginHandler = async (e: FormEvent) => {

        try {
            e.preventDefault();
            await signInWithEmailAndPassword(auth, email, password);
            localStorage.setItem('auth', auth_key);
            navigate('/dashboard');
        }
        catch (err) {
            alert('Incorrect email or password');
            navigate('/login');
        }
    }

    return (
        <div className='contact-root-login' id='login'>
            <h1 className='login-header'>Login Page</h1>
            <Link to={'/'}><h3>&#x2190; Go back</h3></Link>
            <div className='contact-section-login'>
                <form onSubmit={(e) => loginHandler(e)} style={{ width: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                    <h1 className='contactHeader'>Login</h1>
                    <div className="inputBoxContact">
                        <input type="email" id='projectTitle' value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <span>Email</span>
                        <i></i>
                    </div>
                    <div className="inputBoxContact">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        <span>Password</span>
                        <i></i>
                    </div>
                    <input type="submit" className='submitBtnContact-login' value="LOG IN" />
                </form>
            </div>
        </div>
    )
}

export default LoginPage
