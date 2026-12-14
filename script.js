// Show/Hide password per Login dhe Register
document.querySelectorAll('#togglePassword').forEach(checkbox => {
  checkbox.addEventListener('change', event => {
    const form = event.target.closest('form');
    if (!form) return;
    const passwordInputs = form.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.type = event.target.checked ? 'text' : 'password';
    });
    });
});
function requestTestDrive(carName) {
    alert(`Kerkesa per test-drive per ${carName} u regjistrua!`);
}
