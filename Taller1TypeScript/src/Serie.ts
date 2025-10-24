export class Serie{


    posicion : number;
    nombre : String;
    canal : String;
    temporadas : number; 

    constructor(posicion: number,nombre:String,  canal:String, temporadas:number){
        this.posicion = posicion;
        this.nombre = nombre;
        this.canal = canal;
        this.temporadas = temporadas;

    }


}