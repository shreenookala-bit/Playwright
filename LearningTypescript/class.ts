class User{
    public testing():void{
        console.log('testing method')
    }

    private coding ():void{
          console.log('coding');}
          public doCoding():void{
            this.coding();
          }
    protected management():void{
          console.log('management');}
    }
    class Employee extends User{
        public working():void{
            this.testing();
            this.management();
            this.doCoding();
            let e1:Employee=new Employee();
        }
    }
