import serverless from 'serverless-http';
import { app, connectDatabase } from '../../server/index.js';

const expressHandler = serverless(app, { basePath: '/.netlify/functions/api' });

export async function handler(event, context) {
  await connectDatabase();
  return expressHandler(event, context);
}
