
const calculators = [
  {
    name: "Bend Allowance Calculator",
    category: "Fabrication",
    description: "Calculate sheet metal bend allowance",
    url: "https://mechanicdeck.blogspot.com/2026/12/bend-allowance-calculator.html?m=1"
  },
  {
    name: "Unit Converter Calculator",
    category: "Conversion",
    description: "Convert engineering measurement units",
    url: "https://mechanicdeck.blogspot.com/2026/12/free-unit-converter-calculator.html?m=1"
  },
  {
    name: "Chiller TR Calculator",
    category: "Engineering",
    description: "Calculate chiller refrigeration capacity",
    url: "https://mechanicdeck.blogspot.com/2026/12/chiller-tr-calculator-cooling-load.html?m=1"
  },
  {
    name: "Welding Productivity Calculator",
    category: "Welding",
    description: "Calculate welding productivity",
    url: "https://mechanicdeck.blogspot.com/2026/12/welding-productivity-calculation.html?m=1"
  },
  {
    name: "OEE Calculator",
    category: "Production",
    description: "Calculate overall equipment effectiveness",
    url: "https://mechanicdeck.blogspot.com/2026/08/oee-calculation-complete-guide-online-oee-calculator.html?m=1"
  },
  {
    name: "Welding Productivity Formula Calculator",
    category: "Welding",
    description: "Calculate welding output using productivity formulas",
    url: "https://mechanicdeck.blogspot.com/2026/08/welding-productivity-calculation-formula-calculator.html?m=1"
  },
  {
    name: "Welding Heat Input Calculator",
    category: "Welding",
    description: "Calculate welding heat input",
    url: "https://mechanicdeck.blogspot.com/2026/08/welding-heat-input-calculator.html?m=1"
  },
  {
    name: "Welding Deposition Rate Calculator",
    category: "Welding",
    description: "Calculate weld metal deposition rate",
    url: "https://mechanicdeck.blogspot.com/2026/08/welding-deposition-rate-calculation.html?m=1"
  },
  {
    name: "Electrode Consumption Calculator",
    category: "Welding",
    description: "Estimate welding electrode consumption",
    url: "https://mechanicdeck.blogspot.com/2026/08/welding-electrode-consumption-calculation.html?m=1"
  },
  {
    name: "Fabrication Man-Hour Calculator",
    category: "Fabrication",
    description: "Calculate fabrication man-hours",
    url: "https://mechanicdeck.blogspot.com/2026/08/fabrication-man-hours-steel-structures.html?m=1"
  },
  {
    name: "Laser Cutting Cost Calculator",
    category: "Cost",
    description: "Estimate laser cutting costs",
    url: "https://mechanicdeck.blogspot.com/2026/08/laser-cutting-cost-calculator.html?m=1"
  },
  {
    name: "Welding Cost Calculator",
    category: "Cost",
    description: "Estimate welding costs",
    url: "https://mechanicdeck.blogspot.com/2026/08/welding-cost-calculator.html?m=1"
  },
  {
    name: "Fabrication Cost per kg Calculator",
    category: "Cost",
    description: "Calculate fabrication cost per kilogram",
    url: "https://mechanicdeck.blogspot.com/2026/08/fabrication-cost-per-kg.html?m=1"
  },
  {
    name: "Flat Bar Weight Calculator",
    category: "Weight",
    description: "Calculate MS flat bar weight",
    url: "https://mechanicdeck.blogspot.com/2026/08/ms-flat-bar-weight-calculator.html?m=1"
  },
  {
    name: "Plate Weight Calculator",
    category: "Weight",
    description: "Calculate metal plate weight",
    url: "https://mechanicdeck.blogspot.com/2026/08/blog-post.html?m=1"
  }
];

const container = document.getElementById("calculator-list");
const search = document.getElementById("search");

let selectedCategory = "All";

const categories = [
  "All",
  ...new Set(calculators.map(calc => calc.category))
];

// Create category filter buttons
const filterContainer = document.createElement("div");
filterContainer.className = "category-filters";
container.parentNode.insertBefore(filterContainer, container);

function displayCategories() {
  filterContainer.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.textContent = category;
    button.className = "category-filter";

    if (category === selectedCategory) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      selectedCategory = category;
      displayCategories();
      filterCalculators();
    });

    filterContainer.appendChild(button);
  });
}

// Display calculator cards
function displayCalculators(items) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.textContent = "No calculators found.";
    return;
  }

  items.forEach(calc => {
    const card = document.createElement("a");

    card.className = "calculator-card";
    card.href = calc.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const title = document.createElement("h3");
    title.textContent = calc.name;

    const category = document.createElement("p");
    category.className = "calculator-category";
    category.textContent = calc.category;

    const description = document.createElement("p");
    description.textContent = calc.description;

    card.append(title, category, description);
    container.appendChild(card);
  });
}

// Search and category filtering
function filterCalculators() {
  const query = search.value.toLowerCase().trim();

  const filtered = calculators.filter(calc => {
    const matchesSearch =
      calc.name.toLowerCase().includes(query) ||
      calc.category.toLowerCase().includes(query) ||
      calc.description.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "All" ||
      calc.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayCalculators(filtered);
}

search.addEventListener("input", filterCalculators);

// Start app
displayCategories();
filterCalculators();
