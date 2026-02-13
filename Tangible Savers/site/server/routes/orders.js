const express = require('express');
const router = express.Router();
const Database = require('better-sqlite3');
const { DB_FILE } = require('../migrate');
const { v4: uuidv4 } = require('uuid');
const { body, validationResult } = require('express-validator');
const { adminAuth } = require('../middleware/auth');

const db = new Database(DB_FILE);

router.post('/orders',
  [
    body('packageId').notEmpty().withMessage('packageId required'),
    body('customer').optional().isObject(),
    body('customer.name').optional().isString().isLength({min:2}).withMessage('name too short'),
    body('customer.email').optional().isEmail().withMessage('invalid email')
  ],
  (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});

    const { packageId, customer } = req.body;
    const pkg = db.prepare('SELECT * FROM packages WHERE id = ?').get(packageId);
    if(!pkg) return res.status(404).json({error:'package not found'});
    const id = uuidv4();
    const created = Date.now();
    const amount_usd = pkg.price_usd;
    const customerJson = customer ? JSON.stringify(customer) : null;
    const stmt = db.prepare('INSERT INTO orders (id,package_id,amount_usd,amount_pi,status,customer,created_at) VALUES (?,?,?,?,?,?,?)');
    stmt.run(id, packageId, amount_usd, null, 'pending', customerJson, created);
    res.json({orderId: id, status: 'pending'});
  }
);

router.get('/orders/:id', (req,res)=>{
  const id = req.params.id;
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  if(!row) return res.status(404).json({error:'order not found'});
  res.json(row);
});

// Admin route to view orders (protected by basic auth using ADMIN_USER/ADMIN_PASS)
router.get('/admin/orders', adminAuth, (req,res)=>{
  const rows = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  res.json(rows);
});

module.exports = router;