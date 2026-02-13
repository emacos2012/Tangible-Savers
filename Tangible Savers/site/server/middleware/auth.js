module.exports.adminAuth = function(req, res, next){
  const authHeader = req.get('authorization');
  if(!authHeader || !authHeader.startsWith('Basic ')){
    res.set('WWW-Authenticate','Basic realm="Admin Area"');
    return res.status(401).json({error:'Unauthorized'});
  }
  const b64 = authHeader.split(' ')[1] || '';
  const decoded = Buffer.from(b64, 'base64').toString();
  const [user, pass] = decoded.split(':');
  if(user !== process.env.ADMIN_USER || pass !== process.env.ADMIN_PASS){
    return res.status(403).json({error:'Forbidden'});
  }
  next();
};