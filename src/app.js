// ! Elemants!
const form = document.querySelector(".form");
const list = document.querySelector(".js-list");
const nextBtn = document.querySelector(".form-next");

let page = 1;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchValue = event.currentTarget.name.value;
  function getApi(page) {
    return fetch(
      `https://newsapi.org/v2/everything?q=${searchValue}&from=2025-10-17&sortBy=publishedAt&apiKey=612d607db4f84b48955738deb759c762&pageSize=9&page=${page}`
    ).then((res) => res.json());
  }
  getApi().then((res) => render(res.articles));
});

function render(array) {
  const item = array
    .map(({ author, title, url, urlToImage }) => {
      return `
<li>
    <img src="${urlToImage}" alt="${title}">
    <h2>${title}</h2>
    <h3>${author}</h3>
    <a href="${url}">${url}</a>
</li>`;
    })
    .join("");
  list.insertAdjacentHTML("beforeend", item);
}

nextBtn.addEventListener("click", () => {
  page += 1;
});
