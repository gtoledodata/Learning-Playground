let deepStep=0,answerStep=0,experimentChoice=0,scheduleStep=0;
function stepSelector(names,active,action){
 return '<div class="steps guideControls">'+names.map((name,i)=>'<button class="step '+(active===i?'on':'')+'" aria-pressed="'+(active===i)+'" data-'+action+'="'+i+'">'+(i+1)+'. '+htmlEscape(name)+'</button>').join('')+'</div>';
}
function deeperLesson(l){
 const names=l[4].split('|');
 return '<details class="deeper" id="deepFlow"><summary>Go deeper into the technical flow</summary><p>'+l[3]+'</p>'+stepSelector(names,deepStep,'deep')+flowScene(l[0],deepStep)+'<p class="explain">'+l[5].split('|')[deepStep]+'</p><h3>How it connects</h3><p>'+l[8]+'</p></details>';
}
function guidedAnswer(id){
 const parts=answerGuides[id],part=parts[answerStep];
 return '<section class="guidedAnswer"><h3>Walk through the answer</h3>'+stepSelector(parts.map(x=>x[0]),answerStep,'answer')+answerScene(id,answerStep)+'<p class="storyDetail">'+htmlEscape(part[1])+'</p></section>';
}
function experiment(id){
 const lab=experiments[id], choice=lab.choices[experimentChoice];
 return '<section class="experiment"><span class="tag">Try a change</span><h3>'+htmlEscape(lab.question)+'</h3>'+stepSelector(lab.choices.map(x=>x.label),experimentChoice,'experiment')+termDiagram({stages:[choice.before,choice.label,choice.after]},2)+'<p class="explain">'+htmlEscape(choice.why)+'</p></section>';
}
const milestones=[
 ['December','Build the submission path','cloud','Send a test answer, store it and check the receipt. Use a local Python endpoint first, then add a queue worker and try delivering the same ticket twice.',['Test answer B','Save once','Read B back']],
 ['January','Operate the system','reliability','Describe the setup in Terraform, package a worker, and run its tests in CI. Queue more jobs than it can process and measure how long recovery takes.',['Ten tickets waiting','Inspect slow work','Queue drains']],
 ['February','Extend the data path','rag','Group synthetic exam records with SQL and PySpark, track a forecast experiment, then test whether a handbook assistant cites the right page.',['Ask about breaks','Find page 8','Check the citation']]
];
function scheduleProjects(){
 const [month,title,id,note,stages]=milestones[scheduleStep];
 return '<div class="panel"><h2>Practice through February</h2>'+stepSelector(milestones.map(x=>x[0]),scheduleStep,'schedule')+'<div class="opening"><div class="lessonPicture pic-'+id+'">'+illustration(id)+'</div><div><span class="tag">'+month+'</span><h3>'+title+'</h3><p>'+note+'</p></div></div>'+termDiagram({stages},2)+link(id,'Study this example')+'</div>';
}
