// 1) localStorage-ში შეინახეთ 4 მნიშვნელობა: name, surname, age, group --> თითოეულ მნიშვნელობას მიანიჭეთ თქვენთვის სასურველი მონაცემი. 
// შემდეგ წამოიღეთ ისინი და გამოიტანეთ მათი მნიშვნელობები console-ში.

localStorage.setItem("name", "davit");
localStorage.setItem("surname", "shavidze");
localStorage.setItem("age", "uknown");
localStorage.setItem("group", "Group 84");
console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("surname"));
console.log(localStorage.getItem("age"));
console.log(localStorage.getItem("group"));

localStorage.removeItem("name");