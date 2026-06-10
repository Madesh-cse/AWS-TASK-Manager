import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from "../API/Api"

const Register = ()=>{
    const [user,setUser] = useState({
        username:"",
        email:"",
        password:""
    })
    const navigate = useNavigate();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        try {
            await API.post("/auth/register",user);
            navigate("/login");
        } catch (error) {
            console.error(error);
        }
    }

    return(
        <form onSubmit={handleSubmit}>

            <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            />

            <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            />

            <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            />

            <button>
                Register
            </button>

        </form>
    )
}

export default Register;