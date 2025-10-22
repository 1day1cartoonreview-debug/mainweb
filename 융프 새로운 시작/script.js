// --- 로딩 및 인트로 애니메이션 ---
window.addEventListener('load', function() {
    const loader = document.getElementById('loader-wrapper');
    const content = document.getElementById('content');
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 500);
        }
        if (content) {
            content.style.visibility = 'visible';
            content.style.opacity = '1';
        }
    }, 2500);

    setTimeout(() => {
        document.body.style.overflow = 'auto';
        const statsSection = document.querySelector('#stats-section');
        if (statsSection) {
            statsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 8700); 
});

// --- 페이지 로드 후 실행될 스크립트 ---
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 능력치 그래프 애니메이션 ---
    const statsSection = document.querySelector('#stats-section');
    const bars = document.querySelectorAll('.bar');
    if (statsSection) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    bars.forEach(bar => {
                        const skillValue = bar.getAttribute('data-skill');
                        bar.style.height = skillValue + '%';
                    });
                    observer.unobserve(statsSection);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // --- 하이라이트 프로젝트 썸네일 애니메이션 ---
    const plays = document.querySelectorAll('.play');
    if (plays.length > 0) {
        const playbookObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    playbookObserver.unobserve(entry.target); 
                }
            });
        }, { threshold: 0.2 });
        plays.forEach(play => { playbookObserver.observe(play); });
    }

    // --- 프로젝트 상세 정보 모달 로직 ---
    const viewButtons = document.querySelectorAll('.view-button');
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.querySelector('.modal-close');

    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalCategory = document.getElementById('modal-category');
    const modalDescription = document.getElementById('modal-description');
    const modalRole = document.getElementById('modal-role');
    const modalTools = document.getElementById('modal-tools');

    viewButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();

            const img = this.dataset.img;
            const title = this.dataset.title;
            const category = this.dataset.category;
            const description = this.dataset.description;
            const role = this.dataset.role;
            const tools = this.dataset.tools;

            modalImg.src = img;
            modalTitle.textContent = title;
            modalCategory.textContent = category;
            modalDescription.innerHTML = description;
            modalRole.textContent = role;
            modalTools.textContent = tools;
            
            modalOverlay.classList.add('is-visible');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modalOverlay.classList.remove('is-visible');
        document.body.style.overflow = 'auto';
    }

    modalCloseBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', function(event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modalOverlay.classList.contains('is-visible')) {
            closeModal();
        }
    });
});