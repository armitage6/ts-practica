





export const calculateQuote = (mark : string, tipe : string, year : number) => {

    let cantidad = 0;
    const base = 2000;

    switch (mark) {
        case '1':
            cantidad = base * 1.15;
            break;
    
        case '2':
            cantidad = base *1.03;
            break;
    
        case '3':
            cantidad = base * 1.35;
            break;
    
        default:
            break;
    }

   const diference = new Date().getFullYear() - year;

    cantidad -= ((diference * 3) * cantidad ) / 100;


    if(tipe === 'base'){
        cantidad *= 1.30;
    }else{
        cantidad *= 1.50;
    }

    return cantidad;

}