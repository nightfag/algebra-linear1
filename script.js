let matrizA=null
let matrizB=null

function criarMatriz(tipo){
let rows=document.getElementById(tipo==='A'?'rowsA':'rowsB').value
let cols=document.getElementById(tipo==='A'?'colsA':'colsB').value
let html=""
for(let i=0;i<rows;i++){
for(let j=0;j<cols;j++)html+=`<input id="${tipo}${i}${j}" type="number" style="width:50px">`
html+="<br>"
}
document.getElementById(tipo==='A'?'inputsA':'inputsB').innerHTML=html
}

function pegarMatriz(tipo){
let rows=parseInt(document.getElementById(tipo==='A'?'rowsA':'rowsB').value)
let cols=parseInt(document.getElementById(tipo==='A'?'colsA':'colsB').value)
let elements=[]
for(let i=0;i<rows;i++){
elements[i]=[]
for(let j=0;j<cols;j++)elements[i][j]=parseFloat(document.getElementById(`${tipo}${i}${j}`).value)
}
if(tipo==='A')matrizA=new Matrix(rows,cols,elements)
else matrizB=new Matrix(rows,cols,elements)
}

function formatNum(n){
if(Number.isInteger(n))return n
return parseFloat(n.toFixed(3))
}

function mostrar(m){
let html="<table class='result-table'>"
for(let i=0;i<m.rows;i++){
html+="<tr>"
for(let j=0;j<m.cols;j++)html+=`<td>${formatNum(m.elements[i][j])}</td>`
html+="</tr>"
}
html+="</table>"
document.getElementById("resultado").innerHTML=html
}

function transposta(tipo){pegarMatriz(tipo);mostrar(LinearAlgebra.transpose(tipo==='A'?matrizA:matrizB))}
function soma(){pegarMatriz('A');pegarMatriz('B');mostrar(LinearAlgebra.sum(matrizA,matrizB))}
function multiplicar(){pegarMatriz('A');pegarMatriz('B');mostrar(LinearAlgebra.times(matrizA,matrizB))}
function dot(){pegarMatriz('A');pegarMatriz('B');mostrar(LinearAlgebra.dot(matrizA,matrizB))}
function gauss(tipo){try{pegarMatriz(tipo);mostrar(LinearAlgebra.gauss(tipo==='A'?matrizA:matrizB))}catch(e){document.getElementById("resultado").innerHTML="<b>"+e.message+"</b>"}}
function solve(tipo){try{pegarMatriz(tipo);mostrar(LinearAlgebra.solve(tipo==='A'?matrizA:matrizB))}catch(e){document.getElementById("resultado").innerHTML="<b>"+e.message+"</b>"}}