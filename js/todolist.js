// untuk ambil semua elemen di HTML.
const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const listEl = document.getElementById('task-list');
const filters = document.querySelectorAll('.filter-btn');
const progressFill = document.getElementById('progress-fill');
const completedCountEl = document.getElementById('completed-count');
const totalCountEl = document.getElementById('total-count');

// localStorage key & tasks array.
let tasks = [];
const STORAGE_KEY = 'tasks_v2_by_you';


// cek kategori berdasarkan tag
function parseTaskText(text){
  const t = text.trim();
  const lower = t.toLowerCase();
  let category = 'personal';
  let clean = t;

  const categories = ['work', 'health', 'personal'];

  for (const cat of categories) {
    const regex = new RegExp(`#${cat}\\b`, 'i');
    if (regex.test(lower)) {
      category = cat;
      clean = clean.replace(regex, '').trim();
      break;
    }
  }

  return { title: clean || t, category };
}


// untuk load & save tasknya.
function load(){
 const raw = localStorage.getItem(STORAGE_KEY);
 if (raw) {
   try { tasks = JSON.parse(raw); } catch(e){ tasks = []; }
 } else {
   // contoh:
   tasks = [
     { id: id(), title:'m8n7yum980 p', category:'personal', date: '2025-11-27', completed:true, starred:false },
     { id: id(), title:'Complete project proposal', category:'work', date: 'today', completed:false, starred:false },
     { id: id(), title:'Buy groceries', category:'personal', date:'tomorrow', completed:false, starred:false },
     { id: id(), title:'Morning workout', category:'health', date:'today', completed:false, starred:false },
   ];
   save();
 }
}
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function id(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }


// untuk render list dari tasknya. 
function render(){
 const filter = document.querySelector('.filter-btn.active').dataset.filter;
 listEl.innerHTML = '';


 const filtered = tasks.filter(t => {
   if (filter === 'active') return !t.completed;
   if (filter === 'completed') return t.completed;
   return true;
 });


 if (filtered.length === 0){
   listEl.innerHTML = `<div style="color:#8b90a6;padding:18px">No tasks yet</div>`;
 } else {
   filtered.forEach(t => {
     const div = document.createElement('div');
     div.className = 'task';
     div.innerHTML = `
       <input type="checkbox" class="checkbox" ${t.completed?'checked':''} />
       <div class="task-row">
         <p class="task-title ${t.completed?'done':''}" data-id="${t.id}">${escapeHtml(t.title)}</p>
         <div class="task-meta">
           <span class="date">📅 ${t.date || '—'}</span>
           <span class="tag ${t.category}">${capitalize(t.category)}</span>
         </div>
       </div>
       <div class="icon-actions">
         <button class="icon-btn star" title="Star">${t.starred? '★':'☆'}</button>
         <button class="icon-btn edit" title="Edit">⋯</button>
         <button class="icon-btn delete" title="Delete">🗑</button>
       </div>
     `;


     // eventlistener
     const chk = div.querySelector('.checkbox');
     chk.addEventListener('change', () => toggleComplete(t.id));


     div.querySelector('.delete').addEventListener('click', () => {
       removeTask(t.id);
     });


     div.querySelector('.star').addEventListener('click', () => {
       toggleStar(t.id);
     });


     div.querySelector('.edit').addEventListener('click', () => {
       startEdit(t.id);
     });


     listEl.appendChild(div);
   });
 }


 updateProgress();
}


// untuk nambah task baru.
function addTask(){
 const raw = input.value.trim();
 if (!raw) return;
 const parsed = parseTaskText(raw);
 const newTask = {
   id: id(), title: parsed.title, category: parsed.category,
   date: autoDateLabel(), completed:false, starred:false
 };
 tasks.unshift(newTask);
 input.value = '';
 save(); render();
}

// untuk hapus tasknya.
function removeTask(idVal){
 tasks = tasks.filter(t=> t.id !== idVal);
 save(); render();
}

// tandai tasknya udah complete atau belum.
function toggleComplete(idVal){
 tasks = tasks.map(t => t.id === idVal ? {...t, completed: !t.completed} : t);
 save(); render();
}

// tandai tasknya di bintangin atau ngga.
function toggleStar(idVal){
 tasks = tasks.map(t => t.id === idVal ? {...t, starred: !t.starred} : t);
 save(); render();
}

// untuk edit tasknya.
function startEdit(idVal){
 const taskIndex = tasks.findIndex(t=> t.id===idVal);
 if (taskIndex === -1) return;
 
 const newText = prompt('Edit task (use #work / #personal / #health to change category):', tasks[taskIndex].title + ` #${tasks[taskIndex].category}`);
 if (newText === null) return; // cancel
 const parsed = parseTaskText(newText);
 tasks[taskIndex].title = parsed.title;
 tasks[taskIndex].category = parsed.category;
 save(); render();
}


// update progress barnya.
function updateProgress(){
 const total = tasks.length;
 const done = tasks.filter(t => t.completed).length;
 completedCountEl.textContent = done;
 totalCountEl.textContent = total;
 const pct = total === 0 ? 0 : Math.round((done/total)*100);
 progressFill.style.width = pct + '%';
}


// bikin huruf pertamanya besar.
function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
// aman dari karakter HTML di title.
function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, (m)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function autoDateLabel(){
 // untuk sementara, set semua nya "today".
 const d = new Date();
 return (d.getDate() === new Date().getDate()) ? 'Today' : 'Today';
}


// init
addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e)=> { if (e.key === 'Enter') addTask(); });


// untuk mengatur filter task.
filters.forEach(btn => {
 btn.addEventListener('click', ()=> {
   document.querySelector('.filter-btn.active').classList.remove('active');
   btn.classList.add('active');
   render();
 });
});


load(); render();
