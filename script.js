function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // Calculer les angles
    const secondAngle = (seconds / 60) * 360;
    const minuteAngle = ((minutes + seconds / 60) / 60) * 360;
    const hourAngle = ((hours + minutes / 60 + seconds / 3600) / 12) * 360;
    
    // Appliquer les rotations
    document.getElementById('secondHand').style.transform = `rotate(${secondAngle + 180}deg)`;
    document.getElementById('minuteHand').style.transform = `rotate(${minuteAngle + 180}deg)`;
    document.getElementById('hourHand').style.transform = `rotate(${hourAngle + 180}deg)`;
    
    // Affichage numérique
    const timeString = now.toLocaleTimeString('fr-FR');
    document.getElementById('digitalTime').textContent = timeString;
    
    // Date
    const dateString = now.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('date').textContent = dateString;
}

// Mettre à jour toutes les secondes
setInterval(updateClock, 1000);
updateClock();

function toggleTheme() {
    document.body.classList.toggle('dark');
    const btn = document.querySelector('.theme-btn');
    if (document.body.classList.contains('dark')) {
        btn.innerHTML = '<i class="fas fa-sun"></i> Mode Clair';
    } else {
        btn.innerHTML = '<i class="fas fa-moon"></i> Mode Sombre';
    }
}

