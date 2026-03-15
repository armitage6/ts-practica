




export class Summary {

    private container: HTMLElement
    private element: HTMLDivElement
    private total: string
    private mark: string
    private year: string
    private tipo: string

    constructor(container : HTMLElement, total : string ,mark: string, year : string , tipo : string ){
        this.container = container
        this.element = document.createElement('div');
        this.total = total
        this.mark = mark
        this.year = year
        this.tipo = tipo
        
    }

    displaySummary(){
        let name = '';
         switch (this.mark) {
        case '1':
            name = 'Americano';
            break;
    
        case '2':
            name = 'Asiatico';
            break;
    
        case '3':
            name = 'Europeo';
            break;
    
        default:
            break;
    }

        this.element.classList.add('resumen');
        this.element.innerHTML= `
            <h3>Tu Resumen</h3>
            <p>Total: $ <span>${this.total}</span></p>
            <p>Marca:  <span>${name}</span></p>
            <p>Año:  <span>${this.year}</span></p>
            <p>Tipo: <span>${this.tipo}</span></p>              
        `
       

        const spinner = document.querySelector<HTMLElement>('.spinner')!;
        spinner.hidden = false;
        setTimeout(() => {
            spinner.hidden = true;
             this.container.appendChild(this.element);
        }, 3000);
    }


}