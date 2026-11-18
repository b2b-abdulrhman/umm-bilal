// يولّد صفحات الواجبات من engine.html وملفات البيانات: node src/build.js
const fs=require('fs'),path=require('path');const S=__dirname,R=path.join(S,'..');
const e=fs.readFileSync(path.join(S,'engine.html'),'utf8');
const T={
 anger:{dir:'qawi',title:"القوي من يملك نفسه — واجب",theme:"--main:#d9480f;--dark:#a63a0c;--soft:#ffe3d6;--bg:linear-gradient(160deg,#ff6b4a,#2bb3a3)"},
 forgive:{dir:'samihtuk',title:"سامحتك يا صديقي — واجب",theme:"--main:#5b3cc4;--dark:#3f2891;--soft:#e7e0ff;--bg:linear-gradient(160deg,#6a4fd8,#46178f)"},
 good:{dir:'yadi',title:"يدي تصنع الخير — واجب",theme:"--main:#e07b12;--dark:#a85a08;--soft:#ffe9cf;--bg:linear-gradient(160deg,#f6a630,#1f9d6b)"}};
for(const k in T){const d=fs.readFileSync(path.join(S,k+'.js'),'utf8');
 fs.mkdirSync(path.join(R,T[k].dir),{recursive:true});
 fs.writeFileSync(path.join(R,T[k].dir,'index.html'),e.replace('__TITLE__',T[k].title).replace('__THEME__',T[k].theme).replace('/*__DATA__*/',()=>d));}
console.log('done');
