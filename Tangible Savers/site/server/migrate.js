const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const DB_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data', 'app.db');

function ensureDataDir(){
  const dir = path.dirname(DB_FILE);
  if(!fs.existsSync(dir)) fs.mkdirSync(dir, {recursive:true});
}

function initDb(){
  ensureDataDir();
  const db = new Database(DB_FILE);
  // create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS packages (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      short TEXT,
      price_usd REAL,
      price_pi REAL,
      image TEXT,
      image_srcset TEXT,
      features TEXT,
      slug TEXT
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      package_id TEXT,
      amount_usd REAL,
      amount_pi REAL,
      status TEXT,
      payment_id TEXT,
      tx_hash TEXT,
      customer TEXT,
      created_at INTEGER
    );
  `);

  // seed packages from data file if packages table empty
  const row = db.prepare('SELECT count(1) as c FROM packages').get();
  if(row.c === 0){
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data','packages.json'), 'utf8'));
    const insert = db.prepare('INSERT INTO packages (id,title,short,price_usd,price_pi,image,image_srcset,features,slug) VALUES (@id,@title,@short,@price_usd,@price_pi,@image,@image_srcset,@features,@slug)');
    const insertMany = db.transaction((items)=>{
      for(const p of items){
        insert.run({...p, features: JSON.stringify(p.features)});
      }
    });
    insertMany(data);
    console.log('Seeded packages');
  }
  db.close();
  return Promise.resolve();
}

if(require.main === module){
  initDb().then(()=>console.log('DB initialized')).catch(e=>console.error(e));
}

module.exports = { initDb, DB_FILE };