// dat// what is javascript?
// JS is a programming language.We use it give instruction to the computer. 
// input code ->Computer ->Output 

// setting up a VS code 
// It is a free and popular and the code editor by microsoft.


// Our 1st JS Code 
// console.log is used to log a message to the console. 
// console.log("apna college");

// console.log("Welcome to apna college");
// console.log("shraddha khapra");
// console.log("I love JS");

// Variables in JS 
// Variables are the containers for data. 

// age = 24;
// name = "Tony stark";

// It is a dynamically typed langauge. 

// fullname ="Tony stark";
// age = 24;
// price =5.55;
// radius= 14;
// x= null;
// y= undefined;
// isFollow = true;
// fullname = 24;
// console.log(fullname);

// Variables rules are case sensitive "a" & "A" is different. 
// Only letters,digits and underscore(_) and $ is allowed (not even space).
// Only a letters,underscore(_) or $ should be 1st character. 
// Reserved words cannot be variable names. 

// practice question 
// write a javascript program to print the following message in console. 

// console.log("hello javascript");

// Create a variable name and store your name in it. Print it using console.log().

// fullname ="roshni sinha";
// console.log(fullname);

// Create three variables:

// age

// city

// isStudent

// Print all three values in the console.

// age =24;
// city="nashik";
// isStudent = true;
// console.log(isStudent);

// Create a variable price with value 99.99 and print it.

// price =99.99;
// console.log(price);

// Change the value of a variable and print it again.

// let score = 50;
// score =80;
// console.log(score);

// Create variables with these data types:

// String

// Number

// Boolean

// Null

// Undefined

// fullname = "roshni";
// isfollow= true ;
// price = 99.09;
// x= null;
// y=undefined;
// console.log(price);

// Write a program to check the type of a variable using:
// typeof 

// let age = 25;
// console.log(typeof age);

// Store your name, age, and whether you like JavaScript in variables and print them.

// fullname = "roshni";
// age = 24;
// console.log(age);

// Create two variables a = 10 and b = 20. Print their sum.

// let a= 10 ;
// let b= 20;
// let num =a+b;
// console.log(num);

// Create a variable radius = 7 and calculate the area of circle.

// let radius =7;
// let area =3.14 *radius *radius;
// console.log(area);

// Variable rules 
// Variables names are case sensitive "a" and "A" is different.
// only letters,digits and underscore(_) and $ is allowed(not even space). 
// only a letters,underscore(_) and $ should be 1st characters. 
// reserved words cannot be variable names. 

// fullname ="tony stark";
// console.log(fullname);

// let const and var
// var :- variable can be re-declared and updated. A global scope variable.
// const :- variable cannot be re declared and updated. global scope variable. 

// let fullname ="Tony stark";
// let age = 24;
// let totalprice = 99.99;
// x=null;
// y= undefined;

// console.log(totalprice);

// const age = 24;
// age = 59;
// age = 86;
// console.log(age);

// const PI = 3.14;
// console.log(age);

// const a;
// console.log(a);

// {

//     let a = 5;
//     let a =10;
//     console.log(a);
// }

// data types in js 
// Number 
// string 
// boolean 
// Undefined 
// Null 
// BigInt 
// Symbol 

// There are 7 primitive data types.
// Non primitive data types 

// objects 

// let age =24;
// let price =99.09;

// let x =BigInt("123");
// let y =Symbol("Hello!");

// objects is a collections of values 

// key :value 
// age :24 
// {
//     age :24
//     name : "rahul"
// }

// const student ={
//     fullName :"Rahul kumar",
//     age : 20,
//     cgpa : 8.2,
//     isPass :true,

// };

// const name ="rahul";
// name ="sachin";

// student["name"] = "rahul sharma";
// console.log(student["name"]);

// Qs 1.
// Create a const object called "product" to store information shown in the picture. 

// const product ={
//     title :"ball pen",
//     rating :4,
//     offer :5,
//     price :270,
// };

// console.log(product);

// q2. create a const object called "product" to store information shown in the picture. 

// const profile ={
//     username :"shraddha khapra",
//     isFollow : false,
//     followers : 123,
//     following : 123,
// };

// console.log(typeof profile["followers"]);   

// Q1.// Declare a variable name and assign your name to it. Print it.

// let name ="roshni sinha";
// console.log(name);

// Q2. Create variables for:

// age (number)

// isStudent (boolean)

// city (string)
// Print all values.

// Ans:- 

// age =28;
// istudent =true;
// city ="nashik",

// console.log(age);
// console.log(istudent);
// console.log(city);

// Q3. What will be the output?
// let x = "5";
// let y = 2;
// console.log(x + y);

// let x ="5";
// let y =2;
// console.log(x+y);

// Check the data type of:

// let a = 10;
// let b = "Hello";
// let c = true;

// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof true);

// Declare a constant PI and assign value 3.14.
// const PI=3.14;
// console.log(PI);

// Swap two variables:
// let a = 5;
// let b = 10;

// let temp =a;
// a=b;
// b=temp;

// console.log(a,b);

// What will be the output?
// let x = 10;
// let y = "10";
// console.log(x == y);
// console.log(x === y);

// Convert a string "123" into a number.

// let x = 10;
// let y= "10";

// console.log(x==y);
// console.log(x===y);

// What is the output?
// let value;
// console.log(typeof value);

// Create an object:

// person = {
//   name: "Roshni",
//   age: 25
// }

// print name and age. 

// console.log(fullname);

// let person ={
//     name :"roshni",
//     age : 25,

// };

// console.log(person.age);
// console.log(person.name);

// What will be the output?
// console.log(typeof null);

// Explain difference between:

// var

// let

// const

// var means which can redeclare and can update value. 
// let means which can redeclare and can update the value. 
// const means block scoped and cant redeclare and can update 

// What happens here?

// const arr = [1, 2, 3];
// arr.push(4);
// console.log(arr);
// What happens here?
// const arr = [1, 2, 3];
// arr.push(4);

// Identify data types:
// let a = null;
// let b = undefined;
// let c = NaN;

// console.log(a);
// console.log(b);
// console.log(c);

// What will be the output?
// console.log(typeof NaN);

