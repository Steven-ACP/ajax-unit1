/** @format */

//task 1
let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function () {
  let profile = JSON.parse(profileRequest.responseText);
  console.log("Name: " + profile.name);
  console.log("Grade: " + profile.grade);
  console.log("Are you a senior?: " + profile.isSenior);
  console.log("Favorite Food: " + profile.favoriteFoods);
  console.log("Nickname: " + profile.nickname);
};
profileRequest.send();

//task 2
let playlistRequest = new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload = function () {
  let playlist = JSON.parse(playlistRequest.responseText);
  //first set
  console.log("Title: " + playlist[0].title);
  console.log("Artist: " + playlist[0].artist);
  console.log("Minutes: " + playlist[0].minutes);
  console.log("Explicit: " + playlist[0].explicit);
  //second set
  console.log("Title: " + playlist[1].title);
  console.log("Artist: " + playlist[1].artist);
  console.log("Minutes: " + playlist[1].minutes);
  console.log("Explicit: " + playlist[1].explicit);
  //three set
  console.log("Title: " + playlist[2].title);
  console.log("Artist: " + playlist[2].artist);
  console.log("Minutes: " + playlist[2].minutes);
  console.log("Explicit: " + playlist[2].explicit);
  //four set
  console.log("Title: " + playlist[3].title);
  console.log("Artist: " + playlist[3].artist);
  console.log("Minutes: " + playlist[3].minutes);
  console.log("Explicit: " + playlist[3].explicit);
};
playlistRequest.send();

//task 4

let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload = function () {
  let menu = JSON.parse(menuRequest.responseText);
  console.log("Date: " + menu.date);
  console.log("Items: " + menu.items);
  console.log(": " + menu[0].item);
  console.log("Title: " + menu[0].price);
  console.log("Title: " + menu[0].vegtarian);
  console.log("Minutes: " + menu[1].item);
  console.log("Explicit: " + menu[1].prices);
  console.log("Explicit: " + menu[1].vegtarian);
  console.log("Explicit: " + menu[2].item);
  console.log("Explicit: " + menu[2].prices);
  console.log("Explicit: " + menu[2].vegtarian);
};
menuRequest.send();
