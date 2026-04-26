//tipos de datos
export abstract class Arma {
    nombre: string
    damage: number
    durability: number
    constructor(nombre: string, damage: number, durability:number) {
        this.nombre = nombre
        this.damage = damage
        this.durability = durability
        
    }

    abstract ataque(): number
    abstract stats(): void
}


export type SwordType = 'sword' | 'dagger'
export type BowType = 'bow' | 'crossbow'





export class Sword extends Arma{
    swordType: SwordType;
   
    constructor(nombre:string, damage:number, durability:number, swordType:SwordType){
         super(nombre, damage, durability)

         this.swordType = swordType
    }

    ataque(): number {
        if(this.swordType === 'sword') return this.damage *1.2
        if(this.swordType === 'dagger') return this.damage * 1.5
        return 0
    }

    stats(): void {
        console.log(`${this.nombre} | daño: ${this.damage} | durabilidad: ${this.durability}`)
        
    }
   



    
}

export class Bow extends Arma{
    bowType: BowType
    scope: number

    constructor(nombre:string, damage:number, durability: number, bowType: BowType, scope: number){
     super(nombre, damage, durability)
     this.bowType = bowType
     this.scope = scope

    }

    ataque(): number {
        if(this.bowType === "bow") return this.damage * 1.8
        if(this.bowType === "crossbow") return this.damage * 2
        return 0
    }

    stats(): void {
        console.log(`${this.nombre} | daño: ${this.damage} | alcance: ${this.scope} | durabilidad: ${this.durability}`)
    }
}




interface Usuario{
    ataque(): void;
    changeWeapon(newWeapon: Arma): void;
    viewStats():void
    addItemInventory(weapon: Arma):void
    removeItemInventory(weapon: Arma): void
    viewInventory():void
}

class User implements Usuario{
    nombre: string
    weaponInUse: Arma | null
    inventory: InventoryModel

    constructor(nombre: string, inventory: InventoryModel){
        this.nombre = nombre
        this.weaponInUse = null
        this.inventory = inventory
    }

    ataque(): void {
        if(this.weaponInUse == null){
            console.log(`El personaje ${this.nombre} no tiene arma en uso`)
            return
        }
        console.log(`El personaje ${this.nombre} ha realizado un ataque con ${this.weaponInUse.nombre} haciedno ${this.weaponInUse.ataque()} de daño`)
    }
    changeWeapon(newWapon: Arma): void {
        const weaponExist = this.inventory.
        getItems().
        find((w: Arma)=> w === newWapon)

        if(!weaponExist){
            console.log(`El personaje ${this.nombre} no tiene esta arma en su inventario`)
            return
        }

        this.weaponInUse = weaponExist
    }

    viewStats(): void {
        if(this.weaponInUse == null){
            console.log( `El personaje ${this.nombre} no tiene arma en uso`)
            return
        }
        this.weaponInUse.stats()
    }

    addItemInventory(weapon: Arma): void {
        this.inventory.addItem(weapon)
    }

    removeItemInventory(weapon: Arma): void {
        this.inventory.removeItem(weapon)
    }

    viewInventory(): void {
       const ver = this.inventory.viewInventory()
       console.table(ver)
    }
}









export abstract class InventoryModel {
    items: Array<Arma>
    inventoryCapacity: number
   
    protected constructor( inventoryCapacity: number){
        this.items = []
        this.inventoryCapacity = inventoryCapacity
    }

    abstract addItem(item: any):void
    abstract removeItem(item: any): void
    abstract viewInventory(): void

    getItems(): Arma[]{
        return this.items

    }
}

export class Inventory extends InventoryModel{
    
    constructor( inventoryCapacity: number){
        super( inventoryCapacity)
    }

    addItem(item: Arma): void {
        if(this.items.length >= this.inventoryCapacity){
            console.log("El inventario esta lleno")
            return
        }
        this.items.push(item)
        console.log(`El personaje a agregado ${item.nombre} al inventario`)

        
    }

    removeItem(item: Arma): void {
        this.items = this.items.filter((i:Arma )=> i !== item)
    }

    viewInventory(): void {
        if(this.items.length === 0){
            console.log("El inventario esta vacio")
            return
        }
        console.log("Inventario:")
        console.table(this.items)
        
    }

}


const espada = new Sword('Espada', 10, 100, 'sword')
const daga = new Sword( 'Daga',  10,  80, 'dagger')

const arco = new Bow('Arco', 10, 100, 'bow', 150)
const ballesta = new Bow('Ballesta', 10, 100, 'crossbow', 200)

//inventario
const inventarioBase = new Inventory(1)
const mochila1 = new Inventory(3)
const mochila2 = new Inventory(7)
const mochila3 = new Inventory(15)

const personaje1 = new User('Juan', inventarioBase)

const personaje2 = new User('Maria', mochila1)
personaje1.ataque()
personaje1.addItemInventory(espada)
personaje1.changeWeapon(espada)
personaje1.viewInventory()
personaje1.ataque()


personaje2.ataque()
personaje2.addItemInventory(espada)
personaje2.addItemInventory(arco)
personaje2.changeWeapon(arco)
personaje2.viewInventory()
personaje2.ataque()
