
const calculators = [
  {
    name: "Plate Weight Calculator",
    category: "Weight",
    description: "Calculate metal plate weight",
    url: "https://mechanicdeck.blogspot.com/"
  },
  {
    name: "Pipe Weight Calculator",
    category: "Weight",
    description: "Calculate pipe weight",
    url: "https://mechanicdeck.blogspot.com/"
  },
  {
    name: "Round Bar Weight",
    category: "Weight",
    description: "Calculate round bar weight",
    url: "https://mechanicdeck.blogspot.com/"
  },
  {
    name: "Beam Weight Calculator",
    category: "Weight",
    description: "Calculate beam weight",
    url: "https://mechanicdeck.blogspot.com/"
  },
  {
    name: "Cutting Speed Calculator",
    category: "Machining",
    description: "Calculate machining speed",
    url: "https://mechanicdeck.blogspot.com/"
  },
  {
    name: "Unit Converter",
    category: "Conversion",
    description: "Convert engineering units",
    url: "https://mechanicdeck.blogspot.com/"
  }
];

const container = document.getElementById("calculator-list");
const search = document.getElementById("search");

function displayCalculators(items) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = "<p>No calculators found.</p>";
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
    category.textContent = calc.category;

    const description = document.createElement("p");
    description.textContent = calc.description;

    card.append(title, category, description);
    container.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();

  const filtered = calculators.filter(calc =>
    calc.name.toLowerCase().includes(query) ||
    calc.category.toLowerCase().includes(query)
  );

  displayCalculators(filtered);
});

displayCalculators(calculators);
