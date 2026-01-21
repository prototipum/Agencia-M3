class OpenForm {
	constructor() {
		this.closeOpenContent = document.querySelectorAll(".holder_title_form");
	}
	openCloseContent() {
		this.closeOpenContent.forEach((content) => {
			content.addEventListener("click", () => {
				content.nextElementSibling.classList.toggle("active_content_list");
			});
		});
	}
}

const openForm = new OpenForm();
openForm.openCloseContent();

class RenderProducts {
	constructor() {
		this.main = document.querySelector(".main");
	}
	render(products) {
		this.main.innerHTML = "";
		products.forEach((element) => {
			const div_product = document.createElement("div");
			div_product.classList.add("product");
			div_product.innerHTML += `
        <img src="${element.image}" alt="${element.name}">
        <h3 class="product_title">${element.name}</h3>
        <p class="price_tag">R$ ${element.price.toFixed(2)}</p>
        <p class="parce_tag">até ${element.parcelamento[0]}x de R$ ${element.parcelamento[1].toFixed(2)}</p>
        <button class="buy_btn">Comprar</button>
      `;
			this.main.appendChild(div_product);
		});
	}
}

const renderProducts = new RenderProducts();

const orderSelect = document.querySelector("#order");
const colorInputs = document.querySelectorAll('input[name="color"]');
const sizeInputs = document.querySelectorAll('input[name="size"]');
const priceInputs = document.querySelectorAll('input[name="price"]');
const btnFilter = document.querySelector(".filter");
const btnOrder = document.querySelector(".order");
const selectFilter = document.querySelector('select[name="order"]');
const orderFilter = document.querySelector(".order_inputs");
const asideElement = document.querySelector(".aside");
const orderMobileInputs = document.querySelectorAll('input[name="order_mobile_input"]');
btnFilter.addEventListener("click", (e) => {
	e.preventDefault();
	orderFilter.classList.remove("active_order_filter");
	asideElement.classList.toggle("active_aside");
});
btnOrder.addEventListener("click", (e) => {
	e.preventDefault();
	asideElement.classList.remove("active_aside");
	orderFilter.classList.toggle("active_order_filter");
});
let allProducts = [];

// Mapear faixas de preço
const priceRanges = {
	"price-todos": { min: 0, max: Infinity },
	"price-0-50": { min: 0, max: 50 },
	"price-51-150": { min: 51, max: 150 },
	"price-151-300": { min: 151, max: 300 },
	"price-301-500": { min: 301, max: 500 },
	"price-500": { min: 500, max: Infinity },
};

function applyFilters() {
	let filtered = allProducts;

	// Filtrar por cores
	const selectedColors = Array.from(colorInputs)
		.filter((inp) => inp.checked)
		.map((inp) => inp.value);

	if (selectedColors.length > 0) {
		filtered = filtered.filter((product) => selectedColors.includes(product.color));
	}

	// Filtrar por tamanhos
	const selectedSizes = Array.from(sizeInputs)
		.filter((inp) => inp.checked)
		.map((inp) => inp.value);

	if (selectedSizes.length > 0) {
		filtered = filtered.filter((product) => product.size.some((s) => selectedSizes.includes(s)));
	}

	// Filtrar por faixa de preço
	const selectedPrice = Array.from(priceInputs).find((inp) => inp.checked);
	if (selectedPrice) {
		const range = priceRanges[selectedPrice.id];
		if (range) {
			filtered = filtered.filter((product) => product.price >= range.min && product.price <= range.max);
		}
	}

	// Ordenar
	const selectedOrderMobile = Array.from(orderMobileInputs).find((inp) => inp.checked);
	const orderValue = selectedOrderMobile ? selectedOrderMobile.value : orderSelect.value;
	if (orderValue === "low-price") {
		filtered.sort((a, b) => a.price - b.price);
	} else if (orderValue === "high-price") {
		filtered.sort((a, b) => b.price - a.price);
	} else if (orderValue === "recent") {
		filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
	}

	renderProducts.render(filtered);
}

// Event listeners para cores
colorInputs.forEach((input) => {
	input.addEventListener("change", applyFilters);
});

// Event listeners para tamanhos
sizeInputs.forEach((input) => {
	input.addEventListener("change", applyFilters);
});

// Event listeners para preço
priceInputs.forEach((input) => {
	input.addEventListener("change", applyFilters);
});

// Event listeners para ordenação móvel
orderMobileInputs.forEach((input) => {
	input.addEventListener("change", applyFilters);
});

// Event listener para ordenação
orderSelect.addEventListener("change", applyFilters);

fetch("/api_data")
	.then((response) => response.json())
	.then((data) => {
		allProducts = data.products;
		renderProducts.render(allProducts);
	})
	.catch((error) => {
		console.error("Erro ao fazer fetch dos dados:", error);
	});
