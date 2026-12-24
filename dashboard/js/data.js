
/* ========================================
   FINCORE - FINANCIAL DEMO DATA
   ======================================== */

const dashboardData = {

    // Monthly historical snapshots
    monthlyHistory: [],
       // Opening balance reference date
    balanceOpeningDate: "2026-12-01",
    // Financial statistics
    stats: {
        balance: 128450.00,
        revenue: 24850.00,
        transactions: 1284,
        customers: 856
    },
    // Registered customers
    customers: [],
    
    // Revenue history
    revenue: {
        7: {
            labels: [
                "Mon", "Tue", "Wed", "Thu",
                "Fri", "Sat", "Sun"
            ],
            values: [
                2800, 3400, 3100, 4200,
                3900, 4600, 5200
            ]
        },

        30: {
            labels: [
                "Week 1", "Week 2",
                "Week 3", "Week 4"
            ],
            values: [
                14500, 18200, 16700, 24850
            ]
        },

        90: {
            labels: [
                "Month 1", "Month 2", "Month 3"
            ],
            values: [
                48200, 56300, 72450
            ]
        }
    },

    // Transaction distribution
    distribution: {
        labels: [
            "Payments",
            "Transfers",
            "Subscriptions",
            "Refunds"
        ],

        values: [
            45,
            25,
            20,
            10
        ]
    },

    // Recent transactions
    transactions: [

        {
            id: "TXN-1001",
            name: "Website Development",
            category: "Payment",
            date: "2026-12-16",
            type: "Income",
            status: "Completed",
            amount: 2500.00
        },

        {
            id: "TXN-1002",
            name: "Cloud Hosting",
            category: "Subscription",
            date: "2026-12-15",
            type: "Expense",
            status: "Completed",
            amount: -149.00
        },

        {
            id: "TXN-1003",
            name: "Client Transfer",
            category: "Transfer",
            date: "2026-12-15",
            type: "Income",
            status: "Pending",
            amount: 1800.00
        },

        {
            id: "TXN-1004",
            name: "Software License",
            category: "Subscription",
            date: "2026-12-14",
            type: "Expense",
            status: "Completed",
            amount: -299.00
        },

        {
            id: "TXN-1005",
            name: "Product Refund",
            category: "Refund",
            date: "2026-12-13",
            type: "Expense",
            status: "Failed",
            amount: -85.00
        },

        {
            id: "TXN-1006",
            name: "Consulting Service",
            category: "Payment",
            date: "2026-12-12",
            type: "Income",
            status: "Completed",
            amount: 3200.00
        },

        {
            id: "TXN-1007",
            name: "Marketing Campaign",
            category: "Payment",
            date: "2026-12-11",
            type: "Expense",
            status: "Completed",
            amount: -450.00
        },

        {
            id: "TXN-1008",
            name: "Monthly Subscription",
            category: "Subscription",
            date: "2026-12-10",
            type: "Income",
            status: "Pending",
            amount: 99.00
        }

    ]

};
