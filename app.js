
const whatsappNumber = "9647504340858";
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "1234";

const defaultProducts = [
  { code:"#10001", name:"Samsung Galaxy S26 Ultra", category:"Phones", price:"1,850,000 IQD", icon:"📱", details:"Black / White / 256GB / 512GB", seller:true },
  { code:"#10002", name:"iPhone 17 Pro Max", category:"Phones", price:"2,250,000 IQD", icon:"📱", details:"Natural / Black / 256GB / 512GB", seller:true },
  { code:"#20001", name:"HP Laptop Core i5", category:"Laptops", price:"650,000 IQD", icon:"💻", details:"8GB RAM / 256GB SSD", seller:true },
  { code:"#30001", name:"Samsung 25W Charger", category:"Accessories", price:"20,000 IQD", icon:"🔌", details:"Type-C Fast Charger", seller:true },
  { code:"#30002", name:"Bluetooth Earbuds", category:"Accessories", price:"35,000 IQD", icon:"🎧", details:"Wireless / Charging Case", seller:false },
  { code:"#40001", name:"iPhone Cover", category:"Covers", price:"10,000 IQD", icon:"📱", details:"Clear / Black / Shockproof", seller:false },
  { code:"#50001", name:"Screen Protector Glass", category:"Screens", price:"5,000 IQD", icon:"🛡️", details:"Clear Glass / Privacy Glass", seller:false },
  { code:"#60001", name:"TV Box 4K", category:"TV", price:"45,000 IQD", icon:"📺", details:"4K Streaming / HDMI", seller:false }
];

function getProducts(){
  const saved = localStorage.getItem("omranProducts");
  return saved ? JSON.parse(saved) : defaultProducts;
}
function saveProducts(items){ localStorage.setItem("omranProducts", JSON.stringify(items)); }
function getOrders(){ return JSON.parse(localStorage.getItem("omranOrders") || "[]"); }
function saveOrders(orders){ localStorage.setItem("omranOrders", JSON.stringify(orders)); }
function renderIcon(icon){
  if(icon && icon.startsWith("http")) return `<img src="${icon}" alt="Product image">`;
  return icon || "📦";
}
function getProductByCode(code){
  return getProducts().find(p => p.code.toLowerCase() === (code || "").toLowerCase());
}
function openItem(code){
  location.href = "item.html?code=" + encodeURIComponent(code);
}
function moneyText(value){ return value || "Price not added"; }
function generateOrderId(){
  const now = new Date();
  return `ORD-${now.getFullYear()}-${Math.floor(1000 + Math.random()*9000)}`;
}
function getLocation(){
  const gpsInput = document.getElementById("gpsLink");
  if(!navigator.geolocation){ alert("GPS location is not supported on this device."); return; }
  gpsInput.value = "Getting location...";
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      gpsInput.value = `https://www.google.com/maps?q=${lat},${lng}`;
    },
    () => {
      gpsInput.value = "";
      alert("Location permission denied. Customer can write address manually.");
    }
  );
}
function sendOrder(){
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const itemCode = document.getElementById("itemCode").value.trim();
  const details = document.getElementById("details").value.trim();
  const address = document.getElementById("address").value.trim();
  const gps = document.getElementById("gpsLink").value.trim();
  if(!name || !phone || !itemCode || !address){
    alert("Please fill Name, Phone, Item ID Code, and Address.");
    return;
  }
  const orderId = generateOrderId();
  const order = {
    orderId, name, phone, itemCode, details, address, gps,
    status: "Create Request Order",
    date: new Date().toLocaleString()
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);

  const message =
`New Order - Omran Store

Order ID: ${orderId}
Status: Create Request Order

Customer Name: ${name}
Phone: ${phone}
Item ID Code: ${itemCode}

Details:
${details || "No details"}

Address:
${address}

Google Maps Location:
${gps || "No GPS location sent"}

Please confirm availability.`;

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
}
function statusSteps(){
  return [
    "Create Request Order",
    "Confirmed Order",
    "Preparing Order",
    "To Delivery Department",
    "In The Way For You",
    "Delivered Order"
  ];
}
function renderTimeline(status){
  const steps = statusSteps();
  const activeIndex = Math.max(0, steps.indexOf(status));
  return steps.map((s,i)=>`
    <div class="step ${i<=activeIndex ? "done":""}">
      <span class="circle">${i<=activeIndex ? "✓" : i+1}</span>${s}
    </div>
  `).join("");
}
