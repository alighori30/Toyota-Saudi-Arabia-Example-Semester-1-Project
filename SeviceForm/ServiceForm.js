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

    // last name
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

    // Model Year
    const year = document.getElementById("ModelYear");
    if (!year.value) {
        year.classList.add("error");
        isValid = false;
    } else {
        year.classList.remove("error");
    }

    // Car Model
    const carModel = document.getElementById("car_model");
    if (!carModel.value) {
        carModel.classList.add("error");
        isValid = false;
    } else {
        carModel.classList.remove("error");
    }

    // City
    const city = document.getElementById("city");
    if (!city.value) {
        city.classList.add("error");
        isValid = false;
    } else {
        city.classList.remove("error");
    }

    // Centre
    const centre = document.getElementById("centre");
    if (!centre.value) {
        centre.classList.add("error");
        isValid = false;
    } else {
        centre.classList.remove("error");
    }

    // Service Date
    const serviceDate = document.getElementById("service_date");
    if (!serviceDate.value) {
        serviceDate.classList.add("error");
        isValid = false;
    } else {
        serviceDate.classList.remove("error");
    }

    // Terms checkbox (if you have one)
    const termsCheckbox = document.getElementById("agree_terms");
    if (termsCheckbox && !termsCheckbox.checked) {
        termsCheckbox.parentElement.classList.add("error");
        isValid = false;
    } else if (termsCheckbox) {
        termsCheckbox.parentElement.classList.remove("error");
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
    const year = document.getElementById("ModelYear").value;
    const carModel = document.getElementById("car_model").value;
    const city = document.getElementById("city").value;
    const centre = document.getElementById("centre").value;
    const appointmentType = document.getElementById("appointment_type").value;
    const serviceDate = document.getElementById("service_date").value;
    let extraMessage = document.getElementById("extra_message").value;
    if (extraMessage === "") {
        extraMessage = "None";
    }

    let fields = {
        name: firstName + " " + lastName,
        email: email,
    }

    if (type === "car") {
        fields.subject = "Toyota Booking Confirmation | تأكيد حجز تويوتا";
        fields.message = `
Hello ${firstName} ${lastName}! Thank you for choosing Toyota. Your booking for the ${carModel} has been received. We will contact you soon.

Details of your appointment are as follows: 
Centre: ${centre}, ${city}.
Appointment Date: ${serviceDate}.
Car: ${year} ${carModel}.
Appointment Type: ${appointmentType}.
Additional Information: ${extraMessage}

شكرًا لاختيارك تويوتا.
تم استلام طلب حجز سيارة ${carModel}. سيتم التواصل معك قريبًا.
        `;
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
            // Optional: Reset form
            // document.querySelector("form").reset();
            // grecaptcha.reset();
        })
        .catch((error) => {
            console.error("Email error:", error);
            alert("Failed to send email: " + error.text);
        });
}

document.addEventListener("DOMContentLoaded", function() {

    const cities = [
  "Riyadh", "Jeddah", "Dammam", "Mecca", "Medina",
  "Khobar", "Tabuk", "Abha", "Qassim", "Hail"
    ];

    const citySelect = document.getElementById("city");
    const centre = document.getElementById("centre");   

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

    citySelect.addEventListener("change", function() {
    centre.classList.remove("disabled");
    const city_selected = this.value;
    const centres = centersByCity[city_selected] || [];


    centre.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select centre";
    placeholder.disabled = true;
    placeholder.selected = true;
    centre.appendChild(placeholder);

    for (let i = 0; i<centres.length; i++) {
        const option = document.createElement("option");
        option.value = centres[i];
        option.textContent = centres[i];
        centre.appendChild(option); 
    }
});


}
);

document.addEventListener("DOMContentLoaded", function() {

    car_model.classList.add("disabled");
    
    const YearSelect = document.getElementById("ModelYear");
    const model = document.getElementById("car_model");

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select the Model Year";
    placeholder.disabled = true;
    placeholder.selected = true;
    YearSelect.appendChild(placeholder);
    
    
    for (let i = 1998; i<= 2025; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        YearSelect.appendChild(option);
    }


    YearSelect.addEventListener("change", function() {
    car_model.classList.remove("disabled");
    const year = this.value;
    const models = carModelsByYear[year] || [];


    car_model.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select model";
    placeholder.disabled = true;
    placeholder.selected = true;
    car_model.appendChild(placeholder);

    for (let i = 0; i<models.length; i++) {
        const option = document.createElement("option");
        option.value = models[i];
        option.textContent = models[i];
        car_model.appendChild(option); 
    }
});

});


document.addEventListener("DOMContentLoaded", function () {
    const serviceBox = document.getElementById("service_box");
    const maintenanceBox = document.getElementById("maintenance_box");

    function selectBox(box) {
        serviceBox.classList.remove("selected");
        maintenanceBox.classList.remove("selected");
        box.classList.add("selected");
    }

    serviceBox.addEventListener("click", () => selectBox(serviceBox));
    maintenanceBox.addEventListener("click", () => selectBox(maintenanceBox));
});
