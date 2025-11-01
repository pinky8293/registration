const form = document.getElementById('regForm');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const fullname = form.fullname.value;
    const username = form.username.value;
    const password = form.password.value;
    const confirmPassword = form.confirmpassword.value;

   
    if (password !== confirmPassword) {
        alert("Passwords do not match! ❌");
        return;
    }

   
    alert(`Registration successful! ✅\nWelcome, ${fullname} (${username})`);

   
    form.reset();
});
