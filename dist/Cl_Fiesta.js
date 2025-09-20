export default class Cl_Fiesta {
    constructor() {
        this.acCervezas = 30;
        this.acHamburguesas = 10;
        this.nombre = "";
        this.productos = 0;
    }
    procesarInvitados(i) {
        this.acCervezas += i.cervezas;
        this.acHamburguesas += i.hamburguesas;
        this.nombre = i.nombre;
        this.productos = i.totalProductos();
    }
    totalCervezas() {
        return this.acCervezas;
    }
    totalHamburguesas() {
        return this.acHamburguesas;
    }
    get Nombre() {
        return this.nombre;
    }
    get Productos() {
        return this.productos;
    }
}
