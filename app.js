function register(){
    let name = document.getElementById('regName').value;
    let email = document.getElementById('regEmail').value;
    let pass = document.getElementById('regPass').value;

    if(!name || !email || !pass) return alert("Completa todos los campos");

    localStorage.setItem('user', JSON.stringify({name,email,pass}));
    alert('Cuenta creada');
    location='index.html';
}
function login() {
    let email = document.getElementById('loginEmail').value;
    let pass = document.getElementById('loginPass').value;
    let user = JSON.parse(localStorage.getItem('user'));

    if(user && email === user.email && pass === user.pass){
        localStorage.setItem('session', true);
        location='events.html';
    } else {
        alert('Credenciales incorrectas');
    }
}

function logout() { 
    localStorage.removeItem('session'); 
    location='index.html'; 
}

class Event{
 constructor(id,nombre,fecha,lugar,imagenUrl,category){
   this.id=id; this.nombre=nombre; this.fecha=fecha; this.lugar=lugar;
   this.imagenUrl=imagenUrl; this.category=category; 
 }
}

let events=[
new Event(1,"Concierto Rock","2025-02-10","Lima - Estadio nacional","https://www.barricada.com.es/wp-content/uploads/2024/03/conciertos-de-rock-2.jpg","Concierto"),
new Event(2,"Tech Summit","2025-03-15","Arequipa - Teatro Municipal de Arequipa","https://cdn.hisurat.com/event-bannerImage/tech-summit-2025/cropped-1757569589227-1757569609134.webp","Tech"),
new Event(3,"Feria Gamer","2025-04-15","Cusco - Plaza Mayor","https://cdn.evbuc.com/images/879847963/211347300071/1/logo.20241017-150946","Gaming"),
new Event(4,"Concierto Bruno Mars","2026-05-25","Lima - Arena 1","https://images.tomaticket.com/eventos/e481450-entradas-bruno-mars-en-peru-juv9","Concierto"),
new Event(5,"Concierto CNCO","2026-04-27","Chiclayo - Estadio Elías Aguirre","https://elcomercio.pe/resizer/8DBQ8-5rj6a9T_XW6GV8ZdOW6CE=/1214x800/smart/filters:format(jpeg):quality(75)/cloudfront-us-east-1.images.arcpublishing.com/elcomercio/KYQC7EGRDJBJRM4CAHM76V6EZE.jpg","Concierto"),
new Event(6,"Concierto Shakira", "2026-02-16","Lima - Arena 1","https://f.radio-grpp.io/2024/10/02/330233_1649714.jpg?imgdimension=look","Concierto"),
new Event(7,"Show de HH","2026-02-14","Circuito de playas San Miguel","https://cdn.teleticket.com.pe/especiales/hablandohuevadaselamornoexiste/images/fondo-evento.jpg","Show"),
];


let selectedEvent=null;

window.onload=()=>{
if(document.getElementById('eventList')) {
    loadEvents();
    document.getElementById('searchEvent').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
}
if(document.getElementById('myEvents')) loadMyEvents();
};

function openModal(id){ selectedEvent=id; document.getElementById('modal').classList.remove('hidden'); }
function closeModal(){ document.getElementById('modal').classList.add('hidden'); }


function confirmInscription(){
let name=document.getElementById('clientName').value;
let phone=document.getElementById('clientPhone').value;
if(!name||!phone) return alert('Completa los datos');


let inscriptions=JSON.parse(localStorage.getItem('inscriptions'))||[];
inscriptions.push({eventId:selectedEvent,name,phone});
localStorage.setItem('inscriptions',JSON.stringify(inscriptions));
alert('Inscripción completada');
closeModal();
}

function loadMyEvents(){
    let cont=document.getElementById('myEvents');
    let inscriptions=JSON.parse(localStorage.getItem('inscriptions'))||[];
    cont.innerHTML="";

    if (inscriptions.length === 0) {
        cont.innerHTML = "<p style='text-align: center; width: 100%;'>No tienes eventos registrados aún.</p>";
        return;
    }

    inscriptions.forEach((ins, index)=>{ 
        let ev=events.find(e=>e.id==ins.eventId);
        if(ev){
            let div=document.createElement('div');
            div.className='card';
            div.innerHTML=`<div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <h3>${ev.nombre}</h3>
                                <button onclick="deleteInscription(${index})" 
                                        style="background: none; border: none; font-size: 20px; color: #dc3545; cursor: pointer; padding: 0;">
                                    &times; 
                                </button>
                            </div>
                            <p>${ev.fecha}</p>
                            <p>${ev.lugar}</p>
                            <p><b>Inscrito como:</b> ${ins.name} (${ins.phone})</p>`;
            cont.appendChild(div);
        }
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('searchEvent').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const filteredEvents = events.filter(ev => {
        const matchesSearch = ev.nombre.toLowerCase().includes(searchTerm) || 
                              ev.lugar.toLowerCase().includes(searchTerm);
        const matchesCategory = category === "" || ev.category === category;

        return matchesSearch && matchesCategory;
    });
    loadEvents(filteredEvents);
}


function loadEvents(eventArray = events){ 
    let list=document.getElementById('eventList');
    list.innerHTML="";
    
    if (eventArray.length === 0) {
        list.innerHTML = "<p style='text-align: center; width: 100%;'>No se encontraron eventos con los filtros aplicados.</p>";
        return;
    }

    eventArray.forEach(ev=>{
        let div=document.createElement('div');
        div.className='card';
        div.innerHTML=`<img src="${ev.imagenUrl}" alt="Imagen del evento ${ev.nombre}" class="event-image"> 
        <h3>${ev.nombre}</h3>
        <p><b>Fecha:</b> ${ev.fecha}</p>
        <p><b>Lugar:</b> ${ev.lugar}</p>
        <button class='btn-primary' onclick="openModal(${ev.id})">Inscribirme</button>`;
        list.appendChild(div);
    });
}

function clearFilters() {
    document.getElementById('searchEvent').value = '';
    document.getElementById('categoryFilter').value = '';
    
    applyFilters();
}



function togglePasswordVisibility(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const toggleIconContainer = passwordField.parentElement.querySelector('.toggle-password');
    const currentIcon = toggleIconContainer.querySelector('img'); 

    const path_closed = 'eye-closed.jpg'; 
    const path_open = 'eye-open.jpg';     

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        currentIcon.src = path_open; 
        currentIcon.alt = 'Ocultar Contraseña';
    } else {
        passwordField.type = 'password';
        currentIcon.src = path_closed; 
        currentIcon.alt = 'Mostrar Contraseña';
    }
}

function deleteInscription(indexToDelete) {
    if (!confirm("¿Estás seguro de que quieres eliminar esta inscripción?")) {
        return; 
    }

    let inscriptions = JSON.parse(localStorage.getItem('inscriptions')) || [];

    inscriptions.splice(indexToDelete, 1);
    localStorage.setItem('inscriptions', JSON.stringify(inscriptions));

    loadMyEvents();
}
