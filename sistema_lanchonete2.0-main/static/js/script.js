const totalTd = document.querySelector('.total');
const deliveryTd = document.querySelector('.delivery');
const withdrawTd = document.querySelector('.withdraw');
const deliveryTbody = document.querySelector("#tabela tbody");
const motoboysTds = [...document.querySelectorAll('.motoboys-td')];
const spanErrors = document.querySelector('#errors');

function adicionarLinha (ordersDelivery) {
    ordersDelivery.forEach(orderDelivery => {
      const tr = document.createElement("tr");

      const idDelivery = orderDelivery?.id || '';
      const totalDelivery = orderDelivery?.total.toFixed(2) || '';
      const status = orderDelivery?.status || '';
      const fee = orderDelivery?.fee || '';

      tr.innerHTML = `
          <td class="id-delivery ${ is_ifood ? 'ifood' : '' }">${ idDelivery }</td>
          <td class="total-delivery">${ totalDelivery }</td>
          <td class="motoboy" onclick="listenerMotoboy(event)">N/A</td>
          <td class="status">${ status }</td>
          <td class="fee">${ fee }</td>
      `;

      deliveryTbody.appendChild(tr);
    })
}

async function updateStatus (status) {
  const id = Number(this.parentNode.querySelector('.id-delivery').innerText);
  
  const response = await fetch('/update-status', {
    method: 'POST',
    body: JSON.stringify({ id, status })
  });

  if (response.status !== 200) {
    console.log('ERRO: UPDATESTATUS()');
    return;
  }

  if (status === 'PAGO') {
    this.innerText = status;    
  } else if (status === 'OK') {
    this.innerText = status;
  }

}

function listenerMotoboy (evt) {
  const motoboyTd = evt.target;
  const idDelivery = evt.target.parentNode.querySelector('.id-delivery').innerText;
  

  if (motoboyTd.querySelector('input') || !idDelivery) {
    return;
  }
  
  const motoboy = motoboyTd.innerText;
  motoboyTd.innerText = '';
  const input = document.createElement('input');
  input.value = motoboy === 'N/A' ? '' : motoboy; 
  input.addEventListener('blur', async (evt) => {
    const motoboyInput = input.value === '' ? 'N/A' : input.value;
    input.remove();
    motoboyTd.innerText = motoboyInput;
    const idDeliveryTd = motoboyTd.parentNode.querySelector('.id-delivery');
    const id = Number(idDeliveryTd.innerText);

    if (id) {
      await fetch('/motoboy', {
        method: 'POST',
        body: JSON.stringify({
          id,
          motoboy: motoboyInput
        })
      })
    }
  })
  motoboyTd.appendChild(input);
  input.focus()
}

document.addEventListener('DOMContentLoaded', () => {
  motoboysTds.forEach(motoboyTd => {
    motoboyTd.addEventListener('click', listenerMotoboy);
  })
})

const es = new EventSource("/refresh-orders");
es.addEventListener('tick', (e) => {
  const newOrdersDelivery = JSON.parse(e.data);

  adicionarLinha(newOrdersDelivery);
});





