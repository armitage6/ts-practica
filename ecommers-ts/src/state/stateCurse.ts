import type { ProducsItem } from "../types/types";


let arrCurse : ProducsItem[] = [];



export const getArrCurse = () : ProducsItem[] => {

    return [...arrCurse]
}


export const setArrCurse = (item : ProducsItem) : any => {
   const poss = arrCurse.findIndex(element => element.id === item.id);

    if(poss >= 0 ){
        const newArr = arrCurse.map(element => {
            if(element.id === item.id){
                return {
                    ...element,
                    quantity: element.quantity + 1
                }
            }

            return element;
        })

        arrCurse = newArr;
    }else{
        arrCurse =  [...arrCurse, item];
    }

}


export const deleteArr = (id : number) : any => {

    const newArr = arrCurse.filter((item) => item.id !== id);
    arrCurse = newArr;

}

export const emptyArr = (): any => {
    arrCurse = []
} 


export const costTotal = () => {
    const costTotal = arrCurse.reduce((total, item) =>  total + (item.precio * item.quantity), 0 )

    return String(costTotal); 
}