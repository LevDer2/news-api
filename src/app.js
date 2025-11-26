// ! Elements
const form = document.querySelector(".form");
const list = document.querySelector(".js-list");
const nextBtn = document.querySelector(".form-next");
const input = document.querySelector(".form-input");

let page = 1;
let currentQuery = "";

// Функція запиту до API
function getApi(query, page) {
  return fetch(
    `https://newsapi.org/v2/everything?q=${
      query
    }&from=2025-10-26&sortBy=publishedAt&apiKey=612d607db4f84b48955738deb759c762&pageSize=9&page=${page}`
  ).then((res) => res.json());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchValue = input.value.trim();

  if (searchValue === "") {
    alert("Write Something");
    return;
  }

  currentQuery = searchValue;
  page = 1;

  getApi(currentQuery, page).then((res) => {
    renderNew(res.articles);
  });
});


function renderNew(array) {
  list.innerHTML = createMarkup(array);
}

function renderMore(array) {
  list.insertAdjacentHTML("beforeend", createMarkup(array));
}

function createMarkup(array) {
  return array
    .map(({ author, title, url, urlToImage }) => {
      return `
<li>
  <img src="${urlToImage}" alt="${title}">
  <h2>${title}</h2>
  <h3>${author}</h3>
  <a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>
</li>`;
    })
    .join("");
}

nextBtn.addEventListener("click", () => {
  if (!currentQuery) return;
  page += 1;
  getApi(currentQuery, page).then((res) => {
    renderMore(res.articles);
  });
});
