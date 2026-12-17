function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function $(id) { return document.getElementById(id); }

/* brand and names */
(function () {
  var full = PROFILE.first + " " + PROFILE.last;
  $("brand").innerHTML = esc(PROFILE.first) + "<i></i>" + esc(PROFILE.last);
  $("hero-name").textContent = full;
  $("card-name").textContent = full;
  $("foot-name").textContent = full;
  $("initials").textContent = PROFILE.initials || (PROFILE.first[0] + PROFILE.last[0]).toUpperCase();
  if (PROFILE.photo) { $("initials").innerHTML = '<img src="' + esc(PROFILE.photo) + '" alt="' + esc(full) + '">'; }
  if (PROFILE.resumeUrl) { $("cv").href = PROFILE.resumeUrl; $("cv").target = "_blank"; $("cv").rel = "noopener"; }
})();

/* projects */
var grid = $("projects-grid");
PROJECTS.forEach(function (p, i) {
  var b = document.createElement("button");
  b.type = "button"; b.className = "pcard"; b.setAttribute("data-i", i);
  b.innerHTML = '<div class="phead"><h3>' + esc(p.title) + '</h3><span class="badge' + (p.warm ? " warm" : "") + '">' + esc(p.badge) + '</span></div>' +
    '<div class="thumb">' + THUMBS[p.thumb] + '</div><p>' + esc(p.short) + '</p>' +
    '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
    '<span class="more">Click to view details →</span>';
  grid.appendChild(b);
});

/* modal */
var modal = $("modal"), lastFocus = null;
function openModal(i) {
  var p = PROJECTS[i]; lastFocus = document.activeElement;
  $("sheet").innerHTML = '<header><div><span class="badge' + (p.warm ? " warm" : "") + '">' + esc(p.badge) + '</span><h3 id="m-title" style="margin-top:10px">' + esc(p.title) + '</h3></div><button class="x" type="button" id="m-x" aria-label="Close">×</button></header>' +
    '<div><h4>Overview</h4><p>' + esc(p.about) + '</p></div>' +
    '<div><h4>What it covers</h4><ul>' + p.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>' +
    '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
    '<div><a class="btn solid" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.linkLabel) + ' →</a></div>';
  modal.hidden = false;
  $("m-x").addEventListener("click", closeModal);
  $("m-x").focus();
}
function closeModal() { modal.hidden = true; if (lastFocus) { try { lastFocus.focus(); } catch (e) {} } }
grid.addEventListener("click", function (e) { var c = e.target.closest(".pcard"); if (c) openModal(+c.getAttribute("data-i")); });
modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* skills */
var tabs = $("tabs"), bars = $("bars"), names = Object.keys(SKILLS);
function showTab(name) {
  Array.prototype.forEach.call(tabs.children, function (t) { t.setAttribute("aria-selected", t.textContent === name ? "true" : "false"); });
  bars.innerHTML = SKILLS[name].map(function (s) {
    var lv = LEVELS[s[1]];
    return '<div class="bar-row"><div class="bar-top"><span>' + esc(s[0]) + '</span><b>' + lv[0] + '</b></div><div class="track"><div class="fill" style="width:' + lv[1] + '%"></div></div></div>';
  }).join("");
}
names.forEach(function (n) {
  var t = document.createElement("button");
  t.type = "button"; t.className = "tab"; t.setAttribute("role", "tab"); t.textContent = n;
  t.addEventListener("click", function () { showTab(n); });
  tabs.appendChild(t);
});
showTab(names[0]);

/* certificates */
$("certs").innerHTML = CERTS.map(function (c) {
  var box = c[2] ? '<div class="img has"><img src="' + esc(c[2]) + '" alt="' + esc(c[1]) + ' certificate"></div>' : '<div class="img"><svg class="i"><use href="#i-doc"/></svg><span>Add certificate image</span></div>';
  return '<div class="cert">' + box + '<div class="body"><span class="badge' + (c[0].indexOf("Google") === 0 ? " warm" : "") + '">' + esc(c[0]).toUpperCase() + '</span><h3>' + esc(c[1]) + '</h3></div></div>';
}).join("");

/* copy helpers */
function copyText(text, onDone, onFail) {
  try { navigator.clipboard.writeText(text).then(onDone, onFail); } catch (e) { onFail(); }
}
function selectNode(el) { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (b) {
  b.addEventListener("click", function () {
    var el = $(b.getAttribute("data-copy"));
    copyText(el.textContent.trim(), function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1400); }, function () { selectNode(el); });
  });
});
$("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var msg = "Name: " + $("f-name").value + "\nEmail: " + $("f-email").value + "\nSubject: " + $("f-sub").value + "\n\n" + $("f-msg").value;
  copyText(msg, function () { $("status").textContent = "Message copied. Paste it into an email to " + $("c-email").textContent.trim() + "."; },
    function () { $("status").textContent = "Copy was blocked here. Select your text and copy it manually."; });
});

/* active nav link */
if ("IntersectionObserver" in window) {
  var linkEls = Array.prototype.slice.call(document.querySelectorAll("#links a:not(.cv)"));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { linkEls.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); }); }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["about", "projects", "skills", "certifications", "contact"].forEach(function (id) { io.observe($(id)); });
}
