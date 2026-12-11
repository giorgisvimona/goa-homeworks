// 1) შექმენი კლასი Car, რომელსაც ექნება brand და speed, ხოლო მეთოდი drive() დაბეჭდავს: "მანქანა [brand] მოძრაობს [speed] კმ/სთ სიჩქარით".
class Car {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    drive() {
        console.log(`მანქანა ${this.brand} მოძრაობს ${this.speed} კმ/სთ სიჩქარით`);
    }
}
let car1 = new Car("mercedes", 299);
car1.drive();
// 2) შექმენი კლასი Rectangle, რომელსაც ექნება width და height, ხოლო მეთოდი getArea() დააბრუნებს ფართობს (width * height).
class Rectangle{
    constructor(width, height){
        this.width = width;
        this.speed = height;
    }
    getarea(){
        return this.width * this.height;
    }
}
let rectangle1 = new Rectangle(6, 7);
console.log(rectangle1.getArea());
// 3) შექმენი კლასი Student, რომელსაც ექნება name და score, ხოლო მეთოდი hasPassed() დააბრუნებს true-ს, თუ ქულა 50-ზე მეტია, ან false-ს, თუ ნაკლებია.
class Student {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }
    hasPassed() {
        return this.score > 50;
    }
}
let student1 = new Student("Giorgi", 80);
console.log(student1.hasPassed());
// 4) შექმენი კლასი PiggyBank, რომელსაც ექნება balance (საწყისი მნიშვნელობა: 0), ხოლო მეთოდი deposit(amount) დაამატებს თანხას ბალანსზე.
class PiggyBank {
    constructor() {
        this.balance = 0;
    }
    deposit(amount) {
        this.balance += amount;
    }
}
let bank = new PiggyBank();
bank.deposit(1000000);
console.log(bank.balance);
