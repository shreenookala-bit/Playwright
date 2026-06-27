abstract class Page{
 constructor() {
    console.log('default page const...');
}
    abstract title(): void;
    abstract url(): void;

    pageloading():void{
        console.log('Page is loaded in 20 secs');
    }
    footers():void{
        console.log('display footer links');
    
    }
}
class Loginpage extends Page {
  
   override title(): void {
        console.log('Google Login');
    }
    override url(): void {
        console.log("https://google.com/login.html")
    
        }
    
      override pageloading(): void{
            console.log('Login page is loaded in 5 secs');

}

doLogin(username:String, password: string):void{
    console.log(username,password, 'logged in to the app');
}
}

let P:Loginpage = new Loginpage();
P.title();
P.url();
P.footers();
P.pageloading();

