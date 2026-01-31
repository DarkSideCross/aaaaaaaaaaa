async function calculateLines (orders) {
    const ordersWithdraw = orders.filter(order => order.type !== 'ENTREGA');
    const ordersDelivery = orders.filter(order => order.type === 'ENTREGA'); 
    const countWithdraw = ordersWithdraw.length;
    const countDelivery = ordersDelivery.length;
    return countWithdraw > countDelivery ? countWithdraw : countDelivery;
}

exports.calculateLines = calculateLines;