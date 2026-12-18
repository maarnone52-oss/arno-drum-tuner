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

// Simulate native speech events, including the tail of the loudspeaker signal.
let spoken=[],tail;
const fakeVoice={getVoices:()=>[{localService:true,lang:'it-IT'}],speak:u=>spoken.push(u),cancel(){}};
vm.runInNewContext(js+`
$('demo').onclick();$('voice').onclick();
assert(voiceOn&&guiding&&quiet);
assert(utterance.text.includes('Stringi'));
assert.equal(utterance.lang,'it-IT');
feed(new Float32Array(4096).fill(.8),48000);assert.equal(record,null);
function finish(){utterance.onend();assert(quiet);endTail();assert(!quiet)}
finish();
$('autoNext').checked=true;$('autoNext').onchange();finish();
$('tighter').onclick();assert(utterance.text.includes('vicino'));finish();
$('looser').onclick();assert(utterance.text.includes('lontano'));finish();
$('tighter').onclick();finish();$('tighter').onclick();
assert(utterance.text.includes('Fermati'));finish();
$('again').onclick();assert(utterance.text.includes('tirante 5'));assert.equal(lug,0);finish();assert.equal(lug,4);
$('slider').value=226;$('again').onclick();assert(utterance.text.includes('Allenta'));finish();
$('repeatVoice').onclick();assert(quiet);$('voice').onclick();assert(!quiet&&!voiceOn);
$('voice').onclick();utterance.onerror();assert(!voiceOn&&!quiet&&guiding);
console.log('Guida vocale simulata OK')
`,{Audio,assert,console,document,window:{speechSynthesis:fakeVoice,SpeechSynthesisUtterance:class{constructor(text){this.text=text}},addEventListener(){}},Option:El,localStorage:{getItem:()=>null},clearTimeout(){},setTimeout(fn,ms){if(ms===450)tail=fn},endTail(){tail()}});

// Simulate iOS interruption during speech, mute, callbacks that send zeroes and missing callbacks.
let time=10000,voiceTail,opens=0;
class MockContext{
 constructor(){this.sampleRate=48000;this.state='running'}
 async resume(){this.state='running'}
 async close(){this.state='closed'}
 createScriptProcessor(){return {connect(){},disconnect(){}}}
 createMediaStreamSource(){return {connect(){},disconnect(){}}}
}
const navigator={audioSession:{type:'auto'},mediaDevices:{async getUserMedia(){
 opens++;
 const track={enabled:true,muted:false,readyState:'live',stop(){this.readyState='ended'}};
 return {getTracks:()=>[track],getAudioTracks:()=>[track]}
}}};
vm.runInNewContext(js+`
(async()=>{
 H().ref=200;guiding=true;
 await start();
 assert.equal(navigator.audioSession.type,'play-and-record');
 const block=new Float32Array(2048).fill(.0001);
 feed(block,48000);assert.equal(inputStatus,'IN ASCOLTO');
 $('voice').onclick();assert(quiet);assert.equal(inputStatus,'GUIDA VOCALE');
 feed(new Float32Array(2048).fill(.4),48000);
 assert(parseFloat($('meter').style.width)>50);assert(!record);
 ctx.state='interrupted';utterance.onend();finishEcho();
 assert.equal(ctx.state,'running');assert(!quiet);
 const hitData=Float32Array.from({length:14400},(_,i)=>.4*Math.sin(2*Math.PI*200*i/48000)*Math.exp(-i/5400));
 feed(hitData,48000);assert.equal(hit.f,200);assert(quiet);
 utterance.onend();finishEcho();feed(block,48000);assert.equal(inputStatus,'IN ASCOLTO');
 stream.getAudioTracks()[0].muted=true;monitorMic(serial);
 assert.equal(inputStatus,'INGRESSO MUTO');assert(!$('retryMic').hidden);
 stream.getAudioTracks()[0].muted=false;feed(block,48000);
 advanceClock(3000);feed(new Float32Array(2048),48000);monitorMic(serial);
 assert.equal(inputStatus,'NESSUN SEGNALE');
 advanceClock(1400);await monitorMic(serial);
 assert.equal(countOpens(),2);assert(proc);assert(!quiet);
 advanceClock(3200);monitorMic(serial);assert.equal(inputStatus,'AUDIO SOSPESO');
 assert.equal(countOpens(),2);assert(!$('retryMic').hidden);
 feed(block,48000);assert.equal(inputStatus,'IN ASCOLTO');
 $('repeatVoice').onclick();advanceClock(10000);monitorMic(serial);
 assert(!quiet&&!voiceOn);feed(block,48000);assert.equal(inputStatus,'IN ASCOLTO');
 stop();assert.equal(navigator.audioSession.type,'auto');assert(!stream);
 console.log('Ripresa microfono, VU, silenzio, voce bloccata e arresto OK')
})()
`,{Audio,assert,console,document,navigator,Date:{now:()=>time},advanceClock:n=>time+=n,countOpens:()=>opens,window:{AudioContext:MockContext,isSecureContext:true,speechSynthesis:fakeVoice,SpeechSynthesisUtterance:class{constructor(text){this.text=text}},addEventListener(){}},Option:El,localStorage:{getItem:()=>null},clearTimeout(){},setTimeout(fn,ms){if(ms===450)voiceTail=fn},finishEcho(){voiceTail()}}).catch(e=>{console.error(e);process.exitCode=1})

