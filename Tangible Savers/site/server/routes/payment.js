const express = require('express');
const router = express.Router();
const Database = require('better-sqlite3');
const { DB_FILE } = require('../migrate');
const db = new Database(DB_FILE);
const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');

// Create a payment session (placeholder)
router.post('/create-payment', (req,res)=>{
  const { orderId } = req.body;
  if(!orderId) return res.status(400).json({error:'orderId required'});
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if(!order) return res.status(404).json({error:'order not found'});

  // Here you'd call Pi Platform to create a payment request, but for now return a mock link
  const paymentId = uuidv4();
  const walletUrl = `https://wallet.pi.example/pay?paymentId=${paymentId}`;
  // store payment_id map
  db.prepare('UPDATE orders SET payment_id = ? WHERE id = ?').run(paymentId, orderId);

  res.json({paymentId, piWalletUrl: walletUrl, expiresAt: Date.now() + (15*60*1000)});
});

// webhook to be called by Pi network or your payment relay
router.post('/pi-webhook', (req,res)=>{
  // if a PI_WEBHOOK_SECRET is configured, verify HMAC-SHA256 signature in header 'x-pi-signature'
  try{
    const signature = req.get('x-pi-signature');
    if(process.env.PI_WEBHOOK_SECRET){
      if(!signature) return res.status(400).json({error:'signature required'});
      const expected = crypto.createHmac('sha256', process.env.PI_WEBHOOK_SECRET).update(JSON.stringify(req.body)).digest('hex');
      const sigBuf = Buffer.from(signature);
      const expBuf = Buffer.from(expected);
      if(sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)){
        return res.status(403).json({error:'invalid signature'});
      }
    }
  }catch(e){
    return res.status(400).json({error:'signature verification failed'});
  }

  const { paymentId, txHash, status } = req.body;
  if(!paymentId) return res.status(400).json({error:'paymentId required'});
  // find order
  const order = db.prepare('SELECT * FROM orders WHERE payment_id = ?').get(paymentId);
  if(!order) return res.status(404).json({error:'order not found'});
  // update order
  db.prepare('UPDATE orders SET status = ?, tx_hash = ? WHERE id = ?').run(status || 'paid', txHash || null, order.id);
  res.json({ok:true});
});

module.exports = router;