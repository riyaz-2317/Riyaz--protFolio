// ====================================================
// PORTFOLIO SCRIPT - COMPLETE FIXED SOLUTION
// ====================================================

(function(){
  const manifestPath = 'projects.json'

  // ====================================================
  // EMAILJS CONFIGURATION - PASTE YOUR KEYS HERE
  // ====================================================
  
  // Go to https://www.emailjs.com/
  // 1. Sign up free
  // 2. Go to Account → Copy your Public Key and paste below:
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE'
  
  // 3. Create Gmail Service → Copy Service ID and paste below:
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID_HERE'
  
  // 4. Create Email Template → Copy Template ID and paste below:
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID_HERE'

  // ====================================================
  // UTILITY FUNCTIONS
  // ====================================================
  
  function qs(sel, ctx=document){ return ctx.querySelector(sel) }
  function qsa(sel, ctx=document){ return Array.from(ctx.querySelectorAll(sel)) }

  async function loadManifest(){
    try {
      const res = await fetch(manifestPath)
      if(!res.ok) throw new Error('Cannot load projects.json')
      return res.json()
    } catch(err) {
      console.error('Error loading projects:', err)
      return []
    }
  }

  function createProjectCard(p){
    const card = document.createElement('article'); card.className='project fade-up'
    const media = document.createElement('div'); media.className='media'
    const img = document.createElement('img'); img.alt = p.title
    img.src = encodeURI(p.images[0])
    media.appendChild(img)

    // gallery controls
    const controls = document.createElement('div'); controls.className='gallery-controls'
    const prev = document.createElement('button'); prev.textContent='‹'; const next = document.createElement('button'); next.textContent='›'
    controls.appendChild(prev); controls.appendChild(next)
    media.appendChild(controls)

    // dots
    const dots = document.createElement('div'); dots.className='dots'
    p.images.forEach((_,i)=>{ const b=document.createElement('button'); if(i===0) b.classList.add('active'); dots.appendChild(b) })
    media.appendChild(dots)

    // image slider state
    let idx = 0
    function show(i){ idx = (i + p.images.length) % p.images.length; img.src = encodeURI(p.images[idx]); // update dots
      qsa('.dots button', media).forEach((b,bi)=> b.classList.toggle('active', bi===idx))
    }
    prev.addEventListener('click', (e)=>{ e.stopPropagation(); show(idx-1) })
    next.addEventListener('click', (e)=>{ e.stopPropagation(); show(idx+1) })
    dots.addEventListener('click', (e)=>{ const b = e.target; if(b.tagName==='BUTTON'){ const i = Array.from(dots.children).indexOf(b); show(i) } })

    // hover tilt
    media.addEventListener('pointermove', (e)=>{ const r=media.getBoundingClientRect(); const px=(e.clientX-r.left)/r.width-0.5; const py=(e.clientY-r.top)/r.height-0.5; media.style.transform = `perspective(800px) rotateX(${ -py*6 }deg) rotateY(${ px*6 }deg)` })
    media.addEventListener('pointerleave', ()=>{ media.style.transform='' })

    card.appendChild(media)

    const info = document.createElement('div'); info.className='info'
    const title = document.createElement('div'); title.className='title'; title.textContent = p.title
    const desc = document.createElement('div'); desc.className='desc'; desc.textContent = p.description
    info.appendChild(title); info.appendChild(desc)

    const badges = document.createElement('div'); badges.className='badges'
    p.tech.forEach(t=>{ const s=document.createElement('span'); s.className='badge'; s.textContent=t; badges.appendChild(s) })
    info.appendChild(badges)

    const actions = document.createElement('div'); actions.className='actions'
    const live = document.createElement('a'); live.className='btn primary'; live.textContent='Live Demo'; live.href = p.demo || '#';
    const repo = document.createElement('a'); repo.className='btn outline'; repo.textContent='GitHub'; repo.href = p.repo || '#';
    actions.appendChild(live); actions.appendChild(repo)
    info.appendChild(actions)

    card.appendChild(info)

    // expand/collapse on click
    card.addEventListener('click', ()=>{ card.classList.toggle('expanded'); if(card.classList.contains('expanded')) card.style.boxShadow='0 20px 80px rgba(0,216,255,0.06)'; else card.style.boxShadow='' })

    return card
  }

  function renderProjects(projects){
    const grid = qs('#projectsGrid')
    projects.forEach(p=>{ const card = createProjectCard(p); grid.appendChild(card) })
  }

  function initTyping(){
    const el = qs('#typing'); if(!el) return
    const lines = ['Futuristic interfaces • AI-assisted workflows','High-performance, accessible & beautiful','Creative UI & delightful interactions']
    let li=0, ci=0
    const speed=36
    function step(){ const line = lines[li]; el.textContent = line.slice(0,ci); ci++; if(ci>line.length){ li=(li+1)%lines.length; ci=0; setTimeout(step,900) } else setTimeout(step,speed) }
    step()
  }

  function startParticles(){ const c = qs('#particles'); if(!c) return; const ctx=c.getContext('2d'); function resize(){ c.width=innerWidth; c.height=innerHeight } resize(); addEventListener('resize', resize); const pts=[]; for(let i=0;i<90;i++) pts.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.6+0.4,vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5,h:180+Math.random()*80}); function loop(){ ctx.clearRect(0,0,c.width,c.height); for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<0) p.x=c.width; if(p.x>c.width) p.x=0; if(p.y<0) p.y=c.height; if(p.y>c.height) p.y=0; const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*8); g.addColorStop(0,`rgba(0,240,255,0.12)`); g.addColorStop(1,'transparent'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill() } requestAnimationFrame(loop) } loop() }

  function cursorFollow(){ const cur = qs('#cursor'); if(!cur) return; let mx=0,my=0,x=0,y=0; addEventListener('pointermove', e=>{ mx=e.clientX; my=e.clientY }); function lerp(a,b,t){return a+(b-a)*t} function anim(){ x=lerp(x,mx,0.12); y=lerp(y,my,0.12); cur.style.left = x+'px'; cur.style.top = y+'px'; requestAnimationFrame(anim) } anim() }

  function revealOnScroll(){ const obs = new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('in') }) }, {threshold:0.15}); qsa('.fade-up').forEach(el=>obs.observe(el)) }

  function loadSkills(){
    const skills = [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Data Science Basics',
      'Data Structures Basics',
      'Java Basics',
      'Flutter',
      'Dart',
      'Firebase',
      'GitHub',
      'AI Tools'
    ]
    
    const grid = qs('#skillsGrid')
    if(!grid) {
      console.warn('Skills grid not found')
      return
    }
    
    skills.forEach((skill, index)=>{
      const skillEl = document.createElement('div')
      skillEl.className = 'skill fade-up'
      
      const progressWidth = 60 + Math.floor(Math.random() * 35)
      
      skillEl.innerHTML = `
        <div class="name">${skill}</div>
        <div class="progress">
          <i style="--width: ${progressWidth}%; width: ${progressWidth}%"></i>
        </div>
      `
      
      // Stagger animation
      setTimeout(()=>{
        skillEl.classList.add('in')
      }, index * 50)
      
      grid.appendChild(skillEl)
    })
  }

  function counters(){ qsa('.stat .num[data-target]').forEach(el=>{ const target=+el.dataset.target; let v=0; const step=Math.max(1,Math.floor(target/40)); const id=setInterval(()=>{ v+=step; if(v>=target){ el.textContent=target; clearInterval(id) } else el.textContent=v },30) }) }

  function setupNav(){ const b=qs('#burger'); const nav=qs('#mainNav'); if(!b) return; b.addEventListener('click', ()=>{ nav.classList.toggle('open') }) }

  function backToTop(){ const btn=qs('#backToTop'); addEventListener('scroll', ()=>{ btn.style.display = (scrollY>400)?'block':'none' }); btn.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'})) }

  // ====================================================
  // CONTACT FORM - EMAILJS SETUP
  // ====================================================
  
  function setupContactForm(){
    const form = qs('#contactForm')
    if(!form) return

    form.addEventListener('submit', async (e)=>{
      e.preventDefault()

      // Check if EmailJS is loaded
      if(typeof emailjs === 'undefined'){
        showError('EmailJS service not loaded. Please refresh the page.')
        console.error('EmailJS not loaded')
        return
      }

      // Check if keys are configured
      if(EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE' || 
         EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID_HERE' || 
         EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID_HERE'){
        showError('⚠️ EmailJS keys not configured. Follow EMAIL_SETUP.md for instructions.')
        console.error('EmailJS keys not configured')
        return
      }

      // Get form data
      const name = qs('#user_name').value.trim()
      const email = qs('#user_email').value.trim()
      const message = qs('#message').value.trim()

      if(!name || !email || !message){
        showError('Please fill all fields')
        return
      }

      // Show loading state
      showLoading(true)
      hideMessages()

      try {
        // Send email via EmailJS
        const response = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: name,
            from_email: email,
            message: message,
            to_email: 'shaikriyaz2005@gmail.com'
          },
          EMAILJS_PUBLIC_KEY
        )

        if(response.status === 200){
          showSuccess()
          form.reset()
          console.log('✓ Email sent successfully!')
        } else {
          showError('Failed to send email. Please try again.')
        }
      } catch(error){
        console.error('Email error:', error)
        showError('Failed to send email: ' + (error.text || error.message))
      } finally {
        showLoading(false)
      }
    })
  }

  function showLoading(show){
    const btn = qs('.submit-btn')
    const btnText = qs('.btn-text')
    const btnLoader = qs('.btn-loader')
    
    if(!btn || !btnText || !btnLoader) return
    
    if(show){
      btn.disabled = true
      btnText.style.display = 'none'
      btnLoader.style.display = 'inline-flex'
    } else {
      btn.disabled = false
      btnText.style.display = 'inline'
      btnLoader.style.display = 'none'
    }
  }

  function showSuccess(){
    const msg = qs('#successMessage')
    if(msg){
      msg.style.display = 'flex'
      setTimeout(()=>{
        msg.style.opacity = '0'
        msg.style.transition = 'opacity 0.3s'
        setTimeout(()=>{
          msg.style.display = 'none'
          msg.style.opacity = '1'
        }, 300)
      }, 3000)
    }
  }

  function showError(text){
    const msg = qs('#errorMessage')
    const errorText = qs('#errorText')
    if(msg && errorText){
      errorText.textContent = text
      msg.style.display = 'flex'
      setTimeout(()=>{
        msg.style.opacity = '0'
        msg.style.transition = 'opacity 0.3s'
        setTimeout(()=>{
          msg.style.display = 'none'
          msg.style.opacity = '1'
        }, 300)
      }, 4000)
    }
  }

  function hideMessages(){
    const success = qs('#successMessage')
    const error = qs('#errorMessage')
    if(success) success.style.display = 'none'
    if(error) error.style.display = 'none'
  }

  // ====================================================
  // INITIALIZATION
  // ====================================================
  
  async function init(){
    try {
      // Initialize EmailJS
      if(typeof emailjs !== 'undefined'){
        emailjs.init(EMAILJS_PUBLIC_KEY)
        console.log('✓ EmailJS initialized')
      } else {
        console.warn('⚠ EmailJS library not loaded - email will not work')
      }

      // Load and render projects
      const projects = await loadManifest()
      renderProjects(projects)

      // Initialize animations
      initTyping()
      startParticles()
      cursorFollow()
      revealOnScroll()

      // Load skills
      loadSkills()

      // Initialize interactions
      counters()
      setupNav()
      backToTop()
      setupContactForm()

      // Hide loader and show site
      const loader = qs('#loader')
      const site = qs('#site')
      if(loader) loader.style.display = 'none'
      if(site) site.classList.remove('hidden')

      // Set year in footer
      const yearEl = qs('#year')
      if(yearEl) yearEl.textContent = new Date().getFullYear()

      console.log('✓ Portfolio initialized successfully!')

    } catch(err){
      console.error('❌ Initialization error:', err)
      alert('Failed to initialize portfolio: ' + err.message)
    }
  }

  // Initialize when DOM is ready
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})();
