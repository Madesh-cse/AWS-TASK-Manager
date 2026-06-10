import { useState } from "react";
import API from "../API/Api";
import { useNavigate } from "react-router-dom";

const Login=()=>{

    const navigate = useNavigate();
    const [form,setForm]=useState({
        email:"",
        password:""
    });

    const handleChange=(e:any)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }

    const handleSubmit=async(e:any)=>{
        e.preventDefault();

        const res=await API.post("/auth/login",form);

        localStorage.setItem("user",JSON.stringify(res.data));
        navigate("/dashboard");

        alert("Login Success");
    }

    return(
        <form onSubmit={handleSubmit}>

            <input
            name="email"
            onChange={handleChange}
            />

            <input
            type="password"
            name="password"
            onChange={handleChange}
            />

            <button>
                Login
            </button>

        </form>
    )
}

export default Login;
