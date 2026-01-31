function filterNewOrders (oldOrders, currentOrders) {
    const newOrders = [];

    currentOrders.forEach(currentOrder => {
        let pushOrder = true;
        
        for (let i = 0; i < oldOrders.length; i++) {
            const oldOrder = oldOrders[i];
            if (currentOrder.id === oldOrder.id) {
                pushOrder = false;
                break;
            }
        }

        if (pushOrder) {
            newOrders.push(currentOrder);
        }
    })

    return newOrders;
}

exports.filterNewOrders = filterNewOrders;