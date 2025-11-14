function nav(id){document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');window.scrollTo(0,0);}
function openTopic(t){
  const area = document.getElementById('topic-area');
  if(t==='paths'){
    area.innerHTML = `<h3>Absolute vs Relative Paths</h3>
    <div class="diagram"><div class="node">C:</div><div class="node">Users</div><div class="node highlight">Documents</div></div>
    <p>Absolute path: /home/user/Documents/report.txt</p><p>Relative path: Documents/report.txt</p>
    <pre>Try in C++: std::filesystem::absolute(path)</pre>`;
  } else if(t==='search'){
    area.innerHTML = `<h3>Search Operators & Saved Searches</h3><p>Examples: *.pdf, report*, *summary*</p><pre>Simulate: type a pattern in the Search tool</pre>`;
  } else if(t==='organize'){
    area.innerHTML = `<h3>Organize with System Folders</h3><p>Structure: Documents/, Images/, Music/</p><pre>Try the drag & drop organizer or run the C++ demo</pre>`;
  }
  area.scrollIntoView({behavior:'smooth'});
}

// Path converter (simple: show absolute based on current location the browser can't access fs so we simulate)
function convertPath(){
  const input = document.getElementById('pathInput').value.trim();
  if(!input){document.getElementById('pathOutput').innerText='Enter a path';return;}
  // naive: if starts with / or drive letter assume absolute
  let out = '';
  if(input.match(/^([A-Za-z]:\\|\/)/)) out = 'Likely absolute path: ' + input;
  else out = 'Relative path (from project root): ' + input;
  document.getElementById('pathOutput').innerText = out;
}

// Search simulator: filters a sample list
const sampleFiles = ['report_final.docx','summary.txt','notes.pdf','image.png','song.mp3','project_plan.docx'];
function runSearch(){
  const q = document.getElementById('searchInput').value.trim();
  if(!q){document.getElementById('searchOutput').innerText='Enter a pattern';return;}
  let results = [];
  if(q.includes('*')){
    // simple wildcard handling
    const pattern = q.replace(/\*/g, '.*');
    const re = new RegExp('^'+pattern+'$');
    results = sampleFiles.filter(f=>re.test(f));
  } else if(q.startsWith('*') && q.endsWith('*')){
    const sub = q.slice(1,-1);
    results = sampleFiles.filter(f=>f.includes(sub));
  } else if(q.endsWith('*')){
    const prefix = q.slice(0,-1);
    results = sampleFiles.filter(f=>f.startsWith(prefix));
  } else if(q.startsWith('*')){
    const suf = q.slice(1);
    results = sampleFiles.filter(f=>f.endsWith(suf));
  } else {
    results = sampleFiles.filter(f=>f.includes(q));
  }
  document.getElementById('searchOutput').innerText = results.length? results.join('\n') : 'No matches';
}

// Drag & drop organizer
function allowDrop(ev){ev.preventDefault();}
function drag(ev){ev.dataTransfer.setData('text/plain', ev.target.id);}
function dropTo(ev, folder){ ev.preventDefault(); const id = ev.dataTransfer.getData('text/plain'); const el = document.getElementById(id); if(!el) return; folder = folder || 'Unsorted'; // simulate move
  el.style.opacity=0.5; setTimeout(()=>el.remove(),500);
  alert(id + ' moved to ' + folder);
}

// Quiz implementation
const quizQuestions = [
  {q:'Which is an absolute path?', opts:['Documents/report.txt','/home/user/report.txt','../report.txt'], a:1},
  {q:'Which operator finds files starting with "report"?', opts:['*report*','report*','*.report'], a:1},
  {q:'Where should music files go?', opts:['Documents','Images','Music'], a:2}
];
function loadQuiz(){
  const area = document.getElementById('quizArea'); area.innerHTML='';
  quizQuestions.forEach((qq, idx)=>{
    const div = document.createElement('div'); div.className='quiz-card';
    div.innerHTML = `<p><strong>Q${idx+1}:</strong> ${qq.q}</p>`;
    qq.opts.forEach((opt,i)=>{
      const btn = document.createElement('button'); btn.innerText = opt; btn.onclick = ()=>{ if(i===qq.a) {btn.style.background='green'; alert('Correct!');} else {btn.style.background='maroon'; alert('Incorrect');} };
      div.appendChild(btn);
    });
    area.appendChild(div);
  });
}
document.addEventListener('DOMContentLoaded', ()=>{ nav('landing'); loadQuiz(); });
