import {useEffect,useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft } from "lucide-react";

export default function Audit(){
 const {recordId}=useParams();
 const [logs,setLogs]=useState([]);
 const navigate=useNavigate();

 useEffect(()=>{
  api.get(`/api/audit/${recordId}`).then(r=>setLogs(r.data));
 },[]);
 if (logs.length===0){
  return <p className="p-6 text-center font-semibold">No audit logs found for this record.</p>
 }

 return(
  <div className="w-3/4 mx-auto space-y-4 mt-4">
  <button onClick={()=>navigate(-1) } className="text-blue-600 flex gap-2 items-center "><ArrowLeft/>Go Back</button>
  <p className="text-xl text-center font-semibold">Audit Log</p>
  {logs.map((l) => (
    <div
      key={l._id}
      className="relative bg-white rounded-xl shadow-sm border-l-4 border-blue-500 p-4 hover:shadow-md transition"
    >
      <div className="flex justify-between items-start">
        <b className="text-blue-700">{l.user}</b>
        <small className="text-gray-500">
          {new Date(l.createdAt).toLocaleString()}
        </small>
      </div>

      <div className="mt-2 text-sm">
        <div className="bg-red-50 border border-red-200 rounded p-2">
          <span className="font-medium text-red-600">Old:</span>{" "}
          {JSON.stringify(l.oldValue.amount)}
        </div>

        <div className="text-center my-1 text-gray-400">↓</div>

        <div className="bg-green-50 border border-green-200 rounded p-2">
          <span className="font-medium text-green-600">New:</span>{" "}
          {JSON.stringify(l.newValue.amount)}
        </div>
      </div>
    </div>
  ))}
</div>

 );
}