// let num1 =12;
// let num2 = 5;
// let sum =num1 +num2;
// let difference =num1 -num2;
// let product =num1 *num2;

// console.log("sum:",sum);
// console.log("difference:",difference);
// console.log("product:",product);

// Create a variable with your:

// name

// age

// isWorking
// Print a sentence using them.

// let fullname ="Roshni";
// let age = 25;
// let isWorking =true;

// console.log("My name is "+fullname +",I am "+age +"years old and working status is "+ isworking +".");

// console.log("hello world!");
//this is a comment -hindi,

// operators in js 
// used to perform some operation on data 

// Arithmetic operators 
// +,-,*,/

// Modulus 
// Exponentiation 
// Increment 
// Decrement 

// Arithmetic operators 
// let a =5;
// let b = 2;
// console.log("a = ",a,"$b =",b);
// console.log("a+b =",a+b);
// console.log("a-b =",a-b);
// console.log("a =",a," &b =",b);
// console.log("a*b=", a *b);
// console.log("a/b=", a/b);
// console.log("a %b =",a%b);

// used to perform some operations on data. 
// Arithmetic operators 
// Modulus 
// Exponential 
// Increment 
// Decrement 

// let a = 5;
// let b = 2;

// console.log("a =",a," &b =",b);
// a= a+1;
// console.log(a);


// post means change the value afterwards 
// pre change the value before. 

// let a = 5 ;
// let b = 2;

// console.log("a =", a,"&b =",b);
// console.log("++a=",a++);



// Operators in js 
// assignment operator 
// = += -= *= % = **=

// let a =5;
// let b = 2;
// a%=4; // a= a% 4 
// console.log("a=",a); // 9 

// Comparison operators 
// equal to == 
// not equal to != 
// equal to and type ===
// not equal to & type !==

// >,>=,<,<=

// // comparison operators 
// let a =5;  //number 
// let b = 2;  //string ->number 

// console.log("a==b", a==b ); //true 

// comparison operators 
// equal to ==
// not equal to !=
// equal to and type ===
// not equal to and type !==
// >,>=, <, <=

// let a = 6;
// let b = 5;
// console.log("6 >= 5",a <b );

// operators in js 
// logical operator 
// logical AND && 
// logical OR  ||
// logical !

// logical operator 
// let a = 5;
// let b = 6; 
// let cond1 = a>b ;
// let cond2 = a===6;
// console.log("cond1 && cond2 =", cond1 && cond2);

// a = 6;
// b = 5;
// console.log("!(6<5) =", !(a === 6));

// conditional statements
// to implement some condition in the code 

// if statement 
// let color;
// if(mode === "dark_mode")
// {
//     color ="black";
// }


//conditional statements 
// let mode  ="dark";
// let color;

// if(mode === "dark" )
// {
//     color ="black";
// }

// if(mode === "light")
// {
//     color ="white";
// }
// console.log(color);

// let age = 25;
// if (age >=18)
// {
//     console.log("vote");
// }
// else{
//     console.log("not vote");
// }

// odd/even 
// let num = 7;
// if(num%2===0)
// {
//     console.log(num,"is even");
// }
// else{
//     console.log(num,"is odd");
// }

// else if statements 

// if(age <18)
// {
//     console.log("junior");

// }
// else if (age >60 )
// {
//     console.log("senior");
// }
// else{
//     console.log("middle");
// }

// let mode ="dark";
// let color;
// if(mode ==="dark")
// {
//     color ="black";

// }
// else if(mode === "blue")
// {
//     color ="blue";
// }

// else if (mode ==="pink")
// {
//     color :"pink";
// }

// else{
//     color :"white";
// }


// console.log(color);

// If it is even or odd (use % operator)

// let num = 7;
// if(num %2 === 0)
// {
//     console.log("even");
// }
// else{
//     console.log("odd");
// }
// Take a number:

// If number > 0 → print "Positive"

// If number < 0 → print "Negative"

// Else → "Zero"

// let num = -5;
// if(num >0)
// {
//     console.log("Positive");
// }

// else if(num <0){
//     console.log("Negative");
// }

// else {
//     console.log("zero");
// }

// Check if a number is divisible by:

// 3 AND 5 (use &&)

// let num =10;
// if (num%3 ===0 && num %5 ===0)
// {
//   console.log("divisible by both 3 and 5");
// }

// else {
//     console.log("not divisible by both 3 and 5");
// }

// ------------------------------------------------------------------
// Take age:

// If age ≥ 18 → "Eligible to vote"

// Else → "Not eligible".

// let age =20;
// if(age>=18)
// {
//     console.log("eligible to work");
// }
// else
// {
//     console.log("Not eligible");
// }

// Take two numbers:

// Print greater number using if-else

// let a=10;
// let b= 12;
// let c;

// if(a%2===0 )
// {
//     console.log()
// }
// Take marks:

// ≥ 90 → Grade A

// ≥ 75 → Grade B

// ≥ 50 → Grade C

// Else → Fail

// let marks=65;
// if (marks>=90)
// {
//     console.log("Grade A");
// }
// else if(marks>=75){
//    console.log("Grade B");
// }
// else if 
//   (marks>= 50)
//     {
// console.log("Grade C"); 
//     }
// else{
//     console.log("Fail");
// }


// Check leap year:

// Year divisible by 4 → Leap year

// But divisible by 100 → Not leap

// But divisible by 400 → Leap


// let year=2024;
// if((year%4===0 && year % 100!==0) ||(year % 400 ===0))
// {
//     console.log("leap year");
// }
// else
// {
//     console.log("Not a Leap year");
// }

// Take username & password:

// If both correct → "Login successful"

// Else → "Invalid credentials"
// (use &&)

// let username="admin";
// let password="12345";

// // correct credentials 
// let correctusername = "admin";
// let correctpassword ="13345";

// if (username === correctusername && password === password)
// {
//     console.log("login successful");

// }
// else {
//     console.log("invalid credentials");
// }

// let age = 16;

// if(age >=18)
// {
//     console.log("you can vote");
// }

// if(age <18) {
//     console.log("you cannot vote");
// }

// let age =18;
// let mode ="dark";
// let color;

// if(mode ==="dark")
// {
//     color ="black";
// }

// if(mode === "light")
// {
//     color ="white";
// }

