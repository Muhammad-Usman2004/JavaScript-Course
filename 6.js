const button = document.getElementById("Search")
const input = document.getElementById("city")

const cityName = document.getElementById("cityName")
const cityTime = document.getElementById("cityTime")
const cityTemp = document.getElementById("cityTemp")

async function getdata(cityname) {
    const promise =await fetch(`https://api.weatherapi.com/v1/current.json?key=83e789ceb6d5423397d80839251908&q=${cityname}&aqi=yes`)
    return await promise.json()
}

button.addEventListener("click", async () => {
    const value = input.value
    // console.log(input.value);
    const result = await getdata(value)
    // console.log(result);
    // console.log("Temprature: " + result.current.temp_c);
    // console.log(result.current.condition.text)
    cityName.innerText = `${result.location.name}, ${result.location.region}, ${result.location.country}`
    cityTime.innerText = result.location.localtime
    cityTemp.innertext = result.current.temp_c
})

//https://api.weatherapi.com/v1/current.json?key=83e789ceb6d5423397d80839251908&q=London&aqi=yes


// // for (let q = 0; q<10; q++) {
// //     console.log("Usman" + q)
// // }

// // let ip = 0;
// // let house = 30;
// // while (ip != house) {
// //     ip++;
// //     console.log("step taken" + ip)
// // }

// // let up = 0;
// // let house2 = 20;
// // do {
// //     up++;
// //     console.log("step taken" + up)
// // } while(up < house2)

// // let number2 = 3;
// // let guess = 0;

// // do {
// //     guess = parseInt(prompt("Guess a number"))
// //     if(guess == number2) {
// //         alert("Winner")
// //         break;
// //     }
// // } while(guess != 0)

// // function sayhello() {
// //     console.log("Hello Usman")
// // }

// // function add(num1, num2, num3) {
// //     console.log(num1 + num2 + num3)
// // }

// // add(1, 5, 80)

// // function multiply(a, b) {
// //     console.log(a * b)
// // }

// // multiply(4, 5)

// // function mul(q, r) {
// //     let ans = q * r;
// //     return ans;
// // }

// // let a = mul(7, 7)
// // console.log("The result is:", a)


// // function addnumbers() {
// //     let ans = 0;
// //     for (let i = 0; i< arguments.length; i++) {
// //         ans = ans + (arguments[i])
// //     }
// //     return ans;
// // }

// // function addnumbers(...Usman) {
// //     let ans = 0;
// //     for (let i = 0; i< Usman.length; i++) {
// //         ans = ans + Usman[i]
// //     }
// //     return ans;
// // }

// // let result = addnumbers(45, 88, 300)
// // console.log(result)


// const sayhey = () => {
//     console.log("Hey Usman");
// }

// sayhey();


// const addnum = (a, b) => {
//     return a + b;
// }
// console.log(addnum(10, 35));

// const add = (a, b) => a + b;
// console.log(add(2, 10))

// const addnumbers = (...Uzair) => {
//     console.log(Uzair)
// }
// addnumbers(10, 15, 35)

// const sayusman = () => {
//     console.log("Hey there")
// }
// sayusman();

// const usman = {
//     value: 30,
//     myfunction: function()  {
//         console.log(this);
//     },
// };

// usman.myfunction();


// function cb(result) {
//     console.log("I am CallBack value:" + result);
// }

// function add(a,b) {
//     let result = a+b;
//     cb(result)
// }

// add(10,5)


// function add(a,b, cb) {
//     let result = a+b;
//     cb(result)
//     return () =>  console.log(result);
    
// }

// // function showresult(result) {
// //     console.log(result);
// // }

// // add(100, 4, showresult)

// let resultfunction = add(100, 2, () => {});
// resultfunction();

// const students = ["Usman", "Muaz ali rizvi", "Uzair", "Bill"]
// const myarray = ["ALI", 98, "Nidal"]
// console.log(students.length);
// students.push("Ifra")
// console.log("Before Pop->" + students);
// students.pop()
// students.splice(0,2);
// console.log("After Pop-> " + students)
// myarray.push({name: "Sherry"});
// console.log(myarray)
// console.log(myarray.indexOf("Nidal"))
// students.reverse()
// console.log(students)
// console.log(students[0]= "Zayeem")
// console.log(students)

// const students = ["Usman", "Zayeem", "Ali", "Sherry"]

// for(let i = 0; i<students.length; i++) {
//    console.log(students[i])
// }

// function print(n) {
//     console.log(n)
// }

// print("Marib")

// students.forEach((val) => console.log(val));
// students.map((val) => console.log(val));

// const numbers = [1, 2, 3, 4, 5, 6, 7];
// let newarr = []

// for(let i= 0; i<numbers.length; i++) {
//     console.log(numbers[i]*2);
// }

// function double(n) {
//     return n*2;
// }

// let newarr = numbers.map((double));
// console.log(newarr)

// let ans = numbers.find((num) => num === 4)
// console.log(number[ans])


// let ans = numbers.includes(3)
// console.log(ans)

// const newarr = numbers.filter((num) => num%2 == 0);
// console.log(newarr);

// let newarr = numbers.slice(1, 6)
// console.log(newarr)

// let newarr = numbers.splice(1, 2)
// console.log(newarr);
// console.log(numbers)

