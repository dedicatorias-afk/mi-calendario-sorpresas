const YEAR = 2026;

const sorpresas = [
    {
        icono: "🌹",
        titulo: "Unas rosas para ti",
        mensaje: "Hay detalles que no necesitan una ocasión especial. Hoy quiero regalarte simbólicamente unas rosas, porque hay personas que merecen recibir cosas bonitas simplemente por ser ellas. Que nunca te falten razones para sentirte especial.",
        firma: "Con mucho cariño",
        regalo: "Un ramo especial",
        descripcion: "Imagina un ramo de rosas rojas y blancas preparado especialmente para ti.",
        regaloIcono: "💐",
        revelacion: "Una rosa blanca por tu tranquilidad y una roja por todos los momentos bonitos que mereces vivir."
    },
    {
        icono: "💌",
        titulo: "Una cartita sorpresa",
        mensaje: "Hoy tienes una carta esperándote. A veces unas pocas palabras pueden alegrarnos el día y recordarnos que somos importantes para alguien. Ojalá estas palabras te acompañen y te saquen una sonrisa.",
        firma: "Alguien que te aprecia",
        regalo: "Un sobre secreto",
        descripcion: "Dentro de este sobre hay un mensaje que puedes volver a leer cuando quieras.",
        regaloIcono: "✉️",
        revelacion: "Nunca subestimes lo bonito que puede ser recibir unas palabras inesperadas. Esta carta es tu pequeña dosis de alegría."
    },
    {
        icono: "🍬",
        titulo: "Un día lleno de gomitas",
        mensaje: "Hoy la sorpresa viene con un poquito de dulzura. Porque la vida también se disfruta con esos pequeños antojos que nos alegran el momento. ¡Este día es para consentir tu lado más dulce!",
        firma: "Un detalle dulce",
        regalo: "Tu bolsita de gomitas",
        descripcion: "Una mezcla de gomitas de colores, sabores y formas para alegrarte el día.",
        regaloIcono: "🍭",
        revelacion: "¡Sorpresa! Esta bolsita imaginaria es toda tuya. Que hoy tengas tantos motivos para sonreír como gomitas hay aquí."
    },
    {
        icono: "🍓",
        titulo: "Fresas con chocolate",
        mensaje: "Hay combinaciones que simplemente hacen el día más bonito. Hoy toca una de esas: fresas y chocolate. Espero que esta sorpresa te recuerde que mereces disfrutar de las cosas sencillas y deliciosas de la vida.",
        firma: "Con dulzura",
        regalo: "Una cajita deliciosa",
        descripcion: "Fresas bañadas en chocolate, preparadas como un pequeño regalo.",
        regaloIcono: "🍓",
        revelacion: "Una cajita de fresas con chocolate para endulzar tu día. ¡Ojalá algún día podamos compartirlas!"
    },
    {
        icono: "🧸",
        titulo: "Un peluche para ti",
        mensaje: "Hoy tu sorpresa es un peluchito. Esos detalles tiernos que hacen que un espacio se sienta más acogedor y que nos recuerdan que también está bien disfrutar de las cosas pequeñas.",
        firma: "Un abrazo en forma de detalle",
        regalo: "Un compañero suavecito",
        descripcion: "Un peluche elegido para acompañarte en tus días favoritos.",
        regaloIcono: "🐻",
        revelacion: "Este peluche representa un abrazo de amistad para esos días en los que necesites recordar que eres muy especial."
    },
    {
        icono: "✍️",
        titulo: "Una carta escrita a mano",
        mensaje: "Las cartas escritas a mano tienen algo diferente: cada palabra se siente más cercana. Hoy quiero dedicarte una carta que puedas guardar, releer y recordar como uno de esos detalles que nacen con cariño.",
        firma: "Con aprecio",
        regalo: "Una hoja llena de palabras",
        descripcion: "Una carta imaginaria, escrita con calma y pensada para ti.",
        regaloIcono: "📝",
        revelacion: "Guarda esta idea: las palabras más bonitas no tienen que ser perfectas, solo tienen que ser sinceras."
    },
    {
        icono: "📿",
        titulo: "Una pulserita delicada",
        mensaje: "Hoy toca un detalle pequeño, delicado y bonito. Una pulserita que puedas mirar y recordar que los mejores regalos no siempre son los más grandes, sino los que llevan una intención especial.",
        firma: "Un detalle para ti",
        regalo: "Tu pulsera especial",
        descripcion: "Una pulserita delicada con un pequeño detalle brillante.",
        regaloIcono: "✨",
        revelacion: "Que esta pulserita represente todos los momentos bonitos que todavía quedan por vivir."
    },
    {
        icono: "📿",
        titulo: "Un collar con un dije",
        mensaje: "Hay accesorios que se vuelven especiales por lo que representan. Hoy imaginamos un collar con un dije delicado, elegido para ti y para recordarte que mereces detalles llenos de significado.",
        firma: "Con cariño",
        regalo: "Un dije especial",
        descripcion: "Un collar delicado con un pequeño dije que puedas llevar contigo.",
        regaloIcono: "💎",
        revelacion: "El dije de hoy representa algo sencillo: que nunca olvides lo valiosa que eres."
    },
    {
        icono: "💍",
        titulo: "Un anillo bonito",
        mensaje: "Hoy la sorpresa es un anillo. Un pequeño accesorio que puede convertirse en un recuerdo especial. Que cada detalle bonito que recibas te recuerde que mereces cosas que te hagan feliz.",
        firma: "Un detalle especial",
        regalo: "Una cajita sorpresa",
        descripcion: "Una cajita elegante con un anillo delicado en su interior.",
        regaloIcono: "🎁",
        revelacion: "Este anillo imaginario representa los recuerdos bonitos que se quedan con nosotros."
    },
    {
        icono: "🔑",
        titulo: "Un llavero personalizado",
        mensaje: "Los objetos pequeños también pueden guardar grandes recuerdos. Hoy tienes un llavero personalizado, pensado como uno de esos detalles que puedes llevar contigo todos los días.",
        firma: "Para que lo guardes",
        regalo: "Tu llavero",
        descripcion: "Un llavero con un diseño especial y un pequeño mensaje.",
        regaloIcono: "🗝️",
        revelacion: "Un pequeño recuerdo para llevar contigo. ¡Que cada vez que lo veas te acuerdes de sonreír!"
    },
    {
        icono: "📸",
        titulo: "Nuestro álbum de recuerdos",
        mensaje: "Las fotografías tienen una magia especial: nos permiten volver a momentos que ya pasaron. Hoy quiero que imagines un álbum lleno de recuerdos, sonrisas y pequeños instantes que merecen quedarse para siempre.",
        firma: "Por los recuerdos",
        regalo: "Un álbum para guardar",
        descripcion: "Un álbum con espacio para fotografías, fechas y pequeñas dedicatorias.",
        regaloIcono: "📖",
        revelacion: "Este álbum tendrá un lugar para nuestras fotografías y para todos esos recuerdos que todavía nos faltan crear.",
        foto: true
    },
    {
        icono: "🎶",
        titulo: "Una canción dedicada",
        mensaje: "Hay canciones que parecen contar lo que a veces no sabemos expresar. Hoy tu sorpresa es una canción dedicada, para que la escuches y la conviertas en parte de tus recuerdos favoritos.",
        firma: "Escúchala con cariño",
        regalo: "Una canción para ti",
        descripcion: "Elige una canción que te guste y conviértela en la banda sonora de este día.",
        regaloIcono: "🎧",
        revelacion: "Hoy tienes una misión: escuchar una canción que te haga sentir feliz y guardarla como recuerdo de este calendario."
    },
    {
        icono: "💗",
        titulo: "Noticas bonitas",
        mensaje: "Hoy no hay una sola carta, sino muchas pequeñas noticas. Porque a veces una frase cortita llega justo cuando más necesitamos una palabra bonita.",
        firma: "Un montón de cariño",
        regalo: "Tres noticas para ti",
        descripcion: "Tres mensajes escondidos esperan a que los descubras.",
        regaloIcono: "💌",
        revelacion: "1. Eres una persona especial. 2. Mereces días maravillosos. 3. Nunca dejes de encontrar motivos para sonreír."
    },
    {
        icono: "🎈",
        titulo: "Globos sorpresa",
        mensaje: "¡Hoy toca celebrar! No hace falta un cumpleaños para llenar un día de color. Los globos representan alegría, ilusión y todas esas pequeñas razones que tenemos para festejar.",
        firma: "¡Que viva la alegría!",
        regalo: "Una lluvia de globos",
        descripcion: "Imagina una habitación decorada con globos blancos, plateados y azules.",
        regaloIcono: "🎊",
        revelacion: "¡Sorpresa! Hoy es un día para celebrar lo bonito que es tener personas especiales en nuestra vida."
    },
    {
        icono: "🍬",
        titulo: "Una caja de dulces",
        mensaje: "Hoy abrimos una caja llena de antojos. Cada dulce representa un pequeño momento de felicidad. Espero que esta sorpresa te recuerde que también mereces consentirte y disfrutar.",
        firma: "Con dulzura",
        regalo: "Tu caja de dulces",
        descripcion: "Una caja sorpresa con diferentes dulces para compartir o disfrutar.",
        regaloIcono: "🍫",
        revelacion: "¡La caja es toda tuya! Que nunca falten esos pequeños gustos que hacen más alegre cualquier día."
    },
    {
        icono: "🍨",
        titulo: "Helado de chocolate",
        mensaje: "Hoy el protagonista es el chocolate. No importa si hace frío o si el día está lluvioso: siempre puede existir un momento perfecto para disfrutar de un helado favorito.",
        firma: "Un antojo para ti",
        regalo: "Tu helado favorito",
        descripcion: "Un enorme helado de chocolate con todos los detalles que te gustan.",
        regaloIcono: "🍦",
        revelacion: "Imagina tu helado de chocolate favorito. ¡Hoy tienes una excusa perfecta para darte ese gusto!"
    },
    {
        icono: "🥤",
        titulo: "Una malteada especial",
        mensaje: "Las malteadas son de esos pequeños placeres que hacen que una salida sea todavía más divertida. Hoy te espera una malteada imaginaria preparada especialmente para ti.",
        firma: "¡Salud por los días bonitos!",
        regalo: "Una malteada",
        descripcion: "Una malteada cremosa, fría y deliciosa, lista para disfrutar.",
        regaloIcono: "🍓",
        revelacion: "Reto del día: cuando tengas oportunidad, disfruta una malteada y brinda por todos los buenos momentos que vienen."
    },
    {
        icono: "🚶‍♀️",
        titulo: "Una caminata especial",
        mensaje: "A veces no necesitamos grandes planes. Salir a caminar, conversar y disfrutar del camino puede convertirse en uno de los recuerdos más bonitos. Hoy la sorpresa es una invitación a disfrutar de esos momentos sencillos.",
        firma: "Por los buenos paseos",
        regalo: "Un paseo por descubrir",
        descripcion: "Un plan para caminar sin afán, conversar y descubrir algún lugar bonito.",
        regaloIcono: "🌿",
        revelacion: "Tu misión: pensar en un lugar bonito al que te gustaría ir a caminar. ¡Los mejores planes pueden empezar así!"
    },
    {
        icono: "🎬",
        titulo: "Una tarde de películas",
        mensaje: "Hoy toca ponerse cómoda, elegir una película y disfrutar. A veces una tarde tranquila es justo lo que necesitamos para desconectarnos y pasarla bien.",
        firma: "Prepara las palomitas",
        regalo: "Una función especial",
        descripcion: "Una película, algo rico para comer y una tarde sin prisas.",
        regaloIcono: "🍿",
        revelacion: "Elige una película que quieras ver. Queda pendiente una tarde de cine, risas y palomitas."
    },
    {
        icono: "🌅",
        titulo: "Un atardecer para recordar",
        mensaje: "Los atardeceres tienen una forma especial de recordarnos que cada día puede terminar con algo hermoso. Hoy quiero regalarte un momento para detenerte, mirar el cielo y disfrutar de sus colores.",
        firma: "Que tengas un bonito día",
        regalo: "Un cielo de colores",
        descripcion: "Una pausa para contemplar un atardecer sin mirar el reloj.",
        regaloIcono: "🌇",
        revelacion: "Cuando tengas oportunidad, busca un atardecer bonito y guarda ese instante en tu memoria."
    },
    {
        icono: "⭐",
        titulo: "Una noche estrellada",
        mensaje: "Hoy levantamos la mirada hacia el cielo. Las noches estrelladas nos recuerdan que siempre hay algo bonito por descubrir, incluso en los días más comunes.",
        firma: "Bajo las estrellas",
        regalo: "Un deseo para el cielo",
        descripcion: "Una noche tranquila para mirar las estrellas y pensar en un deseo.",
        regaloIcono: "🌌",
        revelacion: "Tu pequeño reto: piensa en un deseo bonito y guárdalo para ti. Que nunca te falten sueños por cumplir."
    },
    {
        icono: "🎧",
        titulo: "Un momento para escuchar música",
        mensaje: "La música puede cambiar nuestro ánimo, acompañarnos y convertir un instante cualquiera en un recuerdo. Hoy regálate un momento para escuchar tus canciones favoritas.",
        firma: "Que suene tu canción",
        regalo: "Tu pequeño concierto",
        descripcion: "Una lista de canciones para acompañar tu día.",
        regaloIcono: "🎵",
        revelacion: "Elige tres canciones que nunca te canses de escuchar y crea tu propia lista de buenos momentos."
    },
    {
        icono: "🤗",
        titulo: "Un abrazo de amistad",
        mensaje: "Hay abrazos que transmiten tranquilidad, alegría y cariño sin necesitar demasiadas palabras. Hoy quiero recordarte lo importante que son esos gestos sencillos entre personas que se aprecian.",
        firma: "Con mucho cariño",
        regalo: "Un abrazo simbólico",
        descripcion: "Un abrazo convertido en una pequeña sorpresa digital.",
        regaloIcono: "💙",
        revelacion: "Este es un abrazo simbólico para recordarte que mereces estar rodeada de cariño, respeto y personas que te valoren."
    },
    {
        icono: "☎️",
        titulo: "Una llamada inesperada",
        mensaje: "A veces una llamada inesperada puede cambiar por completo el día. Escuchar una voz conocida, compartir una risa o simplemente preguntar cómo estás puede convertirse en un momento especial.",
        firma: "¡Que no falten las conversaciones!",
        regalo: "Una llamada pendiente",
        descripcion: "Una invitación a sorprender a alguien con una llamada llena de buena energía.",
        regaloIcono: "📱",
        revelacion: "Hoy puedes hacer una llamada inesperada a alguien que quieras mucho. A veces un simple ¿cómo estás? significa bastante."
    },
    {
        icono: "💬",
        titulo: "Un mensaje bonito",
        mensaje: "Quiero dejarte un mensaje para que puedas volver a él cuando quieras: nunca olvides que tienes muchas cosas bonitas por vivir, lugares por conocer y recuerdos por construir. Mereces días llenos de alegría.",
        firma: "Un mensaje para guardar",
        regalo: "Un mensaje especial",
        descripcion: "Unas palabras que puedes guardar y releer cuando quieras.",
        regaloIcono: "💌",
        revelacion: "Eres una persona que merece recibir palabras bonitas, detalles sinceros y momentos que le hagan bien."
    },
    {
        icono: "📷",
        titulo: "Una fotografía especial",
        mensaje: "Las fotografías guardan instantes que nos gustaría repetir. Hoy la sorpresa está dedicada a esas imágenes que nos hacen sonreír cada vez que volvemos a verlas.",
        firma: "Por cada instante bonito",
        regalo: "Un espacio para una foto",
        descripcion: "Aquí dejamos preparado un lugar para una fotografía especial de ustedes.",
        regaloIcono: "🖼️",
        revelacion: "Esta sorpresa está esperando una de nuestras fotografías. Muy pronto podremos llenar este espacio con un recuerdo real.",
        foto: true
    },
    {
        icono: "🎁",
        titulo: "Un plan espontáneo",
        mensaje: "Los planes que nacen sin demasiada organización a veces terminan siendo los más divertidos. Hoy celebramos la emoción de hacer algo diferente, descubrir un lugar o simplemente dejarnos sorprender.",
        firma: "¡Que viva la aventura!",
        regalo: "Una aventura por elegir",
        descripcion: "Un plan sorpresa para hacer algo divertido y diferente.",
        regaloIcono: "🗺️",
        revelacion: "Tu reto: piensa en un plan espontáneo que te gustaría hacer. Puede ser algo sencillo, pero que te haga ilusión."
    },
    {
        icono: "🌧️",
        titulo: "Un día lluvioso",
        mensaje: "El sonido de la lluvia, una bebida rica y un momento de tranquilidad pueden hacer que un día común se sienta especial. Hoy celebramos esos días lluviosos que invitan a disfrutar sin afán.",
        firma: "Con calma y cariño",
        regalo: "Una tarde acogedora",
        descripcion: "Una tarde de lluvia, música suave y algo delicioso para disfrutar.",
        regaloIcono: "☕",
        revelacion: "Cuando llueva, busca un lugar cómodo, escucha el sonido de las gotas y disfruta de ese pequeño momento de paz."
    },
    {
        icono: "🎀",
        titulo: "Un detalle hecho a mano",
        mensaje: "Los detalles hechos a mano tienen algo único: llevan tiempo, dedicación e intención. Hoy celebramos todas esas pequeñas creaciones que se hacen pensando en alguien especial.",
        firma: "Hecho con cariño",
        regalo: "Una creación especial",
        descripcion: "Un pequeño detalle artesanal preparado con paciencia y dedicación.",
        regaloIcono: "🧵",
        revelacion: "Tu reto: crear algo pequeño con tus propias manos. No tiene que quedar perfecto; lo bonito es el cariño que le pongas."
    },
    {
        icono: "🕯️",
        titulo: "Tiempo de calidad",
        mensaje: "Los mejores momentos no siempre necesitan regalos ni grandes planes. A veces basta con compartir tiempo, conversar, reír y disfrutar de la compañía. Hoy quiero recordarte lo valioso que es ese tiempo.",
        firma: "Por los momentos compartidos",
        regalo: "Un momento sin prisas",
        descripcion: "Una invitación a compartir una conversación, una caminata o una tarde agradable.",
        regaloIcono: "☁️",
        revelacion: "La sorpresa de hoy es sencilla: dedicar tiempo a las personas que hacen nuestros días más bonitos."
    },
    {
        icono: "💙",
        titulo: "Nuestros recuerdos juntas",
        mensaje: "Llegamos al último día. Durante este calendario hubo rosas, cartas, dulces, música, fotografías y pequeños detalles inspirados en las cosas que te gustan. Pero hay algo que vale mucho más: todos esos recuerdos que hemos construido juntas. Gracias por cada conversación, cada risa y cada momento compartido. Y ahora sí... llegó el momento de revelar quién preparó esta sorpresa.",
        firma: "Con todo mi cariño, Angela",
        regalo: "La sorpresa final",
        descripcion: "Abre este último regalo. Hoy descubrirás quién estuvo detrás de los 31 días.",
        regaloIcono: "🎁",
        revelacion: "¡Fui yo! ANGELA 💙 Todo este calendario fue preparado pensando en ti, Heidy. Quería regalarte 31 días llenos de detalles inspirados en tus gustos y recordarte lo especial que es nuestra amistad. ¡Gracias por tantos recuerdos juntas!",
        foto: true,
        final: true
    }
];

