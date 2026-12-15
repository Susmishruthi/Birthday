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
// MAIN SECTION OBSERVER
// =======================================

var io = new IntersectionObserver(function(es) {

  es.forEach(function(e) {

    var i = [].indexOf.call(secs,e.target);

    if(e.isIntersecting) {

      e.target.classList.add("in");
      dots.children[i].classList.add("on");

      if(i===0) hero(true);

      // s5 is the video section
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

// Minimum selectable date
$("date").min = new Date().toISOString().split("T")[0];

// =======================================
// STICKERS AND REMINDERS
// =======================================

var STICKERS = {
  please: "assets/images.jpg",   // shown when he skips
  thumbs: "assets/cat1.jpg"      // shown when he responds
};
var stickerTimer;
var remindTimer;

// Creates the sticker, reminder and message elements (and their styles) if they are missing,
// so this works even if index.html or style.css were not updated.
function ensureUI() {

  if(!document.getElementById("ui-style")) {
    var st = document.createElement("style");
    st.id = "ui-style";
    st.textContent =
      "#msg3{min-height:1.4em;color:var(--gold)}" +
      ".need{border-color:#ff6b81!important;box-shadow:0 0 0 3px rgba(255,107,129,.35);animation:shake .4s}" +
      "@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}" +
      "#remind{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translate(-50%,30px);z-index:20;max-width:90vw;padding:12px 20px;border-radius:999px;background:#fff;color:#2b1055;font-weight:700;text-align:center;opacity:0;pointer-events:none;transition:.4s}" +
      "#remind.show{opacity:1;transform:translate(-50%,0)}" +
      "#sticker{position:fixed;left:50%;top:50%;width:min(62vw,280px);height:auto;transform:translate(-50%,-50%) scale(0);z-index:21;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.55);background:#fff;opacity:0;pointer-events:none;transition:transform .45s cubic-bezier(.2,1.4,.4,1),opacity .3s}" +
      "#sticker.show{opacity:1;transform:translate(-50%,-50%) scale(1)}";
    document.head.appendChild(st);
  }

  if(!$("remind")) {
    var r = document.createElement("div");
    r.id = "remind";
    r.setAttribute("role","alert");
    document.body.appendChild(r);
  }

  if(!$("sticker")) {
    var s = document.createElement("img");
    s.id = "sticker";
    s.alt = "";
    document.body.appendChild(s);
  }

  if(!$("msg3")) {
    var mm = document.createElement("div");
    mm.id = "msg3";
    mm.setAttribute("role","status");
    $("next").insertAdjacentElement("afterend", mm);
  }

}

ensureUI();

Object.keys(STICKERS).forEach(function(k) {
  new Image().src = STICKERS[k];
});

function sticker(kind) {
  var s = $("sticker");
  s.onerror = function() {
    console.warn("Sticker image not found:", s.src);
  };
  s.src = STICKERS[kind];
  s.classList.remove("show");
  void s.offsetWidth;
  s.classList.add("show");
  clearTimeout(stickerTimer);
  stickerTimer = setTimeout(function() {
    s.classList.remove("show");
  },1700);
}

function remind(text) {
  sticker("please");
  var r = $("remind");
  r.textContent = text;
  r.classList.add("show");
  clearTimeout(remindTimer);
  remindTimer = setTimeout(function() {
    r.classList.remove("show");
  },3800);
}

function flag(el) {
  el.classList.remove("need");
  void el.offsetWidth;
  el.classList.add("need");
}

["wish","date","time"].forEach(function(id) {
  $(id).addEventListener("input",function() {
    $(id).classList.remove("need");
  });
});

// =======================================
// REQUIRED SLIDES: wish (slide 3) and date + time (slide 4)
// =======================================

var wishSent = false;     // becomes true when the email is sent
var MAX_NUDGES = 2;       // times he is brought back to each slide
var nudges = {s3:0, s4:0};

// If he scrolls past an unfinished slide, bring him back with a reminder
function checkGates() {

  var gates = [
    {
      id: "s3",
      done: function() { return $("wish").value.trim() !== ""; },
      text: function() { return "Kindly fill in your wish before moving on 🥺🙏"; }
    },
    {
      id: "s4",
      done: function() { return wishSent; },
      text: function() {
        return ($("date").value && $("time").value)
          ? "Please press “Send my wish” so I receive it 🥺💌"
          : "Kindly choose a date and a time 🥺🙏";
      }
    }
  ];

  for(var n=0;n<gates.length;n++) {

    var g = gates[n];
    var sec = $(g.id);
    var pastIt = m.scrollTop > sec.offsetTop + sec.offsetHeight/2;

    if(pastIt && !g.done() && nudges[g.id] < MAX_NUDGES) {
      nudges[g.id]++;
      sec.scrollIntoView({behavior:"smooth"});
      remind(g.text());
      if(g.id === "s3") flag($("wish"));
      return;
    }

  }

}

var gateTimer;

m.addEventListener("scroll",function() {
  clearTimeout(gateTimer);
  gateTimer = setTimeout(checkGates,450);   // runs once scrolling has stopped
});

// Next button (slide 3)
$("next").onclick = function() {

  if(!$("wish").value.trim()) {
    flag($("wish"));
    sticker("please");
    $("msg3").textContent = "Kindly fill in your wish 🥺🙏";
    return;
  }

  $("msg3").textContent = "";
  sticker("thumbs");

  setTimeout(function() {
    $("s4").scrollIntoView({behavior:"smooth"});
  },1300);

};

// =======================================
// EMAILJS - SEND BIRTHDAY WISH
// =======================================

$("send").onclick = function() {

  var w = $("wish").value.trim();
  var d = $("date").value;
  var t = $("time").value;

  if(!w) {
    $("s3").scrollIntoView({behavior:"smooth"});
    flag($("wish"));
    remind("Your wish is empty. Kindly write it first 🥺🙏");
    return;
  }

  if(!d || !t) {
    if(!d) flag($("date"));
    if(!t) flag($("time"));
    sticker("please");
    $("msg").textContent = "Kindly choose both a date and a time 🥺🙏";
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

    wishSent = true;
    sticker("thumbs");

    $("msg").textContent =
      "Your wish has been sent successfully 💌";

    // Scroll to the surprise message section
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
// VIDEO WISHES: any number of videos
// Files: videos/Bday Video1.mp4, Bday Video2.mp4, ...
// =======================================

var VIDEO_PREFIX = "videos/Bday Video";
var VIDEO_EXT = ".mp4";
var MAX_GAP = 3;   // Stop looking after this many missing numbers
var NAMES = [];    // Optional: ["Anil", "Priya"]

var rail = $("rail");
var cards = [], vids = [];
var cur = 0, inview = false, probing = true;
var after = $("s5").nextElementSibling;


// Move to the next section
function goAfter() {
  if(after) after.scrollIntoView({behavior:"smooth"});
}


// Show arrows only when there is more than one video
function updateUI() {
  var many = vids.length > 1;

  ["pv","nx"].forEach(function(id) {
    $(id).style.display = many ? "" : "none";
  });

  var n = document.querySelector("#s5 .note");
  if(n) n.style.display = many ? "" : "none";
}


// Pause a video
function pauseV(i) {
  var v = vids[i];
  if(v && !v.paused) v.pause();
}


// Play a video
function play(i) {
  var v = vids[i];
  if(!v) return;

  var p = v.play();

  if(p && p.catch) {
    p.catch(function() {
      // If autoplay with sound is blocked, try muted playback
      v.muted = true;
      var q = v.play();
      if(q && q.catch) q.catch(function() {});
    });
  }
}


// Navigate to a particular video
function goTo(j) {
  if(j < 0 || j >= cards.length) return;

  rail.scrollTo({
    left: cards[j].offsetLeft,
    behavior:"smooth"
  });
}


// When a video ends, play the next one
function next(i) {
  if(i + 1 < cards.length) {
    goTo(i + 1);
  } else {
    goAfter();
  }
}


// Observe which video is visible
var cio = new IntersectionObserver(function(es) {
  es.forEach(function(e) {
    var i = cards.indexOf(e.target);

    if(i === -1) return;

    if(e.isIntersecting) {
      cur = i;
      if(inview) play(i);
    } else {
      pauseV(i);
    }
  });
}, {
  root: rail,
  threshold: 0.6
});


// =======================================
// ADD VIDEO + DOWNLOAD BUTTON
// =======================================

function addVideo(v, k) {
  var i = cards.length;

  var c = document.createElement("div");
  c.className = "slot";

  // Video caption
  var cap = document.createElement("div");
  cap.className = "cap";
  cap.textContent = NAMES[k-1] ? "From " + NAMES[k-1] : "";

  // Video settings
  v.preload = i === 0 ? "auto" : "metadata";

  v.onended = function() {
    if(inview) next(i);
  };

  v.onerror = function() {
    if(inview && cur === i) next(i);
  };

  // Add video and caption
  c.appendChild(v);
  c.appendChild(cap);


  // =======================================
  // DOWNLOAD BUTTON
  // =======================================

  var downloadBtn = document.createElement("button");

  downloadBtn.className = "download-video";
  downloadBtn.type = "button";
  downloadBtn.textContent = "⬇ Download Video";

  downloadBtn.onclick = function() {
    var videoURL = v.currentSrc || v.src;

    if(!videoURL) {
      alert("Video is not available!");
      return;
    }

    var link = document.createElement("a");

    link.href = videoURL;
    link.download = "Birthday-Wish-" + k + ".mp4";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  c.appendChild(downloadBtn);


  // Add card to slider
  rail.appendChild(c);

  cards.push(c);
  vids.push(v);

  cio.observe(c);

  updateUI();

  // Play the first video if section is already visible
  if(i === 0 && inview) {
    cur = 0;
    play(0);
  }
}


// =======================================
// FINISH SEARCHING FOR VIDEOS
// =======================================

function finishProbe() {
  probing = false;

  if(vids.length === 0) {
    rail.innerHTML =
      '<div class="slot"><div style="padding:24px;font-size:1.3rem">🎥 Birthday wishes coming soon!</div></div>';

    if(inview) setTimeout(goAfter, 1500);
  }

  updateUI();
}


// =======================================
// AUTOMATICALLY FIND VIDEO FILES
// =======================================

function probe(k, miss) {

  if(miss >= MAX_GAP) {
    finishProbe();
    return;
  }

  var v = document.createElement("video");

  v.controls = true;
  v.playsInline = true;
  v.preload = "metadata";

  var done = false;

  function ok() {
    if(done) return;
    done = true;

    addVideo(v, k);
    probe(k + 1, 0);
  }

  function bad() {
    if(done) return;
    done = true;

    v.removeAttribute("src");
    v.load();

    probe(k + 1, miss + 1);
  }

  v.addEventListener("loadedmetadata", ok);
  v.addEventListener("error", bad);

  setTimeout(bad, 20000);

  v.src = encodeURI(VIDEO_PREFIX + k + VIDEO_EXT);
}


// =======================================
// VIDEO SECTION VISIBILITY
// =======================================

function vidSection(on) {
  inview = on;

  if(on) {
    if(vids.length) {
      goTo(cur);
      play(cur);
    } else if(!probing) {
      setTimeout(goAfter, 1500);
    }
  } else {
    vids.forEach(function(v, i) {
      pauseV(i);
    });
  }
}


// =======================================
// PREVIOUS / NEXT BUTTONS
// =======================================

$("pv").onclick = function() {
  if(cur > 0) goTo(cur - 1);
};

$("nx").onclick = function() {
  if(cur < cards.length - 1) {
    goTo(cur + 1);
  } else {
    goAfter();
  }
};


// =======================================
// KEYBOARD NAVIGATION
// =======================================

document.addEventListener("keydown", function(e) {
  if(!inview) return;

  if(e.key === "ArrowRight") $("nx").click();
  if(e.key === "ArrowLeft") $("pv").click();
});


// =======================================
// INITIALIZE
// =======================================

updateUI();
probe(1, 0);
