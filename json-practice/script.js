/** @format */

//task 1
let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function () {
  let profile = JSON.parse(profileRequest.responseText);
  console.log("Name: " + profile.name);
  console.log("Grade: " + profile.grade);
  console.log("Are you a senior?: " + profile.isSenior);
  console.log("Favorite Food: " + profile.favoriteFoods.food1);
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
  //three set
  console.log("Artist: " + playlist[2].artist);

  //four set
  console.log("Title: " + playlist[3].title);
  console.log("Artist: " + playlist[3].artist);
  console.log("Minutes: " + playlist[3].minutes);
  console.log("Explicit: " + playlist[3].explicit);
};
playlistRequest.send();

//task 3
let teamRequest = new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload = function () {
  let team = JSON.parse(teamRequest.responseText);
};

//task 4

let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload = function () {
  let menu = JSON.parse(menuRequest.responseText);
  console.log("Date: " + menu.date);
  console.log("second item: " + menu.items[1].item);
  console.log(
    "total of first and third: " + (menu.items[0].price + menu.items[2].price),
  );
};
menuRequest.send();
