/**
 * Vogue Aura - Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Quick View Cart ---
    const cartBtn = document.getElementById('cartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartBadge = document.querySelector('.cart-badge');
    let cartCount = 0;

    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // --- Add to Cart Logic ---
    const quickAddBtns = document.querySelectorAll('.quick-add');
    
    quickAddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Simple animation
            const originalText = btn.innerText;
            btn.innerText = 'Added!';
            btn.style.backgroundColor = 'var(--color-text)';
            btn.style.color = 'var(--color-surface)';
            
            // Update badge
            cartCount++;
            cartBadge.innerText = cartCount;
            
            // Revert button
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                btn.style.color = 'var(--color-text)';
            }, 1500);
            
            // Optional: Auto open cart
            // openCart(); 
        });
    });

    // --- Interactive Style Quiz ---
    const startQuizBtn = document.getElementById('startQuizBtn');
    const quizUI = document.getElementById('quizUI');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptionsContainer = quizUI.querySelector('div');
    
    let quizStep = 0;
    
    const quizData = [
        {
            question: "Question 1: What is your go-to weekend outfit?",
            options: ["Tailored & Sharp", "Relaxed Minimalism", "Bold & Avant-Garde"]
        },
        {
            question: "Question 2: Select your preferred color palette:",
            options: ["Neutrals & Earth Tones", "Monochrome (Black/White)", "Deep Jewel Tones"]
        },
        {
            question: "Question 3: How do you accessorize?",
            options: ["Delicate Gold Jewelry", "Statement Pieces", "No Accessories"]
        }
    ];

    startQuizBtn.addEventListener('click', () => {
        startQuizBtn.style.display = 'none';
        quizUI.style.display = 'block';
        renderQuizStep();
    });

    // Attach function to window so inline onclick works
    window.nextQuizStep = function() {
        quizStep++;
        if (quizStep < quizData.length) {
            // Fade out/in effect
            quizUI.style.opacity = '0';
            setTimeout(() => {
                renderQuizStep();
                quizUI.style.opacity = '1';
            }, 300);
        } else {
            // Finish quiz
            quizUI.style.opacity = '0';
            setTimeout(() => {
                showQuizResult();
                quizUI.style.opacity = '1';
            }, 300);
        }
    };

    function renderQuizStep() {
        const currentData = quizData[quizStep];
        quizQuestion.innerText = currentData.question;
        quizOptionsContainer.innerHTML = '';
        
        currentData.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.style.fontSize = '0.8rem';
            btn.innerText = opt;
            btn.onclick = nextQuizStep;
            quizOptionsContainer.appendChild(btn);
        });
    }

    function showQuizResult() {
        quizQuestion.innerText = "Curating Your Signature Look...";
        quizOptionsContainer.innerHTML = '<p style="margin-top:20px; font-style:italic;">Analyzing your aesthetic preferences...</p>';
        
        setTimeout(() => {
            quizQuestion.innerText = "Your Signature Look: The Modern Classic";
            quizOptionsContainer.innerHTML = `
                <p style="margin-top:10px; margin-bottom: 20px; color: #ddd;">Based on your answers, we recommend a capsule wardrobe focused on structured tailoring, luxurious neutral fabrics, and delicate gold accents.</p>
                <button class="btn-primary" style="background:var(--color-surface); color:var(--color-text);">Shop Your Curated Lookbook</button>
            `;
        }, 1500);
    }
});
