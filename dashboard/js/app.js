
/* ========================================
   FINCORE - MAIN APPLICATION
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ====================================
    // 1. DOM ELEMENTS
    // ====================================

    const elements = {
        balance: document.getElementById("total-balance"),
        revenue: document.getElementById("total-revenue"),
        transactions: document.getElementById("total-transactions"),
        customers: document.getElementById("total-customers"),
                // Customers
        customersBody: document.getElementById("customers-body"),
        customersFooter: document.getElementById("customers-footer"),
        customerSearch: document.getElementById("customer-search"),
        addCustomerButton: document.getElementById("add-customer-btn"),
        customersSection: document.getElementById("customers"),
        customerDetails: document.getElementById("customer-details"),
        customerDetailsName: document.getElementById("customer-details-name"),
        customerDetailsContent: document.getElementById("customer-details-content"),
        customerFinancialSummaryBody: document.getElementById("customer-financial-summary-body"),
        customerFinancialSummaryFooter: document.getElementById("customer-financial-summary-footer"),
        exportCustomerSummaryButton: document.getElementById("export-customer-summary-btn"),
        backToCustomersButton: document.getElementById("back-to-customers-btn"),
        editCustomerDetailsButton: document.getElementById("edit-customer-details-btn"),
        customerModal: document.getElementById("customer-modal"),
        customerForm: document.getElementById("customer-form"),
        customerName: document.getElementById("customer-name"),
        customerEmail: document.getElementById("customer-email"),

        closeCustomerModalButton: document.getElementById("close-customer-modal-btn"),
        cancelCustomerButton: document.getElementById("cancel-customer-btn"),
        transactionsBody: document.getElementById("transactions-body"),
        tableFooter: document.getElementById("table-footer"),

        search: document.getElementById("global-search"),
        exportButton: document.getElementById("export-btn"),
        viewAllButton: document.getElementById("view-all-btn"),
        clearCustomerFilterButton: document.getElementById("clear-customer-filter-btn"),

        sidebar: document.getElementById("sidebar"),
        menuToggle: document.getElementById("menu-toggle"),

        currentDate: document.getElementById("current-date"),
        currentYear: document.getElementById("current-year"),
            // Add Transaction Modal
        addButton: document.getElementById("add-transaction-btn"),
        modal: document.getElementById("transaction-modal"),
        modalTitle: document.getElementById("modal-title"),
        saveButton: document.querySelector("#transaction-form button[type='submit']"),
        transactionForm: document.getElementById("transaction-form"),
        closeModalButton: document.getElementById("close-modal-btn"),
        cancelModalButton: document.getElementById("cancel-modal-btn"),

        transactionId: document.getElementById("transaction-id"),
        transactionName: document.getElementById("transaction-name"),
        transactionCustomer: document.getElementById("transaction-customer"),
        transactionCategory: document.getElementById("transaction-category"),
        transactionDate: document.getElementById("transaction-date"),
        transactionType: document.getElementById("transaction-type"),
        transactionStatus: document.getElementById("transaction-status"),
        transactionAmount: document.getElementById("transaction-amount"),
        resetDemoButton: document.getElementById("reset-demo-btn"),
        balanceChange: document.getElementById("balance-change"),
        revenueChange: document.getElementById("revenue-change"),
        transactionsChange: document.getElementById("transactions-change"),
        customersChange: document.getElementById("customers-change"),
    };

      // Transaction editing state
      let editingTransactionId = null;
      let editingCustomerId = null;
      let viewingCustomerId = null;
    // ====================================
    // 2. FORMATTERS
    // ====================================

    const currencyFormatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2
    });

    const dateFormatter = new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC"
    });

    function formatCurrency(value) {
        return currencyFormatter.format(value);
    }

    function formatDate(date) {
        return dateFormatter.format(new Date(date + "T00:00:00Z"));
    }


    // ====================================
    // CUSTOMERS - TABLE RENDERING
    // ====================================

    function renderCustomers(searchTerm = "") {

        if (!elements.customersBody) return;

        const normalizedSearch = searchTerm
            .trim()
            .toLowerCase();

        const filteredCustomers = dashboardData.customers.filter(customer => {

            return (
                customer.id.toLowerCase().includes(normalizedSearch) ||
                customer.name.toLowerCase().includes(normalizedSearch) ||
                customer.email.toLowerCase().includes(normalizedSearch)
            );

        });

        elements.customersBody.innerHTML = "";

        if (filteredCustomers.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = normalizedSearch
                ? "No customers found."
                : "No customers registered yet.";

            row.appendChild(cell);
            elements.customersBody.appendChild(row);

        } else {

            filteredCustomers.forEach(customer => {

                const row = document.createElement("tr");

          // Customer ID
          const idCell = document.createElement("td");
           idCell.textContent = customer.id;

        // Customer name
          const nameCell = document.createElement("td");

          const nameButton = document.createElement("button");

          nameButton.type = "button";
          nameButton.className = "customer-details-btn";
          nameButton.dataset.action = "view-details";
          nameButton.dataset.id = customer.id;
          nameButton.textContent = customer.name;

          nameCell.appendChild(nameButton);

          // Customer email
          const emailCell = document.createElement("td");
         emailCell.textContent = customer.email;

          // Registration date
           const dateCell = document.createElement("td");
           dateCell.textContent = formatDate(customer.registrationDate);
           // Number of associated transactions
           const transactionsCell = document.createElement("td");

           const transactionCount = dashboardData.transactions.filter(
                  transaction => transaction.customerId === customer.id
                 ).length;

                const transactionsButton = document.createElement("button");

                      transactionsButton.type = "button";
                      transactionsButton.className = "customer-transactions-btn";
                      transactionsButton.dataset.action = "filter-transactions";
                      transactionsButton.dataset.id = customer.id;
                      transactionsButton.textContent = transactionCount;
                      transactionsCell.appendChild(transactionsButton);

         // Actions
          const actionsCell = document.createElement("td");

           const editButton = document.createElement("button");
          editButton.type = "button";
          editButton.dataset.action = "edit";
          editButton.dataset.id = customer.id;
          editButton.textContent = "Edit";

          const deleteButton = document.createElement("button");
          deleteButton.type = "button";
          deleteButton.dataset.action = "delete";
          deleteButton.dataset.id = customer.id;
          deleteButton.textContent = "Delete";

           actionsCell.appendChild(editButton);
           actionsCell.appendChild(deleteButton);
         // Search customers

          // Add cells to row
            row.appendChild(idCell);
            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(dateCell);
            row.appendChild(transactionsCell);
            row.appendChild(actionsCell);

                elements.customersBody.appendChild(row);

            });

        }

        if (elements.customersFooter) {

            const count = dashboardData.customers.length;

            elements.customersFooter.textContent =
                `${filteredCustomers.length} of ${count} customers`;

        }

    }
    // Search customers

    // ====================================
    // CUSTOMER FINANCIAL SUMMARY
    // ====================================

    function renderCustomerFinancialSummary() {

        if (!elements.customerFinancialSummaryBody) return;

        elements.customerFinancialSummaryBody.replaceChildren();

        const customers = dashboardData.customers;

        if (customers.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "No customer data available.";

            row.appendChild(cell);
            elements.customerFinancialSummaryBody.appendChild(row);

            if (elements.customerFinancialSummaryFooter) {
                elements.customerFinancialSummaryFooter.textContent =
                    "0 customers";
            }

            return;
        }
        // Grand Total accumulators
        let grandTotalTransactions = 0;
        let grandTotalIncome = 0;
        let grandTotalExpenses = 0;
        customers.forEach(customer => {

            const customerTransactions = dashboardData.transactions.filter(
                transaction => transaction.customerId === customer.id
            );

            const completedTransactions = customerTransactions.filter(
                transaction => transaction.status === "Completed"
            );

            const totalIncome = completedTransactions
                .filter(transaction => transaction.type === "Income")
                .reduce((total, transaction) => total + transaction.amount, 0);

            const totalExpenses = completedTransactions
                .filter(transaction => transaction.type === "Expense")
                .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

            const netTotal = totalIncome - totalExpenses;
            grandTotalTransactions += customerTransactions.length;
            grandTotalIncome += totalIncome;
            grandTotalExpenses += totalExpenses;
         
            const row = document.createElement("tr");

            const values = [
                customer.name,
                customerTransactions.length,
                formatCurrency(totalIncome),
                formatCurrency(totalExpenses),
                formatCurrency(netTotal)
            ];

            values.forEach((value, index) => {
                const cell = document.createElement("td");
                cell.textContent = value;

                if (index === 4) {
                    cell.classList.add(
                        netTotal >= 0 ? "amount-positive" : "amount-negative"
                    );
                }

                row.appendChild(cell);
            });

            elements.customerFinancialSummaryBody.appendChild(row);

        });
        // Calculate Grand Total
        const grandTotalNet = grandTotalIncome - grandTotalExpenses;

        // Create Grand Total row
        const totalRow = document.createElement("tr");
        totalRow.classList.add("grand-total-row");

        const totalValues = [
            "GRAND TOTAL",
            grandTotalTransactions,
            formatCurrency(grandTotalIncome),
            formatCurrency(grandTotalExpenses),
            formatCurrency(grandTotalNet)
        ];

        totalValues.forEach((value, index) => {
            const cell = document.createElement("td");
            cell.textContent = value;

            if (index === 4) {
                cell.classList.add(
                    grandTotalNet >= 0 ? "amount-positive" : "amount-negative"
                );
            }

            totalRow.appendChild(cell);
        });

        elements.customerFinancialSummaryBody.appendChild(totalRow);

        if (elements.customerFinancialSummaryFooter) {
            elements.customerFinancialSummaryFooter.textContent =
                `${customers.length} customer(s) included in this report`;
        }
    }

if (elements.customerSearch) {
    elements.customerSearch.addEventListener("input", function () {
        renderCustomers(elements.customerSearch.value);
    });
}
// ====================================
// CUSTOMER DETAILS
// ====================================

function renderCustomerDetails(customerId) {

    const customer = dashboardData.customers.find(
        item => item.id === customerId
    );

    if (!customer) return;
        viewingCustomerId = customerId;
    const customerTransactions = dashboardData.transactions.filter(
        transaction => transaction.customerId === customerId
    );

    const completedTransactions = customerTransactions.filter(
        transaction => transaction.status === "Completed"
    );

    const totalIncome = completedTransactions
        .filter(transaction => transaction.type === "Income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = completedTransactions
        .filter(transaction => transaction.type === "Expense")
        .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

    const netTotal = totalIncome - totalExpenses;

    elements.customerDetailsName.textContent = customer.name;

    // Clear previous content
    elements.customerDetailsContent.replaceChildren();

    // Customer information
    const info = document.createElement("div");
    info.className = "customer-info";

    const customerIdText = document.createElement("p");
    customerIdText.textContent = `Customer ID: ${customer.id}`;

    const emailText = document.createElement("p");
    emailText.textContent = `Email: ${customer.email}`;

    const registrationText = document.createElement("p");
    registrationText.textContent =
        `Registration Date: ${formatDate(customer.registrationDate)}`;

    info.append(customerIdText, emailText, registrationText);

    // Financial statistics
    const stats = document.createElement("div");
    stats.className = "customer-financial-stats";

    const statItems = [
        ["Total Transactions", customerTransactions.length],
        ["Total Income", formatCurrency(totalIncome)],
        ["Total Expenses", formatCurrency(totalExpenses)],
        ["Net Total", formatCurrency(netTotal)]
    ];

    statItems.forEach(([label, value]) => {
        const card = document.createElement("div");
        card.className = "stat-card";

        const heading = document.createElement("h4");
        heading.textContent = label;

        const paragraph = document.createElement("p");
        paragraph.textContent = value;

        card.append(heading, paragraph);
        stats.appendChild(card);
    });

    // Transaction history heading
    const historyHeading = document.createElement("h3");
    historyHeading.textContent = "Transaction History";

    // Transaction history table wrapper
    const wrapper = document.createElement("div");
    wrapper.className = "table-wrapper";

    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    ["TRANSACTION", "DATE", "TYPE", "STATUS", "AMOUNT"].forEach(label => {
        const th = document.createElement("th");
        th.textContent = label;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");

    if (customerTransactions.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No transactions found for this customer.";

        row.appendChild(cell);
        tbody.appendChild(row);
    } else {
        customerTransactions.forEach(transaction => {
            const row = document.createElement("tr");

            const values = [
                transaction.name,
                formatDate(transaction.date),
                transaction.type,
                transaction.status,
                formatCurrency(transaction.amount)
            ];


// Transaction name
const nameCell = document.createElement("td");
nameCell.textContent = transaction.name;

// Date
const dateCell = document.createElement("td");
dateCell.textContent = formatDate(transaction.date);

// Type
const typeCell = document.createElement("td");
typeCell.textContent = transaction.type;

// Status badge
const statusCell = document.createElement("td");
const statusBadge = document.createElement("span");

statusBadge.className = `status ${transaction.status.toLowerCase()}`;
statusBadge.textContent = transaction.status;

statusCell.appendChild(statusBadge);

// Amount
const amountCell = document.createElement("td");
amountCell.textContent = formatCurrency(transaction.amount);

amountCell.classList.add(
    transaction.type === "Income"
        ? "amount-positive"
        : "amount-negative"
);

row.append(
    nameCell,
    dateCell,
    typeCell,
    statusCell,
    amountCell
);


            tbody.appendChild(row);
        });
    }

    table.append(thead, tbody);
    wrapper.appendChild(table);

    // History footer
    const footer = document.createElement("p");
    footer.className = "table-footer";
    footer.textContent =
        `Showing ${customerTransactions.length} transaction(s)`;

    // Render everything
    elements.customerDetailsContent.append(
        info,
        stats,
        historyHeading,
        wrapper,
        footer
    );
}


// Handle customer table actions
if (elements.customersBody) {
    elements.customersBody.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const customerId = button.dataset.id;
        // Open customer details
if (action === "view-details") {
    renderCustomerDetails(customerId);

    const customersSection = document.getElementById("customers");

    if (customersSection) {
        customersSection.hidden = true;
    }

    if (elements.customerDetails) {
        elements.customerDetails.hidden = false;
    }

    return;
}

        // Filter transactions by selected customer
         if (action === "filter-transactions") {

         const customer = dashboardData.customers.find(
        item => item.id === customerId
               );

        if (!customer) return;

           displayedTransactions = dashboardData.transactions.filter(
            transaction => transaction.customerId === customerId
              );

            renderTransactions(displayedTransactions);
          // Show Clear Filter button
           if (elements.clearCustomerFilterButton) {
              elements.clearCustomerFilterButton.hidden = false;
           }
     // Update search field
    if (elements.search) {
        elements.search.value = "";
    }

    // Navigate to Transactions section
    const transactionsLink = document.querySelector(
        '.nav-item[href="#transactions"]'
    );

    if (transactionsLink) {
        transactionsLink.click();
    }

    return;
}
        const customer = dashboardData.customers.find(
            item => item.id === customerId
        );

        if (!customer) return;

        if (action === "edit") {
            openEditCustomerModal(customer);

        } else if (action === "delete") {

            const confirmed = confirm(
                `Are you sure you want to delete ${customer.name}?`
            );

            if (!confirmed) return;

            const linkedTransactions = dashboardData.transactions.filter(
                transaction => transaction.customerId === customerId
            );

            if (linkedTransactions.length > 0) {
                alert(
                    `This customer cannot be deleted because they are linked to ${linkedTransactions.length} transaction(s).`
                );
                return;
            }

            dashboardData.customers = dashboardData.customers.filter(
                item => item.id !== customerId
            );

            saveCustomers();

            renderCustomers(
                elements.customerSearch
                    ? elements.customerSearch.value
                    : ""
            );
             saveCustomers();
            console.log("Customer deleted:", customerId);
        }
    });
  }
    // Back to Customers
    if (elements.backToCustomersButton) {
        elements.backToCustomersButton.addEventListener("click", function () {
        elements.customerDetails.hidden = true;
        elements.customersSection.hidden = false;
    });
   }
   // Edit Customer from Details
if (elements.editCustomerDetailsButton) {
    elements.editCustomerDetailsButton.addEventListener("click", function () {

        const customer = dashboardData.customers.find(
            item => item.id === viewingCustomerId
        );

        if (!customer) return;

        openEditCustomerModal(customer);
    });
}
    // ====================================
    // TRANSACTION - CUSTOMER SELECT
    // ====================================

function populateTransactionCustomers(selectedCustomerId = "") {

    if (!elements.transactionCustomer) return;

    // Clear existing options
    elements.transactionCustomer.innerHTML = "";

    // Default option
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "No customer associated";

    elements.transactionCustomer.appendChild(defaultOption);

    // Add registered customers
    dashboardData.customers.forEach(customer => {

        const option = document.createElement("option");

        option.value = customer.id;
        option.textContent = `${customer.name} (${customer.id})`;

        elements.transactionCustomer.appendChild(option);

    });

    // Restore selected customer if provided
    elements.transactionCustomer.value = selectedCustomerId;

}
// ====================================
// LOCAL STORAGE - TRANSACTION PERSISTENCE
// ====================================

const TRANSACTIONS_STORAGE_KEY = "fincore_transactions";
const MONTHLY_HISTORY_STORAGE_KEY = "fincore_monthly_history";
const CUSTOMERS_STORAGE_KEY = "fincore_customers";

function loadMonthlyHistory() {

    try {
        const savedHistory = localStorage.getItem(
            MONTHLY_HISTORY_STORAGE_KEY
        );

        if (savedHistory === null) return;

        const parsedHistory = JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
            dashboardData.monthlyHistory = parsedHistory;
            console.log("Monthly history loaded from LocalStorage.");
        }

    } catch (error) {
        console.error("Error loading monthly history:", error);
    }
}

function saveMonthlyHistory() {

    try {
        localStorage.setItem(
            MONTHLY_HISTORY_STORAGE_KEY,
            JSON.stringify(dashboardData.monthlyHistory)
        );

        console.log("Monthly history saved to LocalStorage.");

    } catch (error) {
        console.error("Error saving monthly history:", error);
    }
}

// Keep an unchanged copy of the original demo transactions
const demoTransactions = JSON.parse(
    JSON.stringify(dashboardData.transactions)
);
// Load saved transactions
function loadTransactions() {

    try {

        const savedTransactions =
            localStorage.getItem(TRANSACTIONS_STORAGE_KEY);

        if (savedTransactions === null) {
            return;
        }

        const parsedTransactions = JSON.parse(savedTransactions);

        if (Array.isArray(parsedTransactions)) {

            dashboardData.transactions = parsedTransactions;

            console.log("Transactions loaded from LocalStorage.");

        }

    } catch (error) {

        console.error("Error loading transactions:", error);

    }
}

// Save transactions
function saveTransactions() {

    try {

        localStorage.setItem(
            TRANSACTIONS_STORAGE_KEY,
            JSON.stringify(dashboardData.transactions)
        );

        console.log("Transactions saved to LocalStorage.");

    } catch (error) {

        console.error("Error saving transactions:", error);

    }
}

// Load saved customers
function loadCustomers() {

    try {

        const savedCustomers = localStorage.getItem(
            CUSTOMERS_STORAGE_KEY
        );

        if (savedCustomers === null) {
            return;
        }

        const parsedCustomers = JSON.parse(savedCustomers);

        if (Array.isArray(parsedCustomers)) {

            dashboardData.customers = parsedCustomers;

            console.log("Customers loaded from LocalStorage.");

        }

    } catch (error) {

        console.error("Error loading customers:", error);

    }
}

// Save customers
function saveCustomers() {

    try {

        localStorage.setItem(
            CUSTOMERS_STORAGE_KEY,
            JSON.stringify(dashboardData.customers)
        );

        console.log("Customers saved to LocalStorage.");

    } catch (error) {

        console.error("Error saving customers:", error);

    }
}

   // Load saved data before initializing the dashboard
        loadTransactions();
        loadMonthlyHistory();
        loadCustomers();
        renderCustomers();
   // Save previous month's demo data if not already recorded
       closePreviousMonth();
       renderCustomerFinancialSummary();

    // ====================================
    // 3. UPDATE FINANCIAL STATISTICS
    // ====================================
function updateStatistics() {

    const stats = dashboardData.stats;

    // Calculate original completed income
    const originalRevenue = demoTransactions
        .filter(transaction =>
            transaction.type === "Income" &&
            transaction.status === "Completed"
        )
        .reduce((total, transaction) =>
            total + transaction.amount, 0
        );

    // Calculate current completed income
    const currentRevenue = dashboardData.transactions
        .filter(transaction =>
            transaction.type === "Income" &&
            transaction.status === "Completed"
        )
        .reduce((total, transaction) =>
            total + transaction.amount, 0
        );

    // Calculate original transaction balance
    const originalBalance = demoTransactions
      .filter(transaction =>
        transaction.status === "Completed"
      )
     .reduce((total, transaction) =>
        total + Number(transaction.amount), 0
    );

    // Calculate current completed transaction balance
        
    const currentBalance = dashboardData.transactions
        .filter(transaction =>
            transaction.status === "Completed"
        )
        .reduce((total, transaction) =>
            total + Number(transaction.amount), 0
        );
     // Update Total Balance
     const totalBalance = stats.balance + currentBalance;

    // Update Total Revenue
    const totalRevenue =
        stats.revenue + currentRevenue - originalRevenue;

    // Update Total Transactions
    const totalTransactions =
        stats.transactions +
        dashboardData.transactions.length -
        demoTransactions.length;

    elements.balance.textContent =
        formatCurrency(totalBalance);

    elements.revenue.textContent =
        formatCurrency(totalRevenue);

    elements.transactions.textContent =
        totalTransactions.toLocaleString("en-US");
    // Update monthly percentage comparisons
      updateMonthlyComparisons();
   
   // Update registered customers count
      const totalCustomers = dashboardData.customers.length;

       elements.customers.textContent =
      totalCustomers.toLocaleString("en-US");
}
// ====================================
// CALCULATE PERCENTAGE CHANGE
// ====================================

function calculatePercentageChange(current, previous) {

    if (
        typeof current !== "number" ||
        typeof previous !== "number" ||
        !Number.isFinite(current) ||
        !Number.isFinite(previous) ||
        previous === 0
    ) {
        return null;
    }

    return ((current - previous) / Math.abs(previous)) * 100;
}
// ====================================
// DISPLAY PERCENTAGE CHANGE
// ====================================

function displayPercentageChange(element, percentage) {

    if (!element) return;

    element.classList.remove("positive", "negative");

    const description = document.createElement("span");
    description.textContent = "vs last month";

    if (percentage === null) {
        element.textContent = "N/A ";
        element.appendChild(description);
        return;
    }

    const roundedPercentage = Math.abs(percentage).toFixed(1);

    if (percentage > 0) {
        element.textContent = `↗ ${roundedPercentage}% `;
        element.classList.add("positive");

    } else if (percentage < 0) {
        element.textContent = `↘ ${roundedPercentage}% `;
        element.classList.add("negative");

    } else {
        element.textContent = `→ 0.0% `;
    }

    element.appendChild(description);
}

// ====================================
// GET MONTHLY TRANSACTION DATA
// ====================================

function getMonthlyTransactionData(year, month) {

    const monthlyTransactions = dashboardData.transactions.filter(
        transaction => {

            const parts = transaction.date.split("-").map(Number);

            return (
                parts[0] === year &&
                parts[1] === month
            );
        }
    );

// Calculate completed revenue
const revenue = monthlyTransactions
    .filter(transaction =>
        transaction.type === "Income" &&
        transaction.status === "Completed"
    )
    .reduce((total, transaction) =>
        total + Number(transaction.amount), 0
    );

    // Calculate completed net balance movement
      const netBalance = monthlyTransactions
      .filter(transaction =>
        transaction.status === "Completed"
       )
       .reduce((total, transaction) =>
        total + Number(transaction.amount), 0
       );

     return {
        revenue,
        netBalance,
        transactionCount: monthlyTransactions.length
     };
}

function closePreviousMonth() {

    const openingDate = dashboardData.balanceOpeningDate;
    const openingBalance = dashboardData.stats.balance;

    // Identify the previous calendar month
    const today = new Date();

    const previousDate = new Date(
        today.getFullYear(),
        today.getMonth() - 1,
        1
    );

    const year = previousDate.getFullYear();
    const month = previousDate.getMonth() + 1;

    const monthKey =
        `${year}-${String(month).padStart(2, "0")}`;

    // Calculate the last day of the target month
    const lastDay = new Date(year, month, 0).getDate();

    const monthEndDate = `${monthKey}-${String(lastDay).padStart(2, "0")}`;

    // Remove invalid snapshots and months before opening date
    dashboardData.monthlyHistory =
        dashboardData.monthlyHistory
            .filter(snapshot =>
                snapshot &&
                /^\d{4}-(0[1-9]|1[0-2])$/.test(snapshot.month) &&
                snapshot.month >= openingDate.slice(0, 7)
            )
            .map(snapshot => {

                const [snapshotYear, snapshotMonth] =
                    snapshot.month.split("-").map(Number);

                const monthlyData = getMonthlyTransactionData(
                    snapshotYear,
                    snapshotMonth
                );

                const snapshotLastDay =
                    new Date(snapshotYear, snapshotMonth, 0).getDate();

                const snapshotEndDate =
                    `${snapshot.month}-${String(snapshotLastDay).padStart(2, "0")}`;

                // Calculate cumulative completed transactions
                const cumulativeNetBalance = dashboardData.transactions
                    .filter(transaction =>
                        transaction.date >= openingDate &&
                        transaction.date <= snapshotEndDate &&
                        transaction.status === "Completed"
                    )
                    .reduce((total, transaction) =>
                        total + Number(transaction.amount), 0
                    );

                return {
                    ...snapshot,
                    revenue: monthlyData.revenue,
                    transactions: monthlyData.transactionCount,
                    balance: openingBalance + cumulativeNetBalance
                };
            });

    // Do not create snapshots before the opening month
    if (monthKey >= openingDate.slice(0, 7)) {

        const monthlyData = getMonthlyTransactionData(
            year,
            month
        );

        const cumulativeNetBalance = dashboardData.transactions
            .filter(transaction =>
                transaction.date >= openingDate &&
                transaction.date <= monthEndDate &&
                transaction.status === "Completed"
            )
            .reduce((total, transaction) =>
                total + Number(transaction.amount), 0
            );

        const snapshot = {
            month: monthKey,
            revenue: monthlyData.revenue,
            transactions: monthlyData.transactionCount,
            balance: openingBalance + cumulativeNetBalance,
            customers: null
        };

        const existingIndex = dashboardData.monthlyHistory.findIndex(
            item => item.month === monthKey
        );

        if (existingIndex !== -1) {
            dashboardData.monthlyHistory[existingIndex] = snapshot;
        } else {
            dashboardData.monthlyHistory.push(snapshot);
        }

        console.log("Monthly snapshot synchronized:", snapshot);

    } else {

        console.log(
            `Snapshot skipped: ${monthKey} is before the opening date.`
        );
    }

    saveMonthlyHistory();
}

// ====================================
// UPDATE MONTHLY COMPARISONS
// ====================================

function updateMonthlyComparisons() {

    const today = new Date();

    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;

    const todayDate = [
        currentYear,
        String(currentMonth).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    // Identify the previous calendar month
    const previousDate = new Date(
        currentYear,
        currentMonth - 2,
        1
    );

    const previousYear = previousDate.getFullYear();
    const previousMonth = previousDate.getMonth() + 1;

    const previousMonthKey =
        `${previousYear}-${String(previousMonth).padStart(2, "0")}`;

    // Calculate current month data
    const currentData = getMonthlyTransactionData(
        currentYear,
        currentMonth
    );

    // Retrieve previous month snapshot
    const previousSnapshot = dashboardData.monthlyHistory.find(
        snapshot => snapshot.month === previousMonthKey
    );

    // Calculate Revenue variation
    const revenueChange = calculatePercentageChange(
        currentData.revenue,
        previousSnapshot?.revenue
    );

    // Calculate Transactions variation
    const transactionsChange = calculatePercentageChange(
        currentData.transactionCount,
        previousSnapshot?.transactions
    );

    // Calculate current cumulative balance
    const openingDate = dashboardData.balanceOpeningDate;
    const openingBalance = dashboardData.stats.balance;

    const currentCumulativeBalance = dashboardData.transactions
        .filter(transaction =>
            transaction.date >= openingDate &&
            transaction.date <= todayDate &&
            transaction.status === "Completed"
        )
        .reduce((total, transaction) =>
            total + Number(transaction.amount), 0
        );

    const currentBalance =
        openingBalance + currentCumulativeBalance;

    // Calculate Balance variation
    const balanceChange = calculatePercentageChange(
        currentBalance,
        previousSnapshot?.balance
    );

    // Display comparisons
    displayPercentageChange(
        elements.revenueChange,
        revenueChange
    );

    displayPercentageChange(
        elements.transactionsChange,
        transactionsChange
    );

    displayPercentageChange(
        elements.balanceChange,
        balanceChange
    );

    // Customer history is not implemented yet
    displayPercentageChange(
        elements.customersChange,
        null
    );
}

  // ====================================
    // 4. RENDER TRANSACTION TABLE
    // ====================================

    let displayedTransactions = [...dashboardData.transactions];

    function renderTransactions(transactions) {

        if (!elements.transactionsBody) return;

        elements.transactionsBody.replaceChildren();

        if (transactions.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent = "No transactions found.";
            cell.style.textAlign = "center";

            row.appendChild(cell);
            elements.transactionsBody.appendChild(row);

        } else {

            transactions.forEach(transaction => {

                const row = document.createElement("tr");

                const nameCell = document.createElement("td");
                nameCell.textContent = transaction.name;
                // Customer cell
               const customerCell = document.createElement("td");

               const associatedCustomer = dashboardData.customers.find(
                customer => customer.id === transaction.customerId
                   );

                 customerCell.textContent = associatedCustomer
                ? associatedCustomer.name
                  : "—";
                const dateCell = document.createElement("td");
                dateCell.textContent = formatDate(transaction.date);

                const typeCell = document.createElement("td");
                typeCell.textContent = transaction.type;

                const statusCell = document.createElement("td");
                const statusBadge = document.createElement("span");

                statusBadge.className =
                    "status " + transaction.status.toLowerCase();

                statusBadge.textContent = transaction.status;

                statusCell.appendChild(statusBadge);

                const amountCell = document.createElement("td");
                amountCell.textContent =
                    formatCurrency(transaction.amount);

                amountCell.classList.add(
                    transaction.amount >= 0
                        ? "amount-positive"
                        : "amount-negative"
                );
// Actions cell
const actionsCell = document.createElement("td");
actionsCell.className = "transaction-actions-cell";

// Edit button
const editButton = document.createElement("button");
editButton.type = "button";
editButton.className = "edit-transaction-btn";
editButton.textContent = "Edit";
editButton.dataset.action = "edit";
editButton.dataset.id = transaction.id;

// Delete button
const deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.className = "delete-transaction-btn";
deleteButton.textContent = "Delete";
deleteButton.dataset.action = "delete";
deleteButton.dataset.id = transaction.id;

actionsCell.append(editButton, deleteButton);
                row.append(
                nameCell,
                customerCell,
                dateCell,
                typeCell,
                statusCell,
                amountCell,
                actionsCell
                );
                elements.transactionsBody.appendChild(row);
            });
        }

        if (elements.tableFooter) {
            elements.tableFooter.textContent =
                `Showing ${transactions.length} of ${dashboardData.transactions.length} transactions`;
        }
    }


    // ====================================
    // 5. SEARCH TRANSACTIONS
    // ====================================

    function searchTransactions(query) {

        const normalizedQuery = query.trim().toLowerCase();

        displayedTransactions = dashboardData.transactions.filter(
            transaction => {

                                const associatedCustomer = dashboardData.customers.find(
                    customer => customer.id === transaction.customerId
                );

                const customerName = associatedCustomer
                    ? associatedCustomer.name.toLowerCase()
                    : "";

                return (
                    transaction.name.toLowerCase().includes(normalizedQuery) ||
                    transaction.id.toLowerCase().includes(normalizedQuery) ||
                    transaction.type.toLowerCase().includes(normalizedQuery) ||
                    transaction.category.toLowerCase().includes(normalizedQuery) ||
                    transaction.status.toLowerCase().includes(normalizedQuery) ||
                    customerName.includes(normalizedQuery)
                );
            }
        );

        renderTransactions(displayedTransactions);
    }

    if (elements.search) {

        elements.search.addEventListener("input", function () {
            searchTransactions(this.value);
        });
    }
// ====================================
// 5.0.1. EDIT AND DELETE TRANSACTIONS
// ====================================

if (elements.transactionsBody) {

    elements.transactionsBody.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const transactionId = button.dataset.id;

        // Find selected transaction
        const transaction = dashboardData.transactions.find(
            item => item.id === transactionId
        );

        if (!transaction) return;

        // EDIT TRANSACTION
        if (action === "edit") {

            openEditTransactionModal(transaction);

        }

        // DELETE TRANSACTION
        if (action === "delete") {

            const confirmed = confirm(
                `Are you sure you want to delete "${transaction.name}"?`
            );

            if (!confirmed) return;

            const transactionIndex =
                dashboardData.transactions.findIndex(
                    item => item.id === transactionId
                );

            if (transactionIndex === -1) return;

            dashboardData.transactions.splice(transactionIndex, 1);
            // Save changes
             saveTransactions();
             refreshTransactionViews();

            console.log("Transaction deleted:", transactionId);
        }
    });
}
    // ====================================
    // 5.1. ADD TRANSACTION MODAL
    // ====================================
function openTransactionModal() {

    if (!elements.modal) return;

    // Reset editing mode
    editingTransactionId = null;

    // Reset form
    elements.transactionForm.reset();
    // Load registered customers
    populateTransactionCustomers();
    // Restore Add mode labels
    elements.modalTitle.textContent = "Add Transaction";
    elements.saveButton.textContent = "Save Transaction";

    // Set today's date
    elements.transactionDate.value =
        new Date().toISOString().split("T")[0];

    // Open modal
    elements.modal.classList.add("active");
    elements.modal.setAttribute("aria-hidden", "false");

    elements.transactionId.focus();
}
   
function openEditTransactionModal(transaction) {
 
    if (!elements.modal || !transaction) return;

    editingTransactionId = transaction.id;
    // Load customers and restore the associated customer
    populateTransactionCustomers(transaction.customerId || "");
    // Update modal title and button
    elements.modalTitle.textContent = "Edit Transaction";
    elements.saveButton.textContent = "Update Transaction";

    // Fill form with existing transaction data
    elements.transactionId.value = transaction.id;
    elements.transactionName.value = transaction.name;
    elements.transactionCategory.value = transaction.category;
    elements.transactionDate.value = transaction.date;
    elements.transactionType.value = transaction.type;
    elements.transactionStatus.value = transaction.status;

    // Display amount as a positive number in the form
    elements.transactionAmount.value = Math.abs(transaction.amount);

    // Open modal
    elements.modal.classList.add("active");
    elements.modal.setAttribute("aria-hidden", "false");

    elements.transactionName.focus();
}
    function closeTransactionModal() {

        if (!elements.modal) return;

        elements.modal.classList.remove("active");
        elements.modal.setAttribute("aria-hidden", "true");
    }
function closeTransactionModal() {

    if (!elements.modal) return;

    elements.modal.classList.remove("active");
    elements.modal.setAttribute("aria-hidden", "true");
}
// ====================================
// 5.2. ADD CUSTOMER MODAL
// ====================================

function openCustomerModal() {

    if (!elements.customerModal || !elements.customerForm) return;

    // Reset editing mode
    editingCustomerId = null;

    // Restore Add mode labels
    elements.customerModal.querySelector("#customer-modal-title").textContent =
        "Add Customer";

    elements.customerForm.querySelector(
        'button[type="submit"]'
    ).textContent = "Save Customer";
  
     // Reset form
      elements.customerForm.reset();
    // Open modal
    elements.customerModal.classList.add("active");
    elements.customerModal.setAttribute("aria-hidden", "false");

    elements.customerName.focus();
}
function openEditCustomerModal(customer) {

    if (!elements.customerModal || !customer) return;

    // Set editing mode
    editingCustomerId = customer.id;

    // Update modal labels
    elements.customerModal.querySelector("#customer-modal-title").textContent =
        "Edit Customer";

    elements.customerForm.querySelector(
        'button[type="submit"]'
    ).textContent = "Update Customer";

    // Fill form with existing customer data
    elements.customerName.value = customer.name;
    elements.customerEmail.value = customer.email;

    // Open modal
    elements.customerModal.classList.add("active");
    elements.customerModal.setAttribute("aria-hidden", "false");

    elements.customerName.focus();
}
function closeCustomerModal() {

    if (!elements.customerModal) return;

    elements.customerModal.classList.remove("active");
    elements.customerModal.setAttribute("aria-hidden", "true");
 }
   
    // Open modal
    if (elements.addButton) {
        elements.addButton.addEventListener(
            "click",
            openTransactionModal
        );
    }
  // Open Customer modal
  if (elements.addCustomerButton) {
    elements.addCustomerButton.addEventListener(
        "click",
        openCustomerModal
    );
  }
   // Close Customer modal with X
  if (elements.closeCustomerModalButton) {
    elements.closeCustomerModalButton.addEventListener(
        "click",
        closeCustomerModal
    );
}

// Close Customer modal with Cancel
if (elements.cancelCustomerButton) {
    elements.cancelCustomerButton.addEventListener(
        "click",
        closeCustomerModal
    );
}

// Close Customer modal by clicking outside
if (elements.customerModal) {
    elements.customerModal.addEventListener("click", function(event) {

        if (event.target === elements.customerModal) {
            closeCustomerModal();
        }

    });
}

// Close Customer modal with Escape
document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        elements.customerModal &&
        elements.customerModal.classList.contains("active")
    ) {
        closeCustomerModal();
    }

     });
     // Save new customer
if (elements.customerForm) {

    elements.customerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = elements.customerName.value.trim();
        const email = elements.customerEmail.value.trim().toLowerCase();

        // Check for duplicate email
        

     const emailExists = dashboardData.customers.some(customer =>
      customer.id !== editingCustomerId &&
       String(customer.email || "").trim().toLowerCase() === email
     );

         if (emailExists) {
        alert("A customer with this email address already exists.");
         elements.customerEmail.focus();
        return;
     }

        // Update existing customer
         if (editingCustomerId !== null) {

         const existingCustomer = dashboardData.customers.find(
        customer => customer.id === editingCustomerId
         );

        if (!existingCustomer) {
        alert("Customer not found.");
        return;
        }

        // Update customer information
        existingCustomer.name = name;
        existingCustomer.email = email;

         console.log("Customer updated:", existingCustomer);

           } else {

         // Create new customer
       const newCustomer = {
        id: generateCustomerId(),
        name: name,
        email: email,
        registrationDate: new Date().toISOString().split("T")[0]
     };

     // Add customer
     dashboardData.customers.unshift(newCustomer);

     console.log("Customer added:", newCustomer);

     }

         // Save and refresh
      saveCustomers();

      renderCustomers(
      elements.customerSearch
        ? elements.customerSearch.value
        : ""
     );
        // Close modal
        closeCustomerModal();
        elements.customerForm.reset();

        console.log("Customer added:", newCustomer);

    });

}
    // Close modal with X
    if (elements.closeModalButton) {
        elements.closeModalButton.addEventListener(
            "click",
            closeTransactionModal
        );
    }

    // Close modal with Cancel
    if (elements.cancelModalButton) {
        elements.cancelModalButton.addEventListener(
            "click",
            closeTransactionModal
        );
    }

    // Close modal by clicking outside
    if (elements.modal) {
        elements.modal.addEventListener("click", function(event) {
            if (event.target === elements.modal) {
                closeTransactionModal();
            }
        });
    }

    // Close modal with Escape
    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            elements.modal &&
            elements.modal.classList.contains("active")
        ) {
            closeTransactionModal();
        }
    });
function generateCustomerId() {

    const existingNumbers = dashboardData.customers
        .map(customer => {
            const match = String(customer.id).match(/^CUS-(\d+)$/i);
            return match ? Number(match[1]) : 0;
        });

    const nextNumber = Math.max(0, ...existingNumbers) + 1;

    return `CUS-${String(nextNumber).padStart(4, "0")}`;
}
// ====================================
// 5.1. REFRESH TRANSACTION VIEWS
// ====================================

function refreshTransactionViews() {
    // Synchronize historical monthly snapshots
       closePreviousMonth();
    // Refresh financial statistics
       updateStatistics();
       // Refresh customer financial summary
       renderCustomerFinancialSummary();
    // Actualiser le tableau en conservant la recherche actuelle
    const currentQuery = elements.search
        ? elements.search.value
        : "";

       // Refresh transaction table
    searchTransactions(currentQuery);

    // Refresh transaction distribution
    if (typeof createDistributionChart === "function") {
        createDistributionChart();
    }

    // Refresh revenue analytics
    if (typeof createRevenueChart === "function") {

        const periodSelector = document.getElementById("revenue-period");

        const selectedPeriod = periodSelector
            ? Number(periodSelector.value)
            : 30;

        createRevenueChart(selectedPeriod);
    }

    console.log("Transaction views synchronized successfully.");
}
// ====================================
// 5.1.1. RESET DEMO DATA
// ====================================

if (elements.resetDemoButton) {

    elements.resetDemoButton.addEventListener("click", function() {

        const confirmed = window.confirm(
            "Are you sure you want to restore the original demo transactions? All custom changes will be lost."
        );

        if (!confirmed) {
            return;
        }

        // Restore original demo transactions
        dashboardData.transactions = JSON.parse(
            JSON.stringify(demoTransactions)
        );

        // Clear search field
        if (elements.search) {
            elements.search.value = "";
        }

        // Save restored transactions
        saveTransactions();

        // Refresh table and charts
        refreshTransactionViews();

        console.log("Demo transactions restored successfully.");

    });

}
    // ====================================
    // 5.2. SAVE NEW TRANSACTION
    // ====================================

    if (elements.transactionForm) {

        elements.transactionForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const id = elements.transactionId.value.trim();
            const name = elements.transactionName.value.trim();
            const customerId = elements.transactionCustomer.value || "";
            const category = elements.transactionCategory.value;
            const date = elements.transactionDate.value;
            const type = elements.transactionType.value;
            const status = elements.transactionStatus.value;
            const enteredAmount = Number(elements.transactionAmount.value);

            // Validate transaction ID
            if (!id) {
                alert("Please enter a transaction ID.");
                elements.transactionId.focus();
                return;
            }

            // Check duplicate ID, excluding the transaction being edited
            const duplicateId = dashboardData.transactions.some(
                transaction =>
                    transaction.id.toLowerCase() === id.toLowerCase() &&
                    transaction.id !== editingTransactionId
            );

            if (duplicateId) {
                alert("This transaction ID already exists.");
                elements.transactionId.focus();
                return;
            }

            // Validate amount
            if (!Number.isFinite(enteredAmount) || enteredAmount <= 0) {
                alert("Please enter a valid amount greater than zero.");
                elements.transactionAmount.focus();
                return;
            }

            // Apply correct amount sign
            const amount = type === "Expense"
                ? -enteredAmount
                : enteredAmount;

            // Prepare transaction data
            const transactionData = {
                  id,
                  name,
                  customerId,
                  category,
                  date,
                  type,
                  status,
                  amount
                };

            // EDIT MODE
            if (editingTransactionId !== null) {

                const transactionIndex =
                    dashboardData.transactions.findIndex(
                        transaction =>
                            transaction.id === editingTransactionId
                    );

                if (transactionIndex === -1) {
                    alert("Transaction not found.");
                    return;
                }

                dashboardData.transactions[transactionIndex] =
                    transactionData;
                 // Save changes
                 saveTransactions();
                console.log("Transaction updated:", transactionData);

            } else {

                // ADD MODE
                dashboardData.transactions.unshift(transactionData);
                 // Save changes
                 saveTransactions();
                 closeSidebar();
                console.log("New transaction added:", transactionData);
            }

            // Refresh table and charts
            refreshTransactionViews();

            // Reset editing mode
            editingTransactionId = null;

            // Reset form
            elements.transactionForm.reset();

            // Restore Add mode labels
            elements.modalTitle.textContent = "Add Transaction";
            elements.saveButton.textContent = "Save Transaction";

            // Close modal
            closeTransactionModal();

        });
    }


    // ====================================
    // 6. EXPORT CSV REPORT
    // ====================================

    function exportTransactions() {

        const headers = [
            "Transaction ID",
            "Transaction",
            "Customer",
            "Date",
            "Category",
            "Type",
            "Status",
            "Amount"
        ];

      const rows = displayedTransactions.map(transaction => [
         transaction.id,
          transaction.name,
         dashboardData.customers.find(
         customer => customer.id === transaction.customerId
         )?.name || "",
         transaction.date,
         transaction.category,
         transaction.type,
         transaction.status,
         transaction.amount.toFixed(2)
          ]);

        function escapeCSV(value) {

            const text = String(value);

            return '"' + text.replace(/"/g, '""') + '"';
        }

        const csvContent = [
            headers,
            ...rows
        ].map(row => row.map(escapeCSV).join(",")).join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "fincore-transactions.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }
    // ====================================
    // EXPORT CUSTOMER FINANCIAL SUMMARY
    // ====================================

    function exportCustomerFinancialSummary() {

        const headers = [
            "Customer",
            "Transactions",
            "Total Income",
            "Total Expenses",
            "Net Total"
        ];
              let grandTotalTransactions = 0;
              let grandTotalIncome = 0;
             let grandTotalExpenses = 0;
        const rows = dashboardData.customers.map(customer => {

            const customerTransactions = dashboardData.transactions.filter(
                transaction => transaction.customerId === customer.id
            );

            const completedTransactions = customerTransactions.filter(
                transaction => transaction.status === "Completed"
            );

            const totalIncome = completedTransactions
                .filter(transaction => transaction.type === "Income")
                .reduce((total, transaction) => total + transaction.amount, 0);

            const totalExpenses = completedTransactions
                .filter(transaction => transaction.type === "Expense")
                .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

            const netTotal = totalIncome - totalExpenses;
                        grandTotalTransactions += customerTransactions.length;
                        grandTotalIncome += totalIncome;
                        grandTotalExpenses += totalExpenses;

            return [
                customer.name,
                customerTransactions.length,
                totalIncome.toFixed(2),
                totalExpenses.toFixed(2),
                netTotal.toFixed(2)
            ];
        });
        const grandTotalNet = grandTotalIncome - grandTotalExpenses;

        rows.push([
            "GRAND TOTAL",
            grandTotalTransactions,
            grandTotalIncome.toFixed(2),
            grandTotalExpenses.toFixed(2),
            grandTotalNet.toFixed(2)
        ]);
        function escapeCSV(value) {
            const text = String(value);
            return '"' + text.replace(/"/g, '""') + '"';
        }

        const csvContent = [
            headers,
            ...rows
        ].map(row => row.map(escapeCSV).join(",")).join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "fincore-customer-financial-summary.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }
        if (elements.exportCustomerSummaryButton) {
        elements.exportCustomerSummaryButton.addEventListener(
            "click",
            exportCustomerFinancialSummary
        );
    }
    if (elements.exportButton) {

        elements.exportButton.addEventListener(
            "click",
            exportTransactions
        );
    }
// Clear customer transaction filter
if (elements.clearCustomerFilterButton) {

    elements.clearCustomerFilterButton.addEventListener("click", function () {

        // Clear search field
        if (elements.search) {
            elements.search.value = "";
        }

        // Restore all transactions
        displayedTransactions = [...dashboardData.transactions];

        renderTransactions(displayedTransactions);

        // Hide Clear Filter button
        elements.clearCustomerFilterButton.hidden = true;

    });
}

    // ====================================
    // 7. VIEW ALL TRANSACTIONS
    // ====================================

    if (elements.viewAllButton) {

        elements.viewAllButton.addEventListener("click", function () {

            if (elements.search) {
                elements.search.value = "";
            }

            searchTransactions("");

            document.getElementById("transactions")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
        });
    }


    // ====================================
    // 8. RESPONSIVE SIDEBAR
    // ====================================

    function closeSidebar() {

        elements.sidebar.classList.remove("open");

        elements.menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    if (elements.menuToggle && elements.sidebar) {

        elements.menuToggle.addEventListener("click", function () {

            const isOpen = elements.sidebar.classList.toggle("open");

            this.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.querySelectorAll(".nav-item").forEach(link => {

            link.addEventListener("click", function () {

                document.querySelectorAll(".nav-item").forEach(item => {
                    item.classList.remove("active");
                });

                this.classList.add("active");

                closeSidebar();
            });
        });

        document.addEventListener("click", function (event) {

            const clickedOutside =
                !elements.sidebar.contains(event.target) &&
                !elements.menuToggle.contains(event.target);

            if (
                clickedOutside &&
                window.innerWidth <= 850 &&
                elements.sidebar.classList.contains("open")
            ) {
                closeSidebar();
            }
        });
    }


    // ====================================
    // 9. DATE AND FOOTER
    // ====================================

    function updateDate() {

        const now = new Date();

        if (elements.currentDate) {

            elements.currentDate.textContent =
                new Intl.DateTimeFormat("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }).format(now);
        }

        if (elements.currentYear) {
            elements.currentYear.textContent = now.getFullYear();
        }
    }


    // ====================================
    // 10. INITIALIZE APPLICATION
    // ====================================

    function initializeApp() {

        updateStatistics();

        renderTransactions(displayedTransactions);

        updateDate();

        if (typeof initializeCharts === "function") {
            initializeCharts();
        }

        console.log("FinCore Dashboard initialized successfully.");
    }

    initializeApp();

});
