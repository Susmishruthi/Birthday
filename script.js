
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


function next(i) {

  var j = findAvailable(i + 1, 1);

  if(j !== -1) {

    goTo(j);

  } else {

    // Final video finished: move to birthday finale
    $("s6").scrollIntoView({
      behavior: "smooth"
    });

  }

}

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
// VIDEO WISHES - DYNAMIC VIDEO COUNT
// =======================================

var cards = [];
var vids = [];
var cur = 0;
var auto = false;
var inview = false;

var rail = $("rail");

// Find next available video in either direction
function findAvailable(start, direction) {

  var j = start;

  while(j >= 0 && j < vids.length) {

    var v = vids[j];

    if(v && !v.failed) {
      return j;
    }

    j += direction;
  }

  return -1;

}
// Create all video slides dynamically
VIDEOS.forEach(function(f, i) {

  var c = document.createElement("div");
  c.className = "slot";

  var v = document.createElement("video");

  v.controls = true;
  v.playsInline = true;
  v.preload = i === 0 ? "auto" : "metadata";
  v.src = encodeURI(f);

  var cap = document.createElement("div");
  cap.className = "cap";
  cap.textContent = NAMES[i] ? "From " + NAMES[i] : "";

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
      "<div>🎥 Wish #" + (i + 1) + " coming soon</div>"
    );
    // If this was the current video, skip to the next available one
    if(inview && cur === i) {
      next(i);
    }
  };
  // Automatically play the next available video
  v.onended = function() {
    if(inview) {
      next(i);
    }
  };
});

// Handle an empty video list
if(vids.length === 0) {

  rail.textContent = "🎥 Birthday wishes coming soon!";

}

// =======================================
// PAUSE VIDEO
// =======================================

function pauseV(i) {

  var v = vids[i];

  if(v && !v.paused) {
    v.sys = true;
    v.pause();
  }

}

// =======================================
// PLAY VIDEO
// =======================================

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

// =======================================
// MOVE TO VIDEO
// =======================================

function goTo(j) {

  if(j < 0 || j >= cards.length) return;

  if(vids[j].failed) return;

  rail.scrollTo({
    left: cards[j].offsetLeft,
    behavior: "smooth"
  });

}

// =======================================
// NEXT AVAILABLE VIDEO
// =======================================

function next(i) {

  var j = findAvailable(i + 1, 1);

  if(j !== -1) {

    goTo(j);

  } else {

    // Final wish finished: move to the next birthday section
    auto = false;

    $("s6").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

}
// =======================================
// VIDEO SECTION VISIBILITY
// =======================================
function vidSection(on) {

  inview = on;

  if(on) {

    auto = true;

    // Find the first available video, starting from current position
    var first = findAvailable(cur, 1);

    if(first !== -1) {

      cur = first;
      goTo(first);
      play(first);

    } else {

      // No available videos: move to the next section
      $("s6").scrollIntoView({
        behavior: "smooth"
      });

    }

  } else {

    vids.forEach(function(v, i) {
      pauseV(i);
    });

    $("um").hidden = true;

  }

}

// =======================================
// SOUND BUTTON
// =======================================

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

    if(i === -1) return;

    if(e.isIntersecting) {

      cur = i;

      if(inview && !vids[i].failed) {

        auto = true;
        play(i);

      }

    } else {

      pauseV(i);

    }

  });

}, {
  root: rail,
  threshold: 0.6
});

cards.forEach(function(c) {
  cio.observe(c);
});

// =======================================
// MANUAL VIDEO NAVIGATION
// =======================================

// Previous available video
$("pv").onclick = function() {

  var j = findAvailable(cur - 1, -1);

  if(j !== -1) {
    goTo(j);
  }

};

// Next available video
$("nx").onclick = function() {

  var j = findAvailable(cur + 1, 1);

  if(j !== -1) {
    goTo(j);
  } else {
    $("s6").scrollIntoView({
      behavior: "smooth"
    });
  }

};

// =======================================
// KEYBOARD NAVIGATION
// =======================================

document.addEventListener("keydown", function(e) {

  if(!inview) return;

  if(e.key === "ArrowRight") {
    $("nx").click();
  }

  if(e.key === "ArrowLeft") {
    $("pv").click();
  }

});
