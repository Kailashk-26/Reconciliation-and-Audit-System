import { useEffect, useState } from "react";
import api from "../api/axios";
import StatusChart from "../components/StatusChart";
import Navbar from "../components/Navbar";
import {ArrowBigRightDash, Funnel} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats,setStats]=useState(null);
  const [status,setStatus]=useState("");
  const jobId=localStorage.getItem("jobId");
  const navigate=useNavigate();

  const fetchStats=async()=>{
    const res=await api.get(`/api/dashboard?jobId=${jobId}&status=${status}`);
    setStats(res.data);
  };
  const colors={
    Total:"bg-gray-800  text-white",
    Matched:"bg-green-100 text-green-600",
    Unmatched:"bg-red-100 text-red-600",
    Partial:"bg-orange-100 text-orange-600",
    Duplicate:"bg-yellow-100 text-yellow-600",
    Accuracy:"bg-blue-100 text-blue-600",
  }

  useEffect(()=>{ 
    if(!jobId) return; 
    const fetchStats=async()=>{
      try{
        const {data}=await api.get(`/api/dashboard?jobId=${jobId}&status=${status}`);
        setStats(data);
      }catch(err){
        console.log(err?.response?.data?.message)
      }
    };
    fetchStats();
  },[jobId]);

  return (
    <div className="p-4">
      <Navbar/>
      <div className="flex gap-4 my-4">
        <select className="bg-gray-300 px-1 py-2 rounded-md" onChange={e=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="Matched">Matched</option>
          <option value="Partial">Partial</option>
          <option value="Unmatched">Unmatched</option>
          <option value="Duplicate">Duplicate</option>
        </select>

        <button className="flex items-center gap-1 bg-cyan-500 px-2 py-1 rounded-full text-white" onClick={fetchStats}><Funnel size={16}/>Apply</button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-3 place-items-center">
        <Card title="Total" value={stats?.totalRecords} colors={colors}/>
        <Card title="Matched" value={stats?.matched} colors={colors}/>
        <Card title="Partial" value={stats?.partial} colors={colors}/>
        <Card title="Unmatched" value={stats?.unmatched} colors={colors}/>
        <Card title="Duplicate" value={stats?.duplicate} colors={colors}/>
        <Card title="Accuracy" value={stats?.accuracy} colors={colors}/>
      </div>

      <StatusChart data={stats?.chart}/>
      <button onClick={()=>navigate('/reconciliation')} className=" w-3/4 rounded-full mt-8 mx-auto bg-blue-800 text-white text-xl px-2 py-4 flex items-center justify-center gap-3 cursor-pointer">Reconcile<ArrowBigRightDash/></button>
    </div>
  );
}

const Card=({title,value,colors})=>(
  <div className={`border p-3 text-center rounded w-full ${colors[title]}`}>
    <h1 className="text-2xl">{value||0}{title==="Accuracy"?"%":null}</h1>
    <p>{title}</p>
  </div>
);
