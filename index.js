//su khac nhau giua == va ===
const variable_1 = 10;

const varialble_2 ="10";

console.log("so sanh voi ==",variable_1==varialble_2);

console.log("so sanh voi ===",variable_1===varialble_2);

console.log("Khi kiem tra voi !=", variable_1!=varialble_2);

console.log("Khi kiem tra voi !==", variable_1!==varialble_2);

//cau lenh  dieu kien
//1. neu chi co 1 dieu kien
const myAge = 18;
if(myAge>=18) {
      console.log("du tuoi lai xe");
}
//2. neu co 2 dieu kien
if(myAge>=18){
    console.log("du tuoi lai xe");
}else{
    console.log("chua du tuoi lai xe");
    
}

//cau lenh swicth- case: dung toan tu so sanh ===
const day =2;
switch (day){
    case 2:
    console.log("thu 2");
    break;
     case 3:
    console.log("thu 3");
    break;
     case 4:
    console.log("thu 4");
    break;
     case 5:
    console.log("thu 5");
    break;
     case 6:
    console.log("thu 6");
    break;
     case 7:
    console.log("thu 7");
    break;
     case 8:
    console.log("thu CN");
    break;

    default:
        console.log("Khong hop le");
        break;
        
    
}