
// personal budget planner

let income =prompt("enter your monthly income: ");

income=Number(income);

let rent=prompt("enter your monthly rent expense: ")
rent=Number(rent);

let groceries=prompt("enter your monthly groceries expense: ");
groceries=Number(groceries);

let transport=prompt("enter your transport expense: ");
transport=Number(transport);

let totalexpense = rent+groceries+transport;

let remainingbalance =income-totalexpense;

let percentspent =(totalexpense/income)*100;

let message="";

if(totalexpense>income)
{
   message="overspending";
}
else{
    message="you are with in budget"
}

alert(
    "total expenses:" + totalexpense +"\n" + 
    "remaining balance:" + remainingbalance +"\n" +
    "percentage spent:" + percentspent.toFixed(2) + "%\n"+
    "message:" + message 
);


