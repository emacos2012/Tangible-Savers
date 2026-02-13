async function loadPackages(){
  try{
    const res = await fetch('/data/packages.json');
    const items = await res.json();
    const container = document.getElementById('packages-list');
    container.innerHTML = items.map(p => `
      <article class="card package-card">
        <img src="${p.image}" srcset="${p.image_srcset}" sizes="(max-width:800px) 100vw, 480px" alt="${p.title}">
        <h3>${p.title}</h3>
        <p class="muted">${p.short}</p>
        <p><strong>From $${p.price_usd.toFixed(2)}</strong></p>
        <p class="small-list">${p.features.map(f=>`<span class="chip">${f}</span>`).join(' ')}</p>
        <p><button class="btn primary" onclick="startCheckout('${p.id}')">Book</button></p>
      </article>
    `).join('');
  }catch(err){
    console.error('Failed to load packages', err);
  }
}

async function startCheckout(packageId){
  try{
    const res = await fetch('/api/orders', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({packageId})});
    const data = await res.json();
    if(data.orderId){
      // create a payment session
      const pay = await fetch('/api/create-payment', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({orderId: data.orderId})});
      const p = await pay.json();
      if(p.piWalletUrl) window.open(p.piWalletUrl, '_blank');
      alert('Order created: ' + data.orderId + '. A Pi Wallet link was opened for payment (sandbox).');
    }else{
      alert('Failed to create order');
    }
  }catch(e){
    console.error(e);alert('Checkout failed');
  }
}

if(document.getElementById('packages-list')) loadPackages();