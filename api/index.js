import serverless from 'serverless-http';
import { app, connectDatabase } from '../server/index.js';

await connectDatabase();

export default serverless(app);
