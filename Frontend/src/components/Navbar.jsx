import { LogOut, Upload } from 'lucide-react'
import React from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate=useNavigate();
    const handleLogout=async()=>{
        try{
            const {data}=await api.post('/api/user/logout');
            toast.success(data.message)
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/')
        }catch(err){
          toast.error(err.response?.data?.message || "Logout failed")
        }
    }
  return (
    <nav className="flex items-center justify-between  border-b border-gray-300 bg-white relative transition-all pb-4">

        <p className='md:text-4xl text-2xl text-blue-900'>
            Re & Audit
        </p>
        <div className="flex items-center gap-3">
            <button onClick={()=>navigate('/upload')} className="cursor-pointer px-2 py-2 bg-blue-500 hover:bg-blue-600 transition text-white rounded-full">
                <Upload/>
            </button>

            <button onClick={()=>handleLogout()} className="cursor-pointer px-2 py-2 bg-blue-500 hover:bg-blue-600 transition text-white text-md rounded-full">
                <LogOut/>
            </button>
        </div>

    </nav>
  )
}

export default Navbar