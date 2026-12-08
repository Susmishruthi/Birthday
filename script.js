// ---- Edit these ----
var NAME = "Rupesh Kumar Srigadha";       // birthday person’s name
var EMAIL = "sjsusmi@gmail.com";  // where his answers are sent
// --------------------
var $ = function(i){return document.getElementById(i)};
var R = function(a,b){return a+Math.random()*(b-a)};
var lotus = function(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100"><use href="#lotus"/></svg>'};
$("n1").dataset.split = NAME + "!"; $("n2").dataset.split = NAME + "!";
document.title = "Happy Birthday, " + NAME + "!";
document.querySelectorAll("[data-split]").forEach(function(el){
  var i = 0;
  el.dataset.split.split(" ").forEach(function(word, wi){
    if(wi) el.appendChild(document.createTextNode(" "));
    var w = document.createElement("span"); w.className = "w";
    word.split("").forEach(function(c){
      var s = document.createElement("span"); s.className = "ch"; s.style.setProperty("--i", i++);
      s.textContent = c; w.appendChild(s);
    });
    el.appendChild(w);
    i++;
  });
});
var P = $("petals"), k;
for(k=0;k<26;k++){var d=document.createElement("div");d.className="fl";d.style.left=R(0,100)+"%";
  d.style.animationDuration=R(9,18)+"s";d.style.animationDelay=-R(0,15)+"s";d.innerHTML=lotus(R(24,50));P.appendChild(d);}
for(k=0;k<7;k++){var l=document.createElement("div");l.setAttribute("data-a","zoom");l.style.setProperty("--d",(k*.12)+"s");l.innerHTML=lotus(44);$("lrow").appendChild(l);}
function confetti(sec,n){for(var i=0;i<n;i++){var c=document.createElement("div");c.className="cf";
  c.style.left=R(0,100)+"%";c.style.background="hsl("+R(0,360)+",90%,60%)";
  c.style.animationDuration=R(3,7)+"s";c.style.animationDelay=-R(0,6)+"s";sec.appendChild(c);}}
confetti($("s1"),30);confetti($("s6"),50);
for(k=0;k<9;k++){var b=document.createElement("div");b.className="bl";b.style.left=R(2,92)+"%";
  b.style.background="hsl("+R(0,360)+",85%,60%)";b.style.animationDuration=R(7,13)+"s";b.style.animationDelay=-R(0,10)+"s";$("s6").appendChild(b);}
var m=$("m"), secs=document.querySelectorAll("section"), dots=$("dots"), cat=$("cat"), tm;
secs.forEach(function(s){var d=document.createElement("i");d.onclick=function(){s.scrollIntoView({behavior:"smooth"})};dots.appendChild(d);});
function hero(on){clearTimeout(tm);cat.classList.remove("stop");if(on)tm=setTimeout(function(){cat.classList.add("stop")},1400);}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  var i=[].indexOf.call(secs,e.target);
  if(e.isIntersecting){e.target.classList.add("in");dots.children[i].classList.add("on");if(i===0)hero(true);if(i===4)vidSection(true);}
  else{e.target.classList.remove("in");dots.children[i].classList.remove("on");if(i===0)hero(false);if(i===4)vidSection(false);}
})},{root:m,threshold:.4});
secs.forEach(function(s){io.observe(s)});
m.addEventListener("scroll",function(){$("bar").style.width=(m.scrollTop/(m.scrollHeight-m.clientHeight)*100)+"%"});
$("next").onclick=function(){secs[3].scrollIntoView({behavior:"smooth"})};
$("date").min=new Date().toISOString().split("T")[0];
// =======================================
// GOOGLE APPS SCRIPT WEB APP URL
// =======================================

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxZvY0opm9xNWOPuZfOLIyYuHz7R8byk7TD4hYu625TPtK2MkeFFA3jZ5XlAiyEI_CwXg/exec";

$("send").onclick = async function () {

  var w = $("wish").value.trim();
  var d = $("date").value;
  var t = $("time").value;

  if (!w || !d || !t) {
    $("msg").textContent =
      "Please add your wish, a date and a time first.";
    return;
  }

  $("msg").textContent = "Sending your wish... 💌";

  try {

    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: NAME,
        wish: w,
        date: d,
        time: t,
        submittedAt: new Date().toLocaleString()
      })
    });

    $("msg").textContent =
      "Your wish has been sent successfully 💛";

    $("wish").value = "";
    $("date").value = "";
    $("time").value = "";

    setTimeout(function () {
      secs[4].scrollIntoView({
        behavior: "smooth"
      });
    }, 1800);

  } catch (err) {

    console.error(err);

    $("msg").textContent =
      "Unable to send your wish. Please try again.";

  }
};

// ---- Video wishes: 9 videos, autoplay in order ----
var VIDEOS=[];for(k=1;k<=9;k++)VIDEOS.push("videos/Bday Video"+k+".mp4");
var NAMES=[]; // optional: ["Anil","Priya",...] shows "From ..." on each video
var rail=$("rail"),cards=[],vids=[],auto=false,inview=false,cur=0;
VIDEOS.forEach(function(f,i){
  var c=document.createElement("div");c.className="slot";
  var v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload=i===0?"auto":"metadata";v.src=encodeURI(f);
  var cap=document.createElement("div");cap.className="cap";cap.textContent=NAMES[i]?"From "+NAMES[i]:"";
  c.appendChild(v);c.appendChild(cap);rail.appendChild(c);cards.push(c);vids.push(v);
  v.onerror=function(){v.failed=true;v.style.display="none";c.insertAdjacentHTML("beforeend","<div>🎥 Wish #"+(i+1)+" coming soon</div>");if(auto&&inview&&cur===i)next(i);};
  v.onplay=function(){auto=true;};
  v.onpause=function(){if(v.sys){v.sys=false;return;}if(!v.ended)auto=false;};
  v.onended=function(){if(auto&&inview)next(i);};
});
function pauseV(i){var v=vids[i];if(!v.paused){v.sys=true;v.pause();}}
function play(i){var v=vids[i];if(v.failed)return;var p=v.play();
  if(p&&p.catch)p.catch(function(){if(v.failed)return;v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){});$("um").hidden=false;});}
function goTo(j){rail.scrollTo({left:cards[j].offsetLeft,behavior:"smooth"});}
function next(i){var j=i+1;while(j<vids.length&&vids[j].failed)j++;
  if(j<vids.length)goTo(j);else secs[5].scrollIntoView({behavior:"smooth"});}
function vidSection(on){inview=on;
  if(on){auto=true;play(cur);}else{vids.forEach(function(v,i){pauseV(i)});$("um").hidden=true;}}
$("um").onclick=function(){vids.forEach(function(v){v.muted=false});$("um").hidden=true;};
var cio=new IntersectionObserver(function(es){es.forEach(function(e){
  var i=cards.indexOf(e.target);
  if(e.isIntersecting){cur=i;if(inview){auto=true;play(i);}}
  else pauseV(i);
})},{root:rail,threshold:.6});
cards.forEach(function(c){cio.observe(c)});

// manual browsing: arrow buttons and keyboard (auto play stays the default)
$("pv").onclick=function(){goTo(Math.max(0,cur-1))};
$("nx").onclick=function(){goTo(Math.min(vids.length-1,cur+1))};
document.addEventListener("keydown",function(e){if(!inview)return;
  if(e.key==="ArrowRight")goTo(Math.min(vids.length-1,cur+1));
  if(e.key==="ArrowLeft")goTo(Math.max(0,cur-1));});
