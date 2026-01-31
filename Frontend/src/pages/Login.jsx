import React, { useState } from 'react'
import {Lock, Mail, User, UserCog} from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [state, setState] = useState("login")
  const navigate=useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role:'viewer'
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async(e) => {
      try{
          e.preventDefault()
          const response = state === "login" ? await api.post('/api/user/login',formData)
          : await api.post('/api/user/register',formData);
          const {data}=response;

          toast.success(data.message)

          if (data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
          }
          navigate('/dashboard')
        }catch(err){
          toast.error(err.response?.data?.message || "Register/Login failed")
        }

    }

    return (
        <>
          <div className='min-h-screen flex justify-center items-center bg-blue-600'>
            <form
                onSubmit={handleSubmit}
                className="w-full sm:w-87.5 text-center border border-white/10 rounded-2xl px-8 bg-white">
                <h1 className="text-black text-3xl mt-10 font-medium">
                    {state === "login" ? "Login" : "Sign up"}
                </h1>

                <p className="text-gray-600 text-sm mt-2">Please sign in to continue</p>

                {state !== "login" && (
                    <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-blue-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                        <User/>
                        <input type="text" name="name" placeholder="Name" className="w-full bg-transparent text-black placeholder-black/60 border-none outline-none " value={formData.name} onChange={handleChange} required />
                    </div>
                )}

                <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-blue-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                    <Mail/>
                    <input type="email" name="email" placeholder="Email" className="w-full bg-transparent text-black placeholder-black/60 border-none outline-none " value={formData.email} onChange={handleChange} required />
                </div>

                <div className=" flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-blue-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                    <Lock/>
                    <input type="password" name="password" placeholder="Password" className="w-full bg-transparent text-black placeholder-black/60 border-none outline-none" value={formData.password} onChange={handleChange} required />
                </div>
                {state !== "login" && (
                <div className=" flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-blue-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                    <UserCog/>
                    <select name="role" className='w-full bg-transparent text-gray-600 placeholder-black/60 border-none outline-none' value={formData.role} onChange={handleChange} >
                      <option value="viewer">Viewer</option>
                      <option value="admin" >Admin</option>
                      <option value="analyst" >Analyst</option>
                    </select>
                </div>)}

                <button type="submit" className="mt-4 w-full h-11 rounded-full text-white bg-blue-600 hover:bg-blue-500 transition " >
                    {state === "login" ? "Login" : "Sign up"}
                </button>

                <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-600 text-sm mt-3 mb-11 cursor-pointer" >
                    {state === "login" ? "Don't have an account?" : "Already have an account?"}
                    <span className="text-blue-600 hover:underline ml-1">click here</span>
                </p>
            </form>
          </div>
        </>
    )
}

export default Login