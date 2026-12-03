const surprises = [
  ["Una flor para ti", "Hoy florece algo bonito", "Eimy, este jardín existe para recordarte lo especial que eres. Que nunca te falten motivos para sonreír.", "✿"],
  ["Un ramo encantado", "Un poquito de primavera", "Imagina que estas flores llegan hasta ti con un deseo: que tu día esté lleno de ternura y cosas bonitas.", "🌷"],
  ["Polvito de estrellas", "Un deseo secreto", "Cierra los ojos un instante y pide un deseo. Que la vida te sorprenda con cosas tan lindas como tu corazón.", "✨"],
  ["La casita de las mariposas", "Un mensaje especial", "Las mariposas vienen a recordarte que crecer, cambiar y descubrir cosas nuevas también puede ser mágico.", "🦋"],
  ["Un abrazo de flores", "Un abrazo a distancia", "Si pudiera, llenaría tus brazos de flores y te daría un abrazo enorme. Por ahora, te mando todo mi cariño.", "💗"],
  ["El rincón de los tulipanes", "Un detalle para ti", "Hoy el jardín se llena de tulipanes porque mereces días suaves, alegres y llenos de color.", "🌷"],
  ["Una lluvia de pétalos", "Un día para sonreír", "Que hoy encuentres belleza en las cosas pequeñas: una canción, una risa, una tarde tranquila o una flor inesperada.", "🌸"],
  ["El estanque brillante", "Un deseo bonito", "Cada lucecita del agua guarda un deseo bueno para ti. Ojalá este nuevo día te regale una sorpresa preciosa.", "💧"],
  ["La flor de la amistad", "Una cartita", "Gracias por llenar nuestra historia de momentos que vale la pena guardar. Eres una parte muy bonita de mi vida.", "💌"],
  ["El jardín de fresas", "Un antojo dulce", "Hoy toca imaginar un postre delicioso y disfrutar de algo que te haga feliz. ¡Te lo mereces!", "🍓"],
  ["El rosal secreto", "Una razón para florecer", "No tienes que ser perfecta para ser maravillosa. Sigue creciendo a tu ritmo y nunca dejes de ser tú.", "🌹"],
  ["La nube de algodón", "Un momento suave", "Regálate un ratito tranquilo. Que hoy todo se sienta ligero, dulce y tan bonito como una nube rosada.", "☁️"],
  ["El sendero de campanitas", "Una canción para ti", "Esta sorpresa es una invitación a poner tu canción favorita y dejar que la música convierta cualquier momento en algo especial.", "🎶"],
  ["La fuente de los deseos", "Un pequeño reto", "Hoy busca tres cosas bonitas a tu alrededor. Pueden ser pequeñas: cuando las encuentres, habrás llenado tu día de magia.", "💫"],
  ["El campo de margaritas", "Un recordatorio", "Eres única, importante y capaz de llenar de luz los lugares por donde pasas. No lo olvides.", "🌼"],
  ["La noche de luciérnagas", "Un deseo luminoso", "Aunque el día esté nublado, siempre hay pequeñas luces que nos ayudan a encontrar el camino. Que nunca te falte una.", "🌟"],
  ["El jardín de los sueños", "Una aventura imaginaria", "Elige un lugar al que te gustaría viajar, una aventura que quieras vivir o algo nuevo que quieras aprender. ¡Guárdalo como un sueño!", "🗺️"],
  ["La flor de vainilla", "Un detalle dulce", "Hoy mereces un caprichito rico, una bebida favorita o simplemente un momento para consentirte.", "🍦"],
  ["El rincón de los girasoles", "Un mensaje de ánimo", "Como los girasoles buscan la luz, sigue buscando aquello que te inspira y te hace feliz.", "🌻"],
  ["El baile de las mariposas", "Un minuto feliz", "Pon una canción alegre y baila un poquito. No hace falta hacerlo perfecto: solo disfrutar.", "💃"],
  ["La rosaleda escondida", "Una promesa", "Prometo seguir creando recuerdos contigo y encontrar nuevas formas de hacerte sonreír.", "🌹"],
  ["El jardín de los corazones", "Un mensaje de cariño", "Hay personas que hacen la vida más bonita con solo estar en ella. Tú eres una de esas personas.", "♡"],
  ["El árbol de los recuerdos", "Un recuerdo favorito", "Piensa en un momento juntas que te haga sonreír. Los recuerdos bonitos son flores que siguen creciendo dentro de nosotros.", "📸"],
  ["El claro de la luna", "Una noche especial", "Que esta noche puedas mirar el cielo y recordar que, incluso en la oscuridad, hay luces preciosas.", "🌙"],
  ["La cascada arcoíris", "Un arcoíris de buenos deseos", "Te deseo días llenos de colores, aventuras bonitas, carcajadas y sorpresas que te hagan ilusión.", "🌈"],
  ["El jardín de los dulces", "Una sorpresa deliciosa", "Hoy elige tu dulce favorito y disfruta cada pedacito. ¡Este día merece un toque azucarado!", "🍬"],
  ["La flor que nunca se apaga", "Un mensaje para guardar", "Cuando necesites recordar lo mucho que vales, vuelve a esta flor: siempre habrá algo bonito esperando por ti.", "💐"],
  ["El sendero secreto", "Un plan juntas", "Tenemos que inventar una aventura, por pequeña que sea: una salida, una película, una merienda o una tarde de risas.", "🎀"],
  ["El jardín de los deseos", "Tres deseos", "Piensa en tres cosas que quieras vivir el próximo año. Ojalá la vida te acerque a cada una de ellas.", "⭐"],
  ["La gran flor de diciembre", "Casi llega la magia final", "Mañana el jardín abrirá su flor más especial. Gracias por recorrer este caminito de sorpresas conmigo.", "🌺"],
  ["Nuestro jardín para siempre", "Un álbum de nosotras", "Esta última flor guarda nuestros recuerdos. Aquí pondremos nuestras fotos favoritas, para que cada vez que las veas vuelvas a esos momentos tan nuestros.", "📷"]
];

