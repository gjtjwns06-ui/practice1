class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbers = new Set();
        this.generateNumbers();
    }

    connectedCallback() {
        this.render();
    }

    generateNumbers() {
        this.numbers.clear();
        while (this.numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            this.numbers.add(randomNumber);
        }
        if (this.shadowRoot.innerHTML) {
            this.render();
        }
    }

    render() {
        const sortedNumbers = Array.from(this.numbers).sort((a, b) => a - b);

        this.shadowRoot.innerHTML = `
            <style>
                .number-container {
                    display: flex;
                    justify-content: center;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .number {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 20px;
                    font-weight: 600;
                    color: white;
                    background-image: linear-gradient(to right, #fa709a 0%, #fee140 100%);
                    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
                }
            </style>
            <div class="number-container">
                ${sortedNumbers.map(num => `<div class="number">${num}</div>`).join('')}
            </div>
        `;
    }
}

customElements.define('lotto-numbers', LottoNumbers);

document.getElementById('generate-btn').addEventListener('click', () => {
    const lottoNumbersElement = document.querySelector('lotto-numbers');
    lottoNumbersElement.generateNumbers();
});
