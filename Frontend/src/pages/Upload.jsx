import { useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import api from "../api/axios";
import MappingTable from "../components/MappingTable";
import { ArrowLeft, PlusIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Upload=()=>{
  const [rows,setRows]=useState([]);
  const [file,setFile]=useState(null);
  const [mapping,setMapping]=useState({});
  const navigate=useNavigate()

  const preview = (file) => {
    const ext = file.name.split(".").pop();

    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        complete: (res) => setRows(res.data.slice(0,20))
      });
    }

    if (ext === "xlsx") {
      const reader = new FileReader();

      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: "array" });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(sheet);
        setRows(json.slice(0,20));
      };

      reader.readAsArrayBuffer(file);
    }
  };

  const submit = async()=>{
    try{
      const form=new FormData();
      form.append("file",file);
      form.append("mapping",JSON.stringify(mapping));
  
      const res=await api.post("/api/upload",form);
      toast.success(res.data.message)
      localStorage.setItem("jobId",res.data.jobId);
    }
    catch(err){
      toast.error("Upload failed")
      console.log(err?.response?.data?.message)
    }
  };

  return(
    <div className="p-6">
      <button onClick={()=>navigate(-1) } className="text-blue-600 flex gap-2 items-center "><ArrowLeft/>Go Back</button>
      <label htmlFor="fileupload" className="bg-blue-200 border border-dashed text-blue-700 mx-auto text-xl mt-4 flex flex-col items-center justify-center w-3/4 py-8 rounded-2xl">
        <PlusIcon/>
        Upload file
        <span className="text-sm">(CSV, XLSX only)</span>
      </label>

      <input type="file" id="fileupload" className="hidden" onChange={e=>{
        setFile(e.target.files[0]);
        preview(e.target.files[0]);
      }}/>

      {rows.length>0 && <div>
        <MappingTable headers={Object.keys(rows[0])} setMapping={setMapping}/>

        <table className="w-full border border-gray-300 border-collapse">
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i} className="border-b last:border-b-0">
                {Object.values(r).map((c,j)=><td key={j} className="border px-3 py-2 text-sm">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={submit} className="block w-1/2 mx-auto bg-blue-400 hover:bg-blue-600 transition py-2 rounded-3xl mt-3">Upload</button>
      </div>}
    </div>
  );
}

export default Upload