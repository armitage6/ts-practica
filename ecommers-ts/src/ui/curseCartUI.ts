import { getCarrito } from '../shared/selectors';
import { getArrCurse } from '../state/stateCurse';


export const clearHTMLListCyrseCard = () => {
    while (getCarrito().firstChild) {
        getCarrito().removeChild(getCarrito().firstChild!);
    }
}




export const curseCartUI = () => {
    
    clearHTMLListCyrseCard();

    const tbody = getCarrito();
    

    const arrCurse = getArrCurse();

    arrCurse.forEach(item => {
        const tr = document.createElement('TR');
        const {id, img, nombre, quantity, precio} = item;

        tr.innerHTML = `

        <td>
        <img src="${img}"/>
        </td>
        <td>
            ${nombre}
        </td>
        <td>
            ${precio}
        </td>
        <td>
            ${quantity}
        </td>
        <td>
           <a href="#" class="borrar-curso" data-id=${id}> Eliminar </a>
        </td>

        `
        tbody.appendChild(tr)
    })
   
   

}