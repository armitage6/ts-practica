import { Bill } from "./bill";
export class Budget {

   private budgetTotal : number
   private residue : number
   private billArr :Bill[]

    constructor(budget : number){
        this.budgetTotal = budget;
        this.residue = budget;
        this.billArr = []
    }

    getBudgetTotal(){
        return this.budgetTotal;
    }
    getResidue(){
        return this.residue;
    }
    
    getBillArr(){
        return this.billArr
    }

    addBillArr(element : Bill){

        this.billArr = [...this.billArr, element];
        this.calculateExpense();
    }

    calculateExpense() {
        const newResidue = this.billArr.reduce((total, actual) => total + actual.getQuantity(), 0);

        this.residue = this.budgetTotal - newResidue;
    }

    deleteElementBill(id: number){
        this.billArr = this.billArr.filter(item => item.getID() !== id)
        this.calculateExpense();
    }

}