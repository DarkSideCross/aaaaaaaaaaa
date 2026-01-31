const fs = require('node:fs');
const path = require('node:path');
const pathResultJson = path.resolve(__dirname, './data/result.json');
const pathOrdersJson = path.resolve(__dirname, './data/orders.json');

async function getOrdersBD () {
    return JSON.parse(fs.readFileSync(pathOrdersJson, 'utf-8'));
}

async function setOrdersBD (orders) {
    const GLOBAL_ORDERS = await getOrdersBD();
    GLOBAL_ORDERS.push(...orders);
    fs.writeFileSync(pathOrdersJson, JSON.stringify(GLOBAL_ORDERS), 'utf-8');
}

async function setMotoboyOrdersBD (id, motoboy) {
    const GLOBAL_ORDERS = await getOrdersBD();
    for (let i = 0; i < GLOBAL_ORDERS.length; i++) {
        const currentOrder = GLOBAL_ORDERS[i];
        if (currentOrder.id === id) {
            currentOrder.motoboy = motoboy;
            fs.writeFileSync(pathOrdersJson, JSON.stringify(GLOBAL_ORDERS), 'utf-8');
            return;
        }
    }   
}

async function setResultBD (result) {
    const { totalWithdraw, totalDelivery, total } = result;
    const resultBD = await getResultBD();
    resultBD.totalWithdraw += totalWithdraw;
    resultBD.totalDelivery += totalDelivery;
    resultBD.total += total;
    fs.writeFileSync(pathResultJson, JSON.stringify(resultBD), 'utf-8');
}

async function getResultBD () {
    return JSON.parse(fs.readFileSync(pathResultJson, 'utf8'));
}

async function refreshOrdersWithdrawBD (currentOrdersWithdraw) {
    const ORDERS_BD = await getOrdersBD();

    const ordersWithdrawBD = ORDERS_BD.filter(order => order.type === 'RETIRADA');

    const nonExistentOrders = [];
    for(let i = 0; i < currentOrdersWithdraw.length; i++) {
        const currentOrderWithdraw = currentOrdersWithdraw[i];
        let nonExistOrder = true;
        for(let j = i; j < ordersWithdrawBD.length; j++) {
            const orderWithdrawBD = ordersWithdrawBD[j];

            if (orderWithdrawBD.id === currentOrderWithdraw.id) {
                orderWithdrawBD.total = currentOrderWithdraw.total;
                nonExistOrder = false;
                break;
            }
        }
        if (nonExistOrder) {
            nonExistentOrders.push({ id: currentOrderWithdraw.id });
        }
    }

    if (nonExistentOrders.length > 0) {
        return nonExistentOrders;
    }

    fs.writeFileSync(pathOrdersJson, JSON.stringify(ORDERS_BD), 'utf-8');
    return [];
}

async function updateStatus (id, status) {
    
}


exports.module = {
    getOrdersBD, 
    setOrdersBD,
    setMotoboyOrdersBD,
    getResultBD,
    setResultBD,
    refreshOrdersWithdrawBD
}