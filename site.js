const search = document.querySelector("#search");
const topic = document.querySelector("#topic");
const list = document.querySelector("#briefs");
const status = document.querySelector("#status");

for (const name of [...new Set(briefs.map(brief => brief.topic))].sort()) {
  topic.add(new Option(name, name));
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const results = briefs.filter(brief =>
    (!topic.value || brief.topic === topic.value) &&
    [brief.title, brief.topic, brief.journal, brief.year, brief.summary, brief.limitation]
      .join(" ").toLowerCase().includes(query)
  );
  status.textContent = results.length ? `${results.length} ${results.length === 1 ? "study" : "studies"}` : "No studies match your search.";
  list.replaceChildren(...results.map(brief => {
    const article = document.createElement("article");
    const context = element("p", "Study context. ", "limit");
    context.append(brief.limitation);
    const link = element("a", "Read the original article");
    link.href = brief.url;
    link.setAttribute("aria-label", `Read the original article about ${brief.title.replace(/\?$/, "")}`);
    article.append(
      element("p", `${brief.topic} · ${brief.journal} · ${brief.year}`, "meta"),
      element("h3", brief.title),
      element("p", brief.summary),
      context,
      link
    );
    return article;
  }));
}

search.addEventListener("input", render);
topic.addEventListener("change", render);
render();
