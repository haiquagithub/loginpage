function submit(){
    const adminEmail="admin@gmail.com";
    const pass="0987654321";

    //Get input values
    var name=document.getElementById('name').value;
    var email=document.getElementById('email').value;
    var password=document.getElementById('password').value;

     localStorage.setItem('name',name);
     localStorage.setItem('email',email);
     localStorage.setItem('password',password);

    console.log(email);
    console.log(password);
    if(adminEmail !=email){
        alert("Invalid email");
        return;
    }
    
    if(pass!=password){
        alert("Invalid password");
        return;
    }
    alert("Successfully Login");

    console.log("user data stored in local storage");

    
        window.location.href="afterLogin.html"
        
    
}