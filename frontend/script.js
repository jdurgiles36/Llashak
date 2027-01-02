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

async function exchangeHevyCode() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  console.log(code);
  if (!code) return;

  // Limpia ?code=... de la barra sin recargar
  window.history.replaceState({}, document.title, window.location.pathname);

  const res = await fetch("/api/hevy-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code,
      redirectUri: window.location.origin + window.location.pathname,
    }),
  });

  const payload = await res.json();
  if (!res.ok) {
    console.error("OAuth Hevy falló:", payload);
    return;
  }

  // Con payload.access_token ya puedes pedir workouts / profile / routines
  return payload.access_token;
}

exchangeHevyCode();