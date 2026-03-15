export type Producs = {
        id: number
        nombre: string
        descripcion: string
        precio: number
        img: string
}


export type ProducsItem = Producs & {
        quantity: number
}