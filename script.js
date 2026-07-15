//1. Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDBUN05U1RF6WmBdRsFFJ-umuvhj9_TYUo",
  authDomain: "assignment-6-5800d.firebaseapp.com",
  databaseURL: "https://assignment-6-5800d-default-rtdb.firebaseio.com",
  projectId: "assignment-6-5800d",
  storageBucket: "assignment-6-5800d.firebasestorage.app",
  messagingSenderId: "347082428262",
  appId: "1:347082428262:web:e3024a2594b21be3e902a7"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();



//2.Sign Up
const userName = document.getElementById("name_signup");
const birthday = document.getElementById("birthday");
const signupEmail = document.getElementById("email_signup");
const signupPassword = document.getElementById("password_signup");
const btnSignUp = document.getElementById("btnSignUp");

btnSignUp.addEventListener('click', async (e) =>{
  e.preventDefault();
  const name = userName.value;
  const date = birthday.value;
  const email = signupEmail.value;
  const password = signupPassword.value;
  
  try{
    const credential = await auth.createUserWithEmailAndPassword(email, password);
    const uid = credential.user.uid;
    await firebase.database().ref("users/" + uid).set({
      name: name,
      birthday: date,
      email: email
    })
    console.log("User saved!")
    alert("Sign Up Successfully!");

    userName.value="";
    birthday.value="";
    signupEmail.value="";
    signupPassword.value="";

  } catch (e){
    console.error(e);
    alert(e.message);
  }
})



//3.LogIn
const loginEmail = document.getElementById("email_login");
const loginPassword = document.getElementById("password_login");
const btnLogin = document.getElementById("btnLogIn");

btnLogin.addEventListener('click', async (e) =>{
  e.preventDefault();
  const email = loginEmail.value;
  const password = loginPassword.value;
  
  try{
    const credential = await auth.signInWithEmailAndPassword(email, password);
    const uid = credential.user.uid;
    const snapshot = await firebase
      .database()
      .ref("users/" + uid)
      .once("value");

    const user = snapshot.val();
    
    const days = daysUntilBirthday(user.birthday);
   
      if(days === 0) {

       const randomQuote = await quote();
       showBirthday(user, randomQuote);

      } else {

         showDays(days);
      }
     
  } catch (e){
    console.error(e)
  }
})

//4.daysUntilBirthday

function daysUntilBirthday(birthday){

    const today = new Date();
    today.setHours(0,0,0,0);

    const [, monthString, dayString] = birthday.split("-");

    const birthMonth = Number(monthString);
    const birthDay = Number(dayString);

    if (
        today.getMonth() + 1 === birthMonth &&
        today.getDate() === birthDay
    ){
        return 0;
    }

    let nextBirthday = new Date(
        today.getFullYear(),
        birthMonth - 1,
        birthDay
    );

    nextBirthday.setHours(0,0,0,0);

    if(nextBirthday < today){
        nextBirthday.setFullYear(today.getFullYear()+1);
    }

    const diff = nextBirthday - today;

    return Math.round(diff/(1000*60*60*24));
}

//6. Quote
async function quote() {
    try{
    const response = await fetch("https://dummyjson.com/quotes/random");
     
    const quoteData = await response.json();
    
    
    return quoteData;

}
 catch(error){

        console.error(error);

        return{

            quote:"Have a wonderful birthday!",

            author:"Unknown"

        };

    }

}



//7. showBirthday
const result = document.getElementById("result");
function showBirthday(user, randomQuote){
  result.innerHTML=`
      <h1>Happy Birthday, ${user.name}!</h1>
      <p>"${randomQuote.quote}"</p>
      <p>-${randomQuote.author}</p>
      `;
 }


//8. showDays
function showDays(days){
   document.getElementById("result").innerHTML = `
        <h1 style="font-size:60px;">${days} DAYS LEFT</h1>
        <h2 style="font-size:32px;">UNTIL YOUR BIRTHDAY!</h2>
        `;

}

//9. Logout
const btnLogout=document.getElementById("btnLogout");
btnLogout.addEventListener("click",async()=>{

  await auth.signOut();
  result.innerHTML="";
      
  document.getElementById("signup_form").reset();
  document.getElementById("login_form").reset();
  alert("Logged Out!");

});

 

