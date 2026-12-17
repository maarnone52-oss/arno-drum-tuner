const fs=require('fs'),assert=require('assert'),vm=require('vm');
let js=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
class El {
constructor(){this.children=[];this.style={};this.classList={toggle(){}};this.selectedIndex=0;this.value='214'}
removeAttribute(){}replaceChildren(...args){this.children=args}append(b){this.children.push(b)}setAttribute(){}remove(){}getContext(){return new Proxy({},{get:()=>()=>{}})}
}
const els={},document={getElementById:id=>els[id]??=new El(),createElement:()=>new El(),querySelectorAll:()=>[],addEventListener(){}};
document.getElementById('modes').children=[new El(),new El(),new El()];
class Audio{constructor(path){this.path=path}pause(){}play(){assert(fs.existsSync('dist/'+this.path));return Promise.resolve()}}
let store={};vm.runInNewContext(js+`
for(let i=0;i<5;i++){
 di=i;side=2;render();assert.equal(family,i);
 let all=fs.readFileSync('dist/audio/'+i+'-all.wav');
 for(let j=0;j<3;j++){
 $('play'+j).onclick();assert.equal(choice,j);
 let data=fs.readFileSync('dist/audio/'+i+'-'+j+'.wav');assert(all.subarray(44+j*(data.length-44),44+(j+1)*(data.length-44)).equals(data.subarray(44)));
 let a=Float32Array.from(new Int16Array(data.buffer,data.byteOffset+44,(data.length-44)/2),x=>x/32768);
 let result=analyze(a,44100);
 console.log(i,j,result?.f,sounds[i][j][0],result?.t);assert(Math.abs(result.f-sounds[i][j][0])<=1);
 $('adopt').onclick();assert.equal(D().heads[0].ref,sounds[i][j][1]);assert.equal(D().heads[1].ref,sounds[i][j][2]);assert.equal(player,null);
 }
 $('compare').onclick();player.currentTime=2;player.ontimeupdate();assert.equal(choice,1);player.onended();assert.equal(player,null);
}
side=0;di=0;lug=0;
$('demo').onclick();$('guided').onclick();
assert.equal(pass().rows[0].last,214);
$('tighter').onclick();assert($('comparison').textContent.includes('Più vicino'));
$('looser').onclick();assert($('comparison').textContent.includes('Più lontano'));
$('tighter').onclick();$('tighter').onclick();assert($('advance').hidden);
$('again').onclick();assert(!$('advance').hidden);assert.equal(H().lugs[0],218);
$('advance').onclick();assert.equal(lug,4);
$('demo').onclick();guiding=true;
function check(f,clip=false){hit=f?{f,clip}:null;measureGuide()}
for(let count=4;count<=12;count++){
 H().ref=200;H().lugs=Array(count).fill(0);newPass(H());lug=0;
 check(198);check(202);assert(!pass().rows[0].done);
 check(202,true);check(202);assert(!pass().rows[0].done);
 check(null);check(202);assert(!pass().rows[0].done);
 check(201);assert(pass().rows[0].done);
 const order=[0];
 for(let k=1;k<count;k++){
 const next=nextLug(pass(),lug);assert(!order.includes(next));
 if(k===1)assert.equal(Math.floor(count/2),next);
 order.push(next);guidePick(next);check(200);check(200)
 }
 assert(pass().rows.every(r=>r.done));$('advance').onclick();
 assert(pass().check);assert(pass().rows.every(r=>!r.done));
 check(193);assert(!pass().check);assert(pass().redo);
 assert(H().lugs.every(v=>v>=198&&v<=202))
}
newPass(H(),true);for(let i=0;i<12;i++){guidePick(i);check(200);check(200)}
$('advance').onclick();assert.equal(side,1);assert(guiding);
console.log('Guida 4–12 tiranti, direzione, verifica e demo OK')
console.log('PASS')
`,{Audio,confirm:()=>true,clearTimeout,setTimeout,fs,assert,console,document,window:{addEventListener(){}},Option:El,localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},alert:console.log})
