let e=document.querySelector(".form"),t=document.querySelector(".js-list"),r=document.querySelector(".form-next"),n=1;e.addEventListener("submit",e=>{e.preventDefault();let r=e.currentTarget.name.value;fetch(`https://newsapi.org/v2/everything?q=${r}&from=2025-10-17&sortBy=publishedAt&apiKey=612d607db4f84b48955738deb759c762&pageSize=9&page=undefined`).then(e=>e.json()).then(e=>{let r;return r=e.articles.map(({author:e,title:t,url:r,urlToImage:n})=>`
<li>
    <img src="${n}" alt="${t}">
    <h2>${t}</h2>
    <h3>${e}</h3>
    <a href="${r}">${r}</a>
</li>`).join(""),void t.insertAdjacentHTML("beforeend",r)})}),r.addEventListener("click",()=>{n+=1});
//# sourceMappingURL=news-api.b4579470.js.map
