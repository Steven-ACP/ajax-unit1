/** @format */

let text = '{"name": "Biscuit", "age":4}';
let pet = JSON.parse(text);
console.log(pet.name);
console.log(pet.age);

let pet2 = { name: "Biscuit", age: 4 };
let text2 = JSON.stringify(pet2);
console.log(text2);

let text3 = '{"name": "Maya", "grade": 12, "classes": ["Web", "Math"]}';
let student = JSON.parse(text3);
console.log(student.name);
console.log(student.grade);
console.log(student.classes[0]);
console.log(student.classes.length);

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xhr.onload = function () {
  let data = JSON.parse(this.responseText);
  console.log(data[0].address.city);
  console.log(data[1].address.city);
  console.log(data[1].email);
  console.log(
    `${data[4].firstName} ${data[4].lastName} ${data[4].address.street} in ${data[4].address.city} ${data[4].address.state}`,
  );
  console.log(data);
};
xhr.send();
