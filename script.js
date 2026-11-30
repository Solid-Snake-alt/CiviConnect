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

function formValidationStuff() {
    const name = nameIn.value.trim();
    const phone = phoneIn.value.trim();
    const pincode = pincodeIn.value.trim();
    const ward = Number(wardIn.value.trim());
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

    if (desc === "") {
        alert("Please describe the problem.");
        return false;
    }

    return true;
}

imageIn.addEventListener("change", () => {
    const file = imageIn.files[0];
    
    if(!file) {
        imagePreview.style.display = "none";
        return;
    }

    if(!file.type.startsWith("image/")) {
        alert("Please enter a valid image.");
        imageIn.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        imagePreview.src = event.target.result;
        imagePreview.style.display = "block";
    };
    //console.log(typeof reader.onload);
    reader.readAsDataURL(file); 
});

let complaints = JSON.parse(localStorage.getItem("complaints")) || []

function readImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

formThing.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!formValidationStuff()) {
        return;
    }

    const file = imageIn.files[0];

    if (file && file.size > 500 * 1024) {
        alert("Please select an image smaller than 500 KB.");
        return;
    }

    let imageData = null;

    try {

        if (file) {
            imageData = await readImage(file);
        }

        const complaint = {
            id: Date.now(),
            name: nameIn.value.trim(),
            phone: phoneIn.value.trim(),
            pincode: pincodeIn.value.trim(),
            ward: Number(wardIn.value),
            location: locationIn.value.trim(),
            category: categoryIn.value,
            description: descIn.value.trim(),
            image: imageData,
            status: "Pending",
            date: new Date().toLocaleDateString()
        };

        complaints.push(complaint);

        localStorage.setItem(
            "complaints",
            JSON.stringify(complaints)
        );

        document.getElementById("formMessage").innerHTML = 
        `<div class="alert alert-success">
                Complaint submitted successfully!
                Your complaint ID is ${complaint.id}.
        </div>`;

        formThing.reset();
        imagePreview.style.display = "none";
    }

    catch (error) {
        console.error("Submission failed:", error);
        alert("Unable to save complaint. Please try again.");
    }
});