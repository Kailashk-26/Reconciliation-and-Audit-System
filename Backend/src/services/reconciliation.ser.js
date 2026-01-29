import Reconciliations from "../models/reconciliation.js";
import Records from "../models/record.js"
import rules from "../configs/rules.js"


export const reconciliation=async(id)=>{
    try{
        const records=await Records.find({uploadId:id});

        await Reconciliations.deleteMany({
            recordId: {$in:records.map((r)=>r._id)},
        });

        const transactions = new Map();

        records.forEach((r) => {
            if (!transactions.has(r.transactionId)){
                transactions.set(r.transactionId, []);
            }
            transactions.get(r.transactionId).push(r);
        });

        const processed = new Set();

        for (const group of transactions.values()) {
            if (group.length > 1) {
                for (const r of group) {
                await Reconciliations.create({
                    recordId:r._id,
                    status:"Duplicate",
                    mismatchedFields:[],
                });

                processed.add(r._id.toString());
                }
            }
        }

        const remaining = records.filter((r)=>!processed.has(r._id.toString()));

        for (const record of remaining) {
            let status ="Unmatched";
            let mismatchedFields =[];

            // EXACT MATCH (transactionId + amount)
            const exact = remaining.find((r)=>
                r._id.toString()!==record._id.toString() &&
                rules.exact.every((field)=>r[field]===record[field])
            );

            if (exact){
                status ="Matched";
            }else{
                const partial =remaining.find((r) => {
                    if (r._id.toString()===record._id.toString()) return false;

                    if (r[rules.partial.field]!==record[rules.partial.field]) return false;

                    const diff =Math.abs(r.amount-record.amount);
                    const allowed =(rules.partial.variancePercent/100) * record.amount;

                    return diff<=allowed;
                });

                if (partial){
                    status ="Partial";
                    mismatchedFields.push("amount");
                }
            }

            await Reconciliations.create({
                recordId:record._id,
                status,
                mismatchedFields,
            });
        }

    }catch(err){
        console.log("Reconciliation Error:",err)
    }
}