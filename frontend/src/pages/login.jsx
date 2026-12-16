import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {loginUser} from '../api/authAPI';



function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');


    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await loginUser({ email, password });
            localStorage.setItem('token', data.token);
            if (data.user.role === 'admin') {
                navigate('/admin/dashboard');
            } else if (data.user.role === 'trainer ') {    
                navigate('/trainer/dashboard');
            } else {
                navigate('/dashboard/employee');
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Login failed');

        }
    };

    return (
        <div>
            <h2>
                SkillAI Login
            </h2>
            <form onSubmit={handleLogin}>
                
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>

                {error && <p>{error}</p>}
            </form>
            
        </div>
    )
};

 export default Login;
 
