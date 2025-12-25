
document.addEventListener('DOMContentLoaded', function() {
   
    document.documentElement.style.scrollBehavior = 'smooth';
    
   
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

   
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.navbar') && navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });

    
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        if (navLinks) {
            navLinks.querySelectorAll('a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        }
    });

  
    const cartButtons = document.querySelectorAll('.cart');
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const product = this.closest('.pro');
            const productName = product.querySelector('h5').textContent;
            const productPrice = product.querySelector('h4').textContent;
            
            alert(`🎉 ${productName} added to cart!\nPrice: ${productPrice}`);
            
          
            this.style.backgroundColor = '#4CAF50';
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-check';
            }
            
            setTimeout(() => {
                this.style.backgroundColor = '#000';
                if (icon) {
                    icon.className = 'fas fa-shopping-cart';
                }
            }, 1000);
        });
    });

   
    const searchBox = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');

    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    if (searchBox) {
        searchBox.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') performSearch();
        });
    }

    function performSearch() {
        const searchTerm = searchBox.value.trim().toLowerCase();
        if (searchTerm) {
        
            const products = document.querySelectorAll('.pro');
            let foundCount = 0;
            
            products.forEach(product => {
                const productName = product.querySelector('h5').textContent.toLowerCase();
                if (productName.includes(searchTerm)) {
                    product.style.boxShadow = '0 0 0 3px #e63946';
                    foundCount++;
                } else {
                    product.style.boxShadow = '';
                }
            });
            
            if (foundCount > 0) {
                
                const shopSection = document.querySelector('#shop');
                if (shopSection) {
                    shopSection.scrollIntoView({ behavior: 'smooth' });
                }
                alert(`Found ${foundCount} product(s) matching "${searchTerm}"`);
            } else {
                alert(`No products found for "${searchTerm}"`);
            }
            
            searchBox.value = '';
        }
    }


    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
               
                const submitBtn = contactForm.querySelector('.submit-btn');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert(`Thank you, ${name}! Your message has been sent successfully.\nWe'll contact you at ${email} soon.`);
                        contactForm.reset();
                        submitBtn.innerHTML = 'Submit Message <i class="fas fa-paper-plane"></i>';
                        submitBtn.disabled = false;
                    }, 1500);
                }
            }
        });
    }

  
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const email = prompt('Enter your email:');
            if (email) {
                alert(`Login link sent to ${email}\n(Simulation - in real app would send email)`);
            }
        });
    }
});