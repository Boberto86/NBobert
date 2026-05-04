document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('typing-text');
    const name = "Készítette: Nagy Róbert";[cite: 2]
    let i = 0;

    function type() {
        if (i < name.length) {
            textElement.innerHTML += name.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 500);
});