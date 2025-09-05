function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    let a = document.createElement("div");
    a.setAttribute("class", "card")
    a.innerHTML = (`<div class="temp">
                    <img src="${thumbnail}"
                        alt="">
                    <h5>${duration}</h5>
                </div>

                <div class="second">
                    <h4>${title}</h4>
                    <h5>${cName} • ${views} views • ${monthsOld} months ago</h5>
                </div>`)
    let position = document.querySelector(".container")
    position.append(a)
}
let button = document.querySelector(".button button");
button.addEventListener("click", () => {
    let title = prompt("Enter title : ")
    let cname = prompt("Enter Channel Name : ")
    let views = Number(prompt("Enter No of views : "))
    let monthsold = prompt("Enter Months old : ")
    let duration = prompt("Enter duration : ")
    let thumbnail = prompt("Enter thumbnail link : ")
    createCard(title, cname, views, monthsold, duration, thumbnail)
})
let button2 = document.querySelector(".button button:nth-child(2)");
button2.addEventListener("click", () => {
    document.querySelector("main").classList.add("main")
    let popup = document.createElement("div")
    popup.setAttribute("class", "popup")
    popup.innerHTML = `
        <h1>WELCOME</h1>
        <h3>-Lorem ipsum dolor sit.</h3>
        <h3>-Lorem ipsum dolor sit.</h3>
        <h3>-Lorem ipsum dolor sit.</h3>`
    let body = document.body.append(popup)
    requestAnimationFrame(() => {
        popup.classList.add("poppp")
    })


})