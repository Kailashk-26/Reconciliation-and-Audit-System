import fs from 'fs'
import csv from 'csv-parser'
import UploadJobs from '../models/upload.js';
import XLSX from 'xlsx'
import Records from '../models/record.js';

const insertRow=async(rows,jobId)=>{
    try{
        const formattedRows=rows.map(row=>({
            uploadId:jobId,
            transactionId:row.transactionId,
            amount:row.amount,
            referenceNo:row.referenceNo,
            date:new Date(row.date),
        }))

        await Records.insertMany(formattedRows);
        await UploadJobs.findByIdAndUpdate(jobId,{status:"Completed",records:formattedRows.length});
    }catch (err) {
        console.error(err);
        await UploadJobs.findByIdAndUpdate(jobId, { status: "Failed" });
    }
}

export const fileProcess=async(path,jobId)=>{
    try{
        setTimeout(async()=>{
            let rows=[];
            if (fs.endsWith('.csv')){
                fs.createReadStream(path).pipe(csv()).on('data',(data)=>rows.push(data)).on('end',async()=>await insertRow(rows,jobId))
            }else{
                const excel=XLSX.readFile(path);
                const sheet=excel.Sheets[excel.SheetNames[0]];
                rows=XLSX.utils.sheet_to_json(sheet);
                await insertRow(rows,jobId);
            }
        })
    }catch(err){
        console.log(err);
        await UploadJobs.findByIdAndUpdate(jobId, { status: "Failed" });
    }
}

