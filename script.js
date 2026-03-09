// 1. ADD STOCK (Connects to the Database)

document
  .getElementById("formAdd")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = document.getElementById("addName").value;
    const qty = document.getElementById("addQty").value;
    alert("STOCK ADDED: Added" + qty + "kg of " + name);
  });

// 2. SELL STOCK (Cash Sale)
document.getElementById("formSell").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("sellName").value;
  const qty = document.getElementById("sellQty").value;
  alert("CASH SALE: Sold " + qty + "kg of " + name);
  this.reset();
});

// 3. CREDIT SALE (NIN Recording)
document.getElementById("formCredit").addEventListener("submit", function (e) {
  e.preventDefault();
  const buyer = document.getElementById("credBuyer").value;
  const nin = document.getElementById("credNIN").value;
  alert(
    "CREDIT RECORDED: " + buyer + " (NIN: " + nin + ") now has a debt record.",
  );
  this.reset();
});
//4.INVENTORY(Director)
document
  .getElementById("btnRefresh")
  .addEventListener("click", async function () {
    try {
      const response = await fetch("/api/get-stock");
      const data = await response.json();

      let display = "<ul>";
      data.forEach((item) => {
        display += "<li>" + item.itemName + ": " + item.quantity + "kg</li>";
      });
      display += "</ul>";

      document.getElementById("inventoryList").innerHTML = display;
    } catch (err) {
      alert("Could not load inventory. Is the server running?");
    }
  });
