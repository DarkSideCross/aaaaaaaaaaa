const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const { requestOrders } = require('./requestOrders');
const { filterNewOrders } = require('./filterNewOrders');
const { getOrdersBD, setOrdersBD, setMotoboyOrdersBD, getResultBD, setResultBD, refreshOrdersWithdrawBD } = require('./acessBD').module;

const PORT = process.env.PORT || 3000;
const { SECONDS_TO_REQUEST } = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'config.json'), 'utf-8'));
const is_reset = process.argv[2];

const app = express();

app.set('views', path.resolve(__dirname, '../views'));
app.set('view engine', 'ejs');
app.use(express.static(path.resolve(__dirname, '../static')));
app.use(express.json());

app.get('/', async (req, res) => {
    const ORDERS_BD = await getOrdersBD();
    const ordersDelivery = ORDERS_BD.filter(order => order.type === 'ENTREGA');
    const ordersWithdraw = ORDERS_BD.filter(order => order.type === 'RETIRADA');

    res.render('index', { 
        ordersDelivery,
        ordersWithdrawLength: ordersWithdraw.length
    });
})

app.get('/refresh-orders', async (req, res) => {
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");

    res.flushHeaders?.();

    const idInterval = setInterval(async () => {
        const currentOrders = await requestOrders();
        const ORDERS_BD = await getOrdersBD();
        const newOrders = filterNewOrders(ORDERS_BD, currentOrders);
        await setOrdersBD(newOrders);
        
        const newOrdersDelivery = newOrders.filter(newOrder => newOrder.type === 'ENTREGA');
        res.write('event: tick\n');
        res.write(`data: ${JSON.stringify(newOrdersDelivery)}\n\n`);
    }, SECONDS_TO_REQUEST * 1000);

    req.on('close', () => {
        clearInterval(idInterval);
    })
})

app.post('orders-withdraw', (req, res) => {
    let responseJson = '';
    req.on('data', (chunk) => {
        responseJson += chunk;
    })

    req.on('end', async () => {
        const ordersWithdraw = JSON.parse(responseJson);
        const nonExistentOrders = await refreshOrdersWithdrawBD(ordersWithdraw);

        if (nonExistentOrders.length > 0) {
            res.json({
                sucess: false,
                nonExistentOrders
            })
            return;
        } 



        res.json({
            sucess: true,
            result
        })

    })
})

app.post('/update-status', (req, res) => {
    let responseJson = '';
    req.on('data', (chunk) => {
        responseJson += chunk;
    })

    req.on('end', async () => {
        const { id, status } = responseJson;

        const ORDERS_BD = await getOrdersBD();

        const targetOrder = ORDERS_BD.find(order => order.id === id);

        targetOrder.status 
    })
})

app.post('/motoboy', (req, res) => {
    let responseJson = '';
    req.on('data', (chunk) => {
        responseJson += chunk;
    })

    req.on('end', () => {
        const { id, motoboy } = JSON.parse(responseJson);
        setMotoboyOrdersBD(id, motoboy);
    })
})

if (is_reset === 'reset') {
    fs.writeFileSync(path.resolve(__dirname, './data/orders.json'), '[]', 'utf-8');
    fs.writeFileSync(path.resolve(__dirname, './data/result.json'), JSON.stringify({
        totalWithdraw: 0,
        totalDelivery: 0,
        total: 0
    }), 'utf-8');
    requestOrders().then(async orders => {
        await setOrdersBD(orders);
        
        app.listen(PORT, () => {
            console.log('Abrindo servidor na porta ' + PORT);
        });
    })
} else {
    console.log('Abrindo servidor sem resetar...');
    app.listen(PORT, () => {
        console.log('Abrindo servidor na porta ' + PORT);
    });
}
