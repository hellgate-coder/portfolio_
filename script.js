/* Fills the page from content.js. You normally don't need to edit this file. */
(function () {
  var P = window.PORTFOLIO;
  if (!P) return;

  function $(id) { return document.getElementById(id); }

  // Create an element with optional class and text. Text is always set with
  // textContent, so nothing you type can break the page markup.
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function link(href, text, extra) {
    var a = el("a", extra || "", text);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function pretty(url) {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }

  var p = P.person;

  // Identity
  var initials = p.initials || p.name.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2);
  if (p.photo) {
    var img = el("img", "", "");
    img.src = p.photo;
    img.alt = p.name;
    $("mark").classList.add("has-photo");
    $("mark").appendChild(img);
  } else {
    $("mark").textContent = initials;
  }
  $("name").textContent = p.name;
  $("role").textContent = p.role;
  $("location").textContent = p.location;
  $("updated").textContent = p.updated || "";
  $("availability").textContent = p.availability || "";
  $("headline").textContent = p.headline;
  $("foot-name").textContent = "© " + new Date().getFullYear() + " " + p.name;
  document.title = p.name + " — Portfolio";

  // Hero links
  var heroLinks = $("hero-links");
  if (p.resume) heroLinks.appendChild(link(p.resume, "Download résumé", "btn"));
  if (p.email) heroLinks.appendChild(link("#contact", "Get in touch", "btn ghost"));

  // About
  var aboutBody = $("about-body");
  P.about.forEach(function (t) { aboutBody.appendChild(el("p", "", t)); });

  // Experience
  var expList = $("experience-list");
  P.experience.forEach(function (job) {
    var li = el("li", "entry");
    li.appendChild(el("div", "when", job.period));
    var body = el("div", "what");
    var top = el("div", "what-top");
    top.appendChild(el("h3", "", job.role));
    if (job.type) top.appendChild(el("span", "tag", job.type));
    body.appendChild(top);
    body.appendChild(el("p", "org", job.company + (job.location ? " · " + job.location : "")));
    if (job.points && job.points.length) {
      var ul = el("ul", "points");
      job.points.forEach(function (pt) { ul.appendChild(el("li", "", pt)); });
      body.appendChild(ul);
    }
    li.appendChild(body);
    expList.appendChild(li);
  });

  // Projects
  var projList = $("project-list");
  P.projects.forEach(function (pr, i) {
    var li = el("li", "project");
    var head = el("div", "project-head");
    head.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
    head.appendChild(el("h3", "", pr.title));
    if (pr.status) head.appendChild(el("span", "status s-" + pr.status.replace(/\s+/g, "-"), pr.status));
    li.appendChild(head);

    var meta = [pr.role, pr.year].filter(Boolean).join(" · ");
    if (meta) li.appendChild(el("p", "project-meta", meta));

    li.appendChild(el("p", "project-summary", pr.summary));
    if (pr.points && pr.points.length) {
      var pts = el("ul", "points");
      pr.points.forEach(function (pt) { pts.appendChild(el("li", "", pt)); });
      li.appendChild(pts);
    }
    if (pr.details) li.appendChild(el("p", "project-details", pr.details));

    if (pr.stack && pr.stack.length) {
      li.appendChild(el("p", "stack", pr.stack.join("  /  ")));
    }

    var links = pr.links || {};
    var linkRow = el("div", "project-links");
    if (links.live) linkRow.appendChild(link(links.live, "Live site ↗"));
    if (links.repo) linkRow.appendChild(link(links.repo, "Source code ↗"));
    if (links.writeup) linkRow.appendChild(link(links.writeup, "Write-up ↗"));
    if (linkRow.children.length) li.appendChild(linkRow);

    projList.appendChild(li);
  });

  // Education
  var eduList = $("education-list");
  P.education.forEach(function (ed) {
    var li = el("li", "entry");
    li.appendChild(el("div", "when", ed.period));
    var body = el("div", "what");
    body.appendChild(el("h3", "", ed.degree));
    body.appendChild(el("p", "org", ed.school + (ed.location ? " · " + ed.location : "")));
    if (ed.notes) body.appendChild(el("p", "note", ed.notes));
    li.appendChild(body);
    eduList.appendChild(li);
  });

  // Skills
  var skillList = $("skill-list");
  Object.keys(P.skills).forEach(function (group) {
    if (!P.skills[group] || !P.skills[group].length) return;
    skillList.appendChild(el("dt", "", group));
    skillList.appendChild(el("dd", "", P.skills[group].join(", ")));
  });

  // Recognition
  var recList = $("recognition-list");
  (P.recognition || []).forEach(function (r) {
    var li = el("li");
    li.appendChild(el("span", "rec-title", r.title));
    li.appendChild(el("span", "rec-by", (r.by ? r.by : "") + (r.year ? "  " + r.year : "")));
    recList.appendChild(li);
  });
  if (!recList.children.length) recList.remove();

  // Contact
  if (p.email) {
    $("mail").textContent = p.email;
    $("mail").href = "mailto:" + p.email;
  } else {
    $("mail").remove();
  }
  var cl = $("contact-links");
  if (p.phone) cl.appendChild(link("tel:" + p.phone.replace(/\s+/g, ""), p.phone));
  if (p.github) cl.appendChild(link(p.github, "GitHub"));
  if (p.linkedin) cl.appendChild(link(p.linkedin, "LinkedIn"));
  if (p.website) cl.appendChild(link(p.website, "Website"));
  if (p.resume) cl.appendChild(link(p.resume, "Résumé (PDF)"));

  // Hide empty sections so a missing part never shows an empty heading
  ["experience", "projects", "education", "skills"].forEach(function (id) {
    var sec = $(id);
    var body = sec.querySelector("ol, ul, dl");
    if (!body || !body.children.length) sec.remove();
  });

  // Scroll reveal: sections fade in as they enter the view
  document.documentElement.classList.add("js");
  var revealTargets = document.querySelectorAll(".hero, .block");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (node) { node.classList.add("reveal"); io.observe(node); });
  } else {
    revealTargets.forEach(function (node) { node.classList.add("in"); });
  }
})();
