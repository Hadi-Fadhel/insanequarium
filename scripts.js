function showLogin(){
                document.getElementById("auth-container").style.display="flex";
                
             }
            
            function cancelLogin(){
                document.getElementById("auth-container").style.display="none";
                document.getElementById("homepage").style.display="block";
            }
            
            function submitForm(){
          

            const firstName= document.getElementById("firstName").value.trim();
            const lastName=document.getElementById("lastName").value.trim();
            const mobile = document.getElementById("mobile").value.trim();
            const email = document.getElementById("email").value.trim();

            let valid = true;
            if(firstName ===""){
                document.getElementById("firstNameError").textContent="Name can't be empty";
                valid=false;
            }

            else if(firstName.length <3){
                document.getElementById("firstNameError").textContent="First Name must be atleast 3 characters.";
                valid = false;
            }
           else if (!/^[a-zA-Z]+$/.test(firstName)){
             document.getElementById("firstNameError").textContent= "You can only put letters";
             valid=false;
           }
           
           else{
            document.getElementById("firstNameError").textContent="";
           }
            

             if(lastName ===""){
                document.getElementById("lastNameError").textContent="Name can't be empty";
                valid=false;
            }

           else if(lastName.length<3){
                document.getElementById("lastNameError").textContent="Last Name must be atleast 3 characters."
                valid = false;
            }
            else if (!/^[a-zA-Z]+$/.test(lastName)){

             document.getElementById("lastNameError").textContent= "you can only put letters";
             valid=false;
           }
           else{
            document.getElementById("lastNameError").textContent="";
           }
             if(mobile===""){
                document.getElementById("mobileError").textContent="Mobile number can't be empty";
                valid=false;

            }
             else if(!/^\d+$/.test(mobile)){
                document.getElementById("mobileError").textContent="You Can Only Put Numbers";
                valid=false;
             }
            
            else if(!/^\d{8}$/.test(mobile)){
                document.getElementById("mobileError").textContent="Mobile No. must be exactly 8 digits."
                valid= false;
            }
            
            
            else{
                document.getElementById("mobileError").textContent="";
            }

            if(email===""){
                document.getElementById("emailError").textContent="E-mail is required"
                valid=false;
            }
            else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
                document.getElementById("emailError").textContent="Please enter a valid E-mail address.";
                valid= false
            }
             
            if(valid){
                localStorage.setItem("firstName",firstName);
                localStorage.setItem("lastName",lastName);
                document.getElementById("formMessage").textContent="Thank You! You are now registered";
                showUser(firstName, lastName);
                 document.getElementById("auth-container").style.display="none";
                 document.getElementById("homepage").style.display="block"
            }
            }
            function showUser(firstName,lastName){
                document.getElementById("userName").textContent=`${firstName} ${lastName}`;
                document.getElementById("logoutBtn").style.display="inline-block";
                document.getElementById("loginBtn").style.display="none"

            }
           
            window.onload=function(){
                const firstName=localStorage.getItem("firstName");
                const lastName=this.localStorage.getItem("lastName");

                if(firstName && lastName){
                    showUser(firstName,lastName);
                }
            }
           

            

            function logout(){
                localStorage.clear();
                document.getElementById("userName").textContent="";
                document.getElementById("logoutBtn").style.display="none";
                document.getElementById("loginBtn").style.display="inline-block";

            document.getElementById("firstName").value="";
            document.getElementById("lastName").value="";
            document.getElementById("mobile").value="";
            document.getElementById("email").value="";
            }
            
function toggleText(textId){
        var textElement=document.getElementById(textId);
        if(textElement.style.display === "none" || textElement.style.display === ""){
            textElement.style.display ="block";
        }else{
            textElement.style.display ="none";
        }
}