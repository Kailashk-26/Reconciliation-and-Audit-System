import express from 'express';
import cors from 'cors'
import 'dotenv/config';
import connectDB from './configs/db.js';
import userRoute from './routes/userRoute.js';
import uploadRoute from './routes/uploadRoute.js';
import reconciliationRoute from './routes/reconciliationRoute.js';
import auditRoute from './routes/auditRoute.js';
import dashboardRoute from './routes/dashboardRoute.js';


const app=express()

const PORT=process.env.PORT||3000

await connectDB();

app.use(express.json())
app.use(cors({origin:"http://localhost:3000",credentials:true}))

app.listen(PORT,()=>console.log(`Server is running on ${PORT}`))


app.use("/api/auth", userRoute);
app.use("/api/upload", uploadRoute);
app.use("/api/reconciliation", reconciliationRoute);
app.use("/api/audit", auditRoute);
app.use("/api/dashboard", dashboardRoute);