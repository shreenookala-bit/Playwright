class ElementError extends Error{
    constructor(message:string){
        super(message);
    }
}
class BrowserError extends Error{
    constructor(message:string){
        super(message);
    }
}
class FrameworkError extends Error{
    constructor(message:string){
        super(message);
    }
}

let browser='chrome';
switch (browser) {
    case 'chorme':
        console.log('Open chorme');
        break;

    default:
        console.log('plz pass the right browser name...');
        throw new BrowserError('== INVALID BROWSER=='+ browser);
    
}
console.log('enter the app url');