// console.log(color);

// let mode ="green";
// let color;

// if(mode ==="dark")
// {
//     color ="black";

// }
// else {
//     color ="white";
// }

// console.log(color);

// let age = 20 ;
// if(age >=18)
// {
//     console.log("vote");
// }
// else{
//     console.log("you cannot vote");
// }


// let num =15;
// if(num %2 === 0)
// {
//     console.log(num,"is even");
// }
// else{
//     console.log("odd");
// }


// let mode ="silver";
// let color;

// if(mode ==="dark");
// color ="black";

// let mode ="dark";
// let color;
// if(mode ==="dark");
// color="black";
// else if(mode === "blue")
// {
//     color ="blue";
// }
// else if (mode === "pink");

// operators in js 
// ternary operators 
// condition ? true output :false output 
// age >18 ? "Adult" :"not adult";

// let age =25;
// let result = age >=18 ?"adult" :"not adult";
// console.log(result);

// let age = 25;
// age > =18 ? console.log("adult") : console.log("not adult");

// get user to input a number using prompt("enter a number:") check if the number is a multiple of 5 or not. 

// let fullname = prompt("hello!");
// console.log(fullname);


    // let num =prompt("enter  a number");
    // if(num%5===0)
    // {
    //     console.log(num,"is a multiple of 5");
    // }
    // else{
    //     console.log(num,"is Not a multiple of 5");
    // }

// lets practice 
// let num =prompt("enter a number");
// if(num % 3 === 0)
// {
//     console.log(num,"is a multiple of 3");
// }
// else{
//     console.log(num,"is NOT a multiple of 3");
// }

// write a code which can give grades to students according to their scenes. 
// 80 - 100 A 
// 70 - 89 B 
// 60 - 69 C
// 50 - 59 D 
// 0 -49 F 

// practice Qs 2 
// let score = 90;
// let grade; 

// if(score >=90 && score <=100)
// {
//     grade ="A";

// }
// else if(score >=70 && score <=89)
// {
//     grade ="B";

// }
// else if (score >=60 && score <=69)
// {
//     grade ="C";
// }
// else if(score >=50 && score <=59){
//     grade ="D";
// }
// else if(score >=0 && score <=49){
//       grade ="F";
// }

// console.log("according to your scores,your grade was:", grade);

// Qs1.If balance < withdrawal → “Insufficient balance”
// If withdrawal > 20000 → “Limit exceeded”
// Else → deduct amount and show remaining balance.

// let balance="Insufficient balance";

// practice Qs2 -JS program 
// let score =prompt("enter your name(0=100):");
// let grade;

// if(score >=90 && score <=100)
// {
//     grade ="A"; 
// }
// else if (score >=70 && score <=89)
// {
//     grade ="B";
// }
// else if (score >=60 && score <=69)
// {
//     grade ="C";
// }
// else if (score >=50 && score <=59)
// {
//     grade = "D";
// }
// else if (score >0 && score <=49)
// {
//     grade ="F";
// }

// console.log("according to your scores, your grade was:",grade);


// loops in JS 
// loops are used to execute a piece of code again and again. 
// for loop 

// for(let i =1;i<=5;i++)
// {
//     console.log("apna college");
// }


// console.log("apna college");
// console.log("apna college");
// console.log("apna college");

// for(let count =1; count<=5; count++)
// {
//     console.log("Apna college");
// }

// console.log("loop has ended");  


// calculate sum of 1 to 5 numbers. 
// let sum = 0;
// for(let i=1;i<=5;i++)

// {
//    //sum = 1 + 2 
//     console.log("i=",i);
// }
// console.log("sum =",sum);
// console.log("loop has ended");

// loops in JS 
// Infinite loop: A loop that never ends 
// a loop has a stopping condiition 

// while loop condition 

// let i = 1;
// while(i<=5)
// {
//     console.log("apna college");
// }


// Loops in JS 
// for of loop 
// let str ="Javascript";
// let size =0;
// for(let i of str)
// {
//     console.log("i=",i)
// }

// console.log("string size =",size);

// print all even numbers from 0 to 100. 

//practice qs 1. 

// let num =0;
// for(let num=0; num<=100; num++)
// {
//     if(num%2===0)
//     {
//     console.log("print the even no.");
//     }
// else {
//     console.log("odd no");
// }
// }

// Q2. Create a game where you start with any random game number. Ask the user to keep guessing the game number untill the users enters correct value.

// let gameNum = 30;
// let userNum =prompt("Enter the guess no:");

// while(userNum != gameNum)
// {
//     userNum=prompt("enter the wrong no:guess again : ");
// }
// console.log("Congratulations you entered the right no:");

// strings in JS 
// String is a sequence of characters used to represent text. 
// Create string 
// let str = "Apna college";
// string length 
// str.length 
// String Indices 
// str[0],str[1],str[2]

// it is inbuilt properties functions and methods.

// strings 
// let str = "apnacollege";
// let str2 = "shraddha";

// let str ="apna college";
// let str2 = "shraddha";

// console.log(str[8]);

// what this chapter is about?
// async await >> promise chains >> callback hell 

// synchronous means the code runs in a particular sequence of instructions given in the program. 
// Each instruction waits for the previous instruction to complete its execution. 


// Ashynchronous 

// Due to synchronous programming sometimes imp instructions get blocked due to some previous instructions which causes a delay in the UI. 
// Asynchrnous code execution allows to execute next instructions immediately and doesnt block the flow. 

// console.log("one");
// console.log("two");
// console.log("three");


// function hello()
// {
//     console.log("hello");
// }

// console.log("one");
// console.log("two");
// setTimeout(() =>
//     {
//         console.log("hello");
        
//     },4000);//timeout 

// console.log("three");


// Callbacks :-
// A callbacks is a function passed as an argument to another function. 

// function sum(a,b)
// {
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback )
// {
//    sumCallback(a,b);
// }

// calculator(1,2,sum);


// const hello =()=>{
//     console.log("hello",);
// }

// setTimeout(hello, 3000);

// Callback hell 
// Callback hell :Nested callbacks stacked below one another forming a pyramid structure(pyramid of Doom)

// This style of programming becomes difficult to understand and manage.


