const formThing = document.getElementById("formThing");
const nameIn = document.getElementById("name");
const phoneIn = document.getElementById("phone");
const imageIn = document.getElementById("image");
const pincodeIn = document.getElementById("pincode");
const wardIn = document.getElementById("ward");
const categoryIn = document.getElementById("category");
const descIn = document.getElementById("desc");
const locationIn = document.getElementById("location");
const imagePreview = document.getElementById("imagePreview")

formThing.addEventListener("submit", function(event)=> {

});

function formValidationStuff() {
    const name = nameIn.value.trim();
    const phone = phoneIn.value.trim();
    const pincode = pincodeIn.value.trim();
    const ward = wardIn.value.trim();
    const category = categoryIn.value.trim();
    const desc = descIn.value.trim();
    const location = locationIn.value.trim();

    const phoneValid = /^[6-9]\d{9}$/
    const pinValid = /^\d{6}$/

    if (name==="") {
        alert("Please enter a valid name.");
        return false;
    }

    if (!phoneValid.test(phone)) {
        alert("Please enter a valid 10-digits number.")
        return false;
    }
    
    if (!pinValid.test(pincode)) {
        alert("Please enter a valid pin-code.")
        return false;
    }

     if (!Number.isInteger(ward) || ward < 1) {
        alert("Please enter a valid ward number.");
        return false;
    }

    if (location === "") {
        alert("Please enter your location.");
        return false;
    }

    if (category === "") {
        alert("Please select a complaint category.");
        return false;
    }

    if (description === "") {
        alert("Please describe the problem.");
        return false;
    }

    return true;
}