// Capture -> library -> another capture. Exercise both audio paths with actual WAV bytes.
class TestPlayback extends MockContext{
 constructor(){super();this.currentTime=1}
 async decodeAudioData(bytes){
  const a=Float32Array.from(new Int16Array(bytes,44),v=>v/32768);
  return {numberOfChannels:1,sampleRate:44100,getChannelData:()=>a,duration:a.length/44100}
 }
 createBufferSource(){return {connect(){},disconnect(){},start(t){this.startTime=t},stop(){this.stopped=true}}}
}
const bytesFor=url=>{
 const f=fs.readFileSync('dist/'+url);return f.buffer.slice(f.byteOffset,f.byteOffset+f.length)
};
const previewEls={},previewDoc={...document,getElementById:id=>previewEls[id]??=new El()};
previewDoc.getElementById('modes').children=[new El(),new El(),new El()];
const previewNav={audioSession:{type:'auto'},mediaDevices:{async getUserMedia(){const track={readyState:'live',stop(){this.readyState='ended'}};return {getTracks:()=>[track],getAudioTracks:()=>[track]}}}};
vm.runInNewContext(js+`
(async()=>{
 await start();const original=ctx,track=stream.getAudioTracks()[0];
 H().ref=200;guiding=true;voiceOn=true;
 feed(Float32Array.from({length:14400},(_,i)=>.4*Math.sin(2*Math.PI*200*i/48000)*Math.exp(-i/5400)),48000);
 assert(quiet);assert.equal(hit.f,200);
 $('samples').open=true;$('samples').ontoggle();
 assert(!quiet&&!stream&&!proc);assert.equal(track.readyState,'ended');
 $('play0').onclick();await turn();
 assert.equal(output,original);assert.equal(player.startTime,1.18);assert.equal(hit.f,200);
 assert.equal(navigator.audioSession.type,'playback');
 const old=player;$('compare').onclick();await turn();assert(old.stopped);
 assert.equal(player.buffer.duration,5.4);player.onended();assert.equal(playing,'');
 assert.equal(navigator.audioSession.type,'auto');
 await start();assert.equal(ctx,original);assert.equal(navigator.audioSession.type,'play-and-record');
 $('play1').onclick();await turn();assert(player.startTime);assert(!stream);
 $('alternate').onclick();assert(player.path.endsWith('0-1.wav'));player.onended();
 $('alternate').onclick();await turn();assert(player.startTime);player.onended();
 await $('audio').onchange({target:{files:[{size:200000,arrayBuffer:async()=>bytesFor('audio/0-1.wav')}]}});
 assert.equal(hit.f,190);assert(quiet);$('play2').onclick();await turn();
 assert(!quiet);assert.equal(player.buffer.duration,1.8);assert.equal(hit.f,190);
 $('compare').onclick();endSound();await turn();assert(!player);
 closeOutput();console.log('Microfono, guida, confronto, file importato e lettore alternativo OK')
})()
`,{Audio,assert,console,document:previewDoc,navigator:previewNav,fetch:async url=>({ok:true,arrayBuffer:async()=>bytesFor(url)}),bytesFor,turn:()=>new Promise(r=>setImmediate(r)),window:{AudioContext:TestPlayback,isSecureContext:true,speechSynthesis:fakeVoice,SpeechSynthesisUtterance:class{constructor(text){this.text=text}},addEventListener(){}},Option:El,localStorage:{getItem:()=>null},clearTimeout(){},setTimeout(){}}).catch(e=>{console.error(e);process.exitCode=1})
