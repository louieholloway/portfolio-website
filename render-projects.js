async function renderProjects() {
  const res = await fetch("projects.json");
  const projects = await res.json();
  const container = document.getElementById("projects");
  container.innerHTML = projects.map((p) => `
    <article class="card">
      <h3>${p.name}</h3>
      <p>${p.tech.join(", ")}</p>
      <a href="${p.url}">View</a>
    </article>
  `).join("");
}
renderProjects();
