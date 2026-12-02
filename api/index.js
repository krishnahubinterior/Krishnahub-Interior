import serverless from 'serverless-http';
import { app, connectDatabase } from '../server/index.js';

const handler = serverless(app);

export default async function (req, res) {
  try {
    await connectDatabase();
  } catch (err) {
    res.status(500).json({ error: err.message });
    return;
  }
  return handler(req, res);
}
