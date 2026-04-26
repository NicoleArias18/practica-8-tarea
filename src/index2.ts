abstract class Descuento {

    abstract aplicar(monto: number): number

}

class DesPorcentaje extends Descuento{
    porcentaje: number
    constructor(porcentaje: number){
        super()
        this.porcentaje = porcentaje
    }


    aplicar(monto: number): number {
        return monto - (monto * this.porcentaje/100)
    }
}

class DesCupon extends Descuento{
    cupon: number
    maximo: number
    constructor(cupon: number, maximo: number){
        super()
        this.cupon = cupon
        this.maximo = maximo
        
    }

    aplicar(monto: number): number {
        const descuento = monto * this.cupon/100
        const desfinal = Math.min(descuento, this.maximo)
        return monto - desfinal
    }
}


class DesCodigoEstudiantil extends Descuento{
    codigo: string
    constructor(codigo: string){
        super()
        this.codigo = codigo
    }

    aplicar(monto: number): number {
        let ultimosDigitos = Number(this.codigo.slice(-2))
        return monto - (monto * ultimosDigitos/100)
    }

}






class Producto{
    nombre:string
    precio:number
    cantidad: number

    constructor(nombre: string, precio: number, cantidad: number){
        this.nombre = nombre
        this.precio = precio
        this.cantidad = cantidad
    }
    subTotal(): number{
        return this.precio * this.cantidad
    }



}

class Carrito{
    productos: Producto[] = []
    descuentos: Descuento[] = []

    agregarProducto(producto: Producto): void{
        this.productos.push(producto)
    }

      agregarDescuento(descuento: Descuento): void{
        this.descuentos.push(descuento)
    }

    calcularTotal(): number{
        let total = this.productos.reduce((acc, p)=> acc + p.subTotal(), 0)

        this.descuentos.forEach(des => {total = des.aplicar(total)

        })

        return Math.max(0, total)
    }


}

const carrito1 = new Carrito()

carrito1.agregarProducto(new Producto("Peluche", 14, 2))
carrito1.agregarProducto(new Producto("Cosmetiquera", 20, 4))

const des1 = new DesPorcentaje(20)
const des2 = new DesCupon(30, 100)
const des3 = new DesCodigoEstudiantil("U2025491")

carrito1.agregarDescuento(des1)
carrito1.agregarDescuento(des2)
carrito1.agregarDescuento(des3)



console.log("Total de la compra(carrito1): ", carrito1.calcularTotal())

const carrito2 = new Carrito()

carrito2.agregarProducto(new Producto("Laptop", 1000, 1))
carrito2.agregarProducto(new Producto("Mouse", 20, 4))
carrito2.agregarDescuento(des2)
carrito2.agregarDescuento(des1)
carrito2.agregarDescuento(des3)
console.log("Total de la compra(carrito2): ", carrito2.calcularTotal())





