// --- 1. REVEAL ANIMATIONS ---
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('reveal-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// --- 2. FOOTER YEAR ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- 3. PRINT NOW TOGGLE ---
function showForm(formId, btn) {
    const form = document.getElementById(formId);
    if (form) {
        form.style.display = 'block';
        btn.style.display = 'none';
    }
}

// --- 4. SMART PRICE DETECTOR ---
function initPriceDetector() {
    const bwRate = 5;
    const colorRate = 10;
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        const messageArea = form.querySelector('textarea[name="message"]');
        const printTypeInput = form.querySelector('input[name="Print_Type"]');
        
        if (messageArea && printTypeInput) {
            // Create the price display
            const priceLabel = document.createElement('div');
            priceLabel.style.cssText = "margin-top:12px; font-weight:bold; color:#22d3ee; padding:8px; background:rgba(255,255,255,0.05); border-radius:5px;";
            priceLabel.textContent = 'Estimated Total: ₹0';
            messageArea.parentNode.insertBefore(priceLabel, messageArea.nextSibling);

            // Calculate as user types
            messageArea.addEventListener('input', (e) => {
                const numbers = e.target.value.match(/\d+/);
                const qty = numbers ? parseInt(numbers[0]) : 0;
                const rate = (printTypeInput.value === 'Color Print') ? colorRate : bwRate;
                
                if (qty > 0) {
                    priceLabel.textContent = `Estimated Total: ₹${qty * rate} (for ${qty} pages)`;
                } else {
                    priceLabel.textContent = 'Estimated Total: ₹0';
                }
            });
        }
    });
}

// Start everything
document.addEventListener('DOMContentLoaded', () => {
    initPriceDetector();
});