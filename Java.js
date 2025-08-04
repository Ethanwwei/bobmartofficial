let currentSlide = 0;
const slides = document.querySelector('.slides');
const originalSlides = document.querySelectorAll('.slide');
const slideCount = originalSlides.length; 

const firstSlideClone = originalSlides[0].cloneNode(true);
slides.appendChild(firstSlideClone);

// 更新CSS样式
slides.style.width = '400%'; 
document.querySelectorAll('.slide').forEach(slide => {
    slide.style.width = '25%'; // 每张占1/4
});


function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active');
    });
    
    const activeIndex = currentSlide >= slideCount ? 0 : currentSlide;
    if (indicators[activeIndex]) {
        indicators[activeIndex].classList.add('active');
    }
}

function showSlide(index) {
    const translateX = -index * 25; 
    slides.style.transform = `translateX(${translateX}%)`;
    updateIndicators(); 
}

function nextSlide() {
    currentSlide++;
    slides.style.transition = 'transform 0.5s ease';
    showSlide(currentSlide);

    if (currentSlide >= slideCount) {
        setTimeout(() => {
            slides.style.transition = 'none'; 
            currentSlide = 0; 
            showSlide(currentSlide);
     
            setTimeout(() => {
                slides.style.transition = 'transform 0.5s ease';
            }, 50);
        }, 500); 
    }
    
    console.log('当前幻灯片:', currentSlide);
}

function prevSlide() {
    if (currentSlide === 0) {
       
        slides.style.transition = 'none';
        currentSlide = slideCount; 
        showSlide(currentSlide);
        setTimeout(() => {
            slides.style.transition = 'transform 0.5s ease';
            currentSlide = slideCount - 1; 
            showSlide(currentSlide);
        }, 50);
    } else {
        currentSlide--;
        slides.style.transition = 'transform 0.5s ease';
        showSlide(currentSlide);
    }
    
    console.log('当前幻灯片:', currentSlide);
}


let slideInterval = setInterval(nextSlide, 3000);


const indicators = document.querySelectorAll('.indicator');

indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
        const targetSlide = parseInt(indicator.dataset.slide);
        currentSlide = targetSlide;
        slides.style.transition = 'transform 0.6s ease';
        showSlide(currentSlide);
        
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
        
        console.log('点击指示器:', currentSlide);
    });
    });

showSlide(currentSlide);
console.log('初始幻灯片:', currentSlide);

const bobProducts = document.querySelectorAll('.bob-product');
const bobSlides = document.querySelector('.bob-slides');
const bobBtn = document.querySelector('.buy-now-btn');
const bobPrevBtn = document.querySelector('.bob-nav.bob-prev');
const bobNextBtn = document.querySelector('.bob-nav.bob-next');
const bobSeriesText = document.getElementById('bob-series-text');
const bobPriceText = document.getElementById('bob-price-text');
const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modal-message');
const closeModal = document.querySelector('.close');


let currentBobIndex = 1; 
const totalItems = 5; 

// Update product info display
function updateBobInfo() {
    const currentProduct = bobProducts[currentBobIndex];
    if (currentProduct && bobSeriesText && bobPriceText) {
        const series = currentProduct.dataset.series;
        const price = currentProduct.dataset.price;
        
        console.log('Updating info for index', currentBobIndex, ':', series, price);
        
        bobSeriesText.textContent = series || 'Unknown Series';
        bobPriceText.textContent = price || 'Price Unknown';
        
      
        bobSeriesText.offsetHeight;
        bobPriceText.offsetHeight;
    } else {
        console.error('Unable to update info - missing elements:', {
            currentProduct: !!currentProduct,
            bobSeriesText: !!bobSeriesText,
            bobPriceText: !!bobPriceText,
            currentBobIndex
        });
    }
}

