function openfeatures(){
let allelem = document.querySelectorAll('.elem')
let fullelem = document.querySelectorAll('.fullElems')
let back = document.querySelectorAll('.fullElems .back')
allelem.forEach(function(elem){
    elem.addEventListener('click' , function(){
        fullelem[elem.id].style.display = 'block'
    }) 
})
back.forEach(function(back){
    back.addEventListener('click',function(){
       fullelem[back.id].style.display = 'none' 
    })
})
}
openfeatures()
var currenttask = []
if(localStorage.getItem('currenttask')){
    currenttask = JSON.parse(localStorage.getItem('currenttask'))
}
else{
    console.log('atsk list is empty')
}
function rendertask(){
    let alltask = document.querySelector('.alltask')
    let sum = '';
    currenttask.forEach(function(elem){
    sum += `<div class="task">
            <h2>${elem.input}<span class = ${elem.imp}>imp</span></h2>
            <button>Mark As Done</button></div><br>`
})
alltask.innerHTML = sum;
}
rendertask()
let task = document.querySelector('.addtask form input')
let form = document.querySelector('.addtask form')
let details = document.querySelector('.addtask form textarea')
let check = document.querySelector('.addtask form #check')
form.addEventListener('submit',function(e){
    e.preventDefault()
    currenttask.push({input : task.value, details:details.value, imp: check.checked})
    localStorage.setItem('currenttask', JSON.stringify(currenttask))
    task.value = ''
    details.value = ''
    check.checked = false
    rendertask()
})

var hours = Array.from({length:18} , function(elem , idx){
    return `${6 + idx}:00 - ${7+idx}:00`
})
let hrssum = ''
hours.forEach(function(elem){
    hrssum += `<div class="plan">
                <p>${elem}</p>
                <input type="text" placeholder="....">
             </div>`
})
let plans = document.querySelector('.daily-tasks-page .plans')
plans.innerHTML = hrssum;
let quote = document.querySelector('.motivation-wrapper p')
async function fetchquote(){
    let response = await fetch('https://api.quotable.io/random')
    let data = await response.json()
    quote.innerHTML = data.content
}
fetchquote()

let start = document.querySelector('.pomo .start')
let pause = document.querySelector('.pomo .pause')
let stop = document.querySelector('.pomo .stop')

let time = 25*60;
let interval = null;
let timer = document.querySelector('.pomo h1')
function updatetime(){
    let min = Math.floor(time/60);
    let sec = time%60;
    timer.innerHTML = `${String(min).padStart('2', '0')}:${String(sec).padStart('2', '0')}`
}
function startTime(){
    clearInterval(interval)
    interval = setInterval(function()  {
        if(time > 0){
             time--
        updatetime()
        }
        else{
            clearInterval(interval)
        }
    } , 1000);
}
start.addEventListener('click',startTime)
pause.addEventListener('click',function(){
    clearInterval(interval)
})
stop.addEventListener('click',function(){
    time = 25*60;
    clearInterval(interval)
    updatetime()
})

let data = null
let APIkey = '5b184c65a9db4c20b0544802252112';
var city = 'bhopal';
async function weatherAPI(){
    let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${APIkey}&q=${city}`)
    data = await response.json()
    let temp = document.querySelector('.weather h2')
    temp.innerHTML = `${data.current.temp_c} °C`
    let con = document.querySelector('.weather h3')
    con.innerHTML = data.current.condition.text
    let pre = document.querySelector('.weather #pre')
    pre.innerHTML = `Precipitation : ${data.current.precip_in} %`
    let hum = document.querySelector('.weather #hum')
    hum.innerHTML = `Humidity : ${data.current.humidity} %`
    let win = document.querySelector('.weather #win')
    win.innerHTML = `Wind : ${data.current.wind_kph} km/p`

}
weatherAPI()

var date = null;
function datetime() {
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    date = new Date()
    let day = document.querySelector('.date h1')
    if(date.getHours() > 12){
        day.innerHTML= (`${(daysOfWeek[date.getDay()])} , ${date.getHours() - 12}:${date.getMinutes()} pm`)
    }
    else{
         day.innerHTML= (`${(daysOfWeek[date.getDay()])} , ${date.getHours() - 12}:${date.getMinutes()} am`)
    }
    
    let dates = document.querySelector('.date h3')
    const fullMonthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
    dates.innerHTML = `${date.getDate()} ${fullMonthNames[date.getMonth()]} , ${date.getFullYear()}`
}
datetime()
