const DB_NAME='fabelwelten-v1';
let dbPromise;
function db() {
  return dbPromise??=new Promise((resolve,reject)=>{
    const request=indexedDB.open(DB_NAME,1);
    request.onupgradeneeded=()=>request.result.createObjectStore('works',{keyPath:'id'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>{dbPromise=null;reject(request.error);};
    request.onblocked=()=>{dbPromise=null;reject(new Error('Bitte andere Fabelwelten-Tabs schließen und neu laden.'));};
  });
}
async function transaction(mode,action) {
  const connection=await db();
  return new Promise((resolve,reject)=>{
    const tx=connection.transaction('works',mode),request=action(tx.objectStore('works'));
    let result;
    request.onsuccess=()=>{result=request.result;};
    tx.oncomplete=()=>resolve(result);
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('Speichern abgebrochen.'));
  });
}
export const listWorks=()=>transaction('readonly',s=>s.getAll()).then(rows=>rows.sort((a,b)=>b.updated-a.updated));
export const putWork=work=>transaction('readwrite',s=>s.put(work));
export const getWork=id=>transaction('readonly',s=>s.get(id));
export const deleteWork=id=>transaction('readwrite',s=>s.delete(id));
export function readNotes(){try{return JSON.parse(localStorage.getItem('fabelwelten-notes')||'{}');}catch{return {};}}
export function saveNotes(notes){localStorage.setItem('fabelwelten-notes',JSON.stringify(notes));}
