import React, { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
const Login = () => {
    const {signInUser,signInGoogle} = useAuth()
    const {register, handleSubmit, formState: {errors}} = useForm()
    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()

     const handlePasswordFeild = (e) => {
        e.preventDefault()
        setShowPassword(!showPassword)
    }

    const handleLogin = (data) => {
        console.log("After Register", data)
        signInUser(data.email, data.password)
        .then(result =>{
            console.log(result)
             navigate(`${location.state ? location.state : "/"}`)
        })
        .catch(error => console.log(error))
    }

    const handleGoogleSignIn = () => {
        signInGoogle()
        .then(result => {
            console.log(result)
             navigate(`${location.state ? location.state : "/"}`)
        })
        .catch(error => console.log(error))
    }
    return (
        <div className="hero">
            <div className="hero-content flex-col space-y-3 animate__animated animate__fadeIn">
                <div className="text-center">
                    <h1 className="text-5xl font-bold text-[#0D9488]">Login now!</h1>
                
                </div>
                <div className="card bg-base-100 w-80 md:w-100  shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSubmit(handleLogin)}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" {...register("email", {required: true})}  className="input w-full" placeholder="Email" />
                                {errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>}
                                <label className="label">Password</label>
                                <div className='relative'>
                                    <input type={showPassword ? "text" : "password"} {...register("password", {required:true})} className="input w-full" placeholder="Password" />
                                    <button onClick={handlePasswordFeild} className='text-2xl absolute top-2 right-2'>
                                        {
                                            showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>
                                        }
                                    </button>
                                </div>
                                {errors.password?.type === 'required' && <p className='text-red-500'>Password is requied</p>}
                                <div >Forgot password?</div>
                                <button className="btn text-white bg-[#0D9488] mt-4 w-full">Login</button>
                                
                            </fieldset>
                        </form>
                        <button onClick={handleGoogleSignIn} className='btn font-semibold text-white bg-[#001931]'><FcGoogle /> Sign in with Google</button>
                        <p>New to our website? Please <Link to={'/register'} className='text-blue-500 underline'>Register</Link></p>
                        
                    </div>
                    
                    
                </div>
            </div>
            
        </div>
    );
};

export default Login;