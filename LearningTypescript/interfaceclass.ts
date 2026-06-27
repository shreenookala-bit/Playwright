interface RBI{
    onlycash():void;
}

interface ICICIBANK extends RBI{
    minamt : number;
    cash():void;
    FD():void;
    customersupport():void;
}
interface SBIBANK extends RBI{
    withdraw():void;
    RD():void;
    customersupport():void;
}
interface HDFCBANK extends RBI{
    cashless():void;
    creditcard():void;
    debitcard():void;
    customersupport():void;
}
class Bank implements ICICIBANK,SBIBANK,HDFCBANK{
    minamt=1000;
    onlycash(): void {
        console.log('RBI -- onlycash');

    }
    customersupport(): void {
        console.log('BK -- customersupport');
    }
    debitcard(): void {
        console.log('BK -- debitcard');
    }
    cash(): void {
        console.log('BK -- cash');
    }
    FD(): void {
        console.log('BK -- FD');
    }
    withdraw(): void {
        console.log('BK -- withdraw');
    }
    RD(): void {
        console.log('BK -- RD');
    }
    cashless(): void {
        console.log('BK --cashless');
    }
    creditcard(): void {
        console.log('BK -- creditcard');
    }
    
    loan():void{
        console.log('BK -- loan');
    }

}

let bk:Bank = new Bank();
bk.FD();
bk.RD();
bk.cash();
bk.creditcard();
bk.customersupport();
bk.loan();
bk.onlycash();

let ib:ICICIBANK = new Bank();
ib.FD();
ib.cash();
ib.customersupport();

let sbi:SBIBANK = new Bank();
sbi.RD();
sbi.withdraw();

