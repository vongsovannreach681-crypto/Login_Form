const toggleBtn = document.getElementById("themeToggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
         icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});
const btnout = document.getElementById("btnout");
btnout.addEventListener("click",() =>{
    window.location.href="./index.html"
    alert("Sign out successful")
})
