const expenses = [];

const form = document.getElementById('expense-form');
const tableBody = document.getElementById('expense-table');
const totalDisplay = document.getElementById('total');
const chartContainer = document.getElementById('chart');
const filterCategory = document.getElementById('filter-category');
let sortByDateAsc = true;
let sortByAmountAsc = true;

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const description = document.getElementById('description').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const category = document.getElementById('category').value;

  if (!description || isNaN(amount) || !date) return;

  expenses.push({ description, amount, date, category });
  form.reset();
  renderTable();
  renderChart();
});

document.getElementById('sort-date').addEventListener('click', () => {
  expenses.sort((a, b) => sortByDateAsc ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date));
  sortByDateAsc = !sortByDateAsc;
  renderTable();
});

document.getElementById('sort-amount').addEventListener('click', () => {
  expenses.sort((a, b) => sortByAmountAsc ? a.amount - b.amount : b.amount - a.amount);
  sortByAmountAsc = !sortByAmountAsc;
  renderTable();
});

filterCategory.addEventListener('change', () => {
  renderTable();
  renderChart();
});

function renderTable() {
  const selectedCategory = filterCategory.value;
  const filtered = selectedCategory === 'All' ? expenses : expenses.filter(e => e.category === selectedCategory);

  tableBody.innerHTML = '';
  filtered.forEach(exp => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${exp.date}</td>
      <td>${exp.description}</td>
      <td>Rs. ${exp.amount.toFixed(2)}</td>
      <td>${exp.category}</td>
    `;
    tableBody.appendChild(row);
  });

  const total = filtered.reduce((sum, exp) => sum + exp.amount, 0);
  totalDisplay.textContent = total.toFixed(2);
}

function renderChart() {
  const selectedCategory = filterCategory.value;
  const filtered = selectedCategory === 'All' ? expenses : expenses.filter(e => e.category === selectedCategory);

  const categoryTotals = {};
  filtered.forEach(exp => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });

  // Find the max total for scaling
  const maxTotal = Math.max(...Object.values(categoryTotals), 1);
  const chartHeight = 180; // px, matches .bar max-height

  chartContainer.innerHTML = '';
  for (const category in categoryTotals) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    // Scale bar height to fit chart
    const barHeight = (categoryTotals[category] / maxTotal) * chartHeight;
    bar.style.height = `${barHeight}px`;
    bar.textContent = category;
    chartContainer.appendChild(bar);
  }
}