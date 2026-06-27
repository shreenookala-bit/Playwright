interface User{
    name:string;
    age:number;
    salary?:number;
    readonly compname:string;
    coding(): void;
    calcSal(): number;
}

let u1: User={
    name: 'Shree',
    age: 39,
    compname:'Cerone',
    salary: 8.33,
    coding(): void{
        console.log(`${this.name} is coding`);
    },
    calcSal(): number {
        return 100;
       
    }
}
console.log(u1);
u1.coding();
u1.calcSal();