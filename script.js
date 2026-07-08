// ===============================
// FRASES DE LOS PLANETAS
// ===============================

const poemas = {

    mercurio: ` MERCURIO

Carmen...

Mercurio es el planeta más cercano al Sol. Cada segundo gira sin detenerse, como si supiera exactamente hacia dónde pertenece. De alguna manera, así me siento contigo.

Desde que llegaste a mi vida, descubrí que hay personas capaces de cambiar un día cualquiera en un recuerdo inolvidable. No importa la distancia, el tiempo o las circunstancias; siempre termino pensando en ti.

Así como Mercurio nunca deja de recorrer su camino, mi corazón nunca deja de regresar a ti. Gracias por existir, por regalarme tu sonrisa y por demostrarme que las personas más especiales pueden iluminar una vida entera sin siquiera darse cuenta.`,

    venus: ` VENUS

Venus es conocido como el planeta del amor. Sin embargo, creo que el universo se quedó corto al intentar describir un sentimiento tan grande.

Cuando pienso en ti entiendo que el amor también vive en las pequeñas cosas: en una conversación, en una sonrisa, en una mirada, en un momento compartido.

Tú haces que incluso los días más normales tengan algo especial. Contigo aprendí que la felicidad no siempre necesita grandes acontecimientos; a veces basta con saber que existes.

Si alguna estrella pudiera concederme un deseo, pediría seguir compartiendo momentos contigo durante muchísimo tiempo.`,

    tierra: "",

    marte: ` MARTE

Marte es llamado el planeta rojo. Muchos dicen que representa la fuerza y el coraje, pero para mí representa algo diferente.

Representa ese valor que encontré para expresar todo el cariño que siento por ti.

Llegaste a mi vida cuando menos lo esperaba y lograste cambiar muchas cosas sin siquiera intentarlo. Me enseñaste que existen personas capaces de convertirse en un lugar seguro con solo estar presentes.

Ojalá nunca olvides lo importante que eres para mí. Pase lo que pase, siempre ocuparás un lugar muy especial dentro de mi corazón.`,

    jupiter: ` JÚPITER

Júpiter es el gigante del sistema solar. Es tan enorme que parece imposible imaginar algo más grande.

Y aun así, cada vez que intento medir el cariño que siento por ti, descubro que ni siquiera el planeta más grande del sistema solar logra compararse.

Tu forma de ser, tu alegría y cada momento compartido contigo han hecho que mi mundo sea muchísimo mejor.

Gracias por aparecer en mi vida. Gracias por hacer que existan recuerdos que siempre quiero volver a vivir.`,

    saturno: ` SATURNO

Los anillos de Saturno son una de las maravillas más hermosas del universo.

Sin embargo, para mí hay algo mucho más hermoso: tu sonrisa.

Si pudiera hacer un deseo, pediría poder rodearte siempre de tranquilidad, felicidad y cariño, así como Saturno está rodeado por sus anillos.

Nunca dejes de sonreír, porque esa sonrisa tiene el poder de iluminar incluso los días más oscuros.

Eres una persona verdaderamente especial y espero que nunca olvides cuánto significas para mí.`,

    urano: ` URANO

Urano es diferente a todos los demás planetas. Su forma de girar lo hace único.

Eso me recuerda a ti.

No porque seas diferente, sino porque llegaste a mi vida de una forma inesperada y lograste convertir momentos sencillos en recuerdos inolvidables.

Hay personas que aparecen por casualidad y otras que llegan para quedarse en el corazón.

Tú eres una de ellas.

Gracias por cada conversación, por cada risa y por cada instante compartido. Todo eso tiene un valor enorme para mí.`,

    neptuno: ` NEPTUNO

Neptuno es el planeta más lejano del sistema solar, perdido entre la inmensidad del universo.

Pero ni siquiera esa enorme distancia podría compararse con lo mucho que se extraña a una persona especial cuando no está cerca.

Cada vez que miro el cielo recuerdo que, entre millones de estrellas, tuve la fortuna de encontrar a alguien tan maravillosa como tú.

Ojalá cada uno de tus sueños se haga realidad, porque personas como tú merecen toda la felicidad del mundo.

Gracias por formar parte de mi universo, Carmen.`

};

// ===============================
// ELEMENTOS
// ===============================

const planetas = document.querySelectorAll(".planeta");

const espacio = document.querySelector(".espacio");

const detalle = document.getElementById("detalle");

const planetaGrande = document.getElementById("planetaGrande");

const titulo = document.getElementById("titulo");

const poema = document.getElementById("poema");

const volver = document.getElementById("volver");

const pantallaTierra = document.getElementById("pantallaTierra");

const volverTierra = document.getElementById("volverTierra");

const tierra = document.getElementById("tierra");

const luna = document.getElementById("luna");

const canvas = document.getElementById("corazon");

const contenedorFrases = document.getElementById("frases");

const fondos = {

    mercurio:"fondo-mercurio",

    venus:"fondo-venus",

    tierra:"fondo-tierra",

    marte:"fondo-marte",

    jupiter:"fondo-jupiter",

    saturno:"fondo-saturno",

    urano:"fondo-urano",

    neptuno:"fondo-neptuno"

};

// ===============================
// AL HACER CLIC EN UN PLANETA
// ===============================

