// Admin Script Logic
let orders = [];

function loadOrders() {
    orders = JSON.parse(localStorage.getItem('nexusmart_orders') || '[]');
    renderOrders();
}

function renderOrders() {
    const tbody = document.getElementById('orders-body');
    const emptyState = document.getElementById('empty-state');
    
    tbody.innerHTML = '';
    
    if(orders.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
        
        orders.forEach((order, index) => {
            let statusClass = 'pending';
            if(order.status === 'Dispatched') statusClass = 'dispatched';
            if(order.status === 'Delivered') statusClass = 'completed';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${order.orderId}</strong></td>
                <td>${order.date}</td>
                <td>${order.customer.name}<br><small>${order.customer.email}</small></td>
                <td><strong>$${order.total}</strong></td>
                <td><span class="badge ${statusClass}">${order.status}</span></td>
                <td>
                    <button class="action-btn" onclick="viewDetails(${index})">View Details</button>
                    ${order.status === 'Pending Dispatch' 
                        ? `<button class="action-btn dispatch-btn" onclick="dispatchOrder(${index})">Mark Dispatched</button>` 
                        : ''}
                </td>
            `;
            tbody.appendChild(tr);
        });
    }
}

function dispatchOrder(index) {
    if(confirm('Are you sure you want to mark this order as dispatched? The tracking status will be updated.')) {
        orders[index].status = 'Dispatched';
        saveOrders();
        renderOrders();
        
        // Show simulated tooltip
        alert("Order successfully marked as dispatched! In a real scenario, an automated email would now be sent to " + orders[index].customer.email);
    }
}

function saveOrders() {
    localStorage.setItem('nexusmart_orders', JSON.stringify(orders));
}

// Modal logic
const modal = document.getElementById('details-modal');

function viewDetails(index) {
    const order = orders[index];
    document.getElementById('modal-order-id').innerText = order.orderId;
    document.getElementById('mod-name').innerText = order.customer.name;
    document.getElementById('mod-email').innerText = order.customer.email;
    document.getElementById('mod-phone').innerText = order.customer.phone;
    document.getElementById('mod-address').innerText = order.customer.address;
    
    document.getElementById('mod-total').innerText = order.total;
    
    const itemsList = document.getElementById('mod-items-list');
    itemsList.innerHTML = '';
    order.items.forEach(item => {
        itemsList.innerHTML += `
            <div class="item-row">
                <span><strong>${item.name}</strong> x ${item.qty}</span>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `;
    });

    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

// Close on outside click
modal.addEventListener('click', (e) => {
    if(e.target === modal) {
        closeModal();
    }
});

// Settings Modal Logic
const settingsModal = document.getElementById('settings-modal');

function openSettings() {
    settingsModal.classList.add('active');
}

function closeSettings() {
    settingsModal.classList.remove('active');
}

function saveSettings() {
    const newName = document.getElementById('store-name-input').value;
    alert(`Configuration Saved Successfully! Store name updated to ${newName}.`);
    closeSettings();
}

settingsModal.addEventListener('click', (e) => {
    if(e.target === settingsModal) {
        closeSettings();
    }
});

document.addEventListener('DOMContentLoaded', loadOrders);
