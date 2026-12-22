(function () {
  'use strict';
  const STORAGE = 'limitless.codeforces.virtual-contests.v1';
  const $ = id => document.getElementById(id);
  const state = { bands: [], bandId: null, openId: null, saved: {}, timer: null };
  const contestStore = window.LimitlessStorageHealth.createJsonStore({
    owner: 'Codeforces Virtual Contests',
    key: STORAGE,
    fallback: () => ({}),
  });
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function readSaved() { state.saved = contestStore.load(); }
  function persist() { return contestStore.save(state.saved); }
  const key=p=>p.contestId+p.index, letter=i=>String.fromCharCode(65+i);
  const currentBand=()=>state.bands.find(b=>b.id===state.bandId)||state.bands[0];
  function findContest(id) { for(const band of state.bands){const contest=band.contests.find(c=>c.id===id);if(contest)return{band,contest};}return null; }
  function formatClock(ms) { const t=Math.max(0,Math.floor(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return(h?h+':'+String(m).padStart(2,'0'):String(m))+':'+String(s).padStart(2,'0'); }
  function minutesFor(contest,band) { return Number(contest?.durationMinutes || band?.durationMinutes) || 0; }
  function settle(id,band) { const rec=state.saved[id], duration=(rec?.durationSeconds || findContest(id)?.contest?.durationSeconds || minutesFor(findContest(id)?.contest,band)*60)*1000;if(rec&&rec.startedAt&&!rec.finishedAt&&duration&&Date.now()>=rec.startedAt+duration){rec.finishedAt=rec.startedAt+duration;persist();}return state.saved[id]||null; }
  const phaseOf=rec=>!rec||!rec.startedAt?'new':rec.finishedAt?'done':'live';
  const solvedCount=rec=>Object.keys((rec&&rec.solved)||{}).length;
  const penalty=rec=>Object.values((rec&&rec.solved)||{}).reduce((a,b)=>a+b,0);
  function renderBandSelect(){ $('cf-vc-band').innerHTML=state.bands.map(b=>'<option value="'+esc(b.id)+'">'+esc(b.label)+'</option>').join('');$('cf-vc-band').value=state.bandId; }
  function renderList(){
    if (contestStore.isReadBlocked()) {
      $('cf-vc-list').innerHTML='<p class="cf-empty">Saved virtual-contest progress could not be read safely. Retry the storage read before starting or changing a contest.</p>';
      $('cf-vc-status').textContent='Contest actions are paused until the saved record can be read.';
      return;
    }
    const band=currentBand();
    $('cf-vc-list').innerHTML=band.contests.map(contest=>{
      const rec=settle(contest.id,band),phase=phaseOf(rec),solved=solvedCount(rec);
      const chip=phase==='new'?'Not started':(phase==='live'?'In progress':'Finished')+' · '+solved+'/'+contest.problems.length+' solved';
      return '<article class="cf-problem-card cf-vc-card"><div><strong class="cf-vc-title">'+esc(contest.title)+'</strong><div class="cf-problem-meta"><span class="cf-chip rating">'+(minutesFor(contest,band) ? minutesFor(contest,band)+' min' : 'Official duration')+'</span><span class="cf-chip">'+(contest.problems.length ? contest.problems.length+' problems' : 'Load round')+'</span><span class="cf-chip '+(phase==='done'?'solved':'')+'">'+chip+'</span></div></div><button class="action-button" type="button" data-open="'+esc(contest.id)+'">'+(phase==='new'?'Open':phase==='live'?'Resume':'Review')+'</button></article>';
    }).join('');
    $('cf-vc-status').textContent=band.label+' · '+band.contests.length+' official rounds. Duration and problems load when you open a round.';
  }
  function problemRow(problem,index,rec,phase){
    const k=key(problem),solvedAt=rec&&rec.solved?rec.solved[k]:undefined,started=phase!=='new';
    const isGym=Number(problem.contestId)>=100000;
    const url='https://codeforces.com/'+(isGym?'gym/'+problem.contestId+'/problem/':'problemset/problem/'+problem.contestId+'/')+encodeURIComponent(problem.index);
    const title=started?'<a class="cf-problem-title" href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(problem.name)+' ↗</a>':'<span class="cf-problem-title">Locked until you start the contest</span>';
    const chips=(phase==='done'?'<span class="cf-chip rating">'+problem.rating+'</span><span class="cf-chip">'+esc(problem.topic)+'</span>':'')+(solvedAt!=null?'<span class="cf-chip solved">Solved at '+solvedAt+' min</span>':'');
    const workspace=started?'<a class="cf-practice-open" href="./workspace.html?problem='+encodeURIComponent(String(problem.contestId)+String(problem.index))+'" target="_blank" rel="noopener">Coding workspace ↗</a>':'';
    const action=phase==='live'?'<button class="cf-save-problem" type="button" data-solve="'+esc(k)+'" aria-pressed="'+(solvedAt!=null)+'">'+(solvedAt!=null?'✓ Solved · Undo':'Mark solved')+'</button>':'';
    return '<article class="cf-problem-card"><div><span class="cf-vc-letter">'+letter(index)+'</span> '+title+(chips?'<div class="cf-problem-meta">'+chips+'</div>':'')+'</div><div class="cf-problem-right">'+workspace+action+'</div></article>';
  }
  function renderContest(){
    if (contestStore.isReadBlocked()) {
      clearInterval(state.timer);
      $('cf-vc-contest').innerHTML='<p class="cf-empty">Saved virtual-contest progress is unavailable. Retry the browser-storage read before continuing.</p><button class="action-button" type="button" data-action="back">← All contests</button>';
      $('cf-vc-list-view').hidden=true;$('cf-vc-contest').hidden=false;
      return;
    }
    const found=findContest(state.openId);if(!found)return closeContest();
    const {band,contest}=found,rec=settle(contest.id,band),phase=phaseOf(rec);let header;
    if(phase==='new')header='<p class="cf-vc-note">'+contest.problems.length+' problems · '+minutesFor(contest,band)+' minutes. Names unlock when you start; ratings and topics are revealed when the contest ends.</p><button class="action-button cf-vc-primary" type="button" data-action="start">Start contest</button>';
    else if(phase==='live')header='<p class="cf-vc-clock" id="cf-vc-clock" role="timer"></p><button class="action-button" type="button" data-action="finish">Finish now</button>';
    else header='<p class="cf-vc-note"><strong>Finished:</strong> '+solvedCount(rec)+'/'+contest.problems.length+' solved · recorded solve-time total '+penalty(rec)+' min.</p><button class="action-button" type="button" data-action="reset">Reset contest</button>';
    $('cf-vc-contest').innerHTML='<div class="cf-vc-contest-head"><button class="action-button" type="button" data-action="back">← All contests</button><h3>'+esc(contest.title)+' · '+esc(band.label)+'</h3></div><div class="cf-vc-controls">'+header+'</div><div class="cf-problem-list">'+contest.problems.map((p,i)=>problemRow(p,i,rec,phase)).join('')+'</div>';
    $('cf-vc-list-view').hidden=true;$('cf-vc-contest').hidden=false;clearInterval(state.timer);if(phase==='live'){tick();state.timer=setInterval(tick,1000);}
  }
  function tick(){const found=findContest(state.openId);if(!found)return;const rec=settle(found.contest.id,found.band);if(phaseOf(rec)!=='live'){renderContest();return;}const remaining=rec.startedAt+(rec.durationSeconds || found.contest.durationSeconds || minutesFor(found.contest,found.band)*60)*1000-Date.now(),clock=$('cf-vc-clock');if(clock)clock.textContent='Time left '+formatClock(remaining)+' · '+solvedCount(rec)+'/'+found.contest.problems.length+' solved';}
  async function openContest(id){
    if(contestStore.isReadBlocked())return;
    const found=findContest(id);if(!found)return;
    state.openId=id;
    if(found.contest.problems.length)return renderContest();
    const saved=state.saved[id]?.round;
    if(saved?.problems?.length){Object.assign(found.contest,saved);return renderContest();}
    $('cf-vc-list-view').hidden=true;$('cf-vc-contest').hidden=false;
    $('cf-vc-contest').innerHTML='<p role="status">Loading the official round…</p><button class="action-button" type="button" data-action="back">← All contests</button>';
    try{
      const [{requestCodeforcesApi},{parseContestRound}]=await Promise.all([
        import('../competition/codeforces-api.mjs'),import('./contest-round.mjs')
      ]);
      const response=await requestCodeforcesApi('https://codeforces.com/api/contest.standings?contestId='+found.contest.contestId+'&from=1&count=1');
      Object.assign(found.contest,parseContestRound(response.result,found.contest.contestId));
      if(state.openId===id)renderContest();
    }catch(error){
      if(state.openId!==id)return;
      $('cf-vc-contest').innerHTML='<p class="cf-empty">Could not load this round. '+esc(error.message)+'</p><button class="action-button" type="button" data-open="'+esc(id)+'">Retry</button> <button class="action-button" type="button" data-action="back">← All contests</button>';
    }
  }
  function closeContest(){clearInterval(state.timer);state.openId=null;$('cf-vc-contest').hidden=true;$('cf-vc-list-view').hidden=false;renderList();}
  function onClick(event){
    const target=event.target.closest('[data-open],[data-solve],[data-action]');if(!target)return;
    if(target.dataset.open)return openContest(target.dataset.open);
    if(target.dataset.action==='back')return closeContest();
    if(contestStore.isReadBlocked())return;
    const found=findContest(state.openId);if(!found)return;
    const id=found.contest.id,rec=state.saved[id];
    if(target.dataset.solve&&rec&&phaseOf(settle(id,found.band))==='live'){rec.solved=rec.solved||{};if(rec.solved[target.dataset.solve]!=null)delete rec.solved[target.dataset.solve];else rec.solved[target.dataset.solve]=Math.max(0,Math.floor((Date.now()-rec.startedAt)/60000));persist();renderContest();}
    else if(target.dataset.action==='start'){state.saved[id]={startedAt:Date.now(),finishedAt:null,solved:{},durationMinutes:minutesFor(found.contest,found.band),durationSeconds:found.contest.durationSeconds,round:{durationMinutes:minutesFor(found.contest,found.band),durationSeconds:found.contest.durationSeconds,problems:found.contest.problems}};persist();renderContest();}
    else if(target.dataset.action==='finish'){if(rec&&window.confirm('Finish this contest now? Ratings and topics will be revealed.')){rec.finishedAt=Date.now();persist();renderContest();}}
    else if(target.dataset.action==='reset'){if(window.confirm('Reset this contest? Your result will be cleared.')){delete state.saved[id];persist();renderContest();}}
  }
  async function renderFeaturedArchive(){
    const target=$('cf-featured-contests');
    if(!target)return;
    try{
      const archive=await import('./featured-contests.mjs');
      target.innerHTML=archive.renderFeaturedContestGroups();
    }catch(_){
      target.textContent='Featured archive rounds could not be loaded. The official Codeforces contest archive is still available above.';
    }
  }
  async function init(){
    if(!$('cf-vc-list'))return;readSaved();renderFeaturedArchive();$('cf-vc-section').addEventListener('click',onClick);
    // Supabase hydrates localStorage asynchronously after authentication. Reload
    // contest records after hydration so a second device/account session sees the
    // cloud copy instead of the pre-sync browser snapshot.
    window.addEventListener('limitless:cloud-sync-hydrated',()=>{
      readSaved();
      if(!state.bands.length)return;
      for(const band of state.bands)for(const contest of band.contests){const round=state.saved[contest.id]?.round;if(round)Object.assign(contest,round);}
      if(state.openId) renderContest(); else renderList();
    });
    // Keep support for published fixed practice sets, with official rounds as the fallback.
    try {
      const response=await fetch('./contests.json',{cache:'no-cache'});
      if(response.ok){
        const data=await response.json();
        state.bands=Array.isArray(data.bands)?data.bands.filter(b=>b&&Array.isArray(b.contests)&&b.contests.length):[];
      }
    } catch (_) { /* Use the official catalogue below. */ }
    if(!state.bands.length){
      try{
        const {FEATURED_CONTEST_GROUPS}=await import('./featured-contests.mjs');
        state.bands=FEATURED_CONTEST_GROUPS.map(group=>({
          id:group.id,label:group.title,
          contests:group.contests.map(round=>({
            id:'official:'+round.id,contestId:round.id,title:round.title,problems:[],
            ...(state.saved['official:'+round.id]?.round || {})
          }))
        })).filter(group=>group.contests.length);
        if(!state.bands.length)throw new Error('No rounds available');
      }catch(_){
        $('cf-vc-status').textContent='The round catalogue could not be loaded. The official archive remains available above.';
        $('cf-vc-band').disabled=true;return;
      }
    }
    state.bandId=state.bands[0].id;renderBandSelect();renderList();$('cf-vc-band').addEventListener('change',()=>{state.bandId=$('cf-vc-band').value;renderList();});
  }
  init();
})();
