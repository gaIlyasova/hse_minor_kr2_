fetch("./data/catalog.json")
  .then(response => response.json())
  .then(books => {
    document.querySelector("#node_for_insert").innerHTML = books
      .map(book => `
        <li class="book-card d-flex flex-column m-1 p-1 border bg-body">
          <img class="book-cover align-self-center" src="${book.img}" alt="Обложка: ${book.author}, ${book.title}">
          <p class="card-subtitle text-secondary">${book.author}</p>
          <h6 class="card-title">${book.title}</h6>
          <p class="card-text">${book.description}.</p>
          <p class="card-text text-secondary">Язык оригинала: ${book.original}</p>
          <p class="card-text">Артикул: <strong>${book.vendor_code}</strong><br>Цена: ${book.price} р.</p>
          <a class="btn btn-primary mt-auto" href="./order.html?book=${book.vendor_code}">Заказать</a>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог книг:", error));
