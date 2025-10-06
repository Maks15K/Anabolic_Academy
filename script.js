class Accordion {
    constructor(selector) {
        this.items = document.querySelectorAll(selector);
        this.items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            header.addEventListener('click', () => this.toggle(item));
        });
    }

    toggle(item) {
        const content = item.querySelector('.accordion-content');
        const isVisible = content.style.display === 'block';
        content.style.display = isVisible ? 'none' : 'block';
    }
}

// Initialize accordion
document.addEventListener('DOMContentLoaded', () => {
    new Accordion('.accordion-item');
});
