
/* ========================================
   FINCORE - CHARTS MODULE
   ======================================== */

// Global chart references
let revenueChart = null;
let distributionChart = null;

// Financial currency formatter
const chartCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
});

// Shared Chart.js configuration
Chart.defaults.color = "#94a3b8";
Chart.defaults.font.family = "Arial, Helvetica, sans-serif";


// ========================================
// 1. REVENUE ANALYTICS
// ========================================

// Build revenue data dynamically from transactions
function calculateRevenueData(period) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startDate = new Date(today);
    startDate.setDate(today.getDate() - period + 1);

    // Daily buckets for 7 days, weekly buckets otherwise
    const bucketSize = period === 7 ? 1 : 7;
    const bucketCount = Math.ceil(period / bucketSize);

    const values = new Array(bucketCount).fill(0);
    const labels = [];

    const dateFormatter = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric"
    });

    // Generate chart labels
    for (let i = 0; i < bucketCount; i++) {

        const bucketStart = new Date(startDate);
        bucketStart.setDate(startDate.getDate() + i * bucketSize);

       const bucketEnd = new Date(startDate);
       bucketEnd.setDate(
       startDate.getDate() +
       Math.min(
          (i + 1) * bucketSize - 1,
           period - 1
          )
         );

        if (period === 7) {
            labels.push(dateFormatter.format(bucketStart));
        } else {
            labels.push(
                `${dateFormatter.format(bucketStart)} - ${dateFormatter.format(bucketEnd)}`
            );
        }
    }

    // Calculate completed transactions only
    dashboardData.transactions.forEach(transaction => {

        if (transaction.status !== "Completed") return;

        if (
            transaction.type !== "Income" &&
            transaction.type !== "Expense"
        ) return;

        const parts = transaction.date.split("-").map(Number);

        const transactionDate = new Date(
            parts[0],
            parts[1] - 1,
            parts[2]
        );

        transactionDate.setHours(0, 0, 0, 0);

        if (
            transactionDate < startDate ||
            transactionDate > today
        ) return;

        const daysDifference = Math.floor(
            (transactionDate - startDate) / 86400000
        );

        const bucketIndex = Math.floor(
            daysDifference / bucketSize
        );

        const amount = Math.abs(Number(transaction.amount));

        if (!Number.isFinite(amount)) return;

        values[bucketIndex] +=
            transaction.type === "Expense" ? -amount : amount;
    });

    return { labels, values };
}


// Create revenue chart
function createRevenueChart(period = 30) {

    const canvas = document.getElementById("revenue-chart");

    if (!canvas) {
        console.error("Revenue chart canvas not found.");
        return;
    }

    const chartData = calculateRevenueData(period);

    if (revenueChart) {
        revenueChart.destroy();
    }

    revenueChart = new Chart(canvas, {

        type: "line",

        data: {
            labels: chartData.labels,

            datasets: [{
                label: "Net Revenue",
                data: chartData.values,

                borderColor: "#10b981",
                backgroundColor: "rgba(16, 185, 129, 0.10)",

                borderWidth: 3,

                fill: true,
                tension: 0.4,

                pointRadius: 4,
                pointHoverRadius: 7,

                pointBackgroundColor: "#10b981",
                pointBorderColor: "#111c2f",
                pointBorderWidth: 2
            }]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: "index"
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: "#17243a",
                    titleColor: "#f1f5f9",
                    bodyColor: "#10b981",
                    padding: 12,
                    cornerRadius: 8,

                    callbacks: {
                        label: function(context) {
                            return " Net Revenue: " +
                                chartCurrency.format(context.parsed.y);
                        }
                    }
                }
            },

            scales: {

                x: {
                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    }
                },

                y: {
                    beginAtZero: true,

                    grid: {
                        color: "rgba(148, 163, 184, 0.10)"
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        callback: function(value) {
                            return "$" +
                                Number(value).toLocaleString("en-US");
                        }
                    }
                }
            }
        }
    });
}



// ========================================
// 2. TRANSACTION DISTRIBUTION
// ========================================


function createDistributionChart() {
    const canvas = document.getElementById("distribution-chart");

    if (!canvas) return;

    // Compter les transactions par catégorie
    const categoryCounts = dashboardData.transactions.reduce((counts, transaction) => {
        const category = transaction.category;
        counts[category] = (counts[category] || 0) + 1;
        return counts;
    }, {});

    const labels = Object.keys(categoryCounts);
    const counts = Object.values(categoryCounts);
    const total = counts.reduce((sum, count) => sum + count, 0);

    // Calculer le pourcentage de chaque catégorie
    const percentages = counts.map(count =>
        total > 0 ? (count / total) * 100 : 0
    );

    // Détruire l'ancien graphique avant de le recréer
    if (distributionChart) {
        distributionChart.destroy();
    }

    distributionChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: percentages,
                backgroundColor: [
                    "#10b981",
                    "#3b82f6",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                    "#06b6d4"
                ],
                borderWidth: 0,
                hoverOffset: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const index = context.dataIndex;
                            return `${context.label}: ${counts[index]} transaction(s) (${percentages[index].toFixed(1)}%)`;
                        }
                    }
                }
            }
        }
    });
}



// ========================================
// 3. INITIALIZE ALL CHARTS
// ========================================

function initializeCharts() {

    createRevenueChart(30);
    createDistributionChart();

    const periodSelector = document.getElementById("revenue-period");

    if (periodSelector) {

        periodSelector.addEventListener("change", function() {

            const selectedPeriod = Number(this.value);

            createRevenueChart(selectedPeriod);

        });
    }
}
