import type{ ObjForm, ObjFormId } from "../types/typs";

export const deleteAlert = (reference: HTMLElement) => {

    const alert = reference.querySelector('.error');

    if(alert){
        alert.remove();
    }

}



export const errorUI = (message: string, reference : HTMLElement) => {

    deleteAlert(reference);

    const alert = document.createElement('div');
    alert.textContent = message;
    alert.classList.add('error');

    reference.appendChild(alert);

}


export const validationObjForm = (obj : ObjForm | ObjFormId) => {

    const ref = document.querySelector('.btn-submit');

    if(!(ref instanceof HTMLButtonElement)) return;

    if(Object.values(obj).includes('')){
        ref.disabled =true;
        ref.classList.add('opacity');
        return;
    }

    ref.disabled = false;
    ref.classList.remove('opacity');

}