function showBobProduct(index, withTransition = true) {
    if (!bobSlides || bobProducts.length === 0) {
        console.error('❌ Missing bobSlides or no products');
        return;
    }
    
    if (index < 1 || index > 3) {
        console.error('❌ Invalid index:', index, '- Only indices 1-3 are allowed');
        return;
    }
    
    currentBobIndex = index;
    console.log('🎯 Showing product index:', currentBobIndex);
    
    bobSlides.style.width = '500%';
    bobSlides.style.display = 'flex';
    bobSlides.style.position = 'relative';
    
    const isMobile = window.innerWidth <= 768;
    bobProducts.forEach((product, i) => {
        product.style.display = 'flex';
        product.style.visibility = 'visible';
        product.style.width = '20%';
        product.style.flexShrink = '0';
        product.style.alignItems = 'center';
        product.style.justifyContent = 'center';
        
        const imgContainer = product.querySelector('.bob-image');
        const img = product.querySelector('img');
        
        if (imgContainer) {
            const size = isMobile ? '180px' : '400px';
            imgContainer.style.width = size;
            imgContainer.style.height = size;
            imgContainer.style.display = 'flex';
            imgContainer.style.alignItems = 'center';
            imgContainer.style.justifyContent = 'center';
        }
        
        if (img) {
            img.style.display = 'block';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
        }
        
        const isFiller = product.classList.contains('filler') || (i === 0 || i === 4);
        const productType = isFiller ? '[FILLER]' : '[PRODUCT]';
        console.log(`📦 ${productType} ${i}:`, product.dataset.series || 'No series', '- Image:', img?.src?.split('/').pop());
    });
    
    bobSlides.style.transition = withTransition ? 
        'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 
        'none';
    
    let offsetPercentage = 40; 
    if (window.innerWidth <= 768) {
      
        if (currentBobIndex === 1) {
            offsetPercentage = 39; 
        } else if (currentBobIndex === 2) {
            offsetPercentage = 38; 
        } else if (currentBobIndex === 3) {
            offsetPercentage = 37; 
        } else {
            offsetPercentage = 40; 
        }
    }
    const translateX = -(currentBobIndex * 20) + offsetPercentage;
    bobSlides.style.transform = `translateX(${translateX}%)`;
    
    console.log('🎬 Transform:', `translateX(${translateX}%)`, '| Active:', bobProducts[currentBobIndex]?.dataset.series);
    console.log('🎯 Showing index:', currentBobIndex, '-> translateX:', translateX + '%');
    
    bobProducts.forEach((product, i) => {
        product.classList.remove('active', 'side');
        
        if (i >= 1 && i <= 3) {
            if (i === currentBobIndex) {
                product.classList.add('active');
            } else if (Math.abs(i - currentBobIndex) === 1) {
                product.classList.add('side');
            }
        }
        
       
        if (i === 0 || i === 4) {
            product.style.opacity = '0.5';
            product.style.transform = 'scale(0.7)';
            product.style.filter = 'none';
        }
    });
    
    updateBobInfo();
    bobSlides.offsetHeight; 
}

function showPrevBob() {
    console.log('⬅️ PREVIOUS clicked - Current:', currentBobIndex);
    
    let nextIndex;
    if (currentBobIndex === 1) {
        nextIndex = 3; 
        console.log('🔄 Cycle: VOL1 → VOL3');
    } else {
        nextIndex = currentBobIndex - 1; 
        console.log('👈 Normal: index', nextIndex);
    }
    
    showBobProduct(nextIndex, true);
}

function showNextBob() {
    console.log('➡️ NEXT clicked - Current:', currentBobIndex);
    
    let nextIndex;
    if (currentBobIndex === 3) {
        nextIndex = 1; 
        console.log('🔄 Cycle: VOL3 → VOL1');
    } else {
        nextIndex = currentBobIndex + 1;
        console.log('👉 Normal: index', nextIndex);
    }
    
    showBobProduct(nextIndex, true);
}

document.addEventListener('DOMContentLoaded', function() {
    const prevBtn = document.querySelector('.bob-nav.bob-prev');
    const nextBtn = document.querySelector('.bob-nav.bob-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Previous button clicked');
            showPrevBob();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Next button clicked');
            showNextBob();
        });
    }
});

