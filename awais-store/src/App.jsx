import { useState, useEffect } from "react";

function App() {
  const [customers, setCustomers] = useState(() => {
    return JSON.parse(localStorage.getItem("customers")) || [];
  });

  // CUSTOMER
  const [cName, setCName] = useState("");
  const [cPhone, setCPhone] = useState("");
  const [due, setDue] = useState("");
  const [paid, setPaid] = useState("");

  // ITEMS
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [itemQty, setItemQty] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const [search, setSearch] = useState("");

  // PAYMENT
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentIndex, setPaymentIndex] = useState(null);

  // INVOICE
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  // ➕ ITEM ADD
  const addItem = () => {
    if (!itemName || !itemPrice || !itemQty) return;

    setItems([
      ...items,
      {
        name: itemName,
        price: Number(itemPrice),
        qty: Number(itemQty),
      },
    ]);

    setItemName("");
    setItemPrice("");
    setItemQty("");
  };

  // ❌ ITEM DELETE
  const deleteItem = (i) => {
    setItems(items.filter((_, index) => index !== i));
  };

  // ✏️ ITEM EDIT START
  const startEdit = (i) => {
    const it = items[i];
    setItemName(it.name);
    setItemPrice(it.price);
    setItemQty(it.qty);
    setEditIndex(i);
  };

  // ✔️ SAVE EDIT
  const saveEdit = () => {
    const updated = [...items];

    updated[editIndex] = {
      name: itemName,
      price: Number(itemPrice),
      qty: Number(itemQty),
    };

    setItems(updated);

    setItemName("");
    setItemPrice("");
    setItemQty("");
    setEditIndex(null);
  };

  // ➕ ADD CUSTOMER
  const addCustomer = () => {
    if (!cName || !due) return;

    const d = Number(due);
    const p = Number(paid || 0);

    setCustomers([
      ...customers,
      {
        name: cName,
        phone: cPhone,
        due: d,
        paid: p,
        remaining: d - p,
        items: items,
      },
    ]);

    setCName("");
    setCPhone("");
    setDue("");
    setPaid("");
    setItems([]);
  };

  // ❌ DELETE CUSTOMER
  const deleteCustomer = (i) => {
    setCustomers(customers.filter((_, index) => index !== i));
  };

  // 💳 PAYMENT
  const addPayment = () => {
    if (paymentIndex === null || !paymentAmount) return;

    const updated = [...customers];
    const amount = Number(paymentAmount);

    updated[paymentIndex].paid += amount;
    updated[paymentIndex].remaining =
      updated[paymentIndex].due - updated[paymentIndex].paid;

    setCustomers(updated);

    setPaymentAmount("");
    setPaymentIndex(null);
  };

  // 📲 WHATSAPP REMINDER (FINAL PROFESSIONAL)
  const sendWhatsApp = (c) => {
    if (!c.phone) {
      alert("Phone number missing!");
      return;
    }

    const msg =
      `Assalam-o-Alaikum,\n\n` +
      `Main Awais Super Store se baat kar raha hoon.\n\n` +
      `Mohtaram ${c.name},\n\n` +
      `Aapka hamare store par remaining udhaar balance ${c.remaining} PKR hai.\n` +
      `Barah-e-karam jald az jald payment clear kar dein.\n\n` +
      `Shukriya 🙏`;

    const url = `https://wa.me/${c.phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1>🛒 Awais Super Store</h1>

      {/* SEARCH */}
      <input
        placeholder="🔎 Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* CUSTOMER FORM */}
      <h2>👨‍💼 Add Customer</h2>

      <div style={styles.form}>
        <input
          placeholder="Name"
          value={cName}
          onChange={(e) => setCName(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Phone (923xxxxxxxxx)"
          value={cPhone}
          onChange={(e) => setCPhone(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Due"
          type="number"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Paid"
          type="number"
          value={paid}
          onChange={(e) => setPaid(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* ITEMS */}
      <h3>🛒 Items</h3>

      <div style={styles.form}>
        <input
          placeholder="Item name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Price"
          type="number"
          value={itemPrice}
          onChange={(e) => setItemPrice(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Qty"
          type="number"
          value={itemQty}
          onChange={(e) => setItemQty(e.target.value)}
          style={styles.input}
        />

        {editIndex === null ? (
          <button onClick={addItem} style={styles.button}>
            ➕ Add Item
          </button>
        ) : (
          <button onClick={saveEdit} style={styles.button}>
            ✔ Save Edit
          </button>
        )}
      </div>

      {/* ITEM LIST */}
      {items.length > 0 && (
        <div style={styles.box}>
          <b>Items List:</b>

          {items.map((i, index) => (
            <div key={index} style={styles.itemRow}>
              <span>
                {i.name} - {i.qty} x {i.price}
              </span>

              <div>
                <button onClick={() => startEdit(index)} style={styles.editBtn}>
                  ✏️
                </button>

                <button onClick={() => deleteItem(index)} style={styles.delBtn}>
                  ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button onClick={addCustomer} style={styles.button}>
        💾 Save Customer
      </button>

      <hr />

      {/* CUSTOMER LIST */}
      <h2>👥 Customers</h2>

      <ul>
        {filtered.map((c, i) => (
          <li key={i} style={styles.customer}>
            <div onClick={() => setSelectedCustomer(c)} style={{ cursor: "pointer" }}>
              <b>{c.name}</b> | Due: {c.due} | Paid: {c.paid} | Remaining: {c.remaining}
            </div>

            <div>
              <button
                onClick={() => sendWhatsApp(c)}
                style={styles.waBtn}
              >
                📲 WhatsApp
              </button>

              <button
                onClick={() => setPaymentIndex(i)}
                style={styles.payBtn}
              >
                💳 Pay
              </button>

              <button
                onClick={() => setSelectedCustomer(c)}
                style={styles.viewBtn}
              >
                🧾 View
              </button>

              <button
                onClick={() => deleteCustomer(i)}
                style={styles.delete}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* PAYMENT MODAL */}
      {paymentIndex !== null && (
        <div style={styles.modal}>
          <div style={styles.box}>
            <h3>💳 Add Payment</h3>

            <input
              placeholder="Amount"
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              style={styles.input}
            />

            <button onClick={addPayment} style={styles.button}>
              ✔ Update
            </button>

            <button
              onClick={() => setPaymentIndex(null)}
              style={{ ...styles.button, background: "red" }}
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      )}

      {/* INVOICE */}
      {selectedCustomer && (
        <div style={styles.modal}>
          <div style={styles.box}>
            <h2>🧾 Invoice</h2>

            <p><b>Name:</b> {selectedCustomer.name}</p>
            <p><b>Phone:</b> {selectedCustomer.phone}</p>

            <hr />

            <b>Items:</b>
            {selectedCustomer.items?.map((it, i) => (
              <p key={i}>
                {it.name} - {it.qty} x {it.price}
              </p>
            ))}

            <hr />

            <p><b>Due:</b> {selectedCustomer.due}</p>
            <p><b>Paid:</b> {selectedCustomer.paid}</p>
            <p><b>Remaining:</b> {selectedCustomer.remaining}</p>

            <button onClick={() => window.print()} style={styles.button}>
              🖨️ Print
            </button>

            <button
              onClick={() => setSelectedCustomer(null)}
              style={{ ...styles.button, background: "red" }}
            >
              ❌ Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: 20, fontFamily: "Arial", background: "#f5f6fa" },
  form: { display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 },
  input: { padding: 8 },

  button: { padding: 8, background: "green", color: "white", border: "none" },

  customer: {
    display: "flex",
    justifyContent: "space-between",
    background: "white",
    padding: 10,
    marginBottom: 5,
    borderRadius: 5,
  },

  delete: { background: "red", color: "white", border: "none", padding: "4px 8px" },

  payBtn: { background: "#1976d2", color: "white", border: "none", padding: "4px 8px", marginRight: 5 },

  viewBtn: { background: "#555", color: "white", border: "none", padding: "4px 8px", marginRight: 5 },

  waBtn: { background: "#25D366", color: "white", border: "none", padding: "4px 8px", marginRight: 5 },

  search: { width: "100%", padding: 10, marginBottom: 10 },

  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  box: { background: "white", padding: 20, width: 350, borderRadius: 10 },

  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 5,
  },

  editBtn: {
    background: "#1976d2",
    color: "white",
    border: "none",
    marginRight: 5,
    padding: "2px 6px",
  },

  delBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "2px 6px",
  },
};

export default App;