import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../ui/Input";
import { ToastContainer, toast } from "react-toastify";

export const Signup = () => {
    const navigate = useNavigate();
    
    const [details, setDetails] = useState({
        username: "",
        email: "",
        password: ""
    })

    const handleInput = (e) =>{
          console.log(e.target.value, e.target.name);
           const name = e.target.name
           const value = e.target.value
          setDetails({...details, [name]:value})
          
    }

    const Signup = () =>{
          axios.post("https://fullstack-wull.onrender.com/user/signup", details)
          .then((res) =>{
                console.log(res);
                toast.success(res.data?.message, {
                    autoClose: 2000
                })
                 
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
                
                
          }).catch((err)=>{
            console.log(err);
            let errormessage = err.response.data?.message
            toast.error(errormessage)
          })
    }



    return (
        <div className="form-container">
            <h2>Sign Up</h2>
            <div className='div'>
                <label htmlFor="">Username:</label>
                <Input name={'username'} placeholder={"Enter your username"} change={handleInput}/>
                 <label htmlFor="">Email:</label>
                <Input name={'email'} placeholder={"Enter your email"} change={handleInput}/>
                 <label htmlFor="">Password:</label>
                <Input name={'password'} placeholder={"Enter your password"} change={handleInput}/>
                <button onClick={Signup}>Sign Up</button>
            </div>

        </div>
    )
}
