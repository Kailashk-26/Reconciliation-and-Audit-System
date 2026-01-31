import Reconciliations from "../models/reconciliation.js";
import Records from "../models/record.js"
import rules from "../configs/rules.js"


export const reconciliation = async (id) => {
  try {
    const records = await Records.find({ uploadId: id });

    await Reconciliations.deleteMany({
      recordId: { $in: records.map((r) => r._id) },
    });

    const groups = new Map();

    records.forEach((r) => {
      if (!groups.has(r.transactionId)) groups.set(r.transactionId, []);
      groups.get(r.transactionId).push(r);
    });

    const processed = new Set();

    for (const group of groups.values()) {
      if (group.length === 1) continue;

      // EXACT MATCH
      const exact = group.every(r=>
        rules.exact.every(f => r[f] === group[0][f])
      );

      if (exact) {
        for (const r of group) {
          await Reconciliations.create({
            recordId: r._id,
            status: "Matched",
            mismatchedFields: [],
          });
          processed.add(r._id.toString());
        }
        continue;
      }

      // PARTIAL
      // PARTIAL (same referenceNumber + amount variance)
        const sameRef = group.every(
        r => r[rules.partial.field] === group[0][rules.partial.field]
        );

        if (sameRef) {
        const amounts = group.map(r => r.amount);
        const max = Math.max(...amounts);
        const min = Math.min(...amounts);

        const allowed =
            (rules.partial.variancePercent / 100) * min;

        if (max - min <= allowed) {
            for (const r of group) {
            await Reconciliations.create({
                recordId: r._id,
                status: "Partial",
                mismatchedFields: ["amount"],
            });
            processed.add(r._id.toString());
            }
            continue;
        }
        }


      // DUPLICATE
      for (const r of group) {
        await Reconciliations.create({
          recordId: r._id,
          status: "Duplicate",
          mismatchedFields: [],
        });
        processed.add(r._id.toString());
      }
    }

    // UNMATCHED
    for (const r of records) {
      if (!processed.has(r._id.toString())) {
        await Reconciliations.create({
          recordId: r._id,
          status: "Unmatched",
          mismatchedFields: [],
        });
      }
    }
  } catch (err) {
    console.log("Reconciliation Error:", err);
  }
};
