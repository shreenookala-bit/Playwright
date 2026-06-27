interface WBank{
    Loan():void;
}


interface UKBank extends WBank{
    onlycard():void;
    FD():void;
    Csupport():void;
}
interface USBank extends WBank{
    cash():void;
    RD():void;
}
interface AsiaBank extends WBank{
    creditcard():void;
    debitcard():void;
}
class NBank implements UKBank,USBank,AsiaBank{
    Loan(): void {
        console.log("Bank -- Loan");
    }
    Csupport(): void {
        console.log("Bank --Csupport");
    }
    onlycard(): void {
        console.log("Bank -- Newcard");
    }
    FD(): void {
        console.log("Bank -- FD");
    }
    cash(): void {
        console.log("Bank -- cash");
    }
    RD(): void {
        console.log("Bank -- RD");
    }
    creditcard(): void {
        console.log("Bank -- creditcard");
    }
    debitcard(): void {
        console.log("Bank -- debitcard");
    }
    
}

let newbk: NBank = new NBank();
   newbk.FD();
   newbk.RD();
   newbk.onlycard();
   newbk.creditcard();
   newbk.debitcard();
   newbk.cash();
   newbk.Csupport();
   newbk.Loan();

   let uk:UKBank= new NBank();
   uk.FD();
   uk.Csupport();

   let as:AsiaBank= new NBank();
   as.creditcard();