// Calcula cuántos días se pueden abrir según la fecha local del dispositivo.
function obtenerDiasDisponibles() {
    const ahora = new Date();
    const year = ahora.getFullYear();
    const month = ahora.getMonth();
    const day = ahora.getDate();

    if (year < YEAR || (year === YEAR && month < 11)) return 0;
    if (year > YEAR || (year === YEAR && month > 11)) return 31;

    return Math.min(day, 31);
}

const calendarGrid = document.getElementById("calendarGrid");
const modal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");
const modalBackdrop = document.getElementById("modalBackdrop");

function crearCalendario() {
    const disponibles = obtenerDiasDisponibles();

    calendarGrid.innerHTML = "";

    sorpresas.forEach((sorpresa, indice) => {
        const numero = indice + 1;
        const desbloqueado = numero <= disponibles;

        const puerta = document.createElement("button");
        puerta.type = "button";
        puerta.className = "day-door";

        if (desbloqueado) {
            puerta.classList.add("unlocked");
        } else {
            puerta.disabled = true;
        }

        if (sorpresa.final) {
            puerta.classList.add("special");
        }

        const iconoPuerta = desbloqueado ? sorpresa.icono : "🔒";
        const textoPuerta = desbloqueado ? "ABIERTO" : "BLOQUEADO";

        puerta.innerHTML = `
            <span class="day-number">${String(numero).padStart(2, "0")}</span>
            <span class="day-icon">${iconoPuerta}</span>
            <span class="day-caption">${textoPuerta}</span>
        `;

        if (desbloqueado) {
            puerta.addEventListener("click", () => abrirSorpresa(numero));
        }

        calendarGrid.appendChild(puerta);
    });

    actualizarProgreso(disponibles);
}

