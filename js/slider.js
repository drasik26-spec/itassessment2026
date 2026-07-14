// ================= IMAGE SLIDER =================

var images = [
    "Rasik_Fitness_Gym_Banner.jpg",
    "rasikfitness5.png",
    "rasikfitness6.png"
];

var index = 0;
var slide = document.getElementById("slide");

if (slide) {

    function changeSlide() {

        slide.style.opacity = "2";

        setTimeout(function () {

            index++;

            if (index >= images.length) {
                index = 0;
            }

            slide.src = images[index];
            slide.style.opacity = "1";

        }, 500);

    }

    setInterval(changeSlide, 3000);

}


// ================= CONTACT FORM VALIDATION =================

var form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(event){

var name=document.getElementById("name").value.trim();
var email=document.getElementById("email").value.trim();
var phone=document.getElementById("phone").value.trim();
var message=document.getElementById("message").value.trim();

// Mandatory fields

if(name=="" || email=="" || phone==""){
alert("All mandatory boxes need to be filled.");
event.preventDefault();
return;
}

// Name validation

var words=name.split(/\s+/);

if(words.length<2 || words.length>3){
alert("Invalid Name");
event.preventDefault();
return;
}

if(!/^[A-Za-z\s]+$/.test(name)){
alert("Invalid Name");
event.preventDefault();
return;
}

// Gmail validation

if(!/@gmail\.com$/i.test(email)){
alert("Invalid Gmail");
event.preventDefault();
return;
}

// Phone validation

if(!/^\d{10}$/.test(phone)){
alert("Invalid Phone Number");
event.preventDefault();
return;
}

// Message length

if(message.length>150){
alert("The message is too long.");
event.preventDefault();
return;
}

alert("Form Submitted Successfully!");

});

}

