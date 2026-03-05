
class LottoNumbers extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.numbers = [];
    this.count = 6;
    this.render();
  }

  static get observedAttributes() {
    return ['count'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'count') {
      this.count = parseInt(newValue, 10);
      this.generateNumbers();
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .lotto-numbers {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        .lotto-number {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #eee;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 24px;
          font-weight: bold;
        }
      </style>
      <div class="lotto-numbers">
        ${this.numbers.map(number => `<div class="lotto-number">${number}</div>`).join('')}
      </div>
    `;
  }

  generateNumbers() {
    this.numbers = [];
    while (this.numbers.length < this.count) {
      const randomNumber = Math.floor(Math.random() * 49) + 1;
      if (!this.numbers.includes(randomNumber)) {
        this.numbers.push(randomNumber);
      }
    }
    this.render();
  }
}

customElements.define('lotto-numbers', LottoNumbers);

document.addEventListener('DOMContentLoaded', () => {
    const lottoNumbersElement = document.querySelector('lotto-numbers');
    const generateBtn = document.getElementById('generate-btn');
    const numberCountInput = document.getElementById('number-count');

    lottoNumbersElement.setAttribute('count', numberCountInput.value);

    generateBtn.addEventListener('click', () => {
        lottoNumbersElement.generateNumbers();
    });

    numberCountInput.addEventListener('input', () => {
        lottoNumbersElement.setAttribute('count', numberCountInput.value);
    });
});
