class LinearAlgebra{
static transpose(a){
if(a instanceof Matrix){
let result=[]
for(let i=0;i<a.cols;i++){
result[i]=[]
for(let j=0;j<a.rows;j++)result[i][j]=a.get(j,i)
}
return new Matrix(a.cols,a.rows,result)
}
if(a instanceof Vector){
let result=[]
for(let i=0;i<a.dim;i++)result.push([a.get(i)])
return new Matrix(a.dim,1,result)
}
throw new Error("Tipo inválido")
}

static sum(a,b){
if(a instanceof Matrix&&b instanceof Matrix){
if(a.rows!==b.rows||a.cols!==b.cols)throw new Error("Matrizes incompatíveis")
let result=[]
for(let i=0;i<a.rows;i++){
result[i]=[]
for(let j=0;j<a.cols;j++)result[i][j]=a.get(i,j)+b.get(i,j)
}
return new Matrix(a.rows,a.cols,result)
}
throw new Error("Matrizes incompatíveis")
}

static times(a,b){
if(a instanceof Matrix&&b instanceof Matrix){
if(a.rows!==b.rows||a.cols!==b.cols)throw new Error("Matrizes incompatíveis")
let result=[]
for(let i=0;i<a.rows;i++){
result[i]=[]
for(let j=0;j<a.cols;j++)result[i][j]=a.get(i,j)*b.get(i,j)
}
return new Matrix(a.rows,a.cols,result)
}
throw new Error("Matrizes incompatíveis")
}

static dot(a,b){
if(a.cols!==b.rows)throw new Error("Multiplicação inválida")
let result=[]
for(let i=0;i<a.rows;i++){
result[i]=[]
for(let j=0;j<b.cols;j++){
let sum=0
for(let k=0;k<a.cols;k++)sum+=a.get(i,k)*b.get(k,j)
result[i][j]=sum
}
}
return new Matrix(a.rows,b.cols,result)
}

static gauss(a){
let m=JSON.parse(JSON.stringify(a.elements))
let rows=a.rows,cols=a.cols
for(let i=0;i<rows;i++){
let pivot=i
while(pivot<rows && m[pivot][i]===0)pivot++
if(pivot===rows)continue
if(pivot!==i){let tmp=m[i];m[i]=m[pivot];m[pivot]=tmp}
let piv=m[i][i]
for(let j=i;j<cols;j++)m[i][j]/=piv
for(let j=0;j<rows;j++){
if(j!==i){
let factor=m[j][i]
for(let k=i;k<cols;k++)m[j][k]-=factor*m[i][k]
}
}
}
return new Matrix(rows,cols,m)
}

static solve(a){
let m=JSON.parse(JSON.stringify(a.elements))
let rows=a.rows,cols=a.cols
for(let i=0;i<rows;i++){
let pivot=i
while(pivot<rows && m[pivot][i]===0)pivot++
if(pivot===rows)continue
if(pivot!==i){let tmp=m[i];m[i]=m[pivot];m[pivot]=tmp}
let piv=m[i][i]
if(piv!==0){
for(let j=i;j<cols;j++)m[i][j]/=piv
for(let j=0;j<rows;j++){
if(j!==i){
let factor=m[j][i]
for(let k=i;k<cols;k++)m[j][k]-=factor*m[i][k]
}
}
}
}
// Verificação de inconsistência
for(let i=0;i<rows;i++){
let allZero=true
for(let j=0;j<cols-1;j++)if(m[i][j]!==0)allZero=false
if(allZero && m[i][cols-1]!==0)throw new Error("Sistema impossível")
}
return new Matrix(rows,cols,m)
}
}