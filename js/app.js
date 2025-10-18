const form =document.querySelector(".userinput");
form.addEventListener("submit",(e)=>{
e.preventDefault()

const userinput={
    Name:e.target.Name.value,
    lastname:e.target.lastname.value,
    Numberphone:e.target.Numberphone.value,
    age:e.target.age.value,
    food:e.target.food.value,
}

if(userinput.lastname.lenth<4){
 alert("فامیلی باید بیشتر از ۴ حرف باشد");
 return
}
else if(userinput.Numberphone.lenth<8){
     alert("شماره باید هشت رقم باشد");
 return
}
else if(userinput.Name.lenth<2){
     alert("اسمتان را درست وارد کنید");
 return
}
else if(userinput.age.lenth<4){
     alert("سن شما زیر چهار سال است");
     return;
}



})