// nesting 
// let age = 19;
// if(age >=18)
// {
//   if(age >=60)
//   {
//     console.log("senior");
//   }

// else{
//     console.log("middle");
// }
// else {
//     console.log("child");
// }

// for (let i=0;i<5;i++)
// {
//     let str ="";
//     for(let j=0;j<5;j++)
//     {
//         str = str +j;
//     }
//     console.log(i, str);
// }

// why this chapter is about 
// async wait >>promise chains >>callback hell 

// sync in JS 
// Synchronous 
// synchronous means the code runs in a particular sequence of instructions given in the program. 

// asynchronous 
// due to synchronous programming, sometimes imp instructions get blocked due to some previous instructions which causes a delay in the UI. 
// Asynchronous code execution allows to execute next instructions immediately and doesnt block the flow. 

// console.log("one");
// console.log("two");

// setTimeout(()=>{
//         console.log("hello");

// },4000);//timeout ;2s = 2000

// console.log("three");
// console.log("four");

// callbacks is a function passes as an argument to another function. 

// function sum(a,b)
// {
//     console.log(a+b);
// }

// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }

// calculator(1,2,(a,b) =>{
//     console.log(a+b);
// });


// const hello =() =>{
//     console.log("hello");
// }

// setTimeout(hello,3000);

// callback hell 
// callback hell :nested callbacks stacked below one another forming a pyramid structure. (pyramid of doom)

// this style of programming becomes difficult to understand & manage.

// let age =19;
// if(age >=18)
// {
//     if(age >=20)
//     {
//         console.log("senior");
//     }
//     else{
//         console.log("middle");
//     }
// }
// else{
//     console.log("child");
// }


// for(let i=0; i <=5;i++)
// {
//     let str ="";
//     for(let j=0;j<=5;j++)
//     {
//         str =str +j;
//     }
// console.log(i,str);
// }        


// function getdata(dataID,getNextData)
// {
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData)
//         {
//         getNextdata();

//         }
//     },2000);
  
// }
// getdata(1,()=>{
//     getdata(2,()=>{
//         getdata(3,()=>{
//             getdata(4);
//         };
//     });
// });


// what this chapter is about ?
// async await >>promise chains >>callback hell 

// console.log("one");
// console.log("two");
// console.log("three");

// synchronous means the code runs in a particular sequence of instructions given in the program. each instructions waits for the previous instructions to complete its execution. 

// due to synchronous programming, sometimes imp instructions get blocked due to some previous instructions which causes a delay in the UI. Asynchronous code execution allows to execute next instructions immediately and doesnt block the flow.


// console.log("one");
// console.log("two");

// setTimeout(()=>{
// console.log("hello");

// },2000);

// console.log("three");

// sync in js 
// synchronous means the code runs in a particular sequence of instructions given in the program each instructions waits for the previous instructions to complete its execution. 

// asynchronous 
// due to synchronous programming, sometimes imp instructions get blocked due to some previous instructions which causes a delay in the UI.Asynchronous code execution allows to execute next instructions immediately and doesnt block the flow. 

// function sum(a,b)
// {
//     console.log(a+b);

// }

// function calculator(a,b,sumCallback)
// {
//     sumCallback(a,b);
// }

// calculator(1,2,sum);

// const hello =() =>{
//     console.log("hello");
// }

// setTimeout(hello,3000);

// let age = 19;
// if(age >=18)
// {
//     if(age >=60)
//     {
//         console.log("senior");

//     }
//     else {
//         console.log("middle");
//     }else {
//         console.log("child");
//     }
// }


// for (let i=0;i<=5;i++)
// {
//     let str ="";
//     for(let j=0;j<5;j++){
//         str = str +j;
//         console.log(j);
//     }
//     console.log(str);
// }

// function getData(dataID)  //2S 
// {
//     console.log("data",dataID);
//     setTimeout(() =>{
//         console.log("data",)
//     })
// }

//for in loop 

// let student ={
//     name : "rahul kumar",
//     age : 20,
//     cgpa : 7.5,
//     isPass :true,
// };

// for(let key in student)
// {
//     console.log ("key",key,"value",student[key]);

// }

//practice Qs 1 
// print all even no from 0 to 100. 

// for (let num =0; num<=100;num++)
// {
//     if(num %2!==0)   // even no 
//     {
//         console.log("num=",num);
//     }
// }


// Q2. Create a game where you start with any random game Number. Ask the user to keep guessing the game number until the user enters the correct value. 

// practice Qs 2 :
// let gameNum = 25;

// let userNum =prompt("Guess the game number:");
// while (userNum != gameNum)
// {
//   userNum =prompt("you entered the wrong number,guess again:");
// }

// console.log("congratulations you entered the right number !");



// let gameNum = 25;
// let userNum =prompt("Guess the game number:");
// while (userNum != gameNum)
// {
//     console.log("you entered the wrong number,guess again:");
//     userNum =prompt("guess the game number:");
// }

// console.log("congratulations you entered the right number !");

// Strings in JS 
// String is a sequence of character used to represent text. 
// Create string 

// let str ="apna college";
// string length 

// string is a sequence of characters used to represent.
// Create string 

// let str ="apna college";
// string length 

// str.length;

// string indices 
// str[0],str[1],str[2];

//strings 
// let str = "apnacollege";
// let str2 ="shraddha";

// console.log(str[0]);   // e


// inbuilt properties and the functions and methods. 

// Template literals in JS 
// A way to embedded expressions in string. 
// 'this is a template literal'. 
// String interpolation in JS. 
// To create a string by done substitution of placeholders with values. 
// 'string text ${expression} string text'.
// A way to create a string using backticks('') and embed variables and expressions using ${}.

// let str = "Apna college";
// console.log(str[8]);

// Template literals in JS 

// let obj = {
//     item ="ball pen";
//     price =10;
// };

// let output ="the cost of ${obj.item} is ${obj.price} rupees";
// console.log(output);

// let specialstrings ='This is a template literal';
// console.log(typeof specialstrings);
// String interpolation in JS 
//  To create a string by done substitution of placeholders with values. 
//  'string text ${expression} string text'.
// console.log("the cost of",obj.item,"is",obj.price,"rupees");
// Let specialstrings ='This is a template literal';
// console.log(typeof specialstrings);


