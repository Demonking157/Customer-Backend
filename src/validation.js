import fs from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const schema = JSON.parse(
  fs.readFileSync('./contracts/submission.schema.json', 'utf8')
);

const ajv = new Ajv2020({
  allErrors: true
});

addFormats(ajv);

export const validateSubmission = ajv.compile(schema);