import Reconciliations from "../models/reconciliation.js";
import Records from "../models/record.js";
import mongoose from "mongoose";

export const getDashboardStats = async (req, res) => {
  try {
    const {jobId,status} =req.query;

    if (!jobId) {
      return res.status(400).json({message: "jobId required" });
    }

    const totalRecords=await Records.countDocuments({
      uploadId:jobId,
    });

    const pipeline = [
      {
        $lookup: {
          from: "records",
          localField: "recordId",
          foreignField: "_id",
          as: "record",
        },
      },
      { $unwind: "$record" },
      {
        $match: {
          "record.uploadId": new mongoose.Types.ObjectId(jobId),
        },
      },
    ];


    if (status) {
      pipeline.push({
        $match: { status },
      });
    }

    pipeline.push({
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    });

    const statusAgg = await Reconciliations.aggregate(pipeline);

    const counts ={
      Matched:0,
      Partial:0,
      Unmatched:0,
      Duplicate:0,
    };

    statusAgg.forEach((s)=>{
      counts[s._id] = s.count;
    });

    const matched =counts.Matched;
    const accuracy =totalRecords?Math.round((matched/totalRecords)*100):0;

    res.json({
      totalRecords,
      matched:counts.Matched,
      partial:counts.Partial,
      unmatched:counts.Unmatched,
      duplicate: counts.Duplicate,
      accuracy,
      chart: statusAgg,
    });
  }catch(err) {
    console.log(err);
    res.status(500).json({message:err.message});
  }
};
