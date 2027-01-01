import 'dotenv/config';
import { connectDB } from './config/db.js';
import { validateRequiredEnv } from './config/env.js';
import { createApp } from './app.js';

validateRequiredEnv();
await connectDB();

const app = createApp();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`V.A.N API running on port ${PORT}`));
