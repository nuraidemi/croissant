let users = [
  {id: 1, name: "Вася"},
  {id: 2, name: "Петя"},
  {id: 3, name: "Маша"}
];


let user = users.find(function(u) {
  return u.id === 2;
});
console.log(user);


let filteredUsers = users.filter(function(u) {
  return u.id > 1;
});
console.log(filteredUsers);