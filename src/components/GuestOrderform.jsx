import { useState } from "react";

const PRODUCTS = [
  "Lavender Honey Cake","Hazelnut Croissant","Brown Butter Choco Chip","Sourdough Loaf",
  "Strawberry Mille-Feuille","Almond Financiers","Matcha Shortbread","Olive Rosemary Focaccia",
  "Raspberry Eclair","Lemon Tart","Pistachio Biscotti","Multigrain Batard"
];

const EMPTY = { name:"", email:"", phone:"", address:"", city:"", pincode:"", product:"", notes:"", delivery:"standard" };

export default function GuestOrderForm({ onSubmit, loading }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())                    e.name    = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/))  e.email   = "Valid email required";
    if (!form.phone.match(/^\d{10}$/))         e.phone   = "10-digit phone required";
    if (!form.address.trim())                  e.address = "Address is required";
    if (!form.city.trim())                     e.city    = "City is required";
    if (!form.pincode.match(/^\d{6}$/))        e.pincode = "6-digit pincode required";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => { const n={...er}; delete n[e.target.name]; return n; });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Delivery Details</h2>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input className={`form-input ${errors.name?"error":""}`} name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Email *</label>
          <input className={`form-input ${errors.email?"error":""}`} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Phone *</label>
          <input className={`form-input ${errors.phone?"error":""}`} name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit number" maxLength={10} />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">City *</label>
          <input className={`form-input ${errors.city?"error":""}`} name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
          {errors.city && <span className="form-error">{errors.city}</span>}
        </div>
        <div className="form-group full">
          <label className="form-label">Address *</label>
          <input className={`form-input ${errors.address?"error":""}`} name="address" value={form.address} onChange={handleChange} placeholder="House/flat, street, area" />
          {errors.address && <span className="form-error">{errors.address}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Pincode *</label>
          <input className={`form-input ${errors.pincode?"error":""}`} name="pincode" value={form.pincode} onChange={handleChange} placeholder="6-digit pincode" maxLength={6} />
          {errors.pincode && <span className="form-error">{errors.pincode}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Delivery Type</label>
          <select className="form-select" name="delivery" value={form.delivery} onChange={handleChange}>
            <option value="standard">Standard (2-3 days)</option>
            <option value="express">Express (Same day +Rs.60)</option>
            <option value="pickup">Store Pickup (Free)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Add Extra Item</label>
          <select className="form-select" name="product" value={form.product} onChange={handleChange}>
            <option value="">None</option>
            {PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="form-group full">
          <label className="form-label">Special Instructions</label>
          <textarea className="form-textarea" name="notes" value={form.notes} onChange={handleChange} placeholder="Allergies, custom messages, special requests..." />
        </div>
      </div>
      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? <><span className="spinner" /> Processing...</> : "🎁 Place Order"}
      </button>
    </form>
  );
}
