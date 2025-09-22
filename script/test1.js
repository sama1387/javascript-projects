//روش های چاپ

// console.log("sama");

// document.write("hiiiii");

//window.alert(num);

// var num=111111;

// var ch=111+"sama";
// var ch2=111+20+"RO";
// var ch3="DDDDD"+20-10;

// document.write(ch3);

// var num1=12;
// var num2=13;

// var isEqual;

// isEqual=(num1==num2);

// document.write(isEqual);

// var info={Name:"sama",family:"ahmadi",age:17};

// document.write(info.Name+" "+info.family+" "+info.age);


// var nmaes=["sama ","asra ","zahra ","roni ","sogol"];

// document.write(nmaes[3]);

// var colors=new Array(" red "," blue "," black ");

// colors.shift();

// colors.unshift("wwww");

// colors.pop();

// colors.push("sssss");

// var news=colors.slice();

// var news=colors.indexOf("black",[1]);

// var news=colors.join("-:");
// document.write(news);

// var  a = 19, b = 9;
// var isequal;

// a==b ? isequal=true:isequal=false;

// if (a == b) {
//     isequal=true
// }
// else {
//     isequal=false;
// }
// document.write(isequal);


// document.write(a, b);

// var today = new Date().getDay();
// var day;

// switch (today) {
//     case 0:
//         day = "sunday";
//         break;

//     case 1:
//         day = "monday";
//         break;

//     case 2:
//         day = "thuesday";
//         break;
//     case 3:
//         day = "wednesday";
//         break;
//     default:
//         day = "not found";
// }

// document.write(day);


//named function

// function number1(a,b) {
//     a==b?document.write(":--:"):document.write("false");
// }
// var a=113;
// var b=111;

// number1(a,b);


// anonymouse function

// var bbb=function(a, b)
// {
//     var result;
//     a==b?result="true":result="false";
//     return result;
// }

// document.write(bbb(13,14));


//immeediately function

// var cccc = (function (a, b) {
//     var result;
//     a == b ? result = "true" : result = "false";
//     return result;
// }

// )(14, 14);
// document.write(cccc);

// var course=new Object();

// var course={
//     fname:"sama",lname:"ahmadi",age:17,view:0,
//     update:function()
//     {
//         return ++course.view;
//     }
// }

// document.write(course.view);
// course.update();
// document.write(course.view);
// course.update();
// document.write(course.view);
// course.update();
// document.write(course.view);
// course.update();
// document.write(course.view);
// course.update();
// document.write(course.view);
// course.update();
// document.write(course.view);



// function Course(fname,lname,age,view,update)
// {
//     this.fname=fname,
//     this.lname=lname,
//     this.age=age,
//     this.view=view,
//     this.update=function(){
//         return ++this.update;
//     }

// }

// var course1=new Course("sama","ahmadi",17,0);
// var course2=new Course("sama","ahmadi",17,0);
// var course3=new Course("sama","ahmadi",17,0);

// console.log(course1);
// console.log(course2);
// console.log(course3);


// for

// var cars=["a","b","c","d"];

// for(var i=0;i<4;i++)
// {
//     document.write("the car is: "+cars[i]);
//     document.write("    ,");
// }

// var i=1;

// while(i<=5)
// {
//     document.write("c  ");
//     i++;
// }

// document.getElementById("sama").innerHTML="hiii";
// document.querySelectorAll(".ahmadi").id="to";
// document.getElementById("to").innerHTML="jjjj";

// document.querySelector(".www").classList.remove(".aaa");


// var a= document.querySelector("#sama");
// if(a.hasAttribute("href"))
// {
//     document.getElementById("sama").innerHTML="jjjj";
// }
// else{
//     document.getElementById("sama").innerHTML="false";
// }





// const Name=["sama","zahra","asra","sss"];

// function Names(){

//     for (const item of Name) {
//         var node=document.createElement("li");
//         node.setAttribute("id","sama");
//         var text=document.createTextNode(item);
//         node.appendChild(text);
//         document.getElementById("ul").appendChild(node);

