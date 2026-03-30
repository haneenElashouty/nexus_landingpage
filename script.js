// --- 1. SMOOTH SCROLLING ---
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            window.scrollTo({
                top: targetSection.offsetTop - headerHeight,
                behavior: 'smooth'
            });
        }
    });
});

// --- 2. REACTION LOGIC (Like/Dislike Toggle) ---
// This object remembers what the user chose for each card
let userSelections = {
    1: null, // Card 1: null, 'like', or 'dislike'
    2: null,
    3: null
};

function handleReaction(id, type) {
    const likeEl = document.getElementById(`like-${id}`);
    const dislikeEl = document.getElementById(`dislike-${id}`);
    
    let likes = parseInt(likeEl.innerText);
    let dislikes = parseInt(dislikeEl.innerText);

    // Case A: Clicking the SAME button again (Undo)
    if (userSelections[id] === type) {
        if (type === 'like') likeEl.innerText = likes - 1;
        else dislikeEl.innerText = dislikes - 1;
        userSelections[id] = null;
    } 
    // Case B: Switching or First Click
    else {
        // Remove previous point if they are switching
        if (userSelections[id] === 'like') {
            likeEl.innerText = likes - 1;
        } else if (userSelections[id] === 'dislike') {
            dislikeEl.innerText = dislikes - 1;
        }

        // Add the new point
        if (type === 'like') {
            likeEl.innerText = parseInt(likeEl.innerText) + 1;
        } else {
            dislikeEl.innerText = parseInt(dislikeEl.innerText) + 1;
        }
        
        // Update the memory
        userSelections[id] = type;
    }

    updateUIStyles(id);
}

function updateUIStyles(id) {
    const cardReactions = document.querySelectorAll(`[onclick*="handleReaction(${id}"]`);
    
    cardReactions.forEach(btn => {
        // Reset colors
        btn.style.color = "var(--text-muted)";
        btn.style.fontWeight = "400";

        // Apply active colors
        if (userSelections[id] === 'like' && btn.getAttribute('onclick').includes('like')) {
            btn.style.color = "var(--primary-purple)";
            btn.style.fontWeight = "700";
        }
        if (userSelections[id] === 'dislike' && btn.getAttribute('onclick').includes('dislike')) {
            btn.style.color = "#e74c3c"; // Red for dislike
            btn.style.fontWeight = "700";
        }
    });
}