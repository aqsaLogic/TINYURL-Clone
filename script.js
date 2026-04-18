// Form Elements
const shortenForm = document.getElementById('shortenForm');
const longUrlInput = document.getElementById('longUrl');
const resultDiv = document.getElementById('result');
const shortUrlInput = document.getElementById('shortUrl');
const copyBtn = document.getElementById('copyBtn');

// Shorten URL
shortenForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!longUrlInput.value.trim()) {
        alert('Please enter a URL');
        return;
    }
    
    // koi random short code generate krde ga
    const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < 7; i++) {
        code += characters[Math.floor(Math.random() * characters.length)];
    }
    
    shortUrlInput.value = 'https://tinyurl.com/' + code;
    resultDiv.classList.remove('hidden');
});

// link ko cpoy krne ki functionality
copyBtn.addEventListener('click', function() {
    shortUrlInput.select();
    navigator.clipboard.writeText(shortUrlInput.value);
    copyBtn.textContent = 'Copied!';
    
    setTimeout(function() {
        copyBtn.textContent = 'Copy';
    }, 2000);
});

// FAQ Accordin
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(function(item) {
    item.querySelector('.faq-question').addEventListener('click', function() {
        item.classList.toggle('active');
    });
})