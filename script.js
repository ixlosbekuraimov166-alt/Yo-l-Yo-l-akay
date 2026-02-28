function goRegister(role){
    localStorage.setItem("role", role);
    window.location.href = "register.html";
}

function saveProfile(){
    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const gmail = document.getElementById("gmail").value.trim();
    const nickname = document.getElementById("nickname").value.trim();

    if(!name || !surname || !gmail || !nickname){
        alert("Hamma maydonni to'ldiring");
        return;
    }

    localStorage.setItem("profile", JSON.stringify({
        name, surname, gmail, nickname
    }));

    const role = localStorage.getItem("role");
    window.location.href = role === "customer" ? "customer.html" : "driver.html";
}

function findLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            document.getElementById("location").innerText = `📍 ${latitude}, ${longitude}`;
        });
    } else {
        alert("Geolocation ishlamaydi");
    }
}

function callTaxi(){
    window.location.href = "tel:+998901234567";
}

function goSettings(){
    window.location.href = "settings.html";
}

function logout(){
    localStorage.removeItem("profile");
    window.location.href = "index.html";
}