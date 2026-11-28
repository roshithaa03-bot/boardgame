/**
 * Board Game Hub - Order Tracking & Order Data Manager
 */

const ORDERS_STORAGE_KEY = 'bgh_orders_list';

// Tracking Status Pipeline
const ORDER_STAGES = [
    {
        key: 'placed',
        title: 'Order Placed',
        description: 'Your order has been placed and payment confirmed.',
        icon: '✓'
    },
    {
        key: 'packed',
        title: 'Packed & Dispatched',
        description: 'Items packed carefully and handed to courier partner.',
        icon: '📦'
    },
    {
        key: 'shipped',
        title: 'Out for Delivery',
        description: 'Courier agent is out for delivery to your shipping address.',
        icon: '🚚'
    },
    {
        key: 'delivered',
        title: 'Delivered',
        description: 'Package successfully delivered to recipient.',
        icon: '🏠'
    }
];

// Pre-seeded demo orders so tracking always has a working demonstration
function getInitialSampleOrders() {
    const today = new Date();
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);

    const estDelivery = new Date(today);
    estDelivery.setDate(today.getDate() + 2);

    return [
        {
            orderId: 'BGH-749201',
            createdAt: twoDaysAgo.toISOString(),
            status: 'shipped', // currently Out for Delivery
            statusText: 'Out for Delivery',
            courier: {
                partner: 'BlueDart Express',
                trackingNo: 'BD98274102IN',
                estimatedDelivery: estDelivery.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
            },
            customer: {
                fullName: 'Roshitha Sharma',
                phone: '9876543210',
                email: 'roshitha@example.com',
                address: 'Flat 402, Sunshine Heights, MG Road',
                city: 'Bengaluru',
                state: 'Karnataka',
                pincode: '560001'
            },
            payment: {
                method: 'UPI',
                modeLabel: 'UPI (Google Pay)',
                transactionId: 'UPI-TXN-90284102',
                status: 'Paid Online'
            },
            items: [
                {
                    id: 1,
                    name: 'Chess',
                    category: 'Strategy',
                    price: 499,
                    quantity: 1,
                    imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 2,
                    name: 'Ludo',
                    category: 'Family',
                    price: 299,
                    quantity: 1,
                    imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'
                }
            ],
            subtotal: 798,
            deliveryFee: 0,
            total: 798,
            timeline: [
                { stage: 'placed', time: twoDaysAgo.toLocaleString('en-IN'), note: 'Order placed via UPI' },
                { stage: 'packed', time: new Date(twoDaysAgo.getTime() + 86400000).toLocaleString('en-IN'), note: 'Packed at Bengaluru Central Fulfillment Center' },
                { stage: 'shipped', time: today.toLocaleString('en-IN'), note: 'Dispatched with courier partner BlueDart' }
            ]
        }
    ];
}

// Get all orders from storage
function getAllOrders() {
    try {
        const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (!stored) {
            const initial = getInitialSampleOrders();
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(stored);
    } catch (e) {
        console.error('Error reading orders from storage', e);
        return getInitialSampleOrders();
    }
}

// Get specific order by ID
function getOrderById(orderId) {
    if (!orderId) return null;
    const cleanId = orderId.toString().trim().toUpperCase();
    const orders = getAllOrders();
    return orders.find(o => o.orderId.toUpperCase() === cleanId) || null;
}

// Save or create new order
function saveOrder(order) {
    const orders = getAllOrders();
    const existingIndex = orders.findIndex(o => o.orderId === order.orderId);
    if (existingIndex > -1) {
        orders[existingIndex] = order;
    } else {
        orders.unshift(order);
    }
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return order;
}

// Advance stage for demo simulation
function advanceOrderStage(orderId) {
    const order = getOrderById(orderId);
    if (!order) return null;

    const stageKeys = ORDER_STAGES.map(s => s.key);
    const currentIndex = stageKeys.indexOf(order.status);

    if (currentIndex < stageKeys.length - 1) {
        const nextStage = stageKeys[currentIndex + 1];
        order.status = nextStage;
        order.statusText = ORDER_STAGES[currentIndex + 1].title;
        order.timeline.push({
            stage: nextStage,
            time: new Date().toLocaleString('en-IN'),
            note: ORDER_STAGES[currentIndex + 1].description
        });
        saveOrder(order);
        return order;
    }
    return order;
}

// Cancel order
function cancelOrder(orderId) {
    const order = getOrderById(orderId);
    if (!order) return false;
    order.status = 'cancelled';
    order.statusText = 'Cancelled';
    order.timeline.push({
        stage: 'cancelled',
        time: new Date().toLocaleString('en-IN'),
        note: 'Order was cancelled by the customer.'
    });
    saveOrder(order);
    return true;
}
