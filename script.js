
// ---- Edit these ----
var NAME = "Rupesh Kumar Srigadha";
var EMAIL = "sjsusmi@gmail.com";
// --------------------

var $ = function(i) {
  return document.getElementById(i);
};

var R = function(a,b) {
  return a + Math.random() * (b-a);
};

var lotus = function(s) {
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100"><use href="#lotus"/></svg>';
};

// Birthday name
$("n1").dataset.split = NAME + "!";
$("n2").dataset.split = NAME + "!";

document.title = "Happy Birthday, " + NAME + "!";

// Split text animation
document.querySelectorAll("[data-split]").forEach(function(el) {
  var i = 0;

  el.dataset.split.split(" ").forEach(function(word, wi) {
    if(wi) el.appendChild(document.createTextNode(" "));

    var w = document.createElement("span");
    w.className = "w";

    word.split("").forEach(function(c) {
      var s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", i++);
      s.textContent = c;
      w.appendChild(s);
    });

    el.appendChild(w);
    i++;
  });
});

// Floating lotus petals
var P = $("petals"), k;

for(k=0;k<26;k++) {
  var d = document.createElement("div");
  d.className = "fl";
  d.style.left = R(0,100)+"%";
  d.style.animationDuration = R(9,18)+"s";
  d.style.animationDelay = -R(0,15)+"s";
  d.innerHTML = lotus(R(24,50));
  P.appendChild(d);
}

// Lotus row
for(k=0;k<7;k++) {
  var l = document.createElement("div");
  l.setAttribute("data-a","zoom");
  l.style.setProperty("--d",(k*.12)+"s");
  l.innerHTML = lotus(44);
  $("lrow").appendChild(l);
}

// Confetti
function confetti(sec,n) {
  for(var i=0;i<n;i++) {
    var c = document.createElement("div");
    c.className = "cf";
    c.style.left = R(0,100)+"%";
    c.style.background = "hsl("+R(0,360)+",90%,60%)";
    c.style.animationDuration = R(3,7)+"s";
    c.style.animationDelay = -R(0,6)+"s";
    sec.appendChild(c);
  }
}

confetti($("s1"),30);
confetti($("s6"),50);

// Final section decorations
for(k=0;k<9;k++) {
  var b = document.createElement("div");
  b.className = "bl";
  b.style.left = R(2,92)+"%";
  b.style.background = "hsl("+R(0,360)+",85%,60%)";
  b.style.animationDuration = R(7,13)+"s";
  b.style.animationDelay = -R(0,10)+"s";
  $("s6").appendChild(b);
}

// Sections and navigation
var m = $("m");
var secs = document.querySelectorAll("section");
var dots = $("dots");
var cat = $("cat");
var tm;

secs.forEach(function(s) {
  var d = document.createElement("i");

  d.onclick = function() {
    s.scrollIntoView({behavior:"smooth"});
  };

  dots.appendChild(d);
});

// Hero animation
function hero(on) {
  clearTimeout(tm);
  cat.classList.remove("stop");

  if(on) {
    tm = setTimeout(function() {
      cat.classList.add("stop");
    },1400);
  }
}

// =======================================
// VIDEO VARIABLES
// Declared before IntersectionObserver
// =======================================

var VIDEOS = [];

for(k=1;k<=9;k++) {
  VIDEOS.push("videos/Bday Video"+k+".mp4");
}

var NAMES = [];

var rail = $("rail");
var cards = [];
var vids = [];

var auto = false;
var inview = false;
var cur = 0;

// =======================================
// MAIN SECTION OBSERVER
// =======================================

var io = new IntersectionObserver(function(es) {

  es.forEach(function(e) {

    var i = [].indexOf.call(secs,e.target);

    if(e.isIntersecting) {

      e.target.classList.add("in");
      dots.children[i].classList.add("on");

      if(i===0) hero(true);

      // s5 is the video section.
      // Its index is 5 because s4a was added.
      if(e.target.id==="s5") {
        vidSection(true);
      }

    } else {

      e.target.classList.remove("in");
      dots.children[i].classList.remove("on");

      if(i===0) hero(false);

      if(e.target.id==="s5") {
        vidSection(false);
      }

    }

  });

},{root:m,threshold:.4});

secs.forEach(function(s) {
  io.observe(s);
});

// Progress bar
m.addEventListener("scroll",function() {
  var total = m.scrollHeight - m.clientHeight;

  $("bar").style.width =
    (total > 0 ? m.scrollTop/total*100 : 0)+"%";
});

// Next button
$("next").onclick = function() {
  $("s4").scrollIntoView({behavior:"smooth"});
};

// Minimum selectable date
$("date").min = new Date().toISOString().split("T")[0];

// =======================================
// EMAILJS - SEND BIRTHDAY WISH
// =======================================

