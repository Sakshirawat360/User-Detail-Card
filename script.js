
let userid = 1
async function getdata(){
    try {
        
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`);
    const data = await response.json();
    console.log(data);

    name.textContent = data.name
     email.textContent = data.email
      phonenumber.textContent = data.phone
       website.textContent = data.website
    } catch (error) {
        console.log(error);
        
    }
    
}

getdata()

const name = document.getElementById("name")
const email = document.getElementById("email")
const phonenumber = document.getElementById("phone")
const website = document.getElementById("web")
const nxtbtn = document.getElementById("nxtbtn")

nxtbtn.addEventListener("click", ()=>{
    userid++;
    if(userid>10){
        userid=1;
    }
    getdata();
})



