require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { initDb } = require('./migrate');

const rateLimit = require('express-rate-limit');
const app = express();
// Enable CORS only if CORS_ORIGIN env var is set (more secure than open CORS)
if (process.env.CORS_ORIGIN) {
  app.use(cors({ origin: process.env.CORS_ORIGIN }));
}
app.use(express.json());

// Apply rate limiting to API endpoints
const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 60,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

// Serve static site
app.use('/', express.static(path.join(__dirname, '..')));

// Health endpoint
app.get('/api/health', (req,res)=> res.json({ok:true, uptime: process.uptime()}));

// API routes
app.use('/api', require('./routes/packages'));
app.use('/api', require('./routes/orders'));
app.use('/api', require('./routes/payment'));

const PORT = process.env.PORT || 3000;
initDb().then(()=>{
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(err=>{console.error('DB init failed', err); process.exit(1);});
