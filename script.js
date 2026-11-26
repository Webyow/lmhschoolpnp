(() => {
 const header=document.querySelector('.header');
 const menu=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.main-nav');
 const overlay=document.getElementById('enquiryOverlay');
 const modal=overlay.querySelector('.enquiry-modal');
 const closeBtn=overlay.querySelector('.modal-close');
 let lastFocus=null;
 function openEnquiry(){
   lastFocus=document.activeElement;
   overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');
   document.body.style.overflow='hidden';
   setTimeout(()=>overlay.querySelector('input')?.focus(),120);
 }
 function closeEnquiry(){
   overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');
   document.body.style.overflow='';
   if(lastFocus?.focus)lastFocus.focus();
 }
 document.querySelectorAll('[data-open-enquiry]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openEnquiry();nav?.classList.remove('open');}));
 closeBtn.addEventListener('click',closeEnquiry);
 overlay.addEventListener('click',e=>{if(e.target===overlay)closeEnquiry();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))closeEnquiry();});
 // Show once on the first visit in a browser tab. Visitors can always reopen it from the header.
 try{if(!sessionStorage.getItem('lmh-enquiry-seen')){setTimeout(()=>{openEnquiry();sessionStorage.setItem('lmh-enquiry-seen','1');},1100);}}catch(e){setTimeout(openEnquiry,1100);}
 // Mobile navigation and expandable dropdown groups.
 menu?.addEventListener('click',()=>{
   const opened=nav.classList.toggle('open');
   menu.setAttribute('aria-expanded',String(opened));
   menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation');
 });
 document.querySelectorAll('.nav-trigger').forEach(btn=>btn.addEventListener('click',()=>{
   const group=btn.closest('.nav-group');const opened=group.classList.toggle('open');
   btn.setAttribute('aria-expanded',String(opened));
 }));
 document.querySelectorAll('.main-nav>a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
 window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',window.scrollY>25),{passive:true});
 // Homepage hero carousel.
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.hero-dots button')];
 if(slides.length){
   let index=0,paused=false,timer=null;
   const count=document.querySelector('.hero-count');
   function show(i){index=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===index));dots.forEach((d,n)=>d.classList.toggle('selected',n===index));if(count)count.innerHTML=`0${index+1} <span>/ 0${slides.length}</span>`;}
   function run(){clearInterval(timer);if(!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(index+1),6500);}
   document.querySelector('.hero-prev')?.addEventListener('click',()=>{show(index-1);run();});
   document.querySelector('.hero-next')?.addEventListener('click',()=>{show(index+1);run();});
   dots.forEach((d,n)=>d.addEventListener('click',()=>{show(n);run();}));
   document.querySelector('.hero-pause')?.addEventListener('click',e=>{paused=!paused;e.currentTarget.textContent=paused?'▶':'Ⅱ';e.currentTarget.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');run();});
   const hero=document.querySelector('.hero');hero.addEventListener('mouseenter',()=>clearInterval(timer));hero.addEventListener('mouseleave',run);hero.addEventListener('focusin',()=>clearInterval(timer));hero.addEventListener('focusout',run);show(0);run();
 }
 // Reusable accessible photo lightbox for gallery pages.
 let lightbox=document.querySelector('.lightbox');
 if(!lightbox){
   lightbox=document.createElement('div');lightbox.className='lightbox';lightbox.innerHTML='<button type="button" aria-label="Close image">×</button><img alt="">';document.body.appendChild(lightbox);
 }
 const lbImg=lightbox.querySelector('img');
 function closeLb(){lightbox.classList.remove('open');lbImg.src='';document.body.style.overflow='';}
 document.querySelectorAll('[data-full]').forEach(tile=>tile.addEventListener('click',()=>{
   lbImg.src=tile.dataset.full;lbImg.alt=tile.querySelector('img')?.alt||'School photograph';lightbox.classList.add('open');document.body.style.overflow='hidden';
 }));
 lightbox.querySelector('button').addEventListener('click',closeLb);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLb();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLb();});
 // Enquiry form creates a prefilled email. No server storage is claimed.
 document.getElementById('admissionForm')?.addEventListener('submit',e=>{
   e.preventDefault();const d=new FormData(e.currentTarget);
   const subject=encodeURIComponent('Admission enquiry — Lions Montessori');
   const body=encodeURIComponent(`Parent / Guardian: ${d.get('parent')}\nStudent: ${d.get('student')}\nApplying for: ${d.get('class')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\n\nMessage:\n${d.get('message')}`);
   window.location.href=`mailto:lmhschool1988@gmail.com?subject=${subject}&body=${body}`;
 });
 document.getElementById('year')?.replaceChildren(String(new Date().getFullYear()));
})();