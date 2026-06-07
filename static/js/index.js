window.HELP_IMPROVE_VIDEOJS = false;

// More Works Dropdown Functionality
function toggleMoreWorks() {
    const dropdown = document.getElementById('moreWorksDropdown');
    const button = document.querySelector('.more-works-btn');
    
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
        button.classList.remove('active');
    } else {
        dropdown.classList.add('show');
        button.classList.add('active');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const container = document.querySelector('.more-works-container');
    const dropdown = document.getElementById('moreWorksDropdown');
    const button = document.querySelector('.more-works-btn');
    
    if (container && !container.contains(event.target)) {
        dropdown.classList.remove('show');
        button.classList.remove('active');
    }
});

// Close dropdown on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const dropdown = document.getElementById('moreWorksDropdown');
        const button = document.querySelector('.more-works-btn');
        dropdown.classList.remove('show');
        button.classList.remove('active');
    }
});

// Copy BibTeX to clipboard
function copyBibTeX() {
    const bibtexElement = document.getElementById('bibtex-code');
    const button = document.querySelector('.copy-bibtex-btn');
    const copyText = button.querySelector('.copy-text');
    
    if (bibtexElement) {
        navigator.clipboard.writeText(bibtexElement.textContent).then(function() {
            // Success feedback
            button.classList.add('copied');
            copyText.textContent = 'Cop';
            
            setTimeout(function() {
                button.classList.remove('copied');
                copyText.textContent = 'Copy';
            }, 2000);
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = bibtexElement.textContent;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            button.classList.add('copied');
            copyText.textContent = 'Cop';
            setTimeout(function() {
                button.classList.remove('copied');
                copyText.textContent = 'Copy';
            }, 2000);
        });
    }
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (window.pageYOffset > 300) {
        scrollButton.classList.add('visible');
    } else {
        scrollButton.classList.remove('visible');
    }
});

// Video carousel autoplay when in view
function setupVideoCarouselAutoplay() {
    const carouselVideos = document.querySelectorAll('.results-carousel video');

    if (carouselVideos.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                // Video is in view, play it
                video.play().catch(e => {
                    // Autoplay failed, probably due to browser policy
                    console.log('Autoplay prevented:', e);
                });
            } else {
                // Video is out of view, pause it
                video.pause();
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the video is visible
    });

    carouselVideos.forEach(video => {
        observer.observe(video);
    });
}

// ===== YouTube/Vimeo embeds for MITE-Net detection videos =====
// Central map of model comparison videos. Fill in the IDs below.
//   - YouTube: just the 11-char video ID, e.g. "dQw4w9WgXcQ"
//   - Vimeo:   prefix with "vimeo:", e.g. "vimeo:123456789"
// Leave a value empty ("") to show a "coming soon" placeholder.
var MEDIA_IDS = {
    mite_sea:      "_HlQxvNQZ3U",  // SeaDroneSee-Tiny + MITE-Net
    yolo11n_sea:   "Kn4YNmoC7l0",  // SeaDroneSee-Tiny + YOLOv11n
    yolo8p2_sea:   "4slZ1YhW4Bk",  // SeaDroneSee-Tiny + YOLOv8n-p2
    mite_uavid:    "5vO61keVhtY",  // UAVID-Tiny + MITE-Net
    yolo11n_uavid: "Fm18Qkb-bJA",  // UAVID-Tiny + YOLOv11n
    yolo8p2_uavid: "v805H2AbpEQ"   // UAVID-Tiny + YOLOv8n-p2
};

function mediaEmbedUrl(val) {
    if (val.indexOf('vimeo:') === 0) {
        var vid = val.slice(6);
        return 'https://player.vimeo.com/video/' + vid + '?title=0&byline=0&portrait=0';
    }
    return 'https://www.youtube.com/embed/' + val + '?rel=0&modestbranding=1&playsinline=1';
}

function buildVideoEmbeds() {
    document.querySelectorAll('.video-embed[data-yt]').forEach(function (box) {
        var id = MEDIA_IDS[box.dataset.yt] || '';
        if (id) {
            var ifr = document.createElement('iframe');
            ifr.src = mediaEmbedUrl(id);
            ifr.title = 'Model detection result';
            ifr.loading = 'lazy';
            ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            ifr.allowFullscreen = true;
            ifr.style.position = 'absolute';
            ifr.style.inset = '0';
            ifr.style.width = '100%';
            ifr.style.height = '100%';
            ifr.style.border = '0';
            box.style.position = 'relative';
            box.style.width = '100%';
            box.style.aspectRatio = '16 / 9';
            box.appendChild(ifr);
        } else {
            var ph = document.createElement('div');
            ph.className = 'video-embed__ph';
            ph.style.position = 'absolute';
            ph.style.inset = '0';
            ph.style.display = 'flex';
            ph.style.flexDirection = 'column';
            ph.style.alignItems = 'center';
            ph.style.justifyContent = 'center';
            ph.style.gap = '0.5rem';
            ph.style.color = '#94a3b8';
            ph.style.fontWeight = '600';
            ph.style.fontSize = '0.95rem';
            ph.style.background = '#0b1220';
            ph.innerHTML = '<i class="fab fa-youtube"></i><span>Video coming soon</span>';
            box.style.position = 'relative';
            box.style.width = '100%';
            box.style.aspectRatio = '16 / 9';
            box.style.background = '#0b1220';
            box.appendChild(ph);
        }
    });
}

$(document).ready(function() {
    // Check for click events on the navbar burger icon

    // 1. 给【其他需要自动播放的轮播图】的配置
    var autoOptions = {
      slidesToScroll: 1,
      slidesToShow: 1,
      loop: true,
      infinite: true,
      autoplay: true,       // 保持自动播放
      autoplaySpeed: 5000,
    }

    // 2. 给【科研结果轮播图】的专属手动配置
    var manualOptions = {
      slidesToScroll: 1,
      slidesToShow: 1,
      loop: true,
      infinite: true,
      autoplay: false,      // ✨ 明确关闭自动播放
      navigation: true,     // ✨ 开启左右箭头
      pagination: true      // ✨ 开启底部圆点
    }

    // 3. 施展魔法：分开初始化！
    // Mark carousels with more than one item so we can safely initialize them
    // (bulma-carousel crashes on single-item carousels with loop/infinite enabled)
    document.querySelectorAll('.carousel').forEach(function (c) {
        if (c.querySelectorAll('.item').length > 1) c.classList.add('is-multi');
    });

    // Wrap carousel initialization in try-catch to ensure buildVideoEmbeds() always runs
    try {
        // Initialize auto-play carousels (all except #introduction-carousel and #detection-videos-carousel)
        var autoCarousels = bulmaCarousel.attach('.carousel.is-multi:not(#introduction-carousel):not(#detection-videos-carousel)', autoOptions);

        // Initialize manual-play carousels (introduction and detection videos)
        var manualCarousel1 = bulmaCarousel.attach('#introduction-carousel.is-multi', manualOptions);
        var manualCarousel2 = bulmaCarousel.attach('#detection-videos-carousel.is-multi', manualOptions);
        bulmaSlider.attach();
    } catch (e) {
        console.warn('Carousel initialization error:', e.message);
    }

    // Build YouTube/Vimeo embeds from the MEDIA_IDS map (always run, regardless of carousel status)
    buildVideoEmbeds();

    // Setup video autoplay for carousel
    setupVideoCarouselAutoplay();

})
