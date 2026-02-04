import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import axios from 'axios';
const Register = () => {
    const {createUser,updateUserProfile} = useAuth()
    const [showPassword, setShowPassword] = useState(false)
    const {register, handleSubmit, reset, formState: {errors}} = useForm()
    const navigate = useNavigate()
    const handlePasswordFeild = (e) => {
        e.preventDefault()
        setShowPassword(!showPassword)
    }

    const handleRegister = (data) => {
        console.log("After register", data)
        const profileImg = data.photo[0]
        

        createUser(data.email, data.password)
        .then(result => {
            console.log(result)
            //store the img and get the photoUrl
            const formData = new FormData()
            formData.append("image", profileImg)
            const img_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`

            axios.post(img_API_URL, formData)
            .then(res => {
                console.log("After image upload", res.data.data.url)
                const profile = {
                    displayName: data.name,
                    photoURL: res.data.data.url
                }
                updateUserProfile(profile)
                .then(() => console.log("Account Registerd Successfully"))
                .catch((error) => console.log(error.message))
                navigate("/")
                reset();
            })

        })  
        .catch(error => console.log(error))
    }

    return (
         <div className="card bg-base-100 w-80 md:w-100 shadow-5xl">
                    
                    <div className="card-body">
                        <form onSubmit={handleSubmit(handleRegister)}>
                            <fieldset className="fieldset">
                                {/* name */}
                                <label className="label">Enter name</label>
                                <input type="text" {...register("name", {required: true})} className="input w-full" placeholder="Your name" required />
                                {errors.name?.type === "requird" && (
                                    <p className='text-red-500'>Name is required</p>
                                )}
                                {/* Photo url */}
                                <label className="label">Upload photo</label>
                                <input type="file" {...register("photo", {required:true})} className="file-input" />
                                <label className="label">Email</label>
                                {/* password */}
                                <input type="email" {...register("email", {required: true})} className="input w-full" placeholder="Email" required/>
                                <label className="label">Password</label>
                                {/* password */}
                                <div className='relative'>
                                    <input type={showPassword ? "text" : "password"} {...register("password", {required:true, pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{7,}$/})} className="input w-full" placeholder="Password" />

                                    <button onClick={handlePasswordFeild} className='text-2xl absolute top-2 right-2'>
                                        {
                                            showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>
                                        }
                                    </button>
                                </div>
                                {errors.password?.type === "pattern" && (
                                    <p className="text-red-500 text-sm mt-1">
                                        Password must contain at least:
                                        <br />• 1 uppercase letter
                                        <br />• 1 lowercase letter
                                        <br />• 1 special character
                                        <br />• Minimum 7 characters
                                    </p>
                                )}
                                <label class="label">
                                    <input type="checkbox" {...register("terms", { required: true })} class="checkbox" />
                                    Accept terms and conditions
                                </label>
                                {errors.terms && (
                                    <p className="text-red-500 text-sm mt-1">
                                        Please accept the terms and conditions
                                    </p>
                                )}
                                <button className="btn bg-[#0D9488] mt-4 w-full">Register</button>
                            </fieldset>
                            <p>Already have an account? Please <Link to={'/login'} className='text-blue-500 underline'>Login</Link></p>
                        </form>
                        
                    </div>
                    
                    
                </div>
    );
};

export default Register;