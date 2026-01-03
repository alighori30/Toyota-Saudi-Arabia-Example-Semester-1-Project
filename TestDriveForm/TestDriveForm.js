emailjs.init("kmJK5iQvn5XXmlVxz"); 



function validateForm() {
    let isValid = true;
    // First name
    const firstName = document.getElementById("first_name");
    if (!firstName.value.trim()) {
        firstName.classList.add("error");
        isValid = false;
    } else {
        firstName.classList.remove("error");
    }

    // Last name (you had a typo - was getting first_name twice)
    const lastName = document.getElementById("last_name");
    if (!lastName.value.trim()) {
        lastName.classList.add("error");
        isValid = false;
    } else {
        lastName.classList.remove("error");
    }

    // Email
    const email = document.getElementById("email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
        email.classList.add("error");
        isValid = false;
    } else {
        email.classList.remove("error");
    }

    // Phone
    const phone = document.getElementById("phone_no");
    if (!phone.value.trim()) {
        phone.classList.add("error");
        isValid = false;
    } else {
        phone.classList.remove("error");
    }

    // City
    const city = document.getElementById("city");
    if (!city.value) {
        city.classList.add("error");
        isValid = false;
    } else {
        city.classList.remove("error");
    }

    // RECAPTCHA
    const recaptchaResponse = grecaptcha.getResponse();
    const recaptchaContainer = document.querySelector(".recaptcha-container");
    if (!recaptchaResponse) {
        if (recaptchaContainer) {
            recaptchaContainer.classList.add("error");
        }
        isValid = false;
    } else {
        if (recaptchaContainer) {
            recaptchaContainer.classList.remove("error");
        }
    }
    
    return isValid;
}


function sendEmail(type) {

    if (!validateForm()) {
        alert("Please fill in all required fields correctly");
        return;
    }
    
    const firstName = document.getElementById("first_name").value;
    const lastName = document.getElementById("last_name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone_no").value;
    const carModel = document.getElementById("Vehicle").value;
    const city = document.getElementById("city").value;
    let fields = {
        name: firstName + " " + lastName,
        email: email,
    }

    if (type === "test") {
        fields.subject = "Toyota Test Drive | تجربة قيادة";
        fields.message = `
Your test drive request for the ${carModel} has been received. We will confirm shortly.

تم استلام طلب تجربة القيادة لسيارة ${carModel}. سيتم التأكيد قريبًا.
        `;
    }

    console.log("Sending email with fields:", fields);

    emailjs.send("service_pupemsj", "template_2emmb3i", fields)
        .then(() => {
            alert("Email has been sent successfully!");
        })
        .catch((error) => {
            console.error("Email error:", error);
            alert("Failed to send email: " + error.text);
        });
}

const carImages = {
    "Corolla": "images/Corolla.png",
    "Camry": "images/Camry.png",
    "Land Cruiser": "images/LC300.png",
    "Yaris": "images/Yaris.png",
    "Urban Cruiser": "images/Urban Cruiser.png",
    "Raize": "images/Raize.png",
    "Prado":"images/Prado.png",
    "Highlander":"images/Highlander.png",
    "Crown":"images/Crown.png"
};


document.addEventListener("DOMContentLoaded", function() {

    const VehicleSelect = document.getElementById("Vehicle");
   const previewBox = document.getElementById("preview_box");


    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select the Vehicle";
    placeholder.disabled = true;
    placeholder.selected = true;
    VehicleSelect.appendChild(placeholder);
    
    
    for (let i = 0; i< Object.keys(carImages).length; i++) {
        const option = document.createElement("option");
        option.value = Object.keys(carImages)[i];
        option.textContent = Object.keys(carImages)[i];
        VehicleSelect.appendChild(option);
    }

    
    const carSelect = document.getElementById("Vehicle");
    const previewImg = document.getElementById("car_preview");

     VehicleSelect.addEventListener("change", function() { 
        const selected = this.value;
        
        if (selected && carImages[selected]) {
            previewImg.src = carImages[selected];
            previewBox.classList.add('show');
        } else {
            previewImg.src = "";
            previewBox.classList.remove('show');
        }
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const cities = [
  "Riyadh", "Jeddah", "Dammam", "Mecca", "Medina",
  "Khobar", "Tabuk", "Abha", "Qassim", "Hail"
    ];

    const citySelect = document.getElementById("city");

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a city";
    placeholder.disabled = true;
    placeholder.selected = true;
    citySelect.appendChild(placeholder);
    
    
    for (let i = 0; i< cities.length; i++) {
        let city = cities[i];
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    }
}


);




