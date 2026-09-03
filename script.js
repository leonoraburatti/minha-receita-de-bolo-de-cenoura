const servingsValue = document.querySelector('#servings-value');
const ingredientAmounts = document.querySelectorAll('[data-base]');
const increaseButton = document.querySelector('#increase');
const decreaseButton = document.querySelector('#decrease');
const printButton = document.querySelector('#print-button');
let servings = 10;

function formatAmount(amount) {
	if (amount === 0.5) return '½';
	return Number.isInteger(amount) ? amount : amount.toFixed(1).replace('.0', '');
}

function updateServings(nextServings) {
	servings = Math.min(20, Math.max(2, nextServings));
	servingsValue.textContent = servings;
	ingredientAmounts.forEach((amount) => {
		const baseAmount = Number(amount.dataset.base);
		amount.textContent = formatAmount(baseAmount * servings / 10);
	});
}

increaseButton.addEventListener('click', () => updateServings(servings + 2));
decreaseButton.addEventListener('click', () => updateServings(servings - 2));
printButton.addEventListener('click', () => window.print());
