// Scroll animation control
const firstSection = document.getElementById('section1');
const secondSection = document.getElementById('section2');

const initialMargin = 20; // initial top space

window.addEventListener('scroll', () => {
  const firstRect = firstSection.getBoundingClientRect();
  const secondRect = secondSection.getBoundingClientRect();

  // ⭐ 1. Normal scroll until section1 touches the top
  if (firstRect.top > 0) {
    firstSection.style.position = 'relative';
    firstSection.style.top = initialMargin + 'px';   // margin before sticking
      firstSection.style.marginBottom = '-30px';                // NO GAP below
    secondSection.style.marginTop = '-30px'; 
  } else {
    // ⭐ 2. Become sticky when hitting the top
    firstSection.style.position = 'sticky';
    firstSection.style.top = '0px';                  // no margin when sticky
     firstSection.style.marginBottom = '-20px';                // NO GAP below
    secondSection.style.marginTop = '-90px';  
  }

  // ⭐ 3. Fade section1 as section2 overlaps
  const distance = secondRect.top - parseFloat(firstSection.style.top);
  const fadeHeight = firstSection.offsetHeight;
  let fadeRatio = 0;

  if (distance < fadeHeight && distance > 0) {
    fadeRatio = 1 - distance / fadeHeight;
  } else if (distance <= 0) {
    fadeRatio = 1;
  }

  firstSection.style.opacity = `${1 - fadeRatio}`;

  // ⭐ 4. Make section2 fade-in as it slides above section1
  if (fadeRatio > 0) {
    secondSection.classList.add('fade-in');
    secondSection.style.zIndex = "3";
  } else {
    secondSection.classList.remove('fade-in');
    secondSection.style.zIndex = "1";
  }
});



// Animate gallery images on scroll
const galleryItems = document.querySelectorAll('.gallery-item');

function animateGallery() {
  const windowBottom = window.innerHeight + window.scrollY;

  galleryItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top + window.scrollY;
    if (windowBottom > itemTop + 100) { // 100px before item comes into view
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateGallery);
window.addEventListener('load', animateGallery); // animate on page load if visible