// Print numbers from 1 to 10.
// let i =0;
// for(let i =1;i<=10;i++)
// {
//     console.log(i);
// }

// Print numbers from 10 to 1 (reverse order).
// for(let i=10;i>=1;i--)
// {
//     console.log(i);
// }

// Print all even numbers from 1 to 20. 

// for(let i=1;i<=20;i++)
// {
//     if(i%2===0)
//     {
//         console.log(i);

//     }
// }

// Print all odd numbers from 1 to 20.

// for(let i=1;i<=20;i++)
// {
    // console.log(i);
// }

// Print multiplication table of a number (e.g., 5). 

// let num =5; 
// for(let i=1;i<=10;i++)
// {
//     console.log(num + "x" + i +"=" +(num * i));
// }

// Find the sum of numbers from 1 to 100

// let sum = 0;
// for(let i =1;i<=100;i++)
//     {
//         sum =sum +i;

//     }
//     console.log("sum =",sum);

// Template literals in js 
// A way to have embedded expressions in strings 
// 'this is a template literal'

// string interpolation in js 
// to create a  string by done substitution of placeholders with values. 

// console.log("apna\ncollege");    
// console.log("apna \t college");   

//  string methods in js 
//  these are built in functions to manipulate strings. 
//  str. toUpperCase()
//  str.toLowerCase()
//  str.trim() || 


// let str = "ApnaCollege";
// str = str.toUpperCase();
// console.log(str);


// STRING Methods in js 
// str.slice(start, end?)   //returns part of string 
// str1.concat(str2) // concatenates two strings and returns a new string 
// str1. concat(str2) //joins str2 with str1 
// str.replace(searchval,newval)
// str.charAt(idx) // returns the character at the specified index in a string



//  remove whitespace 

// let str = "01234567";
// console.log(str.slice(2));

// let str1 = "apna";
// let str2 ="college";

// let res = str2.concat(str1);
// console.log(res);

// let str = "hello world" +123;
// console.log(str);

// let str ="hello";
// console.log(str.replaceAll("lo","p"));


// str.charAt(idx);

// let str= "ILoveJs";
// str[0] ="S";
// console.log(str.charAt(2));


// What is javascript?
// JS is a programming langugage we use it to give instructions to the computer. 
// input code ->computer ->output

// console.log("hello world!");

// Variables in js 
// variables are the containers for data.

// 
// fullName ="Tony stark";
// age =24;
// x=null;
// radius=14;
// isFollow =true;
// price =99.09;
// y=undefined;

// console.log(fullName);

// Javascript is a dynamically typed language. 
// 1. Create Variables

// Create:

// one variable using var
// one using let
// one using const

// Store your:

// name
// age
// city

// var name ="roshni sinha";
// let age =24;
// const state ="maharashtra";

// console.log(name);
// console.log(age);
// console.log(state);

// let score = 10;
// score =25;
// console.log(score);

// const country = "India";
// country = "USA";
// console.log(country);

// ans 
// Uncaught TypeError: Assignment to constant variable.
// (anonymous) @ index.js:1525

// var a = 5;
// {
//   var a = 10;
// }
// console.log(a);

// let b = 5;
// {
//   let b = 10;
// }
// console.log(b);

// let x = "10";
// let y = 5;

// console.log(x + y);
// console.log(x - y);
// swap two values without using a third variable.
// let a = 10;
// let b = 20;

// a=20;
// b=10;
// console.log(a,b);

// let a = 10;
// let b = 20;

// [a,b] =[b,a];

// console.log(a,b);
// Declare and Print

// Create variables for:

// product name
// price
// inStock (boolean)

// Laptop costs 50000 and stock status is true


// 8. Declare and Print

// Create variables for:

// product name
// price
// inStock (boolean)

// Print:

// Laptop costs 50000 and stock status is true
// let productName ="laptop";
// let price =50000;
// let inStock =true;

// console.log("product name is ",productName);
// console.log("price is ",price);
// console.log("in stock status is ",instock);

// let city = "Pune";

// function test() {
//   let city = "Mumbai";
//   console.log(city);
// }

// test();
// console.log(city);


// let name = "Roshni";
// let age = 22;
// let isWorking = true;
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof isWorking);

// Take these values:

// let firstName = "Roshni";
// let lastName = "Sinha";

// console.log("My name is "+firstName +" "+ lastName);
// console.log('My name is ${firstName} ${lastName}');


// variables rules 
// Variables names are case sensitive "a" & "A" is different. 
// Only letters digits,underscore (_) and $ is allowed.(not even space)
// only a letters underscore (_) and $ should be 1st characters. 
// reserved words cannot be variables names. 

// console.log("hello world!");
// console.log(fullname);

// reserved words 
// let fullname ="roshni sinha";
// console.log(fullname);

// let is used to declare the variable which can be updated but cannot be redeclared. 

// let age = "tony stark";
// console.log(age);

// constant variable means it cannot be updated and cannot be changed. 
// a constant variable is used to declare a constant value once a value is assigned to a constant variable it cannot be changed. 

// this code prints hello.
// const country ="India";
// console.log(country);

// console.log("hello world !");

// operators in js 
// used to perform some operations on data. 
// Arithmetic operators 
// +,-,*,/
// Modulus
// Exponentiation 
// Increment 
// Decrement 

// arithmetic operators 
// let a =5;
// let b = 10;
// console.log("a+b=",a+b);


// Comments in js 
// part of the code which is not executed and is used to explain the code. 

// let a = 5;
// let b = 10;

// console.log("a=",a,"&b =",b);
// a=a+1;  //6 
// console.log("a=",a);

// console.log("a =",a, "&b =",b);
// console.log("a+b =",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=", a/b);
// console.log("a%b =",a%b);

// This is a code that prints hello world. 
// hello world on our console window. 
// console.log("hello world !");

// Arithmetic operators 
// let a = 5;
// let b = 10;

// console.log("a =",a,"&b =",b);
// console.log("a +b =", a+b );
// console.log("a -b =",a-b);
// console.log("a *b =",a*b);
// console.log("a/b= ",a/b);
// console.log("a%b = ",a%b);

// Data types in js 
// 7 primitive data types 
// Number,string,boolean,undefined,null,symbol,bigint,object.

