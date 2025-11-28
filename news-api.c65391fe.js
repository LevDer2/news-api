let e=document.querySelector(".form"),r=document.querySelector(".js-list"),t=document.querySelector(".form-next"),n=1,o="";function a(e,r=1){return fetch(`https://newsapi.org/v2/everything?q=${e}&from=2025-10-28&sortBy=publishedAt&apiKey=612d607db4f84b48955738deb759c762&pageSize=9&page=${r}`).then(e=>{if(!e.ok)throw Error(`HTTP error: ${e.status}`);return e.json()})}function i(e){let t=e.map(({author:e,title:r,url:t,urlToImage:n})=>`
<li>
  <img src="${n||""}" alt="${r||"news image"}">
  <h2>${r||"No title"}</h2>
  <h3>${e||"Unknown author"}</h3>
  <a href="${t}" target="_blank" rel="noopener noreferrer">${t}</a>
</li>`).join("");r.insertAdjacentHTML("beforeend",t)}e.addEventListener("submit",e=>{e.preventDefault();let t=e.currentTarget.elements.name.value.trim();t&&(o=t,n=1,r.innerHTML="",a(o,n).then(e=>{i(e.articles||[])}).catch(e=>{console.error(e)}))}),t.addEventListener("click",()=>{o&&(n+=1,a(o,n).then(e=>{i(e.articles||[])}).catch(e=>{console.error(e),n-=1}))});
//# sourceMappingURL=news-api.c65391fe.js.map