// 初始化函数
function initializeCarousel() {
    console.log('=== INFINITE CAROUSEL INITIALIZATION ===');
    
    const bobSlides = document.querySelector('.bob-slides');
    const bobProducts = document.querySelectorAll('.bob-product');
    const prevBtn = document.querySelector('.bob-nav.bob-prev');
    const nextBtn = document.querySelector('.bob-nav.bob-next');
    
    if (bobSlides) {
        bobSlides.style.width = '500%';
        bobSlides.style.display = 'flex';
        bobSlides.style.position = 'relative';
        bobSlides.style.left = '0';
    }
    
    bobProducts.forEach((product) => {
        product.style.display = 'flex';
        product.style.visibility = 'visible';
        product.style.width = '20%';
        product.style.flexShrink = '0';
        product.style.position = 'relative';
        product.style.opacity = '1';
        
        const img = product.querySelector('img');
        if (img) {
            img.style.display = 'block';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
        }
    });
    
    function handlePrevClick(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Previous button clicked');
        showPrevBob();
    }

    function handleNextClick(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Next button clicked');
        showNextBob();
    }

    if (prevBtn) {
        prevBtn.removeEventListener('click', handlePrevClick);
        prevBtn.addEventListener('click', handlePrevClick);
    }
    
    if (nextBtn) {
        nextBtn.removeEventListener('click', handleNextClick);
        nextBtn.addEventListener('click', handleNextClick);
    }

    
    if (prevBtn && nextBtn) {
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
        prevBtn.style.visibility = 'visible';
        nextBtn.style.visibility = 'visible';
        prevBtn.style.pointerEvents = 'auto';
        nextBtn.style.pointerEvents = 'auto';
    }
    
    if (window.innerWidth <= 768) {
        fixMobileCarousel();
    }
    
    showBobProduct(1, false);
}

document.addEventListener('DOMContentLoaded', initializeCarousel);
window.addEventListener('load', initializeCarousel);

setTimeout(initializeCarousel, 300);

function fixMobileCarousel() {
    console.log('=== APPLYING MOBILE FIXES ===');
    
    const arrows = document.querySelectorAll('.bob-nav');
    arrows.forEach((arrow, index) => {
        arrow.style.display = 'flex';
        arrow.style.visibility = 'visible';
        arrow.style.opacity = '1';
        arrow.style.position = 'relative';
        arrow.style.zIndex = '1000';
        arrow.style.background = '#333';
        arrow.style.borderRadius = '50%';
        arrow.style.width = '40px';
        arrow.style.height = '40px';
        arrow.style.fontSize = '1.6rem';
        arrow.style.color = '#fff';
        arrow.style.border = '2px solid #333';
        arrow.style.flexShrink = '0';
        arrow.style.alignItems = 'center';
        arrow.style.justifyContent = 'center';
        arrow.style.lineHeight = '1';
        arrow.style.padding = '0';
        arrow.style.margin = '0';
        console.log('Arrow', index, 'styled for mobile visibility');
    });
    
    const container = document.querySelector('.bob-container');
    if (container) {
        container.style.width = '100%';
        container.style.maxWidth = '300px';
        container.style.height = '250px';
        container.style.overflow = 'visible';
        container.style.position = 'relative';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'center';
        console.log('Container optimized for mobile: 300px max-width');
    }
    
    if (bobSlides) {
        bobSlides.style.width = '500%'; 
        bobSlides.style.display = 'flex';
        bobSlides.style.position = 'relative';
        bobSlides.style.left = '0';
        console.log('Slides container configured: 500% width for 5 products');
    }
    
    bobProducts.forEach((product, i) => {
        product.style.display = 'flex';
        product.style.width = '20%';
        product.style.flexShrink = '0';
        product.style.visibility = 'visible';
        product.style.alignItems = 'center';
        product.style.justifyContent = 'center';
        
        // Mobile image sizing
        const imgContainer = product.querySelector('.bob-image');
        const img = product.querySelector('img');
        
        if (imgContainer) {
            imgContainer.style.width = '180px';  
            imgContainer.style.height = '180px';
            imgContainer.style.display = 'flex';
            imgContainer.style.alignItems = 'center';
            imgContainer.style.justifyContent = 'center';
        }
        
        if (img) {
            img.style.display = 'block';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
        }
        
    
        if (i === 0 || i === 4) {
            product.style.opacity = '0.4';
            product.style.transform = 'scale(0.6)';
            product.style.filter = 'none';
        }
        
        const productType = (i === 0 || i === 4) ? '[FILLER]' : '[PRODUCT]';
        console.log(`📱 Mobile ${productType} ${i}:`, product.dataset.series || 'No series');
    });
    
    console.log('=== MOBILE FIXES COMPLETE ===');
}

