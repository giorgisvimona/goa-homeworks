// // 1) კომენტარების სახით ახსენით რა არის setTimeout() ფუნქცია და რისთვის გამოიყენება, რა დანიშნულება აქვს?
// ჩვენ მიერ მითითებული დროით კოდს აყოვნებს და მითითებული დრო როცა გავა კოდი მერე გაეშვება
// 2) გამოიყენეთ setTimeout() ფუნქცია და გაუკეთეთ 3 წამიანი დაყოვნება ტექსტს "Info Printed"
setTimeout(function() {
    console.log("Info Printed");
}, 3000);
// 3) გამოიყენეთ setTimeout() ფუნქცია და გაუკეთეთ 5 წამიანი დაყოვნება ტექსტს "Hello world"
setTimeout(function() {
    console.log("Hello world");
}, 5000);
// 4) გამოიყენეთ setTimeout() ფუნქცია და გაუკეთეთ 7 წამიანი დაყოვნება ტექსტს "Group 84"
setTimeout(function() {
    console.log("Group 84");
}, 7000);
// 5) გამოიყენეთ setTimeout() ფუნქცია და გაუკეთეთ 1 წამიანი დაყოვნება ტექსტს "Welcome to Async JS!"
setTimeout(function() {
    console.log("Welcome to Async JS!");
}, 1000);
// 6) გამოიყენეთ setTimeout() ფუნქცია და გაუკეთეთ 8 წამიანი დაყოვნება ტექსტს "Goodbye BTW"
setTimeout(function() {
    console.log("Goodbye BTW");
}, 8000);
// 7) ზემოთ ჩამოწერილი timeout-ბის მიხედვით ჩამოწერეთ ზუსტი თანმიმდევრობა თუ რომელი რის შემდეგ გაეშვება და შეედეგობრივად როგორ გამოგვესახება
//Welcome to Async JS!,Info Printed,Hello world,Group 84,Goodbye BTW