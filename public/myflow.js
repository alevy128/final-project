async function loadMyFlow() {
    try {
        const res = await fetch('/api/myflow');
        const data = await res.json();

        if (!data || data.length === 0) {
            document.getElementById('emptyText').innerHTML = 'No poses saved yet! Go to the home page to add some!';
            document.getElementById('swiperBox').style.display = 'none';
            return;
        }

        const wrapper = document.getElementById('flowWrapper');
        data.forEach(pose => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<h3>${pose.pose_name}</h3><img src="${pose.pose_url}"><p>${pose.pose_description}</p>`;
            wrapper.appendChild(slide);
        });

        new Swiper('.swiper', {
            loop: true,
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            }
        });
    } catch {}
}
loadMyFlow();
