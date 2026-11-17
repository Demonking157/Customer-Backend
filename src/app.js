import express from 'express';import cors from 'cors';import {initializeDatabase,insertSubmission} from './db.js';import {validateSubmission} from './validation.js';
export const app=express();app.use(cors({origin:process.env.FRONTEND_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'100kb'}));
app.get('/health',(_req,res)=>res.json({status:'ok'}));
app.post('/api/submissions',async(req,res,next)=>{try{if(!validateSubmission(req.body))return res.status(400).json({message:'Validation failed',errors:validateSubmission.errors});const id=await insertSubmission(req.body);res.status(201).json({id,message:'Submission stored'})}catch(e){next(e)}});
app.use((err,_req,res,_next)=>{console.error(err);res.status(500).json({message:'Internal server error'})});
export async function ready(){await initializeDatabase();return app}
