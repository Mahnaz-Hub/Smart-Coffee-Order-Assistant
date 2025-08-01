function startOrder(){
    let username=prompt(" Please enter your username (admin or user):");
    let password=prompt(" Please enter your password");
    let correctUsername=["admin","user"]
    let correctPassword="1234"
    if (correctUsername.includes(username) && password === correctPassword){
        alert("✅ Welcome, " + username);
      }

    else{
    alert("❌ Incorrect username or password! Please try using valid username and password.");
    return;
   }
    
  
    let name = prompt("What is your name?");
    let age = Number(prompt("What is your age?"));
        if(isNaN(age)){ alert("❌ Please enter a valid age!");
      return;
        }

    let coffeeType = prompt(
      " What type of coffee do you want?\n- espresso ($2.5)\n- latte ($3.5)\n- cappucino ($4.0)"
    ).toLocaleLowerCase();
    
    
  let pricePerCup = 0;
  if (coffeeType === "espresso"){
     pricePerCup = 2.5;
  }
  else if (coffeeType === "latte"){
     pricePerCup = 3.5;
  }
  else if (coffeeType === "cappucino"){
     pricePerCup = 4.0;
  }
  else {
    alert("❌ We do not have that type of coffee!\nPlease select: espresso, latte or cappucino.")
    return;
  }

  let coffeeQuantity = Number(prompt("How many cups of coffee do you want?"));
  if(isNaN(coffeeQuantity) || coffeeQuantity<= 0){ alert("❌ Please enter a valid number!");
      return;
        }


  let originalTotal = pricePerCup * coffeeQuantity;
  let discount = 0;
  if(age < 18 || age > 60){ discount = originalTotal * 0.10;
  }
  let finalTotal = originalTotal - discount;

 let splitPeople = parseInt(prompt("How many people are splitting the bil? (1, 2, or 3)"));
 let tipPercent = parseInt(prompt("What tip percentage do you want to add? (0, 5, 10, or 15)"));

 let tipAmount = (finalTotal * tipPercent) / 100;
 let totalWithTip = finalTotal + tipAmount;
 let eachPersonPays = totalWithTip / splitPeople;

//  alert(
//   `Hello, ${name}!\n +` `You ordered ${coffeeQuantity} ${coffeeType}(s).\n` + `originalTotal:$$ `
//  )

alert("Hello " + name + "!\n" +
      "You ordered " + coffeeQuantity + " " + coffeeType + "(s).\n" +
      "Original total: $" + originalTotal + "\n" +
      "Discount: $" + discount + "\n" +
      "Final total: $" + finalTotal + "\nThank you for your order!"+ "\nWe hope you enjoy your coffee.");










   
}










