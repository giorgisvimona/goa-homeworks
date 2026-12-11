// // 1) მოცემული გაქვთ 2 მასივი:
// const names = ['Davit', 'Zuka', 'Gio', 'Lado', 'Guka']
// const nums = [1, 98, 102, 34, 87]
// 1.1 - თქვენი დავალებაა შექმნათ mixed_arr მასივი, სადაც spread ოპერატორის დახმარებით გააერთიანებთ ზევით მოცემულ ორ მასივს.
const names = ['Davit', 'Zuka', 'Gio', 'Lado', 'Guka']
const nums = [1, 98, 102, 34, 87]
const mixed_arr = [...names, ...nums];
// 2) მოცემული გაქვთ მასივი:
// const cars = ['BMW M5 F90', 'Mersedes Benz G65 AMG', 'Mazda RX7', 'Toyota Prius'] 
// 2.1 - თქვენი დავალებაა ამოიღოთ ამ მასივიდან პირველი 2 მანქანა, დანარჩენი კი შეინახოთ rest ოპერატორის დახმარებით დარჩენილ სიაში, 
// რომელსაც დაარქმევთ other_cars
const cars = ['BMW M5 F90', 'Mersedes Benz G65 AMG', 'Mazda RX7', 'Toyota Prius'] 
const [car1, car2, ...other_cars] = cars;
// 3) გააკეთეთ try / catch -ის 1 ნებისმიერი მაგალითი, გამოყენება
const conqueror = "short-napoleon";
try{
    conqueror = "tall-napoleon";
    console.log("napoleon is not tall")
}catch(error){
    console.log("napoleon is tall")

}