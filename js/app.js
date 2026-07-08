const container = document.querySelector('.container');
const resultado = document.querySelector('#resultado');
const formulario = document.querySelector('#formulario');

window.addEventListener('load', () => {
    formulario.addEventListener('submit', buscarClima);
})

function buscarClima(e){
    e.preventDefault();
   
    const ciudad = document.querySelector('#ciudad').value;
    const pais = document.querySelector('#pais').value;

    if(ciudad.trim() === '' || pais.trim() === '') {
        mostrarError('Ambos campos son obligatorios','error');
        return;
    }

    geocodingAPI(ciudad, pais);
}

function mostrarError(mensaje, tipo) {

    const alertaDuplicada = document.querySelector('.alerta');

    if(!alertaDuplicada){

        const alerta = document.createElement('div');
        alerta.classList.add('alerta','bg-red-100', 'border-red-400', 'text-red-700', 'px-4', 'py-3', 'rounded','max-w-md','mx-auto','mt-6', 'text-center');
        alerta.innerHTML = `

            <strong class="font-bold">Error!</strong>
            <span class="block">${mensaje}</span>
        `;
        container.appendChild(alerta);

        setTimeout( () => {
            alerta.remove();
        },3000);
    }

}
function geocodingAPI(ciudad,pais){

    const appiID = '0dbb2ffdf35ca6190f5c4b10f6df29b7';
    const URL = `https://api.openweathermap.org/geo/1.0/direct?q=${ciudad},${pais}&appid=${appiID}`;

    fetch(URL)
    .then( respuesta => respuesta.json())
    .then( datos => {

        if(datos.length === 0){
            mostrarError('Ciudad no encontrada', 'error');
            limpiarHTML();
            formulario.reset();
            return;
        }
        consultarAPI(datos[0])

    }).catch( er => {

        mostrarError('Hubo un error en la conexión', 'error');
        limpiarHTML();
        formulario.reset();
    })


}
function consultarAPI(datosCiudad) {

    const latCiudad = datosCiudad.lat;
    const lonCiudad = datosCiudad.lon;

    const appiID = '45cafc757a4ff60113a951a6d5913441';
    const URL = `https://api.openweathermap.org/data/2.5/weather?lat=${latCiudad}&lon=${lonCiudad}&appid=${appiID}`
    
    spinner();
    setTimeout(()=>{
        fetch(URL)
        .then( respuesta => respuesta.json())
        .then( datos => mostrarClima(datos))
        
    },1000)
    
}

function mostrarClima(datos) {
    const {name, main:{temp, temp_max,temp_min}} = datos;

    const temtActual = kelvinACentigrado(temp);
    const tempMax = kelvinACentigrado(temp_max);
    const tempMin = kelvinACentigrado(temp_min);


    const actual = document.createElement('p');
    actual.innerHTML = `${temtActual}&#8451`;
    actual.classList.add('font-bold', 'text-6xl');

    const max = document.createElement('p');
    max.innerHTML = `Max: ${tempMax}&#8451`;
    max.classList.add('text-xl');

    const min = document.createElement('p');
    min.innerHTML = `Min: ${tempMin}&#8451`;
    min.classList.add('text-xl');

    const nameCiudad = document.createElement('p');
    nameCiudad.textContent = `Clima en ${name}`;
    nameCiudad.classList.add('font-bold','text-2xl');


    const resultadoDiv = document.createElement('div');
    resultadoDiv.classList.add('text-center', 'text-white');

    resultadoDiv.appendChild(nameCiudad);
    resultadoDiv.appendChild(actual);
    resultadoDiv.appendChild(max);
    resultadoDiv.appendChild(min);
    
    resultado.appendChild(resultadoDiv);
}

const kelvinACentigrado = (grados) => parseInt(grados - 273.15);

function limpiarHTML(){
    while(resultado.firstChild){

        resultado.removeChild(resultado.firstChild);
    }
}

function spinner() {
    limpiarHTML();
    const divSpinner = document.createElement('div');
    divSpinner.classList.add('spinner');
    divSpinner.innerHTML= `
        <div class="bounce1"></div>
        <div class="bounce2"></div>
        <div class="bounce3"></div>
    `;
    resultado.appendChild(divSpinner);

    setTimeout( () =>{
        divSpinner.remove();
    },1000);
}