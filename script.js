
const form=document.getElementById('form');
const tbody=document.getElementById('tbody');
const search=document.getElementById('search');

function getData(){return JSON.parse(localStorage.getItem('mhs'))||[]}
function saveData(x){localStorage.setItem('mhs',JSON.stringify(x))}

function render(){
let data=getData();
let q=search.value.toLowerCase();
tbody.innerHTML='';

data.filter(x=>Object.values(x).join(' ').toLowerCase().includes(q))
.forEach((x,i)=>{
tbody.innerHTML+=`
<tr>
<td>${x.npm}</td>
<td>${x.nama}</td>
<td>${x.prodi}</td>
<td>${x.fakultas}</td>
<td>${x.angkatan}</td>
<td>
<button class="btn btn-warning btn-sm" onclick="editData(${i})">Edit</button>
<button class="btn btn-danger btn-sm" onclick="hapusData(${i})">Hapus</button>
</td>
</tr>`
})
}

form.addEventListener('submit',e=>{
e.preventDefault();
let data=getData();
let idx=editIndex.value;

let obj={
npm:npm.value,
nama:nama.value,
prodi:prodi.value,
fakultas:fakultas.value,
angkatan:angkatan.value
};

if(idx==='') data.push(obj);
else data[idx]=obj;

saveData(data);
form.reset();
editIndex.value='';
render();
});

function editData(i){
let d=getData()[i];
npm.value=d.npm;
nama.value=d.nama;
prodi.value=d.prodi;
fakultas.value=d.fakultas;
angkatan.value=d.angkatan;
editIndex.value=i;
}

function hapusData(i){
let d=getData();
d.splice(i,1);
saveData(d);
render();
}

function toggleTheme(){
document.body.classList.toggle('dark');
}

function exportData(){
const blob=new Blob([JSON.stringify(getData(),null,2)],{type:'application/json'});
const a=document.createElement('a');
a.href=URL.createObjectURL(blob);
a.download='mahasiswa.json';
a.click();
}

search.addEventListener('input',render);
render();
