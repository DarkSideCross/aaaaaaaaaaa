function calculateResult (orders, calculateWithdraw) {
    const ordersDelivery = orders.filter(order => order.type === 'ENTREGA'); 
    const totalDelivery = ordersDelivery.reduce((acc, order) => acc + order.total, 0);
    
    let totalWithdraw = 0;
    if (calculateWithdraw) {
        const ordersWithdraw = orders.filter(order => order.type !== 'ENTREGA');
        totalWithdraw = ordersWithdraw.reduce((acc, order) => acc + order.total, 0);
    }

    return {
        totalDelivery: totalDelivery.toFixed(2),
        totalWithdraw: totalWithdraw.toFixed(2),
        total: (totalWithdraw + totalDelivery).toFixed(2)
    };
}

exports.calculateResult = calculateResult;