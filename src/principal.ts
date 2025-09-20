/* 
Para una fiesta el anfitrión tiene cierta cantidad de cervezas y de hamburguesas. Los
invitados también traen hamburguesas y cervezas. Se desea saber: cuántos productos trajo
cada invitado y cuántos en total de cada uno hay en la fiesta.
Suponiendo que el anfitrión tiene 30 cervezas y 10 hamburguesas, y que Liz trae 5
hamburguesas, Juan 10 cervezas, Carla 20 cervezas y 5 hamburguesas, y Luis 10 cervezas y 10
hamburguesas, entonces las salidas quedarían así:

Liz trajo 5 productos
Juan trajo 10 productos
Carla trajo 25 productos
Luis trajo 20 productos
En total hay 70 cervezas y 30 hamburguesas
*/

import Cl_Fiesta from "./Cl_Fiesta.js";
import Cl_Invitado from "./Cl_Invitado.js";

const salida: HTMLElement | null = document.getElementById('salida');
const fiesta:Cl_Fiesta = new Cl_Fiesta();

if (salida){
    fiesta.procesarInvitados(new Cl_Invitado("Liz", 0, 5));
    salida.innerHTML += `${fiesta.Nombre} trajo ${fiesta.Productos} productos<br>`;
    fiesta.procesarInvitados(new Cl_Invitado("Juan", 10, 0));
    salida.innerHTML += `${fiesta.Nombre} trajo ${fiesta.Productos} productos<br>`;
    fiesta.procesarInvitados(new Cl_Invitado("Carla", 20, 5));
    salida.innerHTML += `${fiesta.Nombre} trajo ${fiesta.Productos} productos<br>`;
    fiesta.procesarInvitados(new Cl_Invitado("Luis", 10, 10));
    salida.innerHTML += `${fiesta.Nombre} trajo ${fiesta.Productos} productos<br>`;
    
    salida.innerHTML += `En total hay ${fiesta.totalCervezas()} cervezas y ${fiesta.totalHamburguesas()} hamburguesas`;
}else{
    alert("No se encontró la etiqueta")
}