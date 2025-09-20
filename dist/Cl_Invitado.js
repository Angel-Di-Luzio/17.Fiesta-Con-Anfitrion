export default class Cl_Invitado {
    constructor(nombre, cervezas, hamburguesas) {
        this._nombre = "";
        this._cervezas = 0;
        this._hamburguesas = 0;
        this.nombre = nombre;
        this.cervezas = cervezas;
        this.hamburguesas = hamburguesas;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set cervezas(c) {
        this._cervezas = +c;
    }
    get cervezas() {
        return this._cervezas;
    }
    set hamburguesas(h) {
        this._hamburguesas = +h;
    }
    get hamburguesas() {
        return this._hamburguesas;
    }
    totalProductos() {
        return this.cervezas + this.hamburguesas;
    }
}
