// async function PostBook(url, PostBook) {
//   try {
//     let res = await fetch(url, {
//       method: "Post",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(bookData),
//     });
//     console.log(res);
//     if (!res.ok) {
//       throw new Error("post qilishda muammo");
//     }
//     let data = await res.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }
// let formEL = document.querySelector("#form");
// // console.log(formEL);
// formEL.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let formData = new FormData(e.target);
//   let bookData = {
//     name: formData.get("name"),
//     author: formData.get("auther"),
//   };
// });
//================================================================
const formEL = document.querySelector("form");
const bookList = document.querySelector("#bookList");
const bookCount = document.querySelector("#bookCount");
const API_URL = "https://book-crud-olive.vercel.app/api/books/";

// Kitoblarni ekranga chiqaradi
function renderBooks(books) {
  bookList.innerHTML = "";
  bookCount.textContent = `${books.length} ta kitob`;

  books.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.id = book.id;

    card.innerHTML = `
      <div class="book-meta">
        <span class="book-id"></span>
        <span class="book-author"></span>
      </div>
      <h3 class="book-name"></h3>
      <p class="book-desc"></p>
      <div class="book-actions">
        <button type="button" class="edit-btn">✏️ O'zgartirish</button>
        <button type="button" class="delete-btn" aria-label="O'chirish">🗑️</button>
      </div>
    `;

    card.querySelector(".book-id").textContent = `ID: ${book.id}`;
    card.querySelector(".book-author").textContent =
      book.author || book.after || "";
    card.querySelector(".book-name").textContent = book.name;
    card.querySelector(".book-desc").textContent = book.description || "";

    bookList.append(card);
  });
}

async function getData(url) {
  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("api da muammo olib kelishda");
    }

    let data = await response.json();
    console.log(data);

    renderBooks(Array.isArray(data) ? data : data.data || data.books);
  } catch (error) {
    console.log(error);
  }
}

async function PostBook(url, bookData) {
  try {
    let res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookData),
    });
    if (!res.ok) {
      throw new Error("post qilishda muammo");
    }
    let data = await res.json();
    console.log(data);

    formEL.reset();
    await getData(url);
  } catch (error) {
    console.log(error);
  }
}

formEL.addEventListener("submit", (e) => {
  e.preventDefault();

  let formData = new FormData(e.target);
  let bookData = {
    name: formData.get("name"),
    author: formData.get("author"),
    description: formData.get("description"),
  };
  PostBook(API_URL, bookData);
});

getData(API_URL);
async function DeleteBook(url) {
  try {
    let res = await fetch(url, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error("o'chirishda muammo");
    }

    await getData(API_URL);
  } catch (error) {
    console.log(error);
  }
}

bookList.addEventListener("click", (e) => {
  let btn = e.target.closest(".delete-btn");
  if (!btn) return;

  let id = btn.closest(".book-card");
  DeleteBook(API_URL + id);
});
