import { data } from "./data.js";
let seriesTBody = document.getElementById('Serie');
renderSeriesInTable(data);
function renderSeriesInTable(series) {
    console.log('Desplegando series');
    series.forEach((serie) => {
        let trElement = document.createElement("tr");
        trElement.innerHTML = `<td>${serie.posicion}</td>
                           <td>${serie.nombre}</td>
                           <td>${serie.canal}</td>
                           <td>${serie.temporadas}</td>`;
        seriesTBody.appendChild(trElement);
    });
}
let seriesPromedio = document.getElementById('promedio');
var suma = 0;
var cont = 0;
promedio(data);
function promedio(series) {
    console.log('sacando promedio');
    series.forEach((serie) => {
        suma += serie.temporadas;
        cont += 1;
    });
    let prom = suma / cont;
    seriesPromedio.innerText = "Season Average: " + prom;
}
