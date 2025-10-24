import { data } from "./data.js";
import { Serie } from "./Serie.js";

let seriesTBody: HTMLElement = document.getElementById('Serie')!;

renderSeriesInTable(data);
function renderSeriesInTable(series: Serie[]): void {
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
  let seriesPromedio: HTMLElement = document.getElementById('promedio')!;
  var suma : number =0 ;
  var cont : number = 0;

  promedio(data);
  function promedio (series: Serie[]): void {
  console.log('sacando promedio');
  series.forEach((serie) => { 
    suma += serie.temporadas;
    cont += 1;
  });
  let prom = suma/cont;
  
  seriesPromedio.innerText = "Season Average: " + prom;

}
