





export const selectFunc = ()  => {

     const ciudad = document.querySelector<HTMLSelectElement>('#ciudad');
     const year = document.querySelector<HTMLSelectElement>('#year');
     const min = document.querySelector<HTMLSelectElement>('#min');
     const max = document.querySelector<HTMLSelectElement>('#max');
     const habitaciones = document.querySelector<HTMLSelectElement>('#habitaciones');
     const tipo = document.querySelector<HTMLSelectElement>('#tipo');
     const fachada = document.querySelector<HTMLSelectElement>('#fachada');
     const result = document.querySelector<HTMLDivElement>('#resultado');


    return{
        ciudad,
        year,
        min,
        max,
        habitaciones,
        tipo,
        fachada,
        result
    }

}