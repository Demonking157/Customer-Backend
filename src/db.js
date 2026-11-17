import sqlite3 from 'sqlite3';import fs from 'node:fs';import path from 'node:path';
const dbPath=process.env.DB_PATH||'./data/submissions.db';fs.mkdirSync(path.dirname(dbPath),{recursive:true});
export const db=new sqlite3.Database(dbPath);
export function initializeDatabase(){return new Promise((resolve,reject)=>db.exec(fs.readFileSync('./db/schema.sql','utf8'),err=>err?reject(err):resolve()))}
export function insertSubmission(v){return new Promise((resolve,reject)=>{const sql=`INSERT INTO submissions (full_name,email,phone,date_of_birth,address,city,state,postal_code,occupation,annual_income) VALUES (?,?,?,?,?,?,?,?,?,?)`;db.run(sql,[v.fullName,v.email,v.phone,v.dateOfBirth,v.address,v.city,v.state,v.postalCode,v.occupation,v.annualIncome],function(err){err?reject(err):resolve(this.lastID)})})}
