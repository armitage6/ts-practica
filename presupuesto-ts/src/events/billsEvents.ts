import { selects } from "../selects/selects";
import { Budget } from '../class/budget';
import { Bill } from "../class/bill";
import { billsUI } from "../ui/billsUI";


let budget : Budget;
const ui : billsUI = new billsUI();


const postForm = (e: Event) => {
    e.preventDefault();
    
    if(!(e.target instanceof HTMLFormElement)) return;
     
    const nameInput = document.querySelector<HTMLInputElement>('#gasto')!.value;
    const  quantityInput = document.querySelector<HTMLInputElement>('#cantidad')!.value;
    const quantity = Number(quantityInput);
   
    if(nameInput === '' || quantityInput === ''){
        
        ui.alert('Todos los campos son obligatorios', 'error', document.querySelector('.container-form')!)
        return;
    }

    if(quantity <= 0 ){
        console.log(quantity)
        ui.alert('Gasto no valido', 'error', document.querySelector('.container-form')!)
        return;
    }

    const bill = new Bill(nameInput, quantity, Date.now());
    budget.addBillArr(bill);
    ui.displayArr(budget.getBillArr());
    ui.updateSpent(budget.getResidue());
    ui.updateBackGround(budget);

}


export const deleteElementBill = (id : number) => {

    
    budget.deleteElementBill(id);
    ui.displayArr(budget.getBillArr());
    ui.updateSpent(budget.getResidue());
    ui.updateBackGround(budget);
}




export const eventListeners = () => {
    const {form} =  selects();
  
    form?.addEventListener('submit', postForm);

}



export const loadBudgat = () => {

    const input : string = prompt('¿Cúal es tu Presupuesto?')!;
    const budgatUser : number = Number(input);

    if(input ==='' || budgatUser === null  || budgatUser <= 0){
        window.location.reload();
    }
    
    budget = new Budget(budgatUser);
    ui.displayBill(input);
} 