//     }
// }

// Names();

// document.querySelector("#sama").style.cssText="color:red;margin:20px;font-size:20px;background-color:green";
// document.querySelector("#sama").setAttribute("style","color:cyan;background-color:black");



// function but(){
//     document.querySelector(".select").classList.toggle("a2");
//     document.querySelector(".b").classList.toggle("a2");

// }

// click.onclick=but;



// const con=document.getElementById("click");

// con.onmousemove=function(){
//     con.style.backgroundColor="red";
// }

// con.onmouseleave=function(){
//     con.style.backgroundColor="blue";
// }



// var a=30;
// var b=10;

// var el=document.getElementById("click");

// el.addEventListener('click',function(){
//     document.getElementById("qw").innerHTML=a-b;
// });

// el.addEventListener('click',function(){
//     this.innerHTML="hi";
// });






// const RO=document.getElementById("click");
// const ro2=document.getElementById("unclick");
// RO.addEventListener('mousemove',ra);
// ro2.addEventListener('click',de);
// function ra(){
//     document.getElementById("qw").innerHTML=Math.random();
// }
// function de(){
//     RO.removeEventListener('mousemove',ra);
// }




// ajax

// const click = document.querySelector(".start");
// const paste = document.querySelector(".paste");

// function load() {
//     var xhr = new XMLHttpRequest();
//     xhr.open("GET", "/text/test.text", true);
//     xhr.onload = function () {
//         if(xhr.status==200){
//             paste.innerHTML=this.response;
//         }
//     }
//     xhr.send();
// }

// click.addEventListener("click",load);


// open xml file

// const btn = document.querySelector(".btn-type");

// function loadxml() {
//     var xhr = new XMLHttpRequest();
//     xhr.open("GET", "/XML/sample_books.xml", true);
//     xhr.onload=function(){
//         console.log(this.responseText);
//     }
//     xhr.send();

// }

// btn.addEventListener("click",loadxml);


// types of functions and arrow functions

// var btn=document.querySelector(".btn-fun");

// function sama(){
//     document.querySelector(".p").innerHTML="hiscds";
// }
// var sama=a=>{
//     a=document.querySelector(".p").innerHTML="hi";
// }

// btn.addEventListener("click",sama);


// fetch

// const mypromise=new Promise((resolve,reject)=>{
//     let sucsses=false;
//     if (sucsses)
//     {
//         resolve("ritgh");
//     }else
//     {
//         reject("not found");
//     }
// });
// mypromise.then(result=>console.log(result))
// .catch(error=>console.log(error))
// .finally(()=>console.log("end"));





// fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(response=>response.json())
//     .then(data=>console.log(data))
//     .catch(error=>console.error("khata",error));


// async & await

// async function getpost() {
//     try{
//         const respons=await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data =await respons.json();
//         console.log(data);
//     }
//     catch(error){
//         console.error("khata",error);
//     }
//     finally{
//         console.log("end");
//     }
// }

// getpost();


// local storage
// const btn = document.querySelector(".btn-log");
// const input = document.querySelector(".my-input");
// const h1 = document.querySelector(".text");
// function fname() {
//     const Name = input.value;
//     localStorage.setItem('fname', Name);
//     const save = localStorage.getItem('fname');
//     save ? h1.innerText = `welcom ${save}` : h1.innrText = "nobody";
// }

// btn.addEventListener("click", fname);




// sessionStorage

const btn = document.querySelector(".btn-log");
const input = document.querySelector(".my-input");
const h1 = document.querySelector(".text");
const remove=document.querySelector(".btn-re");
const form=document.querySelector(".form");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
});

btn.addEventListener("click",()=>{
    sessionStorage.setItem('name',input.value)
});

remove.addEventListener("click",()=>{
    sessionStorage.removeItem('name')
});


const firstname=sessionStorage.getItem("name");

firstname?(h1.innerText=`welcom ${firstname}`):
(h1,innerText='nobody to welcom');