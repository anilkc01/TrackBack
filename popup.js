// Tab Switching Logic
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.tab-btn.active').classList.remove('active');
        button.classList.add('active');
        const category = button.getAttribute('data-type');
        console.log("Switching to:", category);
        // We will call the render function here in the next step
    });
});

// Show the main content when the logo is clicked
document.getElementById('logo-button').addEventListener('click', () => {
    document.getElementById('status-text').innerText = "Scanning...";
    // Simulate a scan for now
    setTimeout(() => {
        document.getElementById('status-text').style.display = "none";
        document.getElementById('main-content').style.display = "block";
    }, 1000);
});