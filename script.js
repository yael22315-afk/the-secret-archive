const boton = document.getElementById("btnInicio");

const estado = document.getElementById("estado");

const barra = document.getElementById("barra");

const pantallaInicio = document.getElementById("pantallaInicio");

const progreso = document.getElementById("progreso");

const porcentajeTexto = document.getElementById("porcentajeTexto");

const actividad = document.getElementById("actividad");

const login = document.getElementById("login");

const usuario = document.getElementById("usuario");

const btnLogin = document.getElementById("btnLogin");
console.log(btnLogin);

const password = document.getElementById("password");

const usuarioCorrecto = "Director";

const passwordCorrecta = "Phoenix";

const mensajeLogin = document.getElementById("mensajeLogin");

const panel = document.getElementById("panel");

const terminal = document.getElementById("terminal");

const documento = document.getElementById("documento");

const carta = document.getElementById("carta");

const carpeta = document.getElementById("carpeta");

const fecha = document.getElementById("fecha");

const hora = document.getElementById("hora"); 

const estadoCarpeta = document.getElementById("estadoCarpeta");

const marcaLeido = document.getElementById("marcaLeido");

const archiveCore = document.getElementById("archiveCore");

const mensajeCore = document.getElementById("mensajeCore");

const colaCore = [];

const core = {

    version: "0.1",

    estado: "ONLINE",

    integridad: 100,

    usuario: "Director"

};

let porcentaje = 0;

let intervalo;

boton.addEventListener("click", iniciarSistema);

carpeta.addEventListener("click", abrirCarpeta);


function iniciarSistema(){

    boton.style.display = "none";

    barra.style.display = "block";

    porcentajeTexto.style.display = "block";

    actividad.style.display = "block";

    estado.innerHTML = "Initializing...";

    porcentaje = 0;

    intervalo = setInterval(aumentarBarra, 300);

}

function aumentarBarra(){

    const salto = Math.floor(Math.random() * 3) + 1;

    porcentaje += salto;

if (porcentaje >= 100) {

        console.log("llegue al 100");

        porcentaje = 100;

        clearInterval(intervalo);

        setTimeout(mostrarLogin, 1000);

    }

    actualizarPantalla();

}

function mostrarLogin(){

    pantallaInicio.classList.add("oculto");

    login.classList.remove("oculto");

    usuario.focus();

}

function actualizarPantalla(){



  progreso.style.width = porcentaje + "%";

    porcentajeTexto.innerHTML = porcentaje + "%";

if (porcentaje >= 100) {
   
    estado.innerHTML = "Access Granted";

    actividad.innerHTML = "Final Verification...";

}

else if (porcentaje >= 80) {

    estado.innerHTML = "Preparing Interface...";

    actividad.innerHTML = "Decrypting Secret Files";

}

else if (porcentaje >= 60) {

   estado.innerHTML = "Verifying Credentials...";

   actividad.innerHTML = "Verifying User Database...";

}

else if (porcentaje >= 40) {
    
   estado.innerHTML = "Decrypting Archive...";

   actividad.innerHTML = "Checking Secure Storage..."; 
  
}

else if (porcentaje >= 20) {

    estado.innerHTML = "Loading Security Modules...";

    actividad.innerHTML = "Loading Encryption Keys...";

}

else {

   estado.innerHTML = "Initializing...";

   actividad.innerHTML = "Preparing System..."

}

}

btnLogin.addEventListener("mousedown", function(){

    btnLogin.innerHTML = "VERIFYING...";

});

btnLogin.addEventListener("mouseup", function(){

    btnLogin.innerHTML = "ACCESS SYSTEM";

});

function intentarLogin(){

     if(usuario.value === ""){
        
        alert("ERROR\n\nUsername required.");

        usuario.focus();

        return;

     }

    if(password.value ===""){
        
        alert("ERROR\n\nPassword required.");

        password.focus();

        return;

    }

    if(usuario.value === usuarioCorrecto && password.value === passwordCorrecta){

        mensajeLogin.innerHTML = "> ACCESS GRANTED";

        login.classList.add("oculto");

        panel.classList.remove("oculto");

        iniciarTerminal();

         actualizarReloj();

         setInterval(actualizarReloj,1000);

    }else{

        mensajeLogin.innerHTML = ">ACCESS DENIED";

        password.value = "";

        password.focus();
    }
}

    btnLogin.addEventListener("click", intentarLogin);

    password.addEventListener("keydown", function(event){

        if(event.key === "Enter"){

            intentarLogin()

        }
    
    });
