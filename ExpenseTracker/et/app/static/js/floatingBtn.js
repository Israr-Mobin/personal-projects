
function floatingBtn() {
    const btn = document.querySelector(".floating-btn");

    btn.addEventListener('click', function() {
        window.location.href = '/add';
        console.log("Button clicked, navigating to /add");
    })
}


document.addEventListener('DOMContentLoaded', floatingBtn);