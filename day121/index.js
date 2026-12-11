// 1) შეიქმენი JavaScript-ის კლასი სახელად Book, კონსტრუქტორი უნდა იღებდეს 3 პარამეტრს: title, author, pages. 
// მეთოდები: 
// getInfo() --> აბრუნებს ტექსტს ფორმატით: "წიგნი '[title]', ავტორი: [author], გვერდები: [pages]". 
// isLong() --> აბრუნებს true-ს, თუ გვერდების რაოდენობა მეტია 300-ზე, და false-ს, თუ ნაკლებია ან ტოლი.
// updatePages() --> იღებს ახალ პარამეტრს რიცხვის სახით, აბრუნებს წიგნის განახლებული გვერდების რაოდენობას.
class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
    getInfo() {
        return `წიგნი '${this.title}', ავტორი: ${this.author}, გვერდები: ${this.pages}`;
    }
    isLong() {
        return this.pages > 300;
    }
    updatePages(newpages) {
        this.pages = newpages;
        return this.pages;
    }
}
const mybook = new Book("data tutashxia", "jabua amirejibi", 600);

console.log(mybook.getInfo());
console.log(mybook.isLong());
console.log(mybook.updatePages(599));