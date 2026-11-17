import fs from 'node:fs';import Ajv from 'ajv';import addFormats from 'ajv-formats';
const ajv=new Ajv({allErrors:true});addFormats(ajv);const schema=JSON.parse(fs.readFileSync('./contracts/submission.schema.json','utf8'));export const validateSubmission=ajv.compile(schema);
