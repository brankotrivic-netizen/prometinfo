const assert=require('node:assert/strict'),fs=require('node:fs');
const els={},files=[{files:[]},{files:[]}],canvas=files.map(()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]||(()=>{})})}));
global.document={querySelector:s=>els[s]??={append(){},value:15,checkValidity:()=>true},createElement:()=>({}),querySelectorAll:s=>s==='canvas'?canvas:files};
const code=fs.readFileSync('pilot.html','utf8').split('<script>')[1].split('</script>')[0];
eval(code.replace('render()\n})();','global.test={frames,render};render()\n})();'));
const [a,b]=test.frames;
for(const f of test.frames)f.img={data:new Uint8Array(800*450*4)};
function check(re){test.render();console.log(els.output.textContent);assert.match(els.output.textContent,re)}
b.img.data.fill(255,0,800*40*4);check(/sprememb/);
b.img.data.fill(255);check(/vsaj/);
a.points=[[90,250],[310,250]];b.points=[[90,320],[310,260]];check(/Levi/);
b.points[1][1]=320;check(/premajhna/);
els['#undo'].onclick();check(/vsaj/);
els['#reset'].onclick();check(/Čakam/);