function iniciarTerminal(){

    terminal.innerHTML = "";

    const mensajes = [

        "> SYSTEM STATUS: ONLINE",

        "> USER: Director",

        "> CLEARANCE: LEVEL OMEGA",

        "> DATABASE: CONNECTED",

        "> READY...",
   
    ];

    let i = 0;

    const intervaloTerminal = setInterval(function() {

        terminal.innerHTML += "<p>" + mensajes[i] + "</p>";

        i++;

        if(i >= mensajes.length){

            clearInterval(intervaloTerminal);

            terminal.innerHTML += "<span class='cursor'>█</span>";

            setTimeout(function(){

                carpeta.classList.remove("oculto");

                iniciarArchiveCore();
            },1000);

   }

},700)

}
    function iniciarArchiveCore(){

    archiveCore.classList.remove("oculto");

    saludoCore();

    agregarMensajeCore("Authentication verified.");

    agregarMensajeCore("Archive integrity: 100%");

    agregarMensajeCore("No anomalies detected.");

    analizarSistema();

    mostrarColaCore();

}

function abrirCarpeta(){


    agregarMensajeCore("Analyzing archive...");

agregarMensajeCore("Updating records...");

mostrarColaCore();

    carpeta.classList.add("oculto");

    documento.classList.remove("oculto");

    escribirCarta();
}

function escribirCarta(){

    const texto = `to: Director

If you are reading this message...

It means the authentication process has been completed successfully

The Secret Archive has been unlocked.

welcome.`;

   let i = 0;

   carta.innerHTML = "";

   const maquina = setInterval(function(){

    carta.innerHTML += texto.charAt(i);

    i++;

    if(i >= texto.length){

        clearInterval(maquina);

        localStorage.setItem("case_001_status", "completed");
    
    }
    
   }, 35);

}

function actualizarReloj(){

    const ahora = new Date();

    const dia = String(ahora.getDate()).padStart(2,"0");
    
    const mes = String(ahora.getMonth()+1).padStart(2,"0");

    const año = ahora.getFullYear();

    const horas = String(ahora.getHours()).padStart(2,"0");

    const minutos = String(ahora.getMinutes()).padStart(2,"0");

    const segundos = String(ahora.getSeconds()).padStart(2,"0");

    fecha.innerHTML = dia + "/" + mes + "/" + año;

    hora.innerHTML = horas + ":" + minutos + ":" + segundos;

}

function comprobarProgreso(){

    const estado = localStorage.getItem("case_001_status");

    if(estado === "completed"){

        estadoCarpeta.innerHTML = "READ";

        marcaLeido.innerHTML = "✔";

    }

}

comprobarProgreso();

function cambiarEstadoCore(mensaje){

    core.estado = mensaje;
    escribirCore(mensaje);

}

function escribirCore(texto){

    let i = 0;

    mensajeCore.innerHTML = "";

    const efecto = setInterval(function(){

        mensajeCore.innerHTML += texto.charAt(i);

        i++;

        if(i >= texto.length){

            clearInterval(efecto);

        }

    },75);

}

function agregarMensajeCore(mensaje){

    colaCore.push(mensaje);

}

function mostrarColaCore(){

    if(colaCore.length === 0){

        cambiarEstadoCore("● ONLINE");

        return;

    }

    const mensaje = colaCore.shift();

    cambiarEstadoCore(mensaje);

    setTimeout(mostrarColaCore,2000);

}

function saludoCore(){

    const hora = new Date().getHours();

    if(hora < 12){

        agregarMensajeCore("Good morning, Director.");

    }

    else if(hora < 19){

        agregarMensajeCore("Good afternoon, Director.");

    }

    else{

        agregarMensajeCore("Good evening, Director." + core.usuario + ".");

    }

}

function analizarSistema(){

    if(core.integridad === 100){

        agregarMensajeCore("System integrity verified.");

    }else{

        agregarMensajeCore("Integrity warning.");

    }

}