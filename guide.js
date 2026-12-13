const $ = selector => document.querySelector(selector);
const hosts = ["/rocalto:", "$rocalto:", "/"];
const stages = [
 ["Scope","Define the outcome","Agree on acceptance criteria and exclusions. Split large requests into tickets with explicit dependencies.","to-tickets",'<path d="M-13 -14h26v30h-26zM-6 -18h12v8H-6zM-7 -3h14M-7 3h14M-7 9h7"/>'],
 ["Design","Choose a boundary","Identify what callers need. Document one failure case and decide which behavior must stay compatible.","codebase-design",'<path d="M0 -18l17 10L0 2l-17 -10zM-17 0L0 10 17 0M-17 8L0 18 17 8"/>'],
 ["Build","Implement the smallest change","Start with a failing example. Exercise the public interface and change only the paths needed for the ticket.","implement",'<path d="M-9 -9L-19 0l10 9m18 -18L19 0 9 9M5 -16L-5 16"/>'],
 ["Verify","Check the final commit","Map each criterion to a method and result. Flag missing evidence, dirty files and owner decisions before review.","verify",'<path d="M0 -18L16 -12v12Q15 12 0 19Q-15 12 -16 0v-12zM-8 0L-2 6 9 -6"/>'],
 ["Review","Review the change against the request","Check the diff against repository standards and the original request. Repeat affected checks after fixes. A human decides whether to merge.","code-review",'<circle cx="-3" cy="-3" r="13"/><path d="M7 7l11 11M-9 -3l4 4L3 -7"/>']
];
const skills = [
 ["to-tickets","Break a plan into issues","Start with an agreed outcome. Describe each independently testable change and its blockers. Publish only with permission."],
 ["codebase-design","Define module boundaries","Bring a caller and an awkward dependency. Compare interfaces by what callers must know and how failures can be tested."],
 ["tdd","Write a failing example first","Choose an observable behavior. Run a failing test, make the smallest fix, then repeat for the next case."],
 ["implement","Deliver one ticket","Provide a specification or issue number. Implement the change, run the required suite, review the diff and report remaining gaps."],
 ["swarm","Coordinate parallel work","Supply issue numbers in a Herdr tab. Each worker gets a separate worktree. The coordinator checks the combined change and prepares one pull request."],
 ["verify","Check scope and evidence","Supply a base revision and fixed criteria. Compare evidence with the current commit. A failed or missing check keeps the change in draft."],
 ["code-review","Review standards and intent","Choose a base and a specification. Review each independently. Give the location, impact and reproduction for each finding."],
 ["pr","Describe the change and risk","Use the repository template. Link the observed results to each criterion and explain the rollback procedure and any unresolved risk."]
];
const examples = [
 ["Button focus","ui/SaveButton.tsx",[
  ["Scope","Only the save control changed.",true],
  ["Behavior","The test reproduced focus loss before the fix and passed after it.",true],
  ["Interface","Keyboard navigation works at 390 and 1440 pixels. The control has an accessible name.",false],
  ["Acceptance criterion","Focus returns to Save after a failed request.",true]]],
 ["API compatibility","api/schema.json",[
  ["Scope","The response schema is the only modified file.",true],
  ["Behavior","The parser rejects malformed values.",true],
  ["Contract","The previous client reads the new response.",false],
  ["Acceptance criterion","A missing optional field still returns the original default.",false]]],
 ["Release workflow",".github/workflows/release.yml",[
  ["Scope","The diff changes one release job.",true],
  ["Behavior","An isolated dry run rejects an invalid tag.",true],
  ["Owner review","The release owner recorded approval and rollback instructions.",false],
  ["Acceptance criterion","A pull request cannot start a release.",true]]],
 ["Dependency update","package-lock.json",[
  ["Scope","The lockfile diff contains only expected packages.",true],
  ["Behavior","The consumer test passes on the supported runtime.",false],
  ["Dependencies","A clean install succeeded after a review of install scripts.",true],
  ["Acceptance criterion","The test project builds with the new version.",true]]],
 ["Skill instructions","skills/engineering/example/SKILL.md",[
  ["Scope","The diff changes only the example skill.",true],
  ["Skill discovery","Each agent discovered the skill in a fresh session.",false],
  ["Documentation","Every local reference resolves.",true],
  ["Acceptance criterion","The example works without personal settings.",false]]]
];
let waves = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 700" preserveAspectRatio="none">';
for(let j=0;j<2;j++){
 const lines = Array.from({length:48},(_,i)=>'<path d="M-10 '+(124+i*6)+' C210 '+(110+i*9)+' 240 '+(560-i*3)+' 465 '+(507+i*4)+' S780 580 880 610" opacity="'+(.19+Math.cos(i*.19)*.09)+'"/>').join("");
 waves += '<g fill="none" stroke="#df8828" stroke-width=".82" transform="'+(j?"translate(1440 20) scale(-1 1)":"")+'">'+lines+'</g>';
}
$(".hero").style.setProperty("--waves", 'url("data:image/svg+xml,' + encodeURIComponent(waves + '</svg>') + '")');
function illustration(glyph){
 return '<svg viewBox="0 0 104 92" aria-hidden="true" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M5 56L52 82 99 56v7L52 89 5 63Z" fill="#181a1d" opacity=".42"/><path d="M5 48L52 74 99 48v7L52 81 5 55Z" fill="#181a1d" opacity=".7"/><path d="M5 40L52 66 99 40v7L52 73 5 47Z" fill="#232428"/><path d="M5 40L52 14 99 40 52 66Z" fill="#1c1e20"/><path d="M5 40L52 14 99 40 52 66Z" fill="currentColor" fill-opacity=".13"/><path d="M52 66v7M52 75v5M52 83v5"/><g transform="translate(52 37) scale(1 .94)" stroke-width="2.6">'+glyph+'</g></svg>';
}
let active=3;
const command = name => hosts[$("#host").selectedIndex]+name;
function showStage(index){
 active=index;
 document.querySelectorAll(".stage").forEach((b,i)=>b.setAttribute("aria-pressed",i===index));
 const [,title,text,name]=stages[index];
 $("#stageTitle").textContent=title;
 $("#stageText").textContent=text;
 $("#stageCommand").textContent=command(name);
}
stages.forEach(([name,,,,glyph],i)=>{
 const b=document.createElement("button");
 b.className="stage";
 b.innerHTML=illustration(glyph)+name;
 b.onclick=()=>showStage(i);
 $(".stages").append(b);
});
for(const [name,summary,explanation] of skills){
 const symbol = stages[[0,1,2,2,1,3,4,0][$("#catalog").children.length]][4];
 const row=document.createElement("details");
 row.innerHTML='<summary><small><span class="number">0'+($("#catalog").children.length+1)+'</span>'+illustration(symbol)+'</small>'+name+'<span>'+summary+'</span></summary><div class="between"><p>'+explanation+'</p><div class="command"><code data-skill="'+name+'"></code><button class="copy" aria-label="Copy '+name+' command">Copy</button></div></div>';
 $("#catalog").append(row);
}
function setHost(i){
 $("#libraryHost").selectedIndex=$("#host").selectedIndex=i;
 document.querySelectorAll("[data-skill]").forEach(c=>c.textContent=command(c.dataset.skill));
 showStage(active);
}
for(const id of ["#host","#libraryHost"]) $(id).onchange=e=>setHost(e.target.selectedIndex);
setHost(0);
document.querySelectorAll(".copy").forEach(b=>b.onclick=async()=>{
 const node=(b.closest(".command")||b.closest(".terminal")).querySelector("code");
 try{await navigator.clipboard.writeText(node.textContent);b.textContent="Copied"}
 catch{const r=document.createRange();r.selectNodeContents(node);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent="Selected"}
 setTimeout(()=>b.textContent="Copy",1800);
});
let sample=0;
function assess(){
 const missing=[...document.querySelectorAll("#criteria input:not(:checked)")].map(el=>el.closest("label").querySelector("strong").textContent);
 const stale=$("#stale").checked;
 const total=examples[sample][2].length;
 $("progress").max=total;
 $("progress").value=stale?0:total-missing.length;
 $("#ring").style.strokeDasharray=(100*$("progress").value/total)+" 100";
 $("#count").textContent=$("progress").value+" of "+total+" checks";
 $("#verdict").textContent=stale?"Stale":missing.length?"Blocked":"Ready for review";
 $("#verdict").classList.toggle("ok",!stale&&!missing.length);
 $("#reason").textContent=stale?"The report covers an earlier commit. Repeat the affected checks.":missing.length?"Missing evidence for "+missing.join(", ").toLowerCase()+".":"The example has all required evidence. A human still decides whether to merge.";
}
function example(index){
 sample=index;
 const [name,path,rows]=examples[index];
 $("#caseTitle").textContent=name;
 $("#paths").innerHTML="<code>"+path+"</code>";
 $("#stale").checked=false;
 $("#criteria").innerHTML=rows.map(([title,description,passed])=>'<label><input type="checkbox" '+(passed?"checked":"")+'><span><strong>'+title+'</strong>'+description+'</span></label>').join("");
 document.querySelectorAll("#examples button").forEach((b,i)=>b.setAttribute("aria-pressed",index===i));
 assess();
}
examples.forEach(([name],i)=>{
 const b=document.createElement("button");b.textContent=name;b.onclick=()=>example(i);$("#examples").append(b);
});
$("#reset").onclick=()=>example(sample);
$(".report").onchange=assess;
example(0);
