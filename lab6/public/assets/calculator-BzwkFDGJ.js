(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();class u{constructor(e){this.parent=e}getHTML(e){return`
            <div class="product-card" data-id="${e.id}" style="
                width:220px;height:300px;border-radius:12px;
                overflow:hidden;cursor:pointer;flex-shrink:0;flex-grow:0;
            ">
                <img src="${e.src}" alt="картинка" style="
                    width:100%;height:100%;object-fit:cover;display:block;
                ">
            </div>
        `}addListeners(e,t){document.querySelector(`.product-card[data-id="${e.id}"]`).addEventListener("click",t)}render(e,t){this.parent.insertAdjacentHTML("beforeend",this.getHTML(e)),this.addListeners(e,t)}}class h{constructor(e){this.parent=e}getHTML(){return`
            <div style="display:flex;gap:10px;align-items:center;">
                <input id="filter-input" type="text" placeholder="Поиск по названию..." style="
                    height:36px;padding:0 12px;border:1px solid #ddd;
                    border-radius:18px;font-size:14px;width:260px;outline:none;
                "/>
                <button id="filter-btn" style="
                    height:36px;padding:0 18px;background:#fe2c55;color:white;
                    border:none;border-radius:18px;font-size:14px;cursor:pointer;
                ">Найти</button>
                <button id="filter-reset" style="
                    height:36px;padding:0 18px;background:#f2f2f2;color:#333;
                    border:none;border-radius:18px;font-size:14px;cursor:pointer;
                ">Сбросить</button>
            </div>
        `}render(e){this.parent.insertAdjacentHTML("beforeend",this.getHTML());const t=document.getElementById("filter-input");document.getElementById("filter-btn").addEventListener("click",()=>e(t.value.trim())),document.getElementById("filter-reset").addEventListener("click",()=>{t.value="",e("")}),t.addEventListener("keydown",n=>{n.key==="Enter"&&e(t.value.trim())})}}class f{async get(e){try{const t=await fetch(e);return{data:await t.json(),status:t.status}}catch(t){return console.error("Ошибка GET запроса:",t),{data:null,status:0}}}async post(e,t){try{const n=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return{data:n.status!==204?await n.json():null,status:n.status}}catch(n){return console.error("Ошибка POST запроса:",n),{data:null,status:0}}}async patch(e,t){try{const n=await fetch(e,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return{data:await n.json(),status:n.status}}catch(n){return console.error("Ошибка PATCH запроса:",n),{data:null,status:0}}}async delete(e){try{return{data:null,status:(await fetch(e,{method:"DELETE"})).status}}catch(t){return console.error("Ошибка DELETE запроса:",t),{data:null,status:0}}}}const a=new f;class g{constructor(){this.baseUrl="http://localhost:3000"}getStocks(e){const t=`${this.baseUrl}/stocks`;return e?`${t}?title=${encodeURIComponent(e)}`:t}getStockById(e){return`${this.baseUrl}/stocks/${e}`}createStock(){return`${this.baseUrl}/stocks`}updateStockById(e){return`${this.baseUrl}/stocks/${e}`}removeStockById(e){return`${this.baseUrl}/stocks/${e}`}}const c=new g;class p{constructor(e,t){this.parent=e,this.data=t,this.isEdit=t!==null}getHTML(){var s,d,i;const e=this.isEdit?"Редактировать карточку":"Новая карточка",t=((s=this.data)==null?void 0:s.src)||"",n=((d=this.data)==null?void 0:d.title)||"",o=((i=this.data)==null?void 0:i.text)||"";return`
            <div id="form-page" style="
                display:flex;align-items:center;justify-content:center;
                width:100%;height:100vh;background:#1a1a1a;
            ">
                <div style="
                    background:#2a2a2a;padding:36px;border-radius:16px;
                    width:420px;display:flex;flex-direction:column;gap:16px;
                ">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h2 style="color:white;margin:0;font-size:20px;">${e}</h2>
                        <button id="form-back" style="background:none;border:none;color:#aaa;font-size:22px;cursor:pointer;">✕</button>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">URL картинки</label>
                        <input id="form-src" type="text" value="${t}" placeholder="https://..." style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;"/>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">Название</label>
                        <input id="form-title" type="text" value="${n}" placeholder="Название карточки" style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;"/>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <label style="color:#aaa;font-size:13px;">Описание</label>
                        <textarea id="form-text" placeholder="Описание" style="padding:10px 12px;border-radius:8px;border:1px solid #444;background:#1a1a1a;color:white;font-size:14px;outline:none;resize:vertical;min-height:80px;">${o}</textarea>
                    </div>

                    <div id="form-error" style="color:#fe2c55;font-size:13px;display:none;"></div>

                    <button id="form-submit" style="
                        padding:12px;background:#fe2c55;color:white;border:none;
                        border-radius:8px;font-size:15px;font-weight:bold;cursor:pointer;
                    ">${this.isEdit?"Сохранить":"Создать"}</button>
                </div>
            </div>
        `}showError(e){const t=document.getElementById("form-error");t.textContent=e,t.style.display="block"}render(){document.body.classList.add("show-product"),this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),document.getElementById("form-back").addEventListener("click",()=>this.goBack()),document.getElementById("form-submit").addEventListener("click",async()=>{const e=document.getElementById("form-src").value.trim(),t=document.getElementById("form-title").value.trim(),n=document.getElementById("form-text").value.trim();if(!e||!t||!n){this.showError("Заполните все поля");return}const o={src:e,title:t,text:n};if(this.isEdit){const{status:s}=await a.patch(c.updateStockById(this.data.id),o);s===200?this.goBack():this.showError("Ошибка сохранения")}else{const{status:s}=await a.post(c.createStock(),o);s===201?this.goBack():this.showError("Ошибка создания")}})}goBack(){document.body.classList.remove("show-product"),new l(this.parent).render()}}class x{constructor(e){this.parent=e}getHTML(e){const t=[e.src,e.src,e.src],n=t.map((d,i)=>`
            <img src="${d}" alt="слайд ${i+1}" style="width:100%;height:100%;object-fit:cover;flex-shrink:0;">
        `).join(""),s=[{name:"milana.kamyshek_15",text:"Хочу привет от всех городов России",date:"2024-11-18",likes:39},{name:"Хто я?",text:"Ну надо делат как показано а не как хочешь",date:"2024-11-19",likes:12},{name:"user_three",text:"Очень классное видео, давай ещё!",date:"2024-11-20",likes:7}].map(d=>`
            <div style="margin-bottom:20px;display:flex;gap:10px;">
                <div style="width:36px;height:36px;border-radius:50%;background:#333;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#aaa;">👤</div>
                <div style="flex:1;">
                    <div style="display:flex;justify-content:space-between;">
                        <span style="font-weight:bold;font-size:13px;color:#fff;">${d.name}</span>
                        <span style="color:#555;font-size:12px;">${d.date}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;margin-top:4px;">
                        <span style="font-size:14px;color:#ddd;">${d.text}</span>
                        <span style="color:#aaa;font-size:13px;margin-left:12px;">♡ ${d.likes}</span>
                    </div>
                </div>
            </div>
        `).join("");return`
            <div style="display:flex;width:100%;height:100%;">
                <!-- Левая часть -->
                <div style="position:relative;width:50%;height:100%;background:#111;overflow:hidden;">
                    <button id="back-button" style="position:absolute;top:16px;left:16px;z-index:10;width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,0.2);color:white;font-size:18px;cursor:pointer;">✕</button>
                    <div id="carousel-track" style="display:flex;flex-direction:column;height:100%;transition:transform 0.4s ease;">
                        ${n}
                    </div>
                    <button id="carousel-up" style="position:absolute;right:16px;top:calc(50% - 56px);z-index:10;width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,0.25);color:white;font-size:20px;cursor:pointer;">∧</button>
                    <button id="carousel-down" style="position:absolute;right:16px;top:calc(50% + 16px);z-index:10;width:40px;height:40px;border-radius:50%;border:none;background:rgba(255,255,255,0.25);color:white;font-size:20px;cursor:pointer;">∨</button>
                    <div style="position:absolute;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:6px;">
                        ${t.map((d,i)=>`<div class="carousel-dot" data-index="${i}" style="width:8px;height:8px;border-radius:50%;background:${i===0?"white":"rgba(255,255,255,0.4)"};cursor:pointer;transition:background 0.3s;"></div>`).join("")}
                    </div>
                </div>

                <!-- Правая часть -->
                <div style="width:50%;height:100%;background:#1a1a1a;color:white;display:flex;flex-direction:column;box-sizing:border-box;overflow:hidden;">
                    <div style="padding:24px 24px 16px;border-bottom:1px solid #2a2a2a;">
                        <div style="display:flex;align-items:center;gap:12px;">
                            <div style="width:48px;height:48px;border-radius:50%;background:#fe2c55;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:20px;flex-shrink:0;">А</div>
                            <div style="flex:1;min-width:0;">
                                <div style="font-weight:bold;font-size:15px;">${e.title}</div>
                                <div style="color:#888;font-size:13px;margin-top:2px;">@author · 2024-01-01</div>
                            </div>
                            <button style="background:#fe2c55;color:white;border:none;border-radius:4px;padding:8px 16px;font-size:14px;font-weight:bold;cursor:pointer;">Подписаться</button>
                        </div>
                        <div style="margin-top:14px;color:#ccc;font-size:14px;line-height:1.5;">${e.text}</div>
                        <div style="display:flex;gap:20px;margin-top:14px;color:#aaa;font-size:14px;">
                            <span>❤️ 7.9M</span><span>💬 11.6K</span><span>🔖 126.5K</span>
                        </div>
                        <div style="display:flex;gap:10px;margin-top:16px;">
                            <button id="btn-edit" style="flex:1;padding:10px;background:#333;color:white;border:none;border-radius:8px;font-size:14px;cursor:pointer;">✏️ Редактировать</button>
                            <button id="btn-delete" style="flex:1;padding:10px;background:#fe2c55;color:white;border:none;border-radius:8px;font-size:14px;cursor:pointer;">🗑️ Удалить</button>
                        </div>
                    </div>
                    <div style="padding:14px 24px;border-bottom:1px solid #2a2a2a;">
                        <span style="font-size:15px;font-weight:bold;">Комментарии (11 600)</span>
                    </div>
                    <div style="flex:1;overflow-y:auto;padding:16px 24px;">${s}</div>
                    <div style="padding:16px 24px;border-top:1px solid #2a2a2a;">
                        <button style="width:100%;padding:14px;background:#fe2c55;color:white;border:none;border-radius:40px;font-size:15px;font-weight:bold;cursor:pointer;">💬 Войти, чтобы прокомментировать</button>
                    </div>
                </div>
            </div>
        `}render(e,t,n){this.parent.insertAdjacentHTML("beforeend",this.getHTML(e)),this.initCarousel(),document.getElementById("btn-edit").addEventListener("click",()=>t(e)),document.getElementById("btn-delete").addEventListener("click",()=>{confirm("Удалить карточку?")&&n()})}initCarousel(){const e=document.getElementById("carousel-track"),t=document.querySelectorAll(".carousel-dot"),n=e.children.length;let o=0;const s=()=>{e.style.transform=`translateY(${-o*100}%)`,t.forEach((d,i)=>{d.style.background=i===o?"white":"rgba(255,255,255,0.4)"})};document.getElementById("carousel-down").addEventListener("click",()=>{o<n-1&&(o++,s())}),document.getElementById("carousel-up").addEventListener("click",()=>{o>0&&(o--,s())}),t.forEach(d=>{d.addEventListener("click",()=>{o=+d.dataset.index,s()})})}}class b{constructor(e,t){this.parent=e,this.id=t}async getData(){const{data:e,status:t}=await a.get(c.getStockById(this.id));t===200&&e?this.renderData(e):console.error("Ошибка загрузки:",t)}renderData(e){new x(this.pageRoot).render(e,this.clickEdit.bind(this),this.clickDelete.bind(this)),document.getElementById("back-button").addEventListener("click",()=>this.clickBack())}get pageRoot(){return document.getElementById("product-page")}getHTML(){return'<div id="product-page" style="width:100%;height:100%;"></div>'}clickEdit(e){new p(this.parent,e).render()}async clickDelete(){const{status:e}=await a.delete(c.removeStockById(this.id));e===204?this.clickBack():alert("Ошибка удаления")}render(){document.body.classList.add("show-product"),this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),this.getData()}clickBack(){document.body.classList.remove("show-product"),new l(this.parent).render()}}class l{constructor(e){this.parent=e}async getData(e=""){const{data:t,status:n}=await a.get(c.getStocks(e));n===200&&t?this.renderCards(t):console.error("Ошибка загрузки:",n)}get pageRoot(){return document.getElementById("main-page")}get cardsRoot(){return document.getElementById("cards-container")}getHTML(){return`
            <div id="main-page" style="display:flex;flex-direction:column;width:100%;">
                <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px 0;">
                    <div id="filter-wrapper"></div>
                    <button id="btn-add-card" style="
                        height:36px;padding:0 18px;background:#fe2c55;color:white;
                        border:none;border-radius:18px;font-size:14px;font-weight:bold;
                        cursor:pointer;margin-right:20px;
                    ">+ Добавить</button>
                </div>
                <div id="cards-container" style="
                    display:flex;flex-direction:row;flex-wrap:wrap;
                    gap:16px;padding:20px;align-items:flex-start;
                "></div>
            </div>
        `}renderCards(e){this.cardsRoot.innerHTML="",e.forEach(t=>{new u(this.cardsRoot).render(t,this.clickCard.bind(this))})}clickCard(e){const t=e.target.closest(".product-card").dataset.id;new b(this.parent,t).render()}render(){this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),new h(document.getElementById("filter-wrapper")).render(t=>this.getData(t)),document.getElementById("btn-add-card").addEventListener("click",()=>{new p(this.parent,null).render()}),this.getData()}}window.onload=function(){let r="",e="",t="",n=null;const o=document.getElementById("result"),s=document.querySelectorAll('[id ^= "btn_digit_"]');function d(i){n?(e=="0"?e=i=="."?e+i:i:i!="."||i=="."&&!e.includes(i)&&e!=""?e+=i:e==""&&(e="0."),o.innerHTML=e):(r=="0"?r=i=="."?r+i:i:i!="."||i=="."&&!r.includes(i)&&r!=""?r+=i:r==""&&(r="0."),o.innerHTML=r)}s.forEach(i=>{i.onclick=()=>d(i.innerHTML)}),document.getElementById("btn_op_mult").onclick=()=>{r!==""&&(n="x")},document.getElementById("btn_op_plus").onclick=()=>{r!==""&&(n="+")},document.getElementById("btn_op_minus").onclick=()=>{r!==""&&(n="-")},document.getElementById("btn_op_div").onclick=()=>{r!==""&&(n="/")},document.getElementById("btn_op_percent").onclick=()=>{r!==""&&(n="%")},document.getElementById("btn_op_sign").onclick=()=>{if(n){if(e===""||e=="0")return;e=-e,o.innerHTML=e}else{if(r===""||r=="0")return;r=-r,o.innerHTML=r}},document.getElementById("btn_op_clear").onclick=()=>{r="",e="",n="",t="",o.innerHTML=0},document.getElementById("btn_op_equal").onclick=()=>{if(!(r===""||e===""||!n)){switch(n){case"x":t=+r*+e;break;case"+":t=+r+ +e;break;case"-":t=+r-+e;break;case"/":t=e=="0"?"Error":+r/+e;break;case"%":t=e=="0"?"Error":+r%+e;break}r=t.toString(),e="",n=null,o.innerHTML=r}}};document.addEventListener("DOMContentLoaded",function(){const r=document.querySelectorAll("[data-page]"),e=document.querySelectorAll(".page");r.forEach(t=>{t.addEventListener("click",function(){r.forEach(o=>o.classList.remove("active")),this.classList.add("active");const n=this.getAttribute("data-page");e.forEach(o=>o.classList.remove("active")),document.getElementById(n).classList.add("active")})})});const y=document.getElementById("root"),m=new l(y);m.render();