const calendar = document.getElementById("calendar");
const home = document.getElementById("home");
const garden = document.getElementById("garden");

const opened = new Set(
  JSON.parse(localStorage.getItem("eimyOpenedDays") || "[]")
);

const today = new Date();
const isDecember2026 =
  today.getFullYear() === 2026 && today.getMonth() === 11;

// Para probar todos los días antes de diciembre, cambia 1 por 31.
const currentDay = isDecember2026 ? today.getDate() : 1;

function makeCalendar() {
  calendar.innerHTML = "";

  surprises.forEach((item, index) => {
    const day = index + 1;
    const isUnlocked = day <= currentDay;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-flower" + (opened.has(day) ? " opened" : "");
    button.disabled = !isUnlocked;

    button.innerHTML = `
      <span class="flower-icon">
        ${["🌸", "🌷", "🌼", "🌺", "🌻"][index % 5]}
      </span>
      <span class="day-number">
        DÍA ${String(day).padStart(2, "0")}
      </span>
    `;

    button.addEventListener("click", () => openSurprise(day));
    calendar.appendChild(button);
  });
}

function createGardenDecor() {
  const flowers = document.getElementById("gardenFlowers");
  const fireflies = document.getElementById("gardenFireflies");

  flowers.innerHTML = "";
  fireflies.innerHTML = "";

  const colors = [
    "#f3b7c8",
    "#f4d49a",
    "#d8b7e8",
    "#f6e6b6",
    "#e8a7b7",
    "#c6dfb2"
  ];

  // Flores que crecen al entrar al jardín.
  for (let i = 0; i < 17; i++) {
    const flower = document.createElement("div");

    flower.className = "scene-flower";
    flower.style.left = `${i * 6.1 - 2}%`;
    flower.style.setProperty("--size", `${28 + (i % 4) * 13}px`);
    flower.style.setProperty("--petal", colors[i % colors.length]);
    flower.style.animationDelay = `${(i % 7) * 0.07}s`;

    flower.innerHTML =
      '<span class="petal"></span>'.repeat(6) +
      '<span class="center"></span>' +
      '<span class="leaf"></span>';

    flowers.appendChild(flower);
  }

  // Luciérnagas flotando.
  for (let i = 0; i < 18; i++) {
    const light = document.createElement("i");

    light.style.left = `${5 + (i * 17) % 90}%`;
    light.style.top = `${15 + (i * 23) % 65}%`;
    light.style.animationDelay = `${i * 0.19}s`;

    fireflies.appendChild(light);
  }
}

function createFallingPetals() {
  const layer = document.querySelector(".petal-layer");
  layer.innerHTML = "";

  for (let i = 0; i < 22; i++) {
    const petal = document.createElement("span");

    petal.className = "falling-petal";
    petal.textContent = ["✿", "❀", "·"][i % 3];

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${12 + Math.random() * 13}px`;
    petal.style.animationDuration = `${5 + Math.random() * 6}s`;
    petal.style.animationDelay = `${Math.random() * 3}s`;

    layer.appendChild(petal);
  }
}

function openSurprise(day) {
  const item = surprises[day - 1];

  document.getElementById("gardenDay").textContent =
    `DÍA ${String(day).padStart(2, "0")} · UNA FLOR PARA TI`;

  document.getElementById("gardenTitle").textContent = item[0];
  document.getElementById("surpriseTitle").textContent = item[1];
  document.getElementById("surpriseMessage").textContent = item[2];

  const surpriseExtra = document.getElementById("surpriseExtra");
  if (day === 31) {
    const photos = [
      ["fotos/foto-01.jpg", "Un recuerdo juntas"],
      ["fotos/foto-02.jpg", "Una noche especial"],
      ["fotos/foto-03.jpg", "Una sonrisa para guardar"],
      ["fotos/foto-04.jpg", "Nuestra historia"],
      ["fotos/foto-05.jpg", "Desde pequeñas" ]
    ];

    surpriseExtra.innerHTML = `
      <p class="album-intro">${item[3]}<br><span>♡ Nuestros recuerdos favoritos ♡</span></p>
      <div class="memory-gallery" aria-label="Álbum de fotografías">
        ${photos.map(([src, caption], index) => `
          <figure class="memory-photo memory-photo-${index + 1}">
            <img src="${src}" alt="${caption}" loading="lazy">
            <figcaption>${caption}</figcaption>
          </figure>
        `).join("")}
      </div>
    `;
  } else {
    surpriseExtra.textContent = item[3];
  }

  document.getElementById("surpriseType").textContent =
    day === 31 ? "LA SORPRESA FINAL" : "TU SORPRESA";

  // Esconde el calendario y muestra el jardín completo.
  garden.classList.add("active");
  garden.setAttribute("aria-hidden", "false");
  home.style.display = "none";

  createGardenDecor();
  createFallingPetals();

  // Guarda los días que ya se han abierto.
  opened.add(day);
  localStorage.setItem(
    "eimyOpenedDays",
    JSON.stringify([...opened])
  );
}

// Volver al calendario.
document.getElementById("backButton").addEventListener("click", () => {
  garden.classList.remove("active");
  garden.setAttribute("aria-hidden", "true");

  home.style.display = "block";
  makeCalendar();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

makeCalendar();