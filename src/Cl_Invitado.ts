export default class Cl_Invitado {
    private _nombre: string = ""
    private _cervezas: number = 0;
    private _hamburguesas : number = 0;
    
    public constructor(nombre:string, cervezas:number, hamburguesas:number){
        this.nombre = nombre;
        this.cervezas = cervezas;
        this.hamburguesas = hamburguesas;
    }

    public set nombre(n:string) {
        this._nombre = n;
    }

    public get nombre():string{
        return this._nombre;
    }

    public set cervezas(c:number){
        this._cervezas = +c;
    }
    
    public get cervezas():number{ 
        return this._cervezas;
    }

    public set hamburguesas(h:number) {
        this._hamburguesas = +h;
    }

    public get hamburguesas():number{
        return this._hamburguesas;
    }

    public totalProductos():number {
        return this.cervezas + this.hamburguesas;
    }
}
