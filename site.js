"use strict";
const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));}
const input=document.querySelector("#worldsearch,#issuesearch"),level=document.querySelector("#levelselect"),results=document.querySelector("[data-results]");
function filter(){const query=(input?.value||"").trim().toLowerCase(),stage=level?.value||"";let n=0;document.querySelectorAll("[data-book]").forEach(b=>{const match=(!query||b.dataset.search.toLowerCase().includes(query))&&(!stage||b.dataset.level.includes(stage));b.hidden=!match;if(match)n++;});document.querySelectorAll("[data-book-group]").forEach(g=>{g.hidden=!g.querySelector("[data-book]:not([hidden])");});if(results)results.textContent="顯示 "+n+" 項讀物";}
if(input){input.addEventListener("input",filter);level?.addEventListener("change",filter);filter();}
const tabs=[...document.querySelectorAll("[data-game-tab]")];
tabs.forEach(t=>t.addEventListener("click",()=>{tabs.forEach(a=>a.setAttribute("aria-pressed",String(a===t)));document.querySelectorAll("[data-quiz]").forEach(g=>g.hidden=g.id!==t.dataset.gameTab);}));
document.querySelectorAll("[data-quiz]").forEach(quiz=>{
 const questions=[...quiz.querySelectorAll(".question")],progress=quiz.querySelector(".quizprogress"),bar=quiz.querySelector(".progress-track"),next=quiz.querySelector(".next-question"),result=quiz.querySelector(".quizresult");
 let current=0,answered=0,correct=0;
 function update(){progress.textContent="答對 "+correct+" 題 · 已作答 "+answered+" / "+questions.length;bar.setAttribute("aria-valuenow",String(answered));bar.firstElementChild.style.width=String(answered/questions.length*100)+"%";}
 function show(i){current=i;questions.forEach((q,j)=>q.hidden=j!==i);next.hidden=false;next.disabled=questions[i].dataset.answered!=="true";next.textContent=i===questions.length-1?"查看結果":"下一題";result.hidden=true;}
 questions.forEach(q=>{const options=[...q.querySelectorAll("[data-choice]")],feedback=q.querySelector(".feedback"),explanation=feedback.textContent;
  q.dataset.explanation=explanation;
  options.forEach(b=>b.addEventListener("click",()=>{if(q.dataset.answered==="true")return;const ok=b.dataset.choice===q.dataset.answer;q.dataset.answered="true";answered++;if(ok)correct++;options.forEach(o=>{o.disabled=true;if(o.dataset.choice===q.dataset.answer)o.classList.add("correct");});if(!ok)b.classList.add("wrong");feedback.textContent=(ok?"答對了！":"再想想。正確答案："+options[Number(q.dataset.answer)].lastElementChild.textContent+"。")+explanation;feedback.hidden=false;next.disabled=false;update();}));
 });
 next.addEventListener("click",()=>{if(questions[current].dataset.answered!=="true")return;if(current<questions.length-1){show(current+1);questions[current].querySelector("button").focus();}else{questions.forEach(q=>q.hidden=true);result.replaceChildren();const score=document.createElement("strong");score.textContent=correct+" / "+questions.length;const msg=document.createElement("p");msg.textContent=correct===questions.length?"全對！你已完成這項挑戰。":correct>=7?"做得不錯！可以重新挑戰，看看能否全對。":"每一題都是練習的機會。重新挑戰，再想一次。";result.append(score,msg);result.hidden=false;next.hidden=true;quiz.querySelector(".reset").focus();}});
 quiz.querySelector(".reset").addEventListener("click",()=>{answered=0;correct=0;questions.forEach(q=>{delete q.dataset.answered;q.querySelectorAll("[data-choice]").forEach(b=>{b.disabled=false;b.classList.remove("correct","wrong");});const f=q.querySelector(".feedback");f.hidden=true;f.textContent=q.dataset.explanation;});show(0);update();questions[0].querySelector("button").focus();});
 show(0);update();
});
