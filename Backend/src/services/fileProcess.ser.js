import fs from 'fs'
import csv from 'csv-parser'
import UploadJobs from '../models/upload.js';
import XLSX from 'xlsx'
import Records from '../models/record.js';
import {reconciliation} from './reconciliation.ser.js'

const insertRow=async(rows,jobId,mapping)=>{
    try{
        const formattedRows=rows.map((row)=>{
            let rawDate = row[mapping.date];

            let parsedDate = rawDate? new Date(rawDate):null;
            return {
            uploadId:jobId,
            transactionId:row[mapping.transactionId],
            amount:Number(row[mapping.amount]),
            referenceNumber:row[mapping.referenceNumber],
            date:parsedDate,
        }})
        const cleanRows = formattedRows.filter(r => !isNaN(r.date));
        await Records.insertMany(cleanRows);
        await UploadJobs.findByIdAndUpdate(jobId,{status:"Completed",records:cleanRows.length});
        reconciliation(jobId)
    }catch (err) {
        console.error(err);
        await UploadJobs.findByIdAndUpdate(jobId, { status: "Failed" });
    }
}

export const fileProcess=async(path,jobId,mapping)=>{
    try{
        setTimeout(async()=>{
            let rows=[];
            if (path.endsWith('.csv')){
                fs.createReadStream(path).pipe(csv()).on('data',(data)=>rows.push(data)).on('end',async()=>await insertRow(rows,jobId,mapping))
            }else{
                const excel=XLSX.readFile(path);
                const sheet=excel.Sheets[excel.SheetNames[0]];
                rows=XLSX.utils.sheet_to_json(sheet);
                await insertRow(rows,jobId,mapping);
            }
        },100)
    }catch(err){
        console.log(err);
        await UploadJobs.findByIdAndUpdate(jobId, { status: "Failed" });
    }
}