// let age =24;
// let price =99.99;

// let fullname ="tony stark";
// let x =null;
// let x ="Big int";

// const student ={
//     fullName :"roshni sinha",
//     age :24,
//     isWorking :true, 
//     cgpa :2.5,
//     isPass :false,
// }

// student["name"] = "rahul sharma"; 
// console.log(student["name"]);


// lets practice 
// create a const object called product to store information shown in the picture.

// const product = {
//     title : "laptop",
//      rating : 4, 
//      offer :true, 
//      price : 270, 

// }; 


// Q2. Create a const object called "profile" to store information shown in the picture. 

// const profile ={
//      username :"roshni sinha", 
//      isFollow :false, 
//      followers : 123, 
// }

// console.log(typeof profile["followers"]);

// practice questions for the js. 
// console.log(typeof "Hello");
// console.log(typeof 100);
// console.log(typeof true);
// console.log(typeof undefined);
// console.log(typeof null);

// Q2. identify the data types of the following values. 
// let a = "25";
// let b = 25;
// let c = false;
// let d = [1, 2, 3];
// let e = { name: "Roshni" };

// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof c);
// console.log(typeof d);
// console.log(typeof e);


// what is the data types of each variable? 

// Q3.What will this print? 
// let x;
// console.log(x);
// console.log(typeof x);

// 5. Explain the difference
// let a = null;
// let b = undefined;

// What is the difference between null and undefined?

// 6.predict the output of the following code:
// console.log(typeof []);
// console.log(typeof {});
// console.log(Array.isArray([]));

// 6. Predict the output
// console.log(typeof []);
// console.log(typeof {});
// console.log(Array.isArray([]));

// object 
// object 
// true

// 7. What will be the output?
// let a = 10;
// let b = a;
// b = 20;
// console.log(a);
// console.log(b);

// 8.Predict the output
// let obj1 = { name: "Roshni" };
// let obj2 = obj1;

// obj2.name = "Aman";

// console.log(obj1.name);
// console.log(obj2.name);

// 9. What will be the output?
// console.log(typeof NaN);

// // Why?

// number 
// console.log(null == undefined);
// console.log(null === undefined);

// console.log(Boolean(""));
// console.log(Boolean(" "));
// console.log(Boolean(0));
// console.log(Boolean(1));

// console.log("apna college"); 
// console.log("apna college"); 
// console.log("apna college"); 
// console.log("apna college"); 
// console.log("apna college"); 


// print 1 to 5...

// for(let count =1;count<=5;count+1)
// {
//     console.log("apna college");
// }

// console.log("loop has ended");

// calculate sum of 1 to n numbers. 
// let sum = 0;
// for(let i=1; i <100; i++)
// {
//     sum =sum +i; // sum =15 

// }

// console.log("sum =",sum);
// console.log("loop has ended");

// print 1 to 5 
// for(let i=1;i<=5;i++)
// {
//     console.log("i=",i);

// }

// console.log(i);


// while condition in js 


// let i =1;

// while(i<=10)
// {
//    console.log("apna college");
//    i++;
// }

//   for-of-loop
//   let str ="javascript";

//   let length =0;

//   for(let i of str)
//   {
//     //iterator ->character
//     console.log("i",i);
//   } 

//   console.log("string size =",size); //10 


// // for-in-loop 
// let student = {
//     name:"rahul kumar",
//     age:20,
//     cgpa:7.5,

// };

// for(let i in student)
// {
//     console.log(i);
// }

// print all even no from 1 to 100.

// for (let num=1;num<100;num++)
// {
//     console.log("num=",num);
// }

// lets practice 
// create a game where you start with any random game number.Ask the user to keep guessing the game number until the user enters the correct value. 

// let gameNum = 20;
// let userNum = prompt("Guess the game number :");
// while(userNum != gameNum)
// {
//     userNum =prompt("you entered the wrong number,guess again :");

// }

// console.log("congratulations you entered the right number!");

// strings in js 
// string is a sequence of characters used to represent text. 

// create string 
// let str ="apna college";

// string length 
// str.length; 

// string indices 
// str[0],str[1],str[2];

// string 

// string methods in js 
// they have inbuilt properties and the functions its have.
// let str = "apna college";

// console.log(str[1]);

// let obj = {
//     item :"pen",
//     price :10, 
// };

// let output ="the cost of ${obj.item} is ${obj.price} rupees";
// console.log(output);
// console.log("the cost of", obj.item,  "is", obj.price, "rupees");

// template literals 
// console.log("apna \n college");

// ------------------------------------------practice questions---------------------
// Print numbers from 1 to 10.
// let i=0;
// for(let i =1;i<11;i++)
// {
//     console.log(i);
// }

// Print numbers from 10 to 1.

// let i=10;
// for(leti=10;i>=1;i--)
// {
//     console.log(i);
// }

// Print even numbers from 1 to 100.
// let i=0;
// for(let i=0;i<=100;i++)
// {
//     if(i%2===0)
//     {
//         console.log("even is ",i);
//     }
// }

// Print odd numbers from 1 to 100.
// let i =100;
// for(let i =1;i<=100;i++)
// {
//     if(i%2!==0)
//     {
//         console.log("odd is",i);
//     }
// }

// Print all multiples of 5 from 1 to 100.

// let i=0;
// for(let i =0;i<=100;i++)
// {
//     if(i%5===0)
//     {
//         console.log("multiple of 5 is ",i);

//     }
// }

// Find the sum of numbers from 1 to 100.

// let sum = 0;
// for(let i=1;i<=100;i++)
// {
//     sum = sum+i;
// }
// console.log("sum is ",sum);

// Find the product of numbers from 1 to 10.

// let product =1;
// for(let i =1;i<=10;i++)
// {
//     product *= i;
// }

// console.log("product is",product);

// Print the multiplication table of a given number.

// let num =5;
// for(let i=1;i<=10;i++)
// {
//     console.log(num +"x" +i +"="+num*i);

// }

// Count how many numbers are divisible by 3 between 1 and 100.

// let count = 0;
// for(let i =1;i<=100;i++)
// {
//     if(i%3===0)
//     {
//         count++;
//     }
// }
// console.log("count of numbers divisible by 3 is ", count);

