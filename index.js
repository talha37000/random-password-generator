const btnEl = document.querySelector(".btn");
const inpEl = document.getElementById("input");
const copypass1 = document.querySelector(".fa-copy");
const alertEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
    createPassword();
})
copypass1.addEventListener("click", () => {
    copypassword();
    if (inpEl.value) {
        alertEl.classList.remove("active");
        setTimeout(() => {
            alertEl.classList.add("active");
        }, 2000);
    }
});
function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passLength = 14;
    let txt = "";
    for (let index = 0; index < passLength; index++) {
        const random = Math.floor(Math.random() * chars.length);
        txt += chars[random];

    }
    inpEl.value = txt;
    alertEl.innerText = txt + " copied! ";
}
function copypassword() {
    inpEl.select();
    inpEl.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inpEl.value);
}