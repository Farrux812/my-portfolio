// document.getElementById(`form`).addEventListener(`submit`, function(e) {
//     e.preventDefault()
//     const nameUser = document.getElementById(`fullname`).value.trim()
//     const emailUser = document.getElementById(`email`).value.trim()
//     const passwordUser = document.getElementById(`password`).value.trim()
//     const confirmUser = document.getElementById(`confirm`).value.trim()
//     let valid = true

//     if (nameUser === `` || emailUser === `` || passwordUser === `` || confirmUser === ``) {
//         alert(`Iltimos, maydonni to'ldiring!!!`)
//         valid = false
//     }

//     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
//     if (!emailRegex.test(emailUser)) {
//         alert(`Iltimos, to'g'ri email manzilini kiriting!!!`)
//         valid = false
//     }

//     if (valid) {
//         alert(`Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi!!!`)
//         document.getElementById(`form`).reset()
//     }
// })
// const keys = [
//   "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
//   "A", "S", "D", "F", "G", "H", "J", "K", "L",
//   "Z", "X", "C", "V", "B", "N", "M", "Space", "Backspace"
// ];

// const keyboard = document.getElementById("keyboard");
// const display = document.getElementById("display");

// keys.forEach(key => {
//   const btn = document.createElement("button");
//   btn.textContent = key === "Space" ? "Pr" : key === "Backspace" ? "Ba" : key;
//   btn.classList.add("key");

//   btn.addEventListener("click", () => handleInput(key));
//   keyboard.appendChild(btn);
// });

// function handleInput(key) {
//   if (key === "Space") {
//     display.value += " ";
//   } else if (key === "Backspace") {
//     display.value = display.value.slice(0, -1);
//   } else {
//     display.value += key;
//   }
// }

// document.addEventListener("keydown", (e) => {
//   let key = e.key.toUpperCase();

//   if (key === " ") key = "Space";
//   if (key === "BACKSPACE") key = "Backspace";

//   if (keys.includes(key)) {
//     handleInput(key);
//     e.preventDefault();
//   }
// });




// const vaqt = new Date();
// console.log(`Hozirgi vaqt: ` + vaqt);
// console.log(vaqt.getMilliseconds());
// console.log(vaqt.getSeconds());
// console.log(vaqt.getMinutes());
// console.log(vaqt.getHours());
// console.log(vaqt.getDate());
// console.log(vaqt.getDay());
// console.log(vaqt.getMonth());
// console.log(vaqt.getTime());
// console.log(vaqt.getFullYear());

// const Months = [
//   `Yanvar`, `Fevral`, `Mart`, `Aprel`, `May`, `Iyun`, `Iyul`, `Avgust`, `Sentabr`, `Oktabr`, `Noyabr`, `Dekabr`
// ];

// const month = vaqt.getMonth();
// console.log(`Oy raqami: `, month);
// console.log(`Oy nomi: `, Months[month]);




// function showTime() {
//     let date = new Date();
//     let hours = String(date.getHours());
//     let minutes = String(date.getMinutes());
//     let seconds = String(date.getSeconds());
//     let millisecond = String(date.getMilliseconds());
//     let session = `AM`;

// if (hours === 0){
//     hours = 12;
// }
// if (hours > 12){
//     hours = hours - 12;
//     session = `PM`;
// }
// hours = (hours < 10) ? `0` + hours : hours;
// minutes = (minutes < 10) ? `0` + minutes : minutes;
// seconds = (seconds < 10) ? `0` + seconds : seconds;
// millisecond = (millisecond < 10) ? `00` + millisecond : (millisecond < 100) ? `0` + millisecond : millisecond;
// let timeString = `${hours}:${minutes}:${seconds}:${millisecond} ${session}`;
// document.getElementById(`MyClockDisplay`).innerHTML = timeString;
// document.getElementById(`MyClockDisplay`).textContent = timeString;
// setInterval(showTime, 1000);
// }
// showTime();


// const input = document.getElementById("todo-input");
// const addButton = document.getElementById("add-btn");
// const todoList = document.getElementById("todo-list");

// function addTodo(){
//   const taskText = input.value.trim();
//   if(taskText === ``) return;

//   const li = document.createElement(`li`);
//   li.innerHTML = `
//     <span>${taskText}</span>
//     <button class="delete-btn">O'chirish</button>
//   `;
//   li.querySelector(`.delete-btn`).addEventListener(`click`, () => {
//     li.remove();
//   });
//   todoList.appendChild(li);
// }
// addButton.addEventListener(`click`, addTodo);

// input.addEventListener("keypress", function(e) {
//   if (e.key === "Enter") {
//     addTodo();
//   }
// });

const $ = document
const bomdodHTML = $.querySelector(`#bomdod`),
quyoshHTML = $.querySelector(`#quyosh`),
peshinHTML = $.querySelector(`#peshin`),
asrHTML = $.querySelector(`#asr`),
shomHTML = $.querySelector(`#shom`),
xuftonHTML = $.querySelector(`#xufton`),
select = $.querySelector(`#select`),
city = $.querySelector(`#city`)

const renderNamozTime = (region = `Samarqand`) => {
    fetch(`https://islomapi.uz/api/present/day?region=${region}`)
    .then((response) => response.json())
    .then(({ times }) => {
        const { tong_saharlik, quyosh, peshin, asr, shom_iftor, hufton } = times
        bomdodHTML.innerHTML = tong_saharlik,
        quyoshHTML.innerHTML = quyosh,
        peshinHTML.innerHTML = peshin,
        asrHTML.innerHTML = asr,
        shomHTML.innerHTML = shom_iftor,
        xuftonHTML.innerHTML = hufton
    })
}

select.addEventListener(`change`, (e)=>{
    renderNamozTime(e.target.value)
    city.innerHTML = e.target.value
})

renderNamozTime();