// Print numbers from 1 to N.

// let N=100;
// for(let i=1;i<=N;i++)
// {
//     console.log(i);
// }

// let str ="apna college";
// str=toLowerCase();
// console.log(str.length);

// string methods in js 
// str.slice(start,end?) //returns part of string 

// str1.concat(str2) //joins str2 with str1 

// str.replace(searchVal,newVal) // replace the first occurrence of searchVal 

// str.chatAt(idx) 

// let str ="012345678";
// console.log(str.slice(2,5));

// let str1 ="apna";
// let str2 ="college";

// let res ="I am learning coding from " +str1.str2;
// console.log(res);

// let str ="hello";
// console.log(str.replace("lo","lp"));

// let str = "hello world";
// str.replace("lo","s");
// console.log(str.charAt(2));

// lets practice 
// qs1. prompt the user to enter the full name.generate a username for them based on the input start username with @ followed by their fullname and ending with the fullname length. 
// eg:- username for "shraddha khapra" username should be "@shraddhakhapra15"

// let fullName = prompt("enter your fullName without spaces ");
// let username = "@" + fullName + fullName.length;
// console.log(username);

// LOOPS AND STRING

// 1. Print numbers from 1 to N.

// let N =100;
// for(let i =1;i<=N;i++)
// {
//     console.log(i);
// }

// 2. Print numbers from N to 1.

// let N=100;
// for (let i=N;i>=1;i--)
// {
//     console.log(i);
// }

// 3. Print only even numbers from 1 to 100.

// let i=100;
// for (let i=0;i<=100;i++)
// {
//     if(i%2===0)
//     {
//         console.log(i);
//     }
// }

// 4. Print only odd numbers from 1 to 100.

// let i=100;
// for (let i=0;i<=100;i++)
//     if(i%2!==0)
// {
    //   console.log(i);
// }

// 6. Find the factorial of a number.

// let sum =5;
// for(let i=1;i<=sum;i++)
//     sum=sum*i;
// {
//     console.log(i);
// }

// 7. Print the multiplication table of a number.
// let num=5;

// for (let i=1;i<=10;i++)
// {
//     console.log(num +"x" +i +"="+num*i);
// }


// Arrays 

// Arrays in js 
// collections of items 
// create array 

// let heroes = ["ironman", "hulk","thor","batman"];
// let marks = [96,75,48,83,66];
// let info =["rahul","86","delhi"];

// let marks_student1 =97;
// let marks_student2 =82;

// let marks =[97,63,66];
// console.log(marks);
// console.log(marks.length);



// array indices 
// arr[0],arr[1],arr[2];

// let marks =["1","2","3","4","5"];
// console.log(marks);

// strings =immutable 
// array =mutable 

// looping over an array 
// print all elements of an array using for loop and for-of loop.

// let heroes=["ironman","hulk","thor","batman"];
// console.log(heroes[0]);
// console.log(heroes.length[1]);

// loops ->iterable (string,objects,arrays)

// for loop 
// let heroes =["ironman","hulk","thor", "batman"];
// for(let idx=0;idx<heroes.length;idx++)
// {
//     console.log(heroes[idx]);
// }

// for(let hero of heroes)
// {
//     console.log(hero);

// }

// let cities =["delhi","mumbai","pune","gurgaon"];
// for(let city of cities)
// {
//     console.log(city.toUpperCase());
// }

// find an given array with marks of students ->[85,97,44,37,76,60]
// find the average marks of the entire class. 

// let marks =[85,88,97,88,82];
// let sum =0;

// for (let val of marks)
// {
//     sum +=val; 
// }
// let avg =sum/marks.length;
// console.log('avg marks of the class =${avg }');


// Lets pratice 
// for a given array with prices of 5items ->[100,200,300,400,500];
// all items have an offer of 10% discount. change the array to store final price after applying offer.

// let items =[250, 645,1000,500,800];

// let idx =0;
// for(let val of items)
// {
//     console.log('value at index ${idx} =${val}');
//     i++;
// }

// let cities =["delhi","mumbai","pune", "gurgaon"];
// for(let city of cities)
// {
//     console.log(city.toUpperCase());
// }

// let marks =[86,88,98,87,66];
// let sum =0;

// for(let val of marks)
// {
//     sum +=val;
// }

// let avg =sum/marks.length;
// console.log('avg marks of the class=${avg}');

// sum =marks[0] +marks[1] +marks[2] +marks[3];

// let items =[250,400,700,456];
// for(let idx=0;idx<items.length;idx++)
// {
//     let val =items[idx];
//     console.log('value at index ${idx} = ${val}');
    
// }

// let marks =[98,88,87];
// console.log(marks);
// console.log(marks.length);

// let heroes =["ironman","hulk","thor", "batman"];
// console.log(heroes);
// console.log(heroes.length);


// let marks =[30,22,55];
// console.log(marks);
// array indices 
// arr[1],arr[2].arr[3];
// 
// let heroes =["ironman","thor","hulk","batman"];
// console.log(heroes[0]);


// for(let idx =0;idx<heroes.length;idx++)
// {  
//       console.log(heroes[idx]);
// }

// for(let hero of heroes)
// {
//     console.log(hero);

// }

// let cities =["delhi","mumbai","pune","gurgaon"];
// for(let city of cities)
// {
//     console.log(city.toUpperCase());
// }

// for a given array with marks of students ->[85,97,37,76,60]
// find the average marks of the entire class.

// let marks =[85,97,37,76,60];
// console.log(marks.length);

// let marks =[85,97,37,22];
// let sum =0;

// for(let val of marks)
// {
//     sum+=val;
// }

// console.log(sum);
// let avg = sum/marks.length;
// console.log(`avg marks of the class = ${avg}`);

// lets practice,

// Qs. for a given array with prices of 5 items ->[250,640,300,500];
// A ll items have an offer of 10% discount. change the array to store final price after applying offer. 

// let items =[250,640,300,500];
// let idx=0;
// for (let val of items)
// {
//     console.log('value at index ${idx} =${val}');
//     idx++;
// }


// Find the largest element in an array.
// let arr =[96,55,88,22,99];
// // console.log(arr.length);

// let largest =arr[0];
// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]>largest)
//         largest =arr[i];

// }

