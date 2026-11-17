import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
const frontend=process.env.FRONTEND_PATH||'../frontend';const read=p=>fs.readFileSync(p,'utf8');const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const back=read('contracts/submission.schema.json'),front=read(`${frontend}/contracts/submission.schema.json`);const checks=[];
checks.push({name:'shared-contract',ok:hash(back)===hash(front),detail:'Backend and frontend contracts must match'});
const api=read(`${frontend}/src/api.js`);checks.push({name:'frontend-endpoint',ok:api.includes('/api/submissions'),detail:'Frontend must call POST /api/submissions'});
const app=read('src/app.js');checks.push({name:'backend-endpoint',ok:app.includes("app.post('/api/submissions'"),detail:'Backend route must remain available'});
try{execFileSync('npm',['test'],{cwd:frontend,stdio:'inherit'});execFileSync('npm',['run','build'],{cwd:frontend,stdio:'inherit'});checks.push({name:'frontend-tests-build',ok:true,detail:'Frontend tests and build pass'})}catch{checks.push({name:'frontend-tests-build',ok:false,detail:'Frontend tests or build failed'})}
const report={repository:'backend',checkedRepository:frontend,checks,severity:checks.some(x=>!x.ok)?'CRITICAL':'LOW',generatedAt:new Date().toISOString()};fs.writeFileSync('impact-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.severity==='CRITICAL')process.exit(1);
