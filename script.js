const phone = "38345350068"; // vendos numrin tend

let cart = [];
let total = 0;

function addToCart(name, price) {
  let found = cart.find(i => i.name === name);

  if(found) {
    found.qty++;
  } else {
    cart.push({name, price, qty:1});
  }

  total += price;
  updateCart();
  showNotification(name + " u shtua");
}

function updateCart() {
  document.getElementById("count").innerText =
    cart.reduce((a,b)=>a+b.qty,0);

  document.getElementById("total").innerText = total + "€";

  let list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach(item => {
    let div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      ${item.name} x${item.qty}
      <span class="remove" onclick="removeItem('${item.name}')">❌</span>
    `;
    list.appendChild(div);
  });
}

function removeItem(name) {
  let index = cart.findIndex(i => i.name === name);

  if(index > -1) {
    total -= cart[index].price * cart[index].qty;
    cart.splice(index,1);
    updateCart();
  }
}

function clearCart() {
  cart = [];
  total = 0;
  updateCart();
}

function sendOrder() {
  const table = document.getElementById("table").value;

  if(!table) {
    alert("Shkruaj numrin e tavolinës!");
    return;
  }

  if(cart.length === 0) {
    alert("Shporta është bosh!");
    return;
  }

  let message = `Tavolina: ${table}%0A`;
  message += "Porosia:%0A";

  cart.forEach(item => {
    message += `- ${item.name} x${item.qty} (${item.price}€)%0A`;
  });

  message += `%0ATotali: ${total}€`;

  window.open(`https://wa.me/${phone}?text=${message}`);
}

function filterMenu(type) {
  let items = document.querySelectorAll(".item");

  items.forEach(item => {
    if(type === "all") item.style.display = "block";
    else item.style.display =
      item.classList.contains(type) ? "block" : "none";
  });
}

function showNotification(text) {
  let n = document.createElement("div");
  n.innerText = text;

  n.style.position="fixed";
  n.style.bottom="20px";
  n.style.right="20px";
  n.style.background="gold";
  n.style.color="black";
  n.style.padding="10px";
  n.style.borderRadius="10px";

  document.body.appendChild(n);
  setTimeout(()=>n.remove(),1500);
}