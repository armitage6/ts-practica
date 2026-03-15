
import { setArrCurse , deleteArr, emptyArr} from "../state/stateCurse";
import { curseCartUI } from "../ui/curseCartUI";
import { priceTotalUI } from "../ui/priceTotalUI";
import { getCarrito, getEmptyCart } from "../shared/selectors";
import type { ProducsItem } from '../types/types';



const addElement = (e: Event) => {
    e.preventDefault();
    const target = e.target as HTMLElement;

    if(target.classList.contains('agregar-carrito')){
        if(target.parentElement?.parentElement){
            const objCurse = createObjCurse(target.parentElement?.parentElement);
            setArrCurse(objCurse);
            
        }
       curseCartUI();
        priceTotalUI();
       
    }
    
}

const createObjCurse = (divHTML: HTMLElement) :  ProducsItem => {


    const objCurse : ProducsItem =  {
        id: Number(divHTML.querySelector('a')?.dataset.id) ?? 0,
        nombre: divHTML.querySelector('h3')?.textContent ?? '',
        descripcion: divHTML.querySelector('p')?.textContent ?? '',
        precio: Number(divHTML.querySelector('p span')?.textContent),
        img: divHTML.querySelector('img')?.src ?? '',
        quantity: 1,

    }

    return objCurse;


    
}


const deleteElement = (e: Event) => {
     
    e.preventDefault();
    const target = e.target as HTMLElement;
    
    if(target.classList.contains('borrar-curso')){
        const id = Number(target.dataset.id)
            
        
       

        deleteArr(id);
       curseCartUI();
       priceTotalUI();
    }

}



const emptyCart = (e:Event) => {
    e.preventDefault();
    emptyArr();
    curseCartUI();
    priceTotalUI();
}








export const handledClickEventsSelect = (listProducts : HTMLDivElement) => {

    listProducts.addEventListener('click', addElement);
    getCarrito().addEventListener('click', deleteElement );
    getEmptyCart().addEventListener('click', emptyCart );
    
    
}