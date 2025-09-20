import Cl_Invitado from "./Cl_Invitado.js";

export default class Cl_Fiesta {
    private acCervezas:number;
    private acHamburguesas:number;
    private nombre:string
    private productos:number;

    public constructor(){
        this.acCervezas = 30;
        this.acHamburguesas = 10;
        this.nombre = "";
        this.productos = 0;
    }

    public procesarInvitados(i:Cl_Invitado): void{
        this.acCervezas += i.cervezas;
        this.acHamburguesas += i.hamburguesas;
        this.nombre = i.nombre;
        this.productos = i.totalProductos();
    }

    public totalCervezas():number {
        return this.acCervezas;
    }

    public totalHamburguesas():number {
        return this.acHamburguesas;
    }

    get Nombre(){
        return this.nombre;
    }

    get Productos(){
        return this.productos;
    }
}