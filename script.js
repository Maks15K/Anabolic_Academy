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

document.addEventListener('DOMContentLoaded', () => {
    new Accordion('.accordion-item');

    class Product {
        constructor({ name, image, description }) {
            this.name = name;
            this.image = image;
            this.description = description;
        }
        render() {
            return `
                <div class="product-card">
                    <img src="${this.image}" alt="${this.name}" />
                    <h3>${this.name}</h3>
                    <p>${this.description}</p>
                    <a href="#" class="cta-btn buy-btn" data-name="${this.name}">Buy Now</a>
                </div>
            `;
        }
    }

    class Catalog {
        constructor(products) {
            this.products = products;
        }
        render(containerId) {
            const container = document.getElementById(containerId);
            container.innerHTML = this.products.map(product => product.render()).join('');
        }
    }

    const products = [
        new Product({
            name: 'Trenbolone',
            image: 'images/trenbalon.png',
            description: 'Powerful steroid known for rapid muscle growth and strength.'
        }),
        new Product({
            name: 'Dianabol',
            image: 'images/dianabol.jpg',
            description: 'Popular for bulking cycles with strong strength gains.'
        }),
        new Product({
            name: 'Winstrol',
            image: 'images/winstrol.jpg',
            description: 'Great for cutting cycles and improving muscle definition.'
        }),
        new Product({
            name: 'Testosterone',
            image: 'images/testo.jpg',
            description: 'A cornerstone in building strength and mass, often regarded as the foundation for many athletes cycles'
        }),
        new Product({
            name: 'Oxymetholone',
            image: 'images/metan.jpg',
            description: 'A potent compound, known for significant weight gain, but its crucial to be aware of potential side effects and health risks.'
        }),
        new Product({
            name: 'Nadralon',
            image: 'images/nadralon.jpg',
            description: 'Renowned for its ability to enhance recovery and joint health, but like all steroids, its important to be mindful of long-term impact.'
        })
    ];

    if (document.getElementById('products-container')) {
        const catalog = new Catalog(products);
        catalog.render('products-container');

        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const productName = this.getAttribute('data-name');
                window.location.href = `buy.html?product=${encodeURIComponent(productName)}`;
            });
        });
    }
});
