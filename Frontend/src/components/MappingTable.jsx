export default function MappingTable({headers,setMapping}){
  const fields=["transactionId","amount","referenceNumber","date"];

  return(
    <div className="my-4">
      {fields.map(f=>(
        <div key={f} className="w-3/4 flex justify-between mx-auto px-2 my-1 bg-gray-100">
          <p className="">{f}</p>
          <select onChange={e=>setMapping(m=>({...m,[f]:e.target.value}))}>
            <option/>
            {headers.map(h=><option key={h}>{h}</option>)}
          </select>
        </div>
      ))}
    </div>
  );
}
