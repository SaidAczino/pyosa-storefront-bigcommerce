let tabIsActive = document.querySelectorAll('.tab-content');
document.querySelectorAll('.tab .tab-title').forEach(tabLink => {
    tabLink.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href').replace('#', '');
        
        // Cambiar tab
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('is-active');
        });
        
        const targetTab = document.getElementById(targetId);
        if (targetTab) {
            targetTab.classList.add('is-active');
        }
        
        // En lugar de hacer scroll al elemento, puedes:
        // 1. Hacer scroll suave al principio de las tabs (opcional)
        // document.querySelector('.tabs').scrollIntoView({ behavior: 'smooth' });
        
        // 2. O mantener la posición actual (no hacer scroll)
        return false;
    });
});
