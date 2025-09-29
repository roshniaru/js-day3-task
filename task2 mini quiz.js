let score =0;

//questions
//question 1

let q1=prompt("q1: thanjavur big temple is also known as?\n 1.meenakshi amman temple\n 2.brihadeeswar temple\n 3.kalpaleeshwar temple");
switch(q1)
{
    case "2.brihadeeswar temple":
        alert("correct!");
        score++;
        break;
        default:
            alert("wrong");
}

//question 2
let q2=prompt("q2: who built the thanjavur big tmeple?\n 1.raja raja chola\n 2.karikala cholan\n 3.rajaendra cholan");
switch(q2)
{
    case "1.raja raja chola":
        alert("correct!");
        score++;
        break;
    default:
        alert("wrong");    
}

//question 3

let q3=prompt("In which century was the big temple constructed?\n 1.11th century\n 2.9th century\n 3.12th century");
switch(q3)
{
    case "1.11th century":
    alert("correct");
    score++;
    break;
    default:
        alert("wrong");
}

//question 4

let q4=prompt("The vimana(tower) of the temple is appromiately how tall?\n 1.66 meters\n 2.50 meters\n 3.80meters");
switch(q4)
{
    case "1.66meters":
        alert("correct!");
        score++;
        break;
        default:
            alert("wrong!");
}

//question4

let q5=prompt("The temple is dedicated to which deity?\n 1.lord vishnu\n 2.lord shiva\n 3.goddess durga");
switch(q5)
{
    case "2.lord shiva":
        alert("correct!");
        score++;
        break;
        default:
            alert("wrong");
}


// final score calculation 

alert("your final score:" + score+ "/5")