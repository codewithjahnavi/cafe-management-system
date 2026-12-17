const itemName = document.getElementById("itemName");
const itemCategory = document.getElementById("itemCategory");
const itemPrice = document.getElementById("itemPrice");

const addItemBtn = document.getElementById("addItemBtn");
const menuTableBody = document.getElementById("menuTableBody");
const orderItem = document.getElementById("orderItem");
const orderQuantity = document.getElementById("orderQuantity");
const customerName = document.getElementById("customerName");
const orderType = document.getElementById("orderType");
const tableNumber = document.getElementById("tableNumber");

const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderTableBody = document.getElementById("orderTableBody");
const tableNo = document.getElementById("tableNo");
const capacity = document.getElementById("capacity");
const tableStatus = document.getElementById("tableStatus");
const addTableBtn = document.getElementById("addTableBtn");
const tableRecordsBody = document.getElementById("tableRecordsBody");
const billOrderId = document.getElementById("billOrderId");
const billCustomer = document.getElementById("billCustomer");
const billAmount = document.getElementById("billAmount");

const generateBillBtn = document.getElementById("generateBillBtn");
const billSubtotal = document.getElementById("billSubtotal");
const billGST = document.getElementById("billGST");
const grandTotal = document.getElementById("grandTotal");
const printBillBtn = document.getElementById("printBillBtn");
const reportOrders = document.getElementById("reportOrders");
const reportRevenue = document.getElementById("reportRevenue");
const reportGST = document.getElementById("reportGST");
const salesTableBody = document.getElementById("salesTableBody");
const stockName = document.getElementById("stockName");
const stockQuantity = document.getElementById("stockQuantity");
const minimumStock = document.getElementById("minimumStock");
const addStockBtn = document.getElementById("addStockBtn");
const inventoryTableBody = document.getElementById("inventoryTableBody");
const totalOrders = document.getElementById("totalOrders");
const todaysSales = document.getElementById("todaysSales");
const totalCustomers = document.getElementById("totalCustomers");
const availableTables = document.getElementById("availableTables");
function saveMenuItems() {
    localStorage.setItem("menuItems", menuTableBody.innerHTML);
}

function attachDeleteEvent(button) {
    button.addEventListener("click", function () {
        button.closest("tr").remove();
        saveMenuItems();
    });
}

