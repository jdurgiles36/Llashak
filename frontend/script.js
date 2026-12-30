let name= 'Usuario'
let date= new Date()
const day = date.getDate()
let month = date.getMonth()
let year = date.getFullYear()
let date1 = date.getDay()
let n = day - date1


function cambiarClase(buttonId) {
    const btn = document.getElementById(buttonId);
    const buttons = document.querySelectorAll('.menu button');

    buttons.forEach(button => {
        if (button === btn) {
            button.classList.add('active');
            button.classList.remove('inactive');
        } else {
            button.classList.remove('active');
            button.classList.add('inactive');
        }
    });
}

if (name) {
    document.getElementById('wlcm').textContent = `¡Tu viaje continua, ${name}!`;
}

week(day, month, year)

function week(day, month, year){
    while(n < 31){
        let date_n= new Date(year, month, n)
        console.log(n)
        console.log(date_n)
        n++
    }
}