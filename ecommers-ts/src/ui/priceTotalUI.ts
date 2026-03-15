import { getCost } from "../shared/selectors"
import { costTotal } from "../state/stateCurse"

export const priceTotalUI = () => {

    const cost =  getCost();
    cost.textContent = costTotal();

}