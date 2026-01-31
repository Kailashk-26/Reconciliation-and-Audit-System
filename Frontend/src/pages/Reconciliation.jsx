import {useEffect,useState} from "react";
import api from "../api/axios";
import DiffCell from "../components/DiffCell";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

const Reconciliation=()=>{
  const [rows,setRows]=useState([]);
  const jobId=localStorage.getItem("jobId");
  const navigate=useNavigate();
  const [editing, setEditing] = useState(null);
  const [editAmount, setEditAmount] = useState("");


  const fetchData=async()=>{
    try{
      await api.get(`/api/reconciliation?jobId=${jobId}`).then(r=>setRows(r.data));
    }catch(err){
      console.log(err);
      toast.error("Reconciliation data fetch failed")
    }
  }
  useEffect(()=>{
    fetchData();
  },[]);

  const colors={
    Matched:"bg-green-100 text-green-600",
    Unmatched:"bg-red-100 text-red-600",
    Partial:"bg-orange-100 text-orange-600",
    Duplicate:"bg-yellow-100 text-yellow-600",
  }

  const update=async(id,val)=>{
    try{
      await api.put(`/api/reconciliation/${id}`,{updates:val});
      toast.success("Updated")
      setEditing(null);
      fetchData();
    }catch(err){
      console.log(err);
      toast.error("Update Failed")
    }
  };

  return(
      <div className="p-6">
      <button onClick={()=>navigate(-1) } className="text-blue-600 flex gap-2 items-center "><ArrowLeft/>Go Back</button>
      <p className="text-2xl font-semibold mb-4 text-center">
        Reconciliation Results
      </p>

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3">Txn</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="text-center border-b hover:bg-gray-50">
              <td onClick={() => navigate(`/audit/${r.recordId._id}`)} className="px-4 py-2 text-blue-600 cursor-pointer underline">
                {r.recordId.transactionId}
              </td>
              <DiffCell value={r.recordId.amount} diff={r.mismatchedFields}/>
              <td className="px-4 py-2 font-medium">
                <span className={`px-3 py-1 rounded-full text-xs ${colors[r.status]}`}>
                  {r.status}
                </span>
              </td>
              <td>
                {editing === r._id ? (
                  <div className="flex gap-2 justify-center">
                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="border px-2 py-1 w-24 rounded"
                    />
                    <button onClick={() => update(r.recordId._id, {amount:Number(editAmount)}) }
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditing(r._id);
                      setEditAmount(r.recordId.amount);
                    }}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Fix
                  </button>
                )}
              </td>
            </tr>
          ))}
            </tbody>
          </table>
        </div>
      </div>
  );
}
export default Reconciliation;