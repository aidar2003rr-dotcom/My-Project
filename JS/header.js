const stars = document.querySelectorAll('.star');

    stars.forEach((star) => {
        star.addEventListener('click', () => {
        const clickIndex = parseInt(star.getAttribute('data-index'));

        stars.forEach((s) => {
            const starIndex = parseInt(s.getAttribute('data-index'));

            s.classList.remove('flashing');
            if (starIndex <= clickIndex){
                s.classList.add('active')
                void s.offsetWidth;
                s.classList.add('flashing')
            }else{
                s.classList.remove('active')
            }
        });
        });
    });