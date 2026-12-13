// 1) შექმენი კლასი MathTools რომელსაც ექნება 6 სტატიკური მეთოდი: squareRoot (ფესვი), power (ხარისხი), add (მიმატება), subtract (გამოკლება), multiply (გამრავლება), 
// divide (გაყოფა). თითოეულს უნდა გადაეცეს რიცხვი / რიცხვები და დააბრუნოს მათი სახელის შესაბამისი ოპერაციის შედეგი გადაცემულ რიცხვებს შორის.
// გააკეთეთ ასევე ამავე კლასში ერთი private კუთვნილება secret, რომელშიც მნიშვნელობად შეინახავთ "secretpass" და მეთოდი, რომელიც მიღეებს მომხმარებლის პაროლს
//  და შეადარებს ამ წინასწარ განსაზღვრულ პაროლს. თუ ისინი დაემთხვევა მომხმარებელი შეუშვით სისტემაში, თუ არა არ შეუშვათ
class MathTools {
    static squareroot(num) {
        return Math.sqrt(num);
    }
    static power(num1, num2) {
        return num1 ** num2;
    }
    static add(num1, num2) {
        return num1 + num2;
    }
    static subtract(num1, num2) {
        return num1 - num2;
    }
    static multiply(num1, num2) {
        return num1 * num2;
    }
    static divide(num1, num2) {
        return num1 / num2;
    }
}
console.log(MathTools.squareroot(16));
console.log(MathTools.power(2, 3));
console.log(MathTools.add(2, 2));
console.log(MathTools.subtract(4, 2));
console.log(MathTools.multiply(2, 2));
console.log(MathTools.divide(4, 5));
