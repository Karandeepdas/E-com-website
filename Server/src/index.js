import 'dotenv/config'
import express from 'express'
import db_connect from './db/config.js'
import cors from "cors"
import cartroute from './routes/cartRoutes.js'
import orderroutes from './routes/orderRoutes.js'
const app=express();
app.use(cors());
app.use(express.json());
const PORT=process.env.PORT;
db_connect().then(()=>{
   app.listen(PORT,()=>{
     console.log("lisening to the port "+PORT);
   })
}).catch((err)=>{
   console.log(err);
})

app.use('/api',cartroute);
app.use('/api',orderroutes);





