 import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authAPI';
  
function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'employee', // Default role
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const data = await registerUser(formData);
            localStorage.setItem('token', data.token);

            if (data.user.role === 'trainer') {
                navigate('/trainer/dashboard');
            }else {
                navigate('/dashboard/employee');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed'
            );
        }
    };

    return (
        <div>
            <h2>SkillAI Registration</h2>

            <form onSubmit={handleRegister}>

                <input
                    name="name" 
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />  

                <input
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                />  

                <select
                    name="role"
                    value={formData.role}
                    onchange={handleChange}
                >
                    <option value="employee">Employee</option>
                    <option value="trainer">Trainer</option>
                </select>   

                <button type="submit">Register</button>
                {error && <p>{error}</p>}
            </form>
        </div>
    );
}

export default Register;
