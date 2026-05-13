// script.js
const name = document.querySelector('.name');

function animateName() {
    const animation = setInterval(() => {
        if (name.classList.contains('animate')) return;

        name.classList.add('animate');
        setTimeout(() => {
            name.classList.remove('animate');
            name.style.transform = '';
        }, 3000);
    }, 100);

    function resetAnimation() {
        clearInterval(animation);
        name.classList.remove('animate');
        name.style.transform = '';
    }

    // Reset animation when the user leaves the page
    window.addEventListener('beforeunload', resetAnimation);
}

animateName();