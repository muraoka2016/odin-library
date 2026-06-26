const btnAdd = document.querySelector(".btn-add");
const closeBtn = document.querySelector(".close");
const showForm = document.querySelector(".dialog-form");
const addBookForm = document.querySelector(".add-book-form");
const myLibrary = [];

function Book(title, author, pages, yearOfPublish, isRead) {
  if (!new.target) {
    throw Error("Require new operator");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.yearOfPublish = yearOfPublish;
  this.read = isRead;
  this.id = crypto.randomUUID();
}

Book.prototype.info = function () {
  return `${this.title}, ${this.author}, ${this.pages}, ${this.yearOfPublish}`;
};

function addBookToLibrary(title, author, pages, publishedYear, isRead) {
  const newBook = new Book(title, author, pages, publishedYear, isRead);

  myLibrary.push(newBook);
}

function reset() {
  addBookForm.reset();

  showForm.close();
}

closeBtn.addEventListener("click", reset);

btnAdd.addEventListener("click", () => showForm.showModal());
addBookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.querySelector("#form-title").value;
  const author = document.querySelector("#form-author").value;
  const pages = document.querySelector("#form-pages").value;
  const publishedYear = document.querySelector("#form-published-year").value;
  const isRead = document.querySelector("#form-read").checked;

  addBookToLibrary(title, author, pages, publishedYear, isRead);

  reset();

  displayBooks();
});

function displayBooks() {
  const container = document.getElementById("grid-library");

  container.innerHTML = "";

  myLibrary.forEach((book, index) => {
    const cardDiv = document.createElement("div");
    const cardTitle = document.createElement("h2");
    const cardAuthor = document.createElement("p");
    const cardPages = document.createElement("p");
    const cardYearOfRelease = document.createElement("p");
    const isCardRead = document.createElement("button");
    const deleteCard = document.createElement("button");

    isCardRead.dataset.index = index;
    deleteCard.dataset.index = index;

    cardTitle.textContent = book.title;
    cardAuthor.textContent = `Author: ${book.author}`;
    cardPages.textContent = `Pages: ${book.pages}`;
    cardYearOfRelease.textContent = `Release in: ${book.yearOfPublish}`;
    isCardRead.textContent = book.read ? "Read" : "Not Read";
    deleteCard.textContent = `Remove Book`;

    cardDiv.classList.add("book-card");
    deleteCard.classList.add("delete-card-button");

    isCardRead.classList.add("toggle-read-btn");
    if (book.read) {
      isCardRead.classList.add("read-true");
    } else {
      isCardRead.classList.add("read-false");
    }

    cardDiv.appendChild(cardTitle);
    cardDiv.appendChild(cardAuthor);
    cardDiv.appendChild(cardPages);
    cardDiv.appendChild(cardYearOfRelease);
    cardDiv.appendChild(isCardRead);
    cardDiv.appendChild(deleteCard);

    deleteCard.addEventListener("click", (e) => {
      const bookIndex = Number(e.currentTarget.dataset.index);
      removeBook(bookIndex);
    });

    isCardRead.addEventListener("click", (e) => {
      const bookIndex = Number(e.currentTarget.dataset.index);
      toggleReadStatus(bookIndex);
    });

    container.appendChild(cardDiv);
  });
}

function removeBook(index) {
  myLibrary.splice(index, 1);
  displayBooks();
}

function toggleReadStatus(index) {
  myLibrary[index].read = !myLibrary[index].read;
  displayBooks();
}
displayBooks();
