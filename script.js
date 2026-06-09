fetch("/projects")
  .then(response => response.json())
  .then(projects => {

    const projectList = document.getElementById("project-list");

    projects.forEach(project => {

      const card = document.createElement("div");

      card.className = "project-card";

      card.innerHTML = `
        <h3>${project.name}</h3>
        <p>${project.description}</p>
      `;

      projectList.appendChild(card);

    });

  })
  .catch(error => {
    console.log("Error:", error);
  });