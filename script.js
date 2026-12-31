(function () {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) {
    document.querySelectorAll('#project-grid,#video-grid,#slice-grid,#post-grid').forEach(el => el.textContent = 'Content is temporarily unavailable.');
    return;
  }
  const $ = selector => document.querySelector(selector);
  const E = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  };
  const link = (url, label, className) => {
    const el = E('a', className, label);
    el.href = url;
    if (/^https?:/.test(url)) el.target = '_blank';
    el.rel = 'noopener noreferrer';
    return el;
  };
  const append = (parent, ...nodes) => { nodes.forEach(node => parent.append(node)); return parent; };

  $('#total-projects').textContent=data.projects.length+' projects';
  $('#total-videos').textContent=data.videos.length+' videos';
  // Keep the directory order and the shared catalog intact.
  const priority = ['lead-recovery-booking','p1','crm-quality','zoho-lead-intake','rlm','erp-quoting','voice-gateway','p03-order-to-cash','p2','p3'];
  const rank = id => priority.includes(id) ? priority.indexOf(id) : priority.length;
  const projects = [...data.projects].sort((a,b) => rank(a.id) - rank(b.id));
  projects.forEach((p, index) => {
    const isProduct = p.kind === 'product';
    const card = E('article','project ' + p.accent + (isProduct ? ' featured-product' : ''));
    const header = E('div','project-header');
    append(header,E('span','project-num',String(index+1).padStart(2,'0')),E('span','',p.category));
    if (isProduct) header.append(E('span','product-status','PRODUCT IN DEVELOPMENT · SYNTHETIC DEMO'));
    card.dataset.group=p.group;
    const heading = E('h3','',p.title);
    const status = E('span','case-status',p.status);
    const description = E('p','',p.description);
    const list = E('ul');
    p.built.forEach(point => list.append(E('li','',point)));
    const tags = E('div','chips');
    p.tools.slice(0,6).forEach(name => tags.append(E('span','chip',name)));
    if (p.tools.length>6) tags.append(link(p.repo+'#implementation','+'+(p.tools.length-6)+' tools','chip'));
    if(!isProduct) header.append(status);
    const actions = E('div','project-actions');
    if (p.preview) actions.append(link(p.preview,'Explore interactive preview ↗','preview-link'));
    append(actions,link(p.repo,'Case study →'),link(p.evidence,'Evidence ↗'));
    if (p.video) actions.append(link(p.video,'Watch demo ↗'));
    if (isProduct) {
      const summary = E('div','featured-copy');
      const details = E('div','featured-details');
      append(summary,header,heading,description);
      append(details,list,tags);
      append(card,summary,details,actions);
    } else {
      append(card,header,heading,description,list,tags,actions);
    }
    $('#project-grid').append(card);
  });

  data.videos.forEach(v => {
    const card = E('article','video-card');
    card.dataset.group=v.group;
    const mediaLink = link(v.video,'','video-media');
    mediaLink.setAttribute('aria-label','Watch or download ' + v.title);
    const img = E('img');
    if (v.thumb) img.src = v.thumb;
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); };
    append(mediaLink,img,E('span','play','▶'));
    const body = E('div','video-body');
    const top = E('div','video-top');
    append(top,E('span','',v.type),E('span','',v.related));
    append(body,top,E('h3','',v.title),E('p','',v.description),link(v.video,'Watch on YouTube ↗','watch'));
    append(card,mediaLink,body);
    $('#video-grid').append(card);
  });
  data.slices.forEach(s => {
    const card = E('article','slice');
    const foot = E('footer');
    append(foot,E('span','',s.tool),link(s.url,'Inspect source ↗'));
    append(card,E('span','type',s.category),E('h3','',s.title),E('p','',s.description),foot);
    $('#slice-grid').append(card);
  });
  data.posts.forEach(p => {
    const card = E('article','post-card');
    const foot = E('footer');
    append(foot,E('span','',p.related),link(p.url,'Read on LinkedIn ↗'));
    append(card,E('span','type',p.type),E('h3','',p.title),E('p','',p.description),foot);
    $('#post-grid').append(card);
  });
  const tool = $('#tool-filter');
  const standard = s => s.replace(/ Sandbox$| \(delivery test\)$/,'').replace(/^REST APIs$/,'REST API').replace(/^OpenAI API$/,'OpenAI');
  const options = [...new Set(data.projects.flatMap(p=>p.tools.map(standard)))].sort((a,b)=>a.localeCompare(b));
  options.forEach(t=>tool.add(new Option(t,t)));
  function filter(prefix,items,grid) {
    const menu=$('#'+prefix+'-filter'), count=$('#'+prefix+'-count');
    const cards=[...$(grid).children];
    const project=prefix==='work';
    const more=$('#'+prefix+'-more');
    let expanded=false;
    const update=()=>{
      const limit=project?7:6;
      const filtered=menu.value!=='all'||(project&&tool.value!=='all');
      more.hidden=filtered||items.length<=limit;
      more.textContent=expanded?'Show fewer':'Show all '+items.length+(project?' projects':' videos');
      more.setAttribute('aria-expanded',String(expanded));
      let shown=0;
      cards.forEach((card,i)=>{
        const match=(menu.value==='all'||items[i].group===menu.value) &&
          (!project||tool.value==='all'||items[i].tools.map(standard).includes(tool.value));
        card.hidden=!match||(!filtered&&!expanded&&shown>=limit);
        if(!card.hidden) shown++;
      });
      count.textContent=shown ? shown+' of '+cards.length : 'No matches. Reset to see all projects.';
    };
    menu.closest('.filters').hidden=false;
    more.onclick=()=>{
      expanded=!expanded;update();
      if(expanded) cards[project?7:6].querySelector('a')?.focus();
      else menu.focus();
    };
    menu.addEventListener('change',update);
    if(project)tool.addEventListener('change',update);
    $('#'+prefix+'-reset').onclick=()=>{expanded=false;menu.value='all';if(project)tool.value='all';update();};
    update();
  }
  filter('work',projects,'#project-grid');
  filter('watch',data.videos,'#video-grid');
  const toggle = $('[data-menu]');
  const nav = $('[data-nav]');
  const close = () => { toggle?.setAttribute('aria-expanded','false');nav?.classList.remove('open'); };
  toggle?.addEventListener('click',()=>{
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded',String(open));
    nav?.classList.toggle('open',open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click',close));
  document.addEventListener('keydown',event => { if (event.key === 'Escape') close(); });
  $('#year').textContent = new Date().getFullYear();
})();
