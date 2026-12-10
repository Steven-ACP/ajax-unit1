/** @format */

console.log("javascript file is working");

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xhr.onload = function () {
  console.log(xhr.status);
  console.log(xhr.responseText);
};
xhr.onreadystatechange = function () {
  console.log(xhr.readyState);
};
xhr.send();
//-----------------------------------------
let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "https://dog.ceo/api/breeds/image/random");
dogRequest.onload = function () {
  console.log(dogRequest.status);
  console.log(dogRequest.responseText);
};
dogRequest.onreadystatechange = function () {
  console.log(dogRequest.readyState);
};

dogRequest.send();

/*
1. let xhr = new XMLHttpRequest();
2. something else i didnt write down
3. 404 means error
4. readyState is a method 


*/
