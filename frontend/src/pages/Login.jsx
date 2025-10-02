import { useState } from 'react'
import React from 'react'
import Input from '../ui/Input'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [logDetails, setlogDetails] = useState({
    email: "",
    password: ""
  });

  const InputChange = (e) => {
    const { name, value } = e.target;
    setlogDetails({ ...logDetails, [name]: value });
  };

  const login = () => {
    setLoading(true); // start loading
    axios.post("https://fullstack-wull.onrender.com/user/login", logDetails)
      .then((res) => {
        localStorage.setItem("auth_token", res.data.token);
        toast.success(res.data?.message, { autoClose: 2000 });

        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);

      }).catch((err) => {
        let errormessage = err.response?.data?.message || "Login failed";
        toast.error(errormessage);
      }).finally(() => {
        setLoading(false); // stop loading
      });
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <div className="div">
        <label>Email:</label>
        <Input name="email" placeholder="Enter your email" change={InputChange} />

        <label>Password:</label>
        <Input name="password" placeholder="Enter your password" change={InputChange} />

        <button onClick={login} disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Login;
