  let age = prompt("Enter your age:");

  if (age >= 18) {
    alert("You are an adult.");
  }

 let a = 10;
  let b = 5;

  alert("Is a equal to b? " + (a == b));       
  alert("Is a not equal to b? " + (a != b));  
  alert("Is a greater than b? " + (a > b));   
  alert("Is a less than b? " + (a < b));       
  alert("Is a greater or equal to b? " + (a >= b));
  alert("Is a less or equal to b? " + (a <= b));

   let umar = prompt("Enter your age:");

  if (umar < 13) {
    alert("You are a child.");
  } 
  else if (umar < 20) {
    alert("You are a teenager.");
  } 
  else if (umar < 60) {
    alert("You are an adult.");
  } 
  else {
    alert("You are a senior.");
  }

  let y = prompt("Enter your age:");
  let hasID = prompt("Do you have an ID? (yes/no)");

  if (y >= 18 && hasID.toLowerCase() === "yes") {
    alert("You can enter.");
  } 

  else if (y >= 18 || hasID.toLowerCase() === "yes") {
    alert("You might be allowed, but ID is better!");
  } 
  else {
    alert("Sorry, you cannot enter.");
  }

 let userAge = prompt("Enter your age:");
  let hasid = prompt("Do you have an ID? (yes/no)");

  if (userAge >= 18) {
    if (hasid.toLowerCase() === "yes") {
      alert("You are allowed to enter.");
    } else {
      alert("You need an ID to enter.");
    }
  } else {
    alert("You are too young to enter.");
  }
