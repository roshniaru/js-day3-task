//travel fare calculator

let distance=prompt("enter the distance ");
distance = Number(distance);

let transport=prompt("enter the transaport type:\n 1.bus\n 2.flight\n 3.train\n 4.car");
 transport= transport.trim().toLocaleLowerCase();
let fareperkm =0;
switch(transport)
{
  case "1.bus":
    fareperkm=3;
    break;

  case "2.flight":
    fareperkm=10;
    break;
    
  case "3.train":
    fareperkm=7;
    break;

  case "4.car":
    fareperkm=5;
    break;
    
  default:
    alert("invalid transport type!");
    fareperkm=0;  

}


let totalfare= distance*fareperkm;

alert("Total fare:" + totalfare);