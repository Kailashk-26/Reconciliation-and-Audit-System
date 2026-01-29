import Reconciliations from "../models/reconciliation.js";
import Records from "../models/record.js";

export const getDashboardStats = async (req, res) => {
  try {
    const {jobId} =req.query;

    if (!jobId) {
      return res.status(400).json({message: "jobId required" });
    }

    const totalRecords=await Records.countDocuments({
      uploadId:jobId,
    });

    const statusAgg=await Reconciliations.aggregate([
      {
        $lookup: {
          from:"records",
          localField:"recordId",
          foreignField:"_id",
          as:"record",
        },
      },
      { $unwind:"$record"},
      {
        $match: {
          "record.uploadId":Record.db.base.Types.ObjectId(jobId),
        },
      },
      {
        $group: {
          _id:"$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const counts ={
      MATCHED:0,
      PARTIAL:0,
      UNMATCHED:0,
      DUPLICATE:0,
    };

    statusAgg.forEach((s)=>{
      counts[s._id] = s.count;
    });

    const matched =counts.MATCHED;
    const accuracy =totalRecords?Math.round((matched/totalRecords)*100):0;

    res.json({
      totalRecords,
      matched:counts.MATCHED,
      partial:counts.PARTIAL,
      unmatched:counts.UNMATCHED,
      duplicate: counts.DUPLICATE,
      accuracy,
      chart: statusAgg,
    });
  }catch(err) {
    res.status(500).json({message:err.message});
  }
};
