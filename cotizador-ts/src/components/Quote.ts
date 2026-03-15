import { calculateQuote } from '../state/calculate';
import { Summary } from './Summary';


 export class Quotes {

    private container : HTMLElement;
    private element : HTMLDivElement;

    private form!: HTMLFormElement
    private mark!: HTMLSelectElement
    private year!: HTMLSelectElement
    private tipo!: HTMLSelectElement
    private summary!: HTMLDivElement

    constructor(container : HTMLElement){
        this.container = container;
        this.element = document.createElement('div');
        this.render();
        this.getElements();
        this.displayYear();
        this.eventListeners();
    }   

    private getElements() {
        this.form = document.querySelector('#form')!;
        this.mark = document.querySelector('#marca')!;
        this.year = document.querySelector('#year')!;
        this.tipo = document.querySelector('input[type="radio"]:checked')!;
        this.summary = document.querySelector('#summary')!;
        
    }

    private displayYear(){
        const max = new Date().getFullYear();
        const min = max - 26;

        for(let i = max; i >= min; i--){
            const option = document.createElement('option');
            option.value = i.toString();
            option.textContent = i.toString();

            this.year.appendChild(option);
        }

    }

    private eventListeners(){
        
        const addQuotes = (e: Event) => {
            e.preventDefault();
            if(this.mark.value  === '' || this.year.value === '' || this.tipo.value === '' ){

                this.alert('Todos los campos son obligatorios', 'error');

                return;
            }

            const total = calculateQuote(this.mark.value , this.tipo.value , Number(this.year.value))
           const summaryClass =  new Summary(this.summary, total.toString(), this.mark.value , this.tipo.value , this.year.value)
           this.alert('Cotizando...', 'Exits');
            summaryClass.displaySummary();


        }


        this.form.addEventListener('submit', addQuotes);

    }


    alert(message : string, tipo : string) {
        
        const divExists = document.querySelector<HTMLDivElement>('.div-alert');
        if(divExists){
            divExists.remove();
        }

        const div = document.createElement('div');
        div.classList.add('div-alert')
        if(tipo === 'error'){
            div.classList.add('alert-error');
        }else{
            div.classList.add('alert-exits');
        }

        div.textContent = message;
        
        this.form.insertBefore(div, this.summary)

        setTimeout(() => {
            div.remove();
        }, 3000);

    }

    private render() : void {
        this.element.classList.add('main')
        this.element.innerHTML = `
        


    
        <div class="container-main">
            <h2 class="text-center">COTIZA TU SEGURO DE AUTO</h2>
            <div class="container-content">



                <form class="container-fielt" id="form">


                    <div class="fielt">
                        <label for="marca">Marca</label>
                        <select name="marca" id="marca">
                            <option value="">-- Seleccionar --</option>
                            <option value="1">Americano</option>
                            <option value="2">Asiatico</option>
                            <option value="3">Europeo</option>
                        </select>
                    </div>

                    <div class="fielt">
                        <label for="year">Año</label>
                        <select name="year" id="year">

                        </select>
                    </div>

                    <div class="aux">
                        <h3 class="text-center">Tipo Seguro</h3>
                        <div class="container-radio">


                            <div class="fielt-radio">
                                <label for="basico">Básico</label>
                                <input type="radio" name="tipo" id="basico" value="basico" checked>
                            </div>
                            <div class="fielt-radio">
                                <label for="completo">Completo</label>
                                <input type="radio" name="tipo" id="completo" value="completo">
                            </div>

                        </div>

                    </div>






                    <button type="submit" class="btn-cotizar">Cotizar Seguro</button>



                    <div id="summary">
                        <!-- <div class="resumen">
                            <h3>Tu Resumen</h3>
                            <p>Total: $ <span>20000</span></p>
                            <p>Marca: $ <span>Americano</span></p>
                            <p>Año: $ <span>2026</span></p>
                            <p>Tipo: $ <span>basico</span></p>
                        </div> -->
                    </div>

                    <!-- <div class="alert alert-error">
                        Todos Los campos son Obligatorios
                    </div>
                    <div class="alert alert-exits">
                        Cotizando...
                    </div> -->


                    <div class="spinner" hidden>
                        <div class="rect1"></div>
                        <div class="rect2"></div>
                        <div class="rect3"></div>
                        <div class="rect4"></div>
                        <div class="rect5"></div>
                    </div>

                </form>

            </div>


        </div>


        
        `
        this.container.appendChild(this.element);
    }


}