$("send").onclick = function() {

  var w = $("wish").value.trim();
  var d = $("date").value;
  var t = $("time").value;

  if(!w || !d || !t) {

    $("msg").textContent =
      "Please add your wish, a date and a time first.";

    return;
  }

  $("send").disabled = true;
  $("msg").textContent = "Sending your wish... 💌";

  emailjs.send(
    "service_p1vffrf",
    "template_olbdibj",
    {
      person: NAME,
      wish: w,
      date: d,
      time: t,
      submittedAt: new Date().toLocaleString()
    }
  )

  .then(function() {

    $("msg").textContent =
      "Your wish has been sent successfully 💌";

    // Scroll to the NEW surprise message section
    setTimeout(function() {

      $("s4a").scrollIntoView({
        behavior:"smooth",
        block:"center"
      });

    },1800);

  })

  .catch(function(error) {

    console.error("EmailJS error:",error);

    $("msg").textContent =
      "Something went wrong. Please try again.";

    $("send").disabled = false;

  });

};

// =======================================
// VIDEO WISHES - 9 VIDEOS
// =======================================

VIDEOS.forEach(function(f,i) {

  var c = document.createElement("div");
  c.className = "slot";

  var v = document.createElement("video");

  v.controls = true;
  v.playsInline = true;
  v.preload = i===0 ? "auto" : "metadata";
  v.src = encodeURI(f);

  var cap = document.createElement("div");
  cap.className = "cap";
  cap.textContent = NAMES[i] ? "From "+NAMES[i] : "";

  c.appendChild(v);
  c.appendChild(cap);

  rail.appendChild(c);

  cards.push(c);
  vids.push(v);

  // Handle unavailable videos
  v.onerror = function() {

    v.failed = true;
    v.style.display = "none";

    c.insertAdjacentHTML(
      "beforeend",
      "<div>🎥 Wish #"+(i+1)+" coming soon</div>"
    );

    if(auto && inview && cur===i) {
      next(i);
    }

  };

  v.onplay = function() {
    auto = true;
  };

  v.onpause = function() {

    if(v.sys) {
      v.sys = false;
      return;
    }

    if(!v.ended) {
      auto = false;
    }

  };

  // Automatically play the next video
  v.onended = function() {

    if(auto && inview) {
      next(i);
    }

  };

});

// Pause video
function pauseV(i) {

  var v = vids[i];

  if(!v.paused) {
    v.sys = true;
    v.pause();
  }

}

// Play video
function play(i) {

  var v = vids[i];

  if(!v || v.failed) return;

  var p = v.play();

  if(p && p.catch) {

    p.catch(function() {

      if(v.failed) return;

      // Fallback: muted autoplay
      v.muted = true;

      var q = v.play();

      if(q && q.catch) {
        q.catch(function() {});
      }

      $("um").hidden = false;

    });

  }

}

// Move to a video
function goTo(j) {

  if(!cards[j]) return;

  rail.scrollTo({
    left:cards[j].offsetLeft,
    behavior:"smooth"
  });

}

// Play next available video
function next(i) {

  var j = i+1;

  while(j<vids.length && vids[j].failed) {
    j++;
  }

  if(j<vids.length) {

    goTo(j);

  } else {

    // All videos finished: final birthday screen
    $("s6").scrollIntoView({
      behavior:"smooth"
    });

  }

}

// =======================================
// VIDEO SECTION VISIBILITY
// =======================================

function vidSection(on) {

  inview = on;

  if(on) {

    // Start videos only after s5 becomes visible
    auto = true;

    var first = cur;

    while(first<vids.length && vids[first].failed) {
      first++;
    }

    if(first<vids.length) {
      cur = first;
      play(cur);
    }

  } else {

    // Pause videos when leaving s5
    vids.forEach(function(v,i) {
      pauseV(i);
    });

    $("um").hidden = true;

  }

}

// Sound button
$("um").onclick = function() {

  vids.forEach(function(v) {
    v.muted = false;
  });

  $("um").hidden = true;

};

// =======================================
// VIDEO SLIDE OBSERVER
// =======================================

var cio = new IntersectionObserver(function(es) {

  es.forEach(function(e) {

    var i = cards.indexOf(e.target);

    if(e.isIntersecting) {

      cur = i;

      if(inview) {

        auto = true;
        play(i);

      }

    } else {

      pauseV(i);

    }

  });

},{root:rail,threshold:.6});

cards.forEach(function(c) {
  cio.observe(c);
});

// =======================================
// MANUAL VIDEO NAVIGATION
// =======================================

// Previous video
$("pv").onclick = function() {

  goTo(Math.max(0,cur-1));

};

// Next video
$("nx").onclick = function() {

  goTo(Math.min(vids.length-1,cur+1));

};

// Keyboard navigation
document.addEventListener("keydown",function(e) {

  if(!inview) return;

  if(e.key==="ArrowRight") {
    goTo(Math.min(vids.length-1,cur+1));
  }

  if(e.key==="ArrowLeft") {
    goTo(Math.max(0,cur-1));
  }

});
