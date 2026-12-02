fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col">
          <div class="d-flex flex-column m-1 p-1 border bg-body" style="width: min-content;">
            <img src="${person.photo}" class="card-img people" alt="${person.alt}">
            <div class="card-body">
              <p class="card-subtitle text-secondary">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a>
              ${person.links
                .map(link => `<a href="${link.url}" target="_blank"><br>${link.title}</a>`)
                .join("")}
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));
