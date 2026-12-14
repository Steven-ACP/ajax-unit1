/** @format */

let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function () {
  let profile = JSON.parse(profileRequest.responseText);
  console.log("Name:" + profile.name);
};
profileRequest.send();
