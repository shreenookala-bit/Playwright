class Car{
    start(){
        console.log('Car -- start');
    }
    stop(){
        console.log('Car -- Stop');
    }
    refuel(){
        console.log('Car -- refuel');
    }
}

class BMW extends Car{
    override start(){
        console.log('BMW -- start');
    }
    autoparking(){
        console.log('BMW -- autoparking');
    }
}

let bmw:BMW = new BMW();
bmw.start();
bmw.stop();
bmw.autoparking();
bmw.refuel();

console.log('------------');

let car:Car = new Car();
car.start();
car.stop();
car.refuel();

console.log('-----------');

let c1:Car = new BMW();
c1.start();
c1.stop();
c1.refuel();