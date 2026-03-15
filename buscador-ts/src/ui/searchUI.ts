import { departamentos } from '../db/db';
import type { ObjSearchGlobal } from "../types/typs";





export const displayObjUI = (reference : HTMLDivElement, departamentos: ObjSearchGlobal[]) => {

        voidHTML(reference);
        departamentos.forEach((departamento) => {

            const {ciudad, year, precio, habitaciones, tipo, fachada} = departamento;

            const div = document.createElement('DIV');
            div.classList.add('text-result');
            div.textContent = `La ciudad es ${ciudad}, el año ${year}, precio ${precio}, habitaciones ${habitaciones}, tipo de propieda ${tipo} y su color ${fachada}`;


            reference.appendChild(div);
        })


}


export const displayError = (reference : HTMLDivElement) => {
    voidHTML(reference);
    const div = document.createElement('DIV');
    div.classList.add('text-result');
    div.textContent = "No hay Departamentos que Cumplan el Criterio";
    reference.appendChild(div);
}

export const voidHTML = (reference: HTMLDivElement) => {

    while(reference.firstChild){
        reference.removeChild(reference.firstChild);
    }
}



export const displayDates = () => {


    
    const max = new Date().getFullYear();
    const min = max - 11;

    const year = document.querySelector('#year')

   for (let i = max; i >= min; i--) {
        const option = document.createElement('option') as HTMLOptionElement;
        option.value = i.toString();       
        option.textContent = i.toString(); 
        year?.appendChild(option);
    }
}