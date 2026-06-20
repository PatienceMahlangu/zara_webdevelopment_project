
function toggleFields() {
    let enquiryType = document.getElementById("enquiryType").value;
    let npoFields = document.getElementById("npoFields");

    if (enquiryType === "volunteer" || enquiryType === "sponsor") {
        npoFields.style.display = "block";
    } else {
        npoFields.style.display = "none";
    }
}


document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (event) {

            let name = document.querySelector('input[type="text"]').value.trim();
            let email = document.querySelector('input[type="email"]').value.trim();

            if (name.length < 3) {
                alert("Please enter a valid full name.");
                event.preventDefault();
                return;
            }

            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                event.preventDefault();
                return;
            }

            alert("Enquiry submitted successfully!");
        });
    }

    const images = document.querySelectorAll(".product img");

    if (images.length > 0) {

        const lightbox = document.createElement("div");
        lightbox.id = "lightbox";
        lightbox.style.display = "none";
        lightbox.style.position = "fixed";
        lightbox.style.top = "0";
        lightbox.style.left = "0";
        lightbox.style.width = "100%";
        lightbox.style.height = "100%";
        lightbox.style.backgroundColor = "rgba(0,0,0,0.9)";
        lightbox.style.justifyContent = "center";
        lightbox.style.alignItems = "center";
        lightbox.style.zIndex = "1000";

        const img = document.createElement("img");
        img.style.maxWidth = "80%";
        img.style.maxHeight = "80%";

        lightbox.appendChild(img);
        document.body.appendChild(lightbox);

        images.forEach(image => {
            image.addEventListener("click", () => {
                lightbox.style.display = "flex";
                img.src = image.src;
            });
        });

        lightbox.addEventListener("click", () => {
            lightbox.style.display = "none";
        });
    }

    
    const containers = document.querySelectorAll(".container");

    containers.forEach(container => {
        container.style.opacity = "0";
        container.style.transform = "translateY(20px)";
        container.style.transition = "all 1s ease";

        setTimeout(() => {
            container.style.opacity = "1";
            container.style.transform = "translateY(0)";
        }, 300);
    });

});