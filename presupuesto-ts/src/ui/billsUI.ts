import { selects } from "../selects/selects";
import { Bill } from "../class/bill";
import { deleteElementBill } from '../events/billsEvents';
import type { Budget } from "../class/budget";



export class billsUI {

    displayBill(bill : string){
        const budget = document.querySelector<HTMLSpanElement>('#budget')!;
        const remaining = document.querySelector<HTMLSpanElement>('#remaining')!;
        budget.textContent = bill;
        remaining.textContent = bill;

    }

    alert(message: string, tipo : string, reference : HTMLElement){
        const {form} = selects()

        const div = document.createElement('div');
        div.classList.add('alert');

        if(tipo === 'error'){
            div.classList.add('alert-error');
        }else {
            div.classList.add('alert-exits');
        }

        div.textContent = message;

        reference.insertBefore(div, form);
    }

    displayArr(billArr : Bill[]){
        const {listSpent} = selects()

        this.clearBill(listSpent);

        billArr.forEach(element => {
            
            const div = document.createElement('DIV');
            div.classList.add('info-gasto');
            div.dataset.id = element.getID().toString();
            div.innerHTML = `
                <p>${element.getName()}</p>
                <p>$<span>${element.getQuantity()}</span></
            `
            const button = document.createElement('button');
            button.classList.add('btn-delete');
            button.textContent = 'Borrar X'

            button.onclick = () => {
                deleteElementBill(element.getID());
            }

            div.appendChild(button)

            listSpent.appendChild(div);
        });

    }

    updateSpent(spent : number) {
         const remaining = document.querySelector<HTMLSpanElement>('#remaining')!;
         remaining.textContent = (spent).toString();
    }


    updateBackGround(budget : Budget){

        const remaining = document.querySelector<HTMLDivElement>('.remaining-div')!;

        if((budget.getBudgetTotal() / 4)  > budget.getResidue()){
           remaining.classList.remove('info-mony-succes', 'info-mony-attention');
            remaining.classList.add('info-mony-danger');

        }else if((budget.getBudgetTotal() / 2)  > budget.getResidue()){
            remaining.classList.remove('info-mony-danger', 'info-mony-succes');
            remaining.classList.add('info-mony-attention');
        }else{
            remaining.classList.remove('info-mony-danger', 'info-mony-attention');
            remaining.classList.add('info-mony-succes');
        }

        if(budget.getResidue() <= 0){
            this.alert('Ya no cuentas con mas dinero', 'error', document.querySelector('.container-form')!)
            document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled = true;
            return;
        }
    document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled = false;
    }


    clearBill(reference : HTMLElement){
        while(reference.firstChild){
            reference.removeChild(reference.firstChild);
        }
    }

}