window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        console.log('📱 Switched to mobile mode');
        setTimeout(() => {
            fixMobileCarousel();
           
            if (currentBobIndex >= 1 && currentBobIndex <= 3) {
                showBobProduct(currentBobIndex, false);
            } else {
                showBobProduct(1, false); 
            }
        }, 100);
    }
});

let isDragging = false;
let startX = 0;
let startY = 0;
const dragThreshold = 50; 

const bobContainer = document.querySelector('.bob-container');

if (bobContainer) {
    bobContainer.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        bobContainer.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });

    document.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        bobContainer.style.cursor = 'grab';
        
        const deltaX = e.clientX - startX;
        const deltaY = Math.abs(e.clientY - startY);
        
        if (Math.abs(deltaX) > dragThreshold && Math.abs(deltaX) > deltaY) {
            if (deltaX > 0) {
                showPrevBob(); 
            } else {
                showNextBob();
            }
        }
    });

    bobContainer.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
    }, { passive: true });

    bobContainer.addEventListener('touchend', (e) => {
        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - startX;
        const deltaY = Math.abs(touch.clientY - startY);
        
        if (Math.abs(deltaX) > dragThreshold && Math.abs(deltaX) > deltaY) {
            if (deltaX > 0) {
                showPrevBob(); 
            } else {
                showNextBob(); 
            }
        }
    }, { passive: true });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        showPrevBob();
        event.preventDefault();
    } else if (event.key === 'ArrowRight') {
        showNextBob();
        event.preventDefault();
    }
});

const bobCartBtn = document.querySelector('#bob-cart-btn');

if (bobBtn) {
    bobBtn.addEventListener('click', () => {
        modalMessage.textContent = 'Out of Stock - This item is currently unavailable!';
        modal.style.display = 'block';
    });
}

if (bobCartBtn) {
    bobCartBtn.addEventListener('click', () => {
        modalMessage.textContent = 'Buy more to increase your chances of getting rare items! 🎁✨';
        modal.style.display = 'block';
    });
}

if (closeModal) {
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});
}

window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

function initializeHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');

    console.log('Initializing hamburger menu...');
    console.log('Hamburger:', hamburger);
    console.log('Mobile menu:', mobileMenu);
    console.log('Close menu:', closeMenu);

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Hamburger clicked! Current classes:', mobileMenu.className);
            mobileMenu.classList.add('active');
            console.log('Menu opened! New classes:', mobileMenu.className);
            console.log('Menu position:', window.getComputedStyle(mobileMenu).right);
        });
        console.log('Hamburger click listener added');
    } else {
        console.log('Hamburger or mobile menu not found');
        console.log('Available elements:', {
            hamburger: !!hamburger,
            mobileMenu: !!mobileMenu
        });
    }

    if (closeMenu && mobileMenu) {
        closeMenu.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Close button clicked! Current classes:', mobileMenu.className);
            mobileMenu.classList.remove('active');
            console.log('Menu closed! New classes:', mobileMenu.className);
        });
        console.log('Close menu click listener added');
    } else {
        console.log('Close menu or mobile menu not found');
        console.log('Available elements:', {
            closeMenu: !!closeMenu,
            mobileMenu: !!mobileMenu
        });
    }
}


const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        modalMessage.textContent = `Thank you! We'll keep ${email} updated with our latest blind boxes!`;
        modal.style.display = 'block';
        
        newsletterForm.reset();
        
        console.log('Newsletter subscription:', email);
    });
}



