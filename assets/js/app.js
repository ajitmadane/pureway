(function(){
  const cards=[...document.querySelectorAll('.card')];
  const boxes=[...document.querySelectorAll('.pick input')];
  const count=document.getElementById('count');
  const qj=document.getElementById('quote-jump');
  const qjCount=document.getElementById('qj-count');
  const quoteSec=document.getElementById('quote');
  const ds=document.body.dataset;
  const addLabel=ds.addLabel||'Add to quote';
  const addedLabel=ds.addedLabel||'Added ✓';
  const toastAdded=ds.toastAdded||'added to your quote';
  const toastSel=ds.toastSel||'selected';
  const bySlug=s=>boxes.find(b=>b.dataset.slug===s);
  let quoteVisible=false;

  function updateJump(c){
    if(!qj)return;
    if(qjCount)qjCount.textContent=c;
    qj.hidden=c===0||quoteVisible;
  }

  function sync(){
    let c=0;
    cards.forEach(card=>{
      const b=bySlug(card.dataset.slug), on=b&&b.checked;
      card.classList.toggle('sel',on);
      card.querySelector('.add').textContent=on?addedLabel:addLabel;
      if(on)c++;
    });
    count.textContent=c;
    updateJump(c);
  }

  cards.forEach(card=>card.querySelector('.add').addEventListener('click',()=>{
    const b=bySlug(card.dataset.slug);
    if(!b)return;
    b.checked=!b.checked;
    sync();
    if(b.checked) toast(card.dataset.name+' '+toastAdded);
  }));

  boxes.forEach(b=>b.addEventListener('change',sync));

  if(qj&&quoteSec&&'IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      quoteVisible=entries[0].isIntersecting;
      updateJump(Number(count.textContent)||0);
    },{threshold:0.15}).observe(quoteSec);
  }

  document.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
    document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));
    ch.classList.add('on');
    cards.forEach(c=>c.hidden=!(ch.dataset.cat==='all'||c.dataset.cat===ch.dataset.cat));
  }));

  document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{
    document.getElementById('nav').classList.remove('open');
    const b=document.querySelector('.burger');
    if(b)b.setAttribute('aria-expanded','false');
  }));

  let t;
  function toast(m){
    let e=document.getElementById('toast');
    if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.appendChild(e)}
    e.textContent=m+' ('+count.textContent+' '+toastSel+')';
    e.classList.add('show');
    clearTimeout(t);
    t=setTimeout(()=>e.classList.remove('show'),1800);
  }

  sync();
})();
