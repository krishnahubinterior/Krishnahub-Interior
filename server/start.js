import { app, connectDatabase } from './index.js';

const port = Number(process.env.PORT || 3001);

try {
  await connectDatabase();
  app.listen(port, '0.0.0.0', () => console.log(`Krishnahub API listening on port ${port}`));
} catch (error) {
  console.error('API startup failed:', error.message);
  process.exitCode = 1;
}