let currentCharIndex = 1; 
const characterSlides = document.querySelector('.character-slides');
const characterItems = document.querySelectorAll('.character-item');
const charPrevBtn = document.querySelector('.char-prev');
const charNextBtn = document.querySelector('.char-next');

function showCharacter(index, withTransition = true) {
    if (!characterSlides || !characterItems.length) return;
    
    currentCharIndex = index;
    console.log('🎭 Showing character index:', currentCharIndex);
    
    characterSlides.style.transition = withTransition ? 
        'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 
        'none';
    
    const translateX = -(currentCharIndex * 20) + 40;
    characterSlides.style.transform = `translateX(${translateX}%)`;
    
    characterItems.forEach((item, i) => {
        item.classList.remove('active', 'side');
        
        if (i >= 1 && i <= 3) {
            if (i === currentCharIndex) {
                item.classList.add('active');
            } else if (Math.abs(i - currentCharIndex) === 1) {
                item.classList.add('side');
            }
        }
        
        if (i === 0 || i === 4) {
            item.style.opacity = '0.5';
            item.style.transform = 'scale(0.7)';
        }
    });
    
    characterSlides.offsetHeight; 
}


function showPrevChar() {
    console.log('⬅️ CHAR PREVIOUS clicked - Current:', currentCharIndex);
    
    let nextIndex;
    if (currentCharIndex === 1) {
        nextIndex = 3;
    } else if (currentCharIndex === 2) {
        nextIndex = 1; 
    } else if (currentCharIndex === 3) {
        nextIndex = 2; 
    }
    
    showCharacter(nextIndex);
}

function showNextChar() {
    console.log('➡️ CHAR NEXT clicked - Current:', currentCharIndex);
    
    let nextIndex;
    if (currentCharIndex === 1) {
        nextIndex = 2; 
    } else if (currentCharIndex === 2) {
        nextIndex = 3; 
    } else if (currentCharIndex === 3) {
        nextIndex = 1; 
    }
    
    showCharacter(nextIndex);
}

if (charPrevBtn) {
    charPrevBtn.addEventListener('click', showPrevChar);
}

if (charNextBtn) {
    charNextBtn.addEventListener('click', showNextChar);
}

window.addEventListener('load', function() {
    setTimeout(function() {
        document.querySelector('.loading-screen').classList.add('fade-out');
    }, 2000); 
});

document.addEventListener('DOMContentLoaded', function() {
    initializeHamburgerMenu();
    
    if (characterSlides) {
        showCharacter(1, false); 
    }
});

let charIsDragging = false;
let charStartX = 0;
let charCurrentTranslate = 0;
let charPrevTranslate = 0;

if (characterSlides) {
    characterSlides.addEventListener('mousedown', charDragStart);
    characterSlides.addEventListener('mousemove', charDragMove);
    characterSlides.addEventListener('mouseup', charDragEnd);
    characterSlides.addEventListener('mouseleave', charDragEnd);
    
    characterSlides.addEventListener('touchstart', charDragStart);
    characterSlides.addEventListener('touchmove', charDragMove);
    characterSlides.addEventListener('touchend', charDragEnd);
    
    characterSlides.addEventListener('contextmenu', e => e.preventDefault());
}

function charDragStart(e) {
    charIsDragging = true;
    charStartX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
    characterSlides.style.transition = 'none';
}

function charDragMove(e) {
    if (!charIsDragging) return;
    
    e.preventDefault();
    const currentX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
    const diffX = currentX - charStartX;
    
    charCurrentTranslate = charPrevTranslate + diffX * 0.5;
    characterSlides.style.transform = `translateX(${charCurrentTranslate}px)`;
}

function charDragEnd() {
    if (!charIsDragging) return;
    
    charIsDragging = false;
    const threshold = 50;
    
    if (charCurrentTranslate - charPrevTranslate > threshold) {
        showPrevChar(); 
    } else if (charCurrentTranslate - charPrevTranslate < -threshold) {
        showNextChar(); 
    } else {
        showCharacter(currentCharIndex); 
    }
    
    charPrevTranslate = 0;
    charCurrentTranslate = 0;
}