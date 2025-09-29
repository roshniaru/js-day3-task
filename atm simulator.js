// ATM SIMULATOR

let pin = prompt("Enter your pin: ");
let balance= 1000; 

if (pin == 1234)
{
    let choice =prompt(" choose an option:\n 1.withdraw\n 2.deposit\n 3.check balance\n 4.change pin");

if (choice =="1.withdraw")
{
    let amount=parseInt(prompt("enter amount to withdraw: "));
    if(amount<=balance)
    {
        balance=balance-amount;
        alert("Withdrawal sucessfull ! new balance: " +balance);
    }

    else{
        alert("Insufficient balance!");
    }    
     
 }
else if(choice =="2.deposit")
    {
         let amount=parseInt(prompt("enter amount to deposit: "))
         balance=balance+amount;
         alert("deposit successful ! new balance: "+balance)
    }
    else if (choice =="3.check balance")
    {
        alert("your balance is: "+balance)
    }

    else if(choice =="4.change pin")
    {
        let newpin=prompt("enter your new pin: ")
        alert("pin changed successfully to: "+ newpin)
    }
    else{
        alert("invalid choice!")
    }
}
else{
    alert("incorrect pin!");
}

    














