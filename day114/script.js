// 1) შექმენი promise checkAge, რომელიც თუ ასაკი არის 18 ან მეტი resolve-ით დააბრუნებს "You are an adult", 
// თუ ასაკი არის 18-ზე ნაკლები - reject-ით "You are a child", შემდეგ გამოიძახე პრომისი და გამოიყენე .then() და .catch()
//  მისი განფუთვისთვის. არ დაგავიწყდეს ასევე .finally() მეთოდის გამოყენება საბოლოო დამშვიდობების ტექსტის გამოსატანად.
let age = 67;
const lobio = new Promise((resolve, reject) => {
    if (age >= 18) {
        resolve("You are an adult");
    } else {
        reject("You are a child");
    }
});
lobio.then(result => {console.log(result);}).catch(error => {console.log(error);}).finally(() => { console.log("mshvidobit bizi");});