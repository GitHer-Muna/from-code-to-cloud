(function () {
  var p = window.PROFILE;
  if (!p) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function setText(id, value) {
    var n = document.getElementById(id);
    if (n) n.textContent = value;
  }

  document.title = p.name + " | Portfolio";
  setText("brand", p.name);
  setText("hero-name", p.name);
  setText("hero-role", p.role);
  setText("hero-tagline", p.tagline);
  if (p.location) setText("hero-location", p.location);
  else document.getElementById("hero-location").remove();
  setText("footer-name", p.name);
  setText("year", new Date().getFullYear());

  var about = document.getElementById("about-text");
  p.about.forEach(function (t) { about.appendChild(el("p", "", t)); });

  var skills = document.getElementById("skills-grid");
  p.skills.forEach(function (g) {
    var card = el("div", "card");
    card.appendChild(el("h3", "", g.group));
    var list = el("ul", "chips");
    g.items.forEach(function (i) { list.appendChild(el("li", "", i)); });
    card.appendChild(list);
    skills.appendChild(card);
  });

  var projects = document.getElementById("projects-grid");
  p.projects.forEach(function (pr) {
    var card = el("article", "card project");
    card.appendChild(el("h3", "", pr.title));
    card.appendChild(el("p", "", pr.description));
    var tags = el("ul", "chips small");
    pr.tags.forEach(function (t) { tags.appendChild(el("li", "", t)); });
    card.appendChild(tags);
    if (pr.link) {
      var a = el("a", "link", "View project →");
      a.href = pr.link;
      if (/^https?:/.test(pr.link)) { a.target = "_blank"; a.rel = "noopener"; }
      card.appendChild(a);
    }
    projects.appendChild(card);
  });

  var journey = document.getElementById("journey-list");
  p.journey.forEach(function (j) {
    var li = el("li");
    li.appendChild(el("span", "when", j.when));
    li.appendChild(el("span", "what", j.what));
    journey.appendChild(li);
  });

  var contact = document.getElementById("contact-links");
  var contactLinks = [];
  if (p.links.email) contactLinks.push(["Email", "mailto:" + p.links.email]);
  if (p.links.github) contactLinks.push(["GitHub", p.links.github]);
  if (p.links.linkedin) contactLinks.push(["LinkedIn", p.links.linkedin]);
  if (p.links.feedback) contactLinks.push(["Give feedback", p.links.feedback]);
  contactLinks.forEach(function (l) {
      var a = el("a", "btn", l[0]);
      a.href = l[1];
      if (l[1].indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; }
      contact.appendChild(a);
    });
})();