function actualizarProgreso(disponibles) {
    const progressText = document.getElementById("progressText");
    const progressFill = document.getElementById("progressFill");
    const availabilityMessage = document.getElementById("availabilityMessage");

    progressText.textContent = `${disponibles} de 31 días`;
    progressFill.style.width = `${(disponibles / 31) * 100}%`;

    if (disponibles === 0) {
        availabilityMessage.textContent = "Las sorpresas comenzarán a desbloquearse el 1 de diciembre.";
    } else if (disponibles === 31) {
        availabilityMessage.textContent = "¡Todas las sorpresas están disponibles! Disfruta tu calendario.";
    } else {
        availabilityMessage.textContent = `¡Ya puedes descubrir ${disponibles} sorpresa${disponibles === 1 ? "" : "s"}! La próxima puerta se abrirá con el nuevo día.`;
    }
}

function abrirSorpresa(numero) {
    const sorpresa = sorpresas[numero - 1];

    document.getElementById("modalDay").textContent = `DÍA ${String(numero).padStart(2, "0")}`;
    document.getElementById("modalIcon").textContent = sorpresa.icono;
    document.getElementById("modalTitle").textContent = sorpresa.titulo;
    document.getElementById("modalMessage").textContent = sorpresa.mensaje;
    document.getElementById("modalSignature").textContent = sorpresa.firma;

    document.getElementById("giftTitle").textContent = sorpresa.regalo;
    document.getElementById("giftDescription").textContent = sorpresa.descripcion;

    document.getElementById("revealIcon").textContent = sorpresa.regaloIcono;
    document.getElementById("revealTitle").textContent = sorpresa.final
        ? "¡La persona detrás de todo!"
        : "Tu sorpresa está aquí";
    document.getElementById("revealMessage").textContent = sorpresa.revelacion;

    const photoPlaceholder = document.getElementById("photoPlaceholder");
    photoPlaceholder.hidden = !sorpresa.foto;

    const memoryReveal = document.getElementById("memoryReveal");
    memoryReveal.hidden = true;

    const memoryButton = document.getElementById("memoryButton");
    memoryButton.disabled = false;
    memoryButton.innerHTML = sorpresa.final
        ? 'REVELAR LA GRAN SORPRESA <span>✧</span>'
        : 'DESCUBRIR MI SORPRESA <span>✧</span>';

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal.focus();
}

function cerrarSorpresa() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("memoryButton").addEventListener("click", () => {
    const memoryReveal = document.getElementById("memoryReveal");
    const memoryButton = document.getElementById("memoryButton");

    memoryReveal.hidden = false;
    memoryButton.disabled = true;
    memoryButton.textContent = "SORPRESA DESCUBIERTA ✨";

    memoryReveal.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

closeModal.addEventListener("click", cerrarSorpresa);
modalBackdrop.addEventListener("click", cerrarSorpresa);

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modal.classList.contains("show")) {
        cerrarSorpresa();
    }
});

// Se actualiza cada minuto por si la página permanece abierta al cambiar el día.
crearCalendario();
setInterval(crearCalendario, 60000);