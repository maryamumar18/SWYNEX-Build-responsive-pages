const list = document.getElementById("list");
for (const service of services) {
      if (!service.name || !service.price || !service.duration_min) {
    list.innerHTML += `<div class="card">${service.service_id}: some information is missing</div>`;
    continue;
  }

  if (service.price < 0 || service.duration_min < 0) {
    list.innerHTML += `<div class="card">${service.service_id}: price or duration is not valid</div>`;
    continue;
  }
      list.innerHTML += `

    <div class="card">
        <h2>${service.name}</h2>
        <p>${service.service_id}</p>
        <p> Duration: ${service.duration_min} minutes</p>
        <p> Price: ${service.price}</p>
        <p> Available: ${service.available_slot}</p>
    </div>
    `;
}
