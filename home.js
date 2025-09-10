function storedata(){
    const car_details={
        car_brand:brandname.value,
        car_price:carprice.value,
        car_key:carkey.value
    }
    if(car_details.car_brand==""||car_details.car_model==""||car_details.car_key==""){
        alert("please fill ALLdetails");
    }
    else{
        if(car_details.car_key in localStorage){
        alert("details is already stored successfully");
    
        }
    else{
        localStorage.setItem(car_details.car_key,JSON.stringify(car_details))
        alert("details added successfully")
    }
}
}
function retriveitem(){
 let key_pass=search.value
 console.log(key_pass);
 if(key_pass in localStorage){
 let details=JSON.parse(localStorage.getItem(key_pass))
    console.log(details);
   result.innerHTML=`<h3>car brand:${details.car_brand}</h3>
    <h3>car model:${details.car_price}</h3>`
 }
 else{
    alert("no details found")
 }


 
}