function loadMenuItems() {
    const savedItems = localStorage.getItem("menuItems");

    if (savedItems !== null) {
        menuTableBody.innerHTML = savedItems;
        menuTableBody.querySelectorAll("img").forEach(function(image) {
    image.remove();
});

       

        saveMenuItems();

        const deleteButtons = menuTableBody.querySelectorAll(".deleteBtn");

        deleteButtons.forEach(function (button) {
            attachDeleteEvent(button);
        });
    }
}
function loadOrderItems() {
    orderItem.innerHTML = '<option value="">Select Menu Item</option>';

    const rows = menuTableBody.querySelectorAll("tr");

    rows.forEach(function (row) {
        const name = row.cells[1].textContent;
        const price = Number(row.cells[3].textContent.replace("₹", ""));

        const option = document.createElement("option");

        option.value = name;
        option.textContent = `${name} - ₹${price}`;
        option.dataset.price = price;

        orderItem.appendChild(option);
    });
}
function saveOrders() {
    localStorage.setItem("orders", orderTableBody.innerHTML);
}
function loadTables() {
    const savedTables = localStorage.getItem("tables");

    if (savedTables !== null) {
        tableRecordsBody.innerHTML = savedTables;

        const deleteButtons = tableRecordsBody.querySelectorAll(".deleteTableBtn");

        deleteButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                button.closest("tr").remove();
                saveTables();
            });
        });
    }
}
function loadSalesReport() {

    const savedSales = JSON.parse(localStorage.getItem("sales") || "[]");

    salesTableBody.innerHTML = "";

    let totalRevenue = 0;
    let totalGST = 0;

    savedSales.forEach(function (sale) {

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${sale.date}</td>
            <td>${sale.orderId}</td>
            <td>${sale.customer}</td>
            <td>₹${sale.amount.toFixed(2)}</td>
        `;

        salesTableBody.appendChild(newRow);

        totalRevenue += sale.amount;
        totalGST += sale.gst;

    });

    reportOrders.textContent = savedSales.length;
    reportRevenue.textContent = "₹" + totalRevenue.toFixed(2);
    reportGST.textContent = "₹" + totalGST.toFixed(2);
}
function saveTables() {
    localStorage.setItem("tables", tableRecordsBody.innerHTML);
}
function loadOrders() {
    const savedOrders = localStorage.getItem("orders");

    if (savedOrders !== null) {
        orderTableBody.innerHTML = savedOrders;

        const deleteButtons = orderTableBody.querySelectorAll(".deleteOrderBtn");

        deleteButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                button.closest("tr").remove();
                saveOrders();
            });
        });
    }
}
addItemBtn.addEventListener("click", function () {

    const name = itemName.value;
    const category = itemCategory.value;
    const price = itemPrice.value;
    

    if (name === "" || category === "" || price === "") {
        alert("Please fill all fields");
        return;
    }

    const itemPriceValue = Number(price);

    if (itemPriceValue <= 0 || isNaN(itemPriceValue)) {
        alert("Please enter a valid price");
        return;
    }
    

    const existingItems = menuTableBody.querySelectorAll("tr");

    for (let row of existingItems) {
       if (row.cells[1].textContent.toLowerCase() === name.toLowerCase()) {
            alert("Item already exists");
            return;
        }
    }

    const newRow = document.createElement("tr");

   newRow.innerHTML = `
    <td>${name}</td>
    <td>${category}</td>
    <td>₹${itemPriceValue}</td>
    <td><button class="deleteBtn">Delete</button></td>
`;

    menuTableBody.appendChild(newRow);

    const deleteBtn = newRow.querySelector(".deleteBtn");
    attachDeleteEvent(deleteBtn);

    saveMenuItems();
   

    itemName.value = "";
    itemCategory.value = "";
    itemPrice.value = "";
});

placeOrderBtn.addEventListener("click", function () {

    const customer = customerName.value.trim();
    const type = orderType.value;
    const table = tableNumber.value;
    const selectedItem = orderItem.value;
    const quantity = Number(orderQuantity.value);

    if (customer === "" || type === "" || selectedItem === "") {
        alert("Please fill all required fields");
        return;
    }

    if (type === "Dine-in" && table === "") {
        alert("Please enter table number");
        return;
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity");
        return;
    }

    const selectedOption = orderItem.options[orderItem.selectedIndex];
    const totalAmount = Number(selectedOption.dataset.price) * quantity;

    const orderId = "ORD-" + Date.now();

    const newOrderRow = document.createElement("tr");

    newOrderRow.innerHTML = `
        <td>${orderId}</td>
        <td>${customer}</td>
        <td>${type}</td>
        <td>${type === "Dine-in" ? table : "Takeaway"}</td>
        <td>₹${totalAmount}</td>
        <td>Pending</td>
        <td><button class="deleteOrderBtn">Delete</button></td>
    `;

    orderTableBody.appendChild(newOrderRow);
    saveOrders();
    

    const deleteOrderBtn = newOrderRow.querySelector(".deleteOrderBtn");

    deleteOrderBtn.addEventListener("click", function () {
        newOrderRow.remove();
        saveOrders();
    });

    customerName.value = "";
    orderType.value = "";
    tableNumber.value = "";
    orderItem.value = "";
    orderQuantity.value = 1;

});
addTableBtn.addEventListener("click", function () {

    const number = tableNo.value;
    const seats = Number(capacity.value);
    const status = tableStatus.value;

    if (number === "" || capacity.value === "" || status === "") {
        alert("Please fill all fields");
        return;
    }

    if (Number(number) <= 0 || !Number.isInteger(Number(number))) {
        alert("Please enter a valid table number");
        return;
    }

    if (seats <= 0 || !Number.isInteger(seats)) {
        alert("Please enter a valid seating capacity");
        return;
    }
    const existingTables = tableRecordsBody.querySelectorAll("tr");

for (let row of existingTables) {
    if (row.cells[0].textContent === number) {
        alert("Table number already exists");
        return;
    }
}
    const newTableRow = document.createElement("tr");

newTableRow.innerHTML = `
    <td>${number}</td>
    <td>${seats}</td>
    <td>${status}</td>
    <td><button class="deleteTableBtn">Delete</button></td>
`;

tableRecordsBody.appendChild(newTableRow);
saveTables();
const deleteTableBtn = newTableRow.querySelector(".deleteTableBtn");

deleteTableBtn.addEventListener("click", function () {
    newTableRow.remove();
    saveTables();
});

});
billOrderId.addEventListener("input", function () {

    const orderId = billOrderId.value.trim();
    const orderRows = orderTableBody.querySelectorAll("tr");

    let orderFound = false;

    orderRows.forEach(function (row) {

        if (row.cells[0].textContent === orderId) {

            billCustomer.value = row.cells[1].textContent;

            billAmount.value = Number(
                row.cells[4].textContent.replace("₹", "")
            );

            orderFound = true;
        }
    });

    if (!orderFound) {
        billCustomer.value = "";
        billAmount.value = "";
    }

});

generateBillBtn.addEventListener("click", function () {

    const orderId = billOrderId.value.trim();
    const customer = billCustomer.value.trim();
    const subtotal = Number(billAmount.value);

    const orderRows = orderTableBody.querySelectorAll("tr");

    let orderFound = false;

    orderRows.forEach(function (row) {
        if (row.cells[0].textContent === orderId) {
            orderFound = true;
        }
    });

    if (!orderFound) {
        alert("Invalid Order ID");
        return;
    }

    if (customer === "" || billAmount.value === "") {
        alert("Please fill all billing details");
        return;
    }

    if (subtotal <= 0 || !Number.isFinite(subtotal)) {
        alert("Please enter a valid amount");
        return;
    }

    const gst = subtotal * 0.05;
    const total = subtotal + gst;

    billSubtotal.textContent = "₹" + subtotal.toFixed(2);
    billGST.textContent = "₹" + gst.toFixed(2);
    grandTotal.textContent = "₹" + total.toFixed(2);

    const savedSales = JSON.parse(localStorage.getItem("sales") || "[]");

    const existingSale = savedSales.some(function (sale) {
        return sale.orderId === orderId;
    });

    if (!existingSale) {

        const saleDate = new Date().toLocaleDateString();

        savedSales.push({
            date: saleDate,
            orderId: orderId,
            customer: customer,
            amount: total,
            gst: gst
        });

        localStorage.setItem("sales", JSON.stringify(savedSales));

        loadSalesReport();
    }

});

printBillBtn.addEventListener("click", function () {
    window.print();
});
printBillBtn.addEventListener("click", function () {

    window.print();

});
// Load saved items when the page opens
loadMenuItems();
loadOrderItems();
loadOrders();
loadTables();
loadSalesReport();
loadInventory();
updateDashboard();
function updateDashboard() {

    // Total Orders
    const orderRows = orderTableBody.querySelectorAll("tr");
    totalOrders.textContent = orderRows.length;

    // Today's Sales
    const savedSales = JSON.parse(localStorage.getItem("sales") || "[]");
    const today = new Date().toLocaleDateString();

    let todayTotal = 0;

    savedSales.forEach(function (sale) {
        if (sale.date === today) {
            todayTotal += sale.amount;
        }
    });

    todaysSales.textContent = "₹" + todayTotal.toFixed(2);

    // Total Customers
    const customers = new Set();

    orderRows.forEach(function (row) {
        customers.add(row.cells[1].textContent.trim());
    });

    totalCustomers.textContent = customers.size;

    // Available Tables
    const tableRows = tableRecordsBody.querySelectorAll("tr");
    let availableCount = 0;

    tableRows.forEach(function (row) {
        if (row.cells[2].textContent.trim().toLowerCase() === "available") {
            availableCount++;
        }
    });

    availableTables.textContent = availableCount;
}
function saveInventory() {
    localStorage.setItem("inventory", inventoryTableBody.innerHTML);
}
function loadInventory() {
    const savedInventory = localStorage.getItem("inventory");

    if (savedInventory !== null) {
        inventoryTableBody.innerHTML = savedInventory;

        const deleteButtons = inventoryTableBody.querySelectorAll(".deleteStockBtn");

        deleteButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                button.closest("tr").remove();
                saveInventory();
            });
        });
    }
}
addStockBtn.addEventListener("click", function () {

    const name = stockName.value.trim();
    const quantity = Number(stockQuantity.value);
    const minimum = Number(minimumStock.value);

    if (name === "" || stockQuantity.value === "" || minimumStock.value === "") {
        alert("Please fill all stock details");
        return;
    }

    if (quantity < 0 || minimum < 0) {
        alert("Quantity cannot be negative");
        return;
    }

    const status = quantity <= minimum ? "Low Stock" : "In Stock";

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${name}</td>
        <td>${quantity}</td>
        <td>${minimum}</td>
        <td>${status}</td>
        <td>
    <button class="updateStockBtn">Update</button>
    <button class="deleteStockBtn">Delete</button>
</td>
    `;

    inventoryTableBody.appendChild(newRow);
    const deleteStockBtn = newRow.querySelector(".deleteStockBtn");
const updateStockBtn = newRow.querySelector(".updateStockBtn");

updateStockBtn.addEventListener("click", function () {

    const newQuantity = prompt("Enter updated quantity:");

    if (newQuantity === null || newQuantity.trim() === "") {
        return;
    }

    const quantity = Number(newQuantity);

    if (!Number.isFinite(quantity) || quantity < 0) {
        alert("Please enter a valid quantity");
        return;
    }

    newRow.cells[1].textContent = quantity;

    const minimum = Number(newRow.cells[2].textContent);

    newRow.cells[3].textContent =
        quantity <= minimum ? "Low Stock" : "In Stock";

    saveInventory();
});
deleteStockBtn.addEventListener("click", function () {
    newRow.remove();
});
saveInventory();


    stockName.value = "";
    stockQuantity.value = "";
    minimumStock.value = "";

});