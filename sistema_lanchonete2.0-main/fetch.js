fetch("https://orders-home-api.anota.ai/auth/order/home-production?page=1&check=1&limit=100", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "authorization": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NTRhOWMyMmM4OGQxODAwMTIwYTg3MWEiLCJpZHBhZ2UiOiI2NTRhOWMyMmIzYzkwNTAwMTI0OTRlMDkiLCJ0b2tlbmlkIjoiNjg3YWM1MDFhYzhlOTc3MDA2OTUyZTM4IiwiaWF0IjoxNzY5MjkzMjE3LCJhdWQiOiJhdXRoIiwiaXNzIjoic2Vzc2lvbi1hcGkifQ.Hj-t1AlAFb5hYApTDf0m9fEL_8bFIkzM7MITXhKE5S8",
    "priority": "u=1, i",
    "x-anota-page-id": "654a9c22b3c9050012494e09",
    "x-anota-session-id": "15a0864b-fecb-48ae-bd36-d39bbe8bab0e",
    "x-anota-url": "/main/orders",
    "x-anota-user-id": "654a9c22c88d1800120a871a",
  }
}).then(async response => {
    return await response.json();
}).then(res => {
    console.log(res.docs.filter(order => order.deliverymode === 'delivery').length);
})