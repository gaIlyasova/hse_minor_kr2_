fetch("./data/catalog.json")
  .then(response => response.json())
  .then(books => {
    const select = document.querySelector("#vendor_code");

    select.innerHTML = books
       .map(book => `<option value="${book.vendor_code}">${book.vendor_code} - ${book.author}, ${book.title}</option>`)
      .join("");

    const wanted = new URLSearchParams(location.search).get("book");
    if (wanted) {
      select.value = wanted;
    }
  })
  .catch(error => console.error("Не удалось загрузить список книг:", error));