function showMail() {
    const mail = document.getElementById('mail')
    
    mail.textContent = 'anpro' + '@' + 'gmail.com';

    mail.classList.add('show');
}

document.getElementById("year").textContent = new Date().getFullYear();