planetas.forEach(planeta => {

    planeta.addEventListener("click", function(){

        const nombre = this.dataset.planeta;
        if(nombre === "tierra"){

            mostrarTierra();

            return;

        }

// Aquí continúa el código de los demás planetas

        // Cargar información
        planetaGrande.src = "img/" + nombre + ".png";

        titulo.textContent = nombre.toUpperCase();

        titulo.style.opacity = "0";

        poema.textContent = "";

        detalle.className = "";

        detalle.classList.add(fondos[nombre]);

        escribirPoema(poemas[nombre]);

        // Animación del sistema solar
        espacio.classList.add("zoom");

        setTimeout(() => {

            espacio.style.visibility = "hidden";
            espacio.style.opacity = "0";

            detalle.style.display = "flex";
            detalle.style.visibility = "visible";

            setTimeout(() => {

                detalle.style.opacity = "1";
                titulo.style.opacity = "1";

            },100);

        },1200);

    });

});

// ===============================
// BOTÓN VOLVER
// ===============================

volver.addEventListener("click", function(){

    detalle.style.opacity = "0";

    setTimeout(() => {

        detalle.style.display = "none";
        detalle.style.visibility = "hidden";

        espacio.style.visibility = "visible";
        espacio.style.opacity = "1";

        espacio.classList.remove("zoom");

    },800);

});

// ======================================
// EFECTO MAQUINA DE ESCRIBIR
// ======================================

function escribirPoema(texto){

    poema.textContent = "";

    let i = 0;

    const velocidad = 28;

    function escribir(){

        if(i < texto.length){

            poema.textContent += texto.charAt(i);

            i++;

            setTimeout(escribir, velocidad);

        }

    }

    escribir();

}

function mostrarTierra(){

    espacio.classList.add("zoom");

    setTimeout(()=>{

        espacio.style.display="none";

        detalle.style.display="none";

        pantallaTierra.style.display="block";

        pantallaTierra.style.opacity="1";

        iniciarTierra();

    },1000);

}

volverTierra.addEventListener("click",()=>{

    pantallaTierra.style.display="none";

    espacio.style.display="block";

    espacio.style.opacity="1";

    espacio.classList.remove("zoom");

});

function iniciarTierra(){

    if(iniciarTierra.iniciado) return;

    iniciarTierra.iniciado = true;

    // Entrada de la Tierra
    tierra.style.transform = "scale(0)";

    setTimeout(()=>{

        tierra.style.transition="transform 1.5s";

        tierra.style.transform="scale(1)";

    },300);

    // Canvas
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize",()=>{

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    });

    const particulas=[];

    function puntoCorazon(t){

        return{

            x:16*Math.pow(Math.sin(t),3),

            y:-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))

        };

    }

    for(let i=0;i<1200;i++){

        const t=Math.random()*Math.PI*2;

        const p=puntoCorazon(t);

        particulas.push({

            x:window.innerWidth/2+p.x*18+(Math.random()-0.5)*10,

            y:170+p.y*18+(Math.random()-0.5)*10,

            r:Math.random()*2+1,

            a:Math.random()*Math.PI*2

        });

    }

    function animar(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        particulas.forEach(p=>{

            p.a+=0.02;

            ctx.beginPath();

            ctx.fillStyle="rgba(255,80,170,.9)";

            ctx.arc(

                p.x+Math.sin(p.a)*2,

                p.y+Math.cos(p.a)*2,

                p.r,

                0,

                Math.PI*2

            );

            ctx.fill();

        });

        requestAnimationFrame(animar);

    }

    animar();

}
  
// ==========================================
// FRASES GIRANDO
// ==========================================

const textos = [

    "❤️ Eres mi lugar favorito del universo.",

    "🌎 Contigo encontré mi hogar.",

    "✨ Gracias por existir.",

    "💖 Mi mundo es mejor porque estás tú.",

    "🌙 Siempre iluminas mis días.",

    "⭐ Gracias por cada sonrisa.",

    "❤️ Eres una casualidad hermosa.",

    "🌌 Mi universo es más bonito contigo.",

    "💫 Siempre tendrás un lugar en mi corazón.",

    "🌍 Donde estés tú, está mi hogar."

];

const frases = [];

const radio = 330;

textos.forEach((texto,i)=>{

    const div=document.createElement("div");

    div.className="frase";

    div.innerHTML=texto;

    div.style.opacity="0";

    contenedorFrases.appendChild(div);

    frases.push({

        elemento:div,

        angulo:(Math.PI*2/textos.length)*i

    });

    setTimeout(()=>{

        div.style.opacity="1";

    },500+i*400);

});

function moverFrases(){

    const cx=window.innerWidth/2;

    const cy=window.innerHeight/2;

    frases.forEach(f=>{

        f.angulo+=0.0015;

        const x=cx+Math.cos(f.angulo)*radio;

        const y=cy+Math.sin(f.angulo)*radio;

        f.elemento.style.left=x+"px";

        f.elemento.style.top=y+"px";

    });

    requestAnimationFrame(moverFrases);

}

moverFrases();

// ==========================================
// COMETAS
// ==========================================

function crearCometa(){

    const cometa = document.createElement("div");

    cometa.className = "cometa";

    document.querySelector(".espacio").appendChild(cometa);

    let x = Math.random() * window.innerWidth;
    let y = -120;

    cometa.style.left = x + "px";
    cometa.style.top = y + "px";

    const mover = setInterval(()=>{

        x -= 10;
        y += 10;

        cometa.style.left = x + "px";
        cometa.style.top = y + "px";

        if(y > window.innerHeight + 120){

            clearInterval(mover);

            cometa.remove();

        }

    },16);

}

setInterval(crearCometa,5000);

// ==========================================
// CORAZONES FLOTANDO
// ==========================================

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.className = "corazonFlotante";

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random()*window.innerWidth + "px";

    corazon.style.top = window.innerHeight + 50 + "px";

    corazon.style.animationDuration = (4 + Math.random()*4) + "s";

    document.querySelector(".espacio").appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },8000);

}

setInterval(crearCorazon,900);