// console.log("largest element is",largest);

// let arr =[88,66,33,22];
// console.log(arr.length);

// let smallest =arr[0];
// for(let i =0;i<arr.length;i++)
// {
//     if (arr[i]>smallest)
//         smallest =arr[i];
    
// }

// Arrays in Js 
// Collections of items 

// let heroes = ["ironman","hulk","thor","batman"];
// let marks = ["97,88,33,44","36"];
// let info =["rahul","87","delhi"];

// let marks_student1 =97;
// let marks_student2 = 88;

// let marks = [97,88,33,44,36];
// console.log(marks);

// let heroes = ["shaktiman","hulk","thor","batman"];
// console.log(heroes.length);

// Array indices 
// arr[0], arr[1],arr[2]:- 

// strings is immutable. 
// arrays is mutuable.

// looping over an array 
// print all elements of an array. 

// let heroes =["ironman","hulk","thor","batman"];
// console.log(heroes[0]);

// loops are iterable(strings, objects,arrays)

// let idx=0;
// for(idx =0; idx <=5;idx++)
// {
//     console.log(heroes[idx]);

// }

// let heroes =["ironman","hulk","thor","batman"];
// //for loop 

// for(i=0;i<=heroes.length;i++)
// {
//     console.log(heroes[i]);
// }

//for of 
// for(let hero of heroes)
// {
//     console.log(hero);
// }

// let cities =["delhi","mumbai","pune","gurgaon"];
// // console.log(cities.length);

// for(let city of cities)
// {
//     console.log(city.toUpperCase());
// }

// lets practice 
// Qs.For a given array with marks of students ->[85,97,44,37,76,60]
// Find the average marks of the entire class. 

// let marks=[85,97,44,37,76,60];
// let sum =0; 

// for(let val of marks)
// {
//   sum +=val;
// }

// let avg = sum/marks.length; 
// console.log('Average marks of the class = ${avg}');

// Create an array of 5 fruits and print it.

// let fruits =["apple","banana","mango","grapes","orange"];
// console.log(fruits);

// // Print the first and last element of an array.

// console.log("first element is fruits[0]");
// console.log("last elements is fruits[fruits.length - 1]");

// let items =[250,645,300,900,50];
// let idx =0;
// for(let val of items)
// {
//     let offer =val/10;
//     items[i] = items[i]  -offer; 
//     console.log('value after offer =${val} ');
//     i++;

// }

// let items =[250,645,300,900,50];
// for (let i=0;i<items.length;i++)
// {
//     let offer =items[i]/10;
//     items[i]-=offer;
// }

// console.log(items);

// arrays in js 
// Push() =add to end 
// pop() = delete from end and return 
// toString() =convert array to string

// let fooditems = ["tomato","onion","litchi","potato"];
// fooditems.push("banana");
// console.log(fooditems);
// let deleteditem = fooditems.pop();
// console.log(deleteditem);
// console.log("deleted",deleteditem);

// let marks =[88,99,22,33,44];
// console.log(marks);

// let  veggies =["tomato","oonion","litchi","potato"];
// veggies.push("chips");
// console.log(veggies);

// let marvelHeroes =["ironman","hulk","thor","batman"];
// let dcHeroes =["superman","flash","aquaman"];

// let heroes = dcHeroes.concat(marvelHeroes);
// console.log(heroes);

// let heroes = marvelHeroes.concat(dcHeroes,indianHeroes);
// console.log(heroes);

// let marvelHeroes =["ironman","hulk","thor","batman"];
// marvelHeroes.unshift("antman");

// let val = marvelHeroes.shift();
// console.log("deleted",val);

// let marvelHeroes =["ironman","hulk","thor","batman"];
// console.log(marvelHeroes);

// console.log(marvelHeroes.slice(1,4));

// ARRAYS in js 
// array methods 
// slice():returns a piece of array 
// slice(startidx, endidx) 

// splice(): change original array (Add,remove, replace)
// splice(startidx, delCount,newEl)

// Arrays practice
// let arr= [10, 20, 30, 40, 50];

// console.log(arr);
// 2. Print the first and last element.
// let arr = [5, 10, 15, 20, 25];
// let firstelement =arr[0];
// let lastelement =arr[arr.length -1];
// console.log("first element is",firstelement);
// console.log("last element is",lastelement);

// find the array length
// let arr = [2,4,6,7,8];
// console.log("length of the array is",arr.length);

// let arr = [5, 10, 15, 20];
// let sum =0;

// for(let i =0;i<arr.length;i++)
// {
//     sum +=arr[i];
// }
// console.log("Sum of array elements is:", sum)

// let arr = [12, 45, 7, 89, 23];

// find the largest element 
// let arr = [12, 45, 7, 89, 23];

// let largest =arr[0];
// for(let i=0;i<arr.length;i++)
// {
//     console.log("arr[i]=",arr[i]);
//     if(arr[i]>largest)
//     {
//         largest =arr[i];
//     }
// }

// let arr = [12, 45, 7, 89, 23];

// let smallest =arr[0];

// for (let i =0;i>arr.length;i--)
// {
//     if (arr[i]<smallest)
//     {
//         smallest =arr[i];

//     }
// }

// console.log("smallest element is",smallest);


// let arr=[12,45,66,77,33];
// let smallest =arr[0];

// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]<smallest)
//     {
//         smallest =arr[i];
//     }
// }

// console.log("smallest elements is",smallest);

// Arrays in js 
// slice() : returns a piece of array. 
// slice(startidx,endidx)

// splice() :change original array (add,remove, replace)
// splice(startidx, delCount, newEl)

// arr.splice(2,2,7,8);

// arr.splice(1,4,5);

// add element 
// arr.splice(2,0,7,8);

// delete element 
// arr.splice(2,3);

//replace 
// let arr = [1,2,3,4,5,6,7];
// arr.splice(2,2,101,102);

// // add element 
// arr.splice(2,0,101);

// let arr = [1,2,3,4,5,6,7];
// console.log(arr);

// let arr= [1,2,3,4,5,6];

// delete element
// arr.splice(3,1 );

// replace element 
// arr.del(2,1,101);

// lets practice 
// create an array to store companies ->bloomberg,google,apple,facebook,tesla,netflix, uber.






























