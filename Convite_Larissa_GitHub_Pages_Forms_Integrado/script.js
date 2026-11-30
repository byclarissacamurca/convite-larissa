(()=>{
  'use strict';
  const cfg=window.CONVITE_CONFIG||{};
  const target=new Date(cfg.evento||'2027-01-23T22:00:00-03:00').getTime();
  function updateCountdown(){
    let remaining=Math.max(0,Math.floor((target-Date.now())/1000));
    const values={days:Math.floor(remaining/86400),hours:Math.floor(remaining%86400/3600),minutes:Math.floor(remaining%3600/60),seconds:remaining%60};
    for(const [key,val] of Object.entries(values)){const el=document.querySelector('[data-count="'+key+'"]');if(el)el.textContent=String(val).padStart(2,'0');}
  }
  updateCountdown();setInterval(updateCountdown,1000);
  const trigger=document.querySelector('[data-rsvp]');
  const modal=document.getElementById('rsvp-dialog');
  if(!trigger||!modal)return;
  let url=null;try{const parsed=new URL((cfg.rsvpUrl||'').trim());if(parsed.protocol==='https:'&&((parsed.hostname==='docs.google.com'&&parsed.pathname.startsWith('/forms/'))||parsed.hostname==='forms.gle'))url=parsed;}catch(_){}
  const frame=modal.querySelector('iframe'),message=modal.querySelector('.dialog-message'),external=modal.querySelector('.external-form');
  if(url){trigger.href=url.href;external.href=url.href;external.hidden=false;}
  trigger.addEventListener('click',e=>{
    // Short Forms links open natively in a separate tab. Full responder URLs can be embedded.
    if(!url || url.hostname!=='docs.google.com' || typeof modal.showModal!=='function')return;
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const embed=new URL(url.href);embed.searchParams.set('embedded','true');
    if(frame.getAttribute('src')!==embed.href)frame.src=embed.href;
    frame.hidden=false;message.hidden=true;modal.showModal();
    document.body.classList.add('rsvp-open');
  });
  modal.querySelector('.close').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal){const rect=modal.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();}});
  modal.addEventListener('close',()=>{document.body.classList.remove('rsvp-open');trigger.focus({preventScroll:true});});
})();
