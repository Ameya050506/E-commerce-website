import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CreditCard, MapPin, Lock, Plus, Check, QrCode, Banknote } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import axiosClient from '../api/axiosClient';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');
  const [processing, setProcessing] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Payment Form Fields
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('');

  // New Address Form State
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phone: '',
    streetAddress: '',
    city: '',
    state: '',
    zipCode: '',
    isDefault: true
  });

  const fetchAddresses = async () => {
    try {
      const res = await axiosClient.get('/users/addresses');
      setAddresses(res.data);
      if (res.data.length > 0 && !selectedAddress) {
        setSelectedAddress(res.data[0].id);
      }
    } catch (err) {
      console.error('Failed to fetch addresses:', err);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleAddAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/users/addresses', newAddress);
      setShowAddressForm(false);
      setNewAddress({
        fullName: '',
        phone: '',
        streetAddress: '',
        city: '',
        state: '',
        zipCode: '',
        isDefault: true
      });
      const updatedRes = await axiosClient.get('/users/addresses');
      setAddresses(updatedRes.data);
      if (res.data.id) {
        setSelectedAddress(res.data.id);
      }
    } catch (err) {
      console.error('Failed to add address:', err);
      alert('Could not save address. Please check fields.');
    }
  };

  // Order Calculations
  const subtotal = items.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);
  const tax = subtotal * 0.18;
  const baseShipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const codFee = paymentMethod === 'Cash on Delivery' ? 15 : 0; // ₹15 COD handling fee
  const shippingTotal = baseShipping + codFee;
  const grandTotal = subtotal + tax + shippingTotal;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!selectedAddress) {
      alert('Please add and select a delivery address before proceeding.');
      return;
    }

    if (paymentMethod === 'Credit / Debit Card' && (!cardDetails.number || !cardDetails.cvv)) {
      alert('Please enter valid payment card details.');
      return;
    }

    if (paymentMethod === 'UPI / Google Pay' && !upiId) {
      alert('Please enter a valid UPI ID.');
      return;
    }

    setProcessing(true);
    try {
      const { data } = await axiosClient.post('/orders', {
        addressId: selectedAddress,
        items,
        totalAmount: grandTotal,
        taxAmount: tax,
        shippingAmount: shippingTotal,
        paymentMethod
      });

      setTimeout(() => {
        setProcessing(false);
        navigate(`/order-success?orderId=${data.orderId}&trackingId=${data.trackingId}`);
      }, 1200);
    } catch (err) {
      console.error('Order creation error:', err);
      setProcessing(false);
      alert('Failed to process order. Please try again.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Checkout Section */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Step 1: Address Selection */}
        <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <MapPin size={20} className="text-brand-orange" /> 1. Select Delivery Address
            </h2>
            <button
              onClick={() => setShowAddressForm(!showAddressForm)}
              className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1 bg-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg"
            >
              <Plus size={14} /> {showAddressForm ? 'Cancel' : 'Add New Address'}
            </button>
          </div>

          {/* New Address Form */}
          {showAddressForm && (
            <form onSubmit={handleAddAddressSubmit} className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase">Enter Shipping Address</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newAddress.fullName}
                  onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  required
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  required
                />
              </div>

              <input
                type="text"
                placeholder="Flat / House No. / Street Address / Area"
                value={newAddress.streetAddress}
                onChange={(e) => setNewAddress({ ...newAddress, streetAddress: e.target.value })}
                className="w-full bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                required
              />

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  required
                />
                <input
                  type="text"
                  placeholder="State"
                  value={newAddress.state}
                  onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  required
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  value={newAddress.zipCode}
                  onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                Save & Use This Address
              </button>
            </form>
          )}

          {/* Address List */}
          {addresses.length === 0 && !showAddressForm ? (
            <div className="text-center py-6 text-xs text-slate-500 bg-slate-50 dark:bg-slate-900 rounded-xl">
              No address saved. Click <strong>"+ Add New Address"</strong> above to enter your delivery details.
            </div>
          ) : (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                    selectedAddress === addr.id
                      ? 'border-brand-blue bg-blue-50/50 dark:bg-slate-800'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    value={addr.id}
                    checked={selectedAddress === addr.id}
                    onChange={() => setSelectedAddress(addr.id)}
                    className="mt-1 text-brand-blue"
                  />
                  <div className="text-xs flex-1">
                    <div className="font-bold text-slate-800 dark:text-slate-100">
                      {addr.full_name} ({addr.phone})
                    </div>
                    <div className="text-slate-500 mt-1">
                      {addr.street_address}, {addr.city}, {addr.state} - {addr.zip_code}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Step 2: Interactive Payment Gateway */}
        <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
            <CreditCard size={20} className="text-brand-orange" /> 2. Payment Method
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {[
              { id: 'Credit / Debit Card', label: 'Credit / Debit Card', icon: CreditCard },
              { id: 'UPI / Google Pay', label: 'UPI / Google Pay', icon: QrCode },
              { id: 'Cash on Delivery', label: 'Cash on Delivery (+₹15)', icon: Banknote }
            ].map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-2 ${
                    paymentMethod === method.id
                      ? 'border-brand-orange bg-orange-50/50 dark:bg-slate-800 text-brand-orange font-bold shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <Icon size={16} /> {method.label}
                </button>
              );
            })}
          </div>

          {/* Conditional Payment Input Forms */}
          {paymentMethod === 'Credit / Debit Card' && (
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase">Card Payment Details</h4>
              <input
                type="text"
                placeholder="Cardholder Name"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                className="w-full bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
              />
              <input
                type="text"
                placeholder="Card Number (e.g. 4532 •••• •••• 8901)"
                maxLength="19"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                className="w-full bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/YY"
                  maxLength="5"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                />
                <input
                  type="password"
                  placeholder="CVV"
                  maxLength="4"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                  className="bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'UPI / Google Pay' && (
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase">Enter Virtual Payment Address (VPA)</h4>
              <input
                type="text"
                placeholder="yourname@upi / Google Pay ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs rounded-lg dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-blue"
              />
              <p className="text-[11px] text-slate-400">A payment prompt will be sent to your UPI app on checkout.</p>
            </div>
          )}

          {paymentMethod === 'Cash on Delivery' && (
            <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-xl border border-amber-200 dark:border-amber-800/50 text-xs text-amber-800 dark:text-amber-200 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <Banknote size={16} /> Cash on Delivery Selected
              </p>
              <p className="text-[11px] text-amber-700 dark:text-amber-300">
                A nominal handling fee of <strong>₹15</strong> is applied for cash verification at delivery. Please pay exact cash to the delivery agent.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Summary Box */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-4 sticky top-24">
          <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-200 dark:border-slate-800 pb-3">
            Order Review
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Items Total</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>GST Tax (18%)</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Base Delivery</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {baseShipping === 0 ? 'FREE' : formatCurrency(baseShipping)}
              </span>
            </div>
            {codFee > 0 && (
              <div className="flex justify-between text-amber-600 dark:text-amber-400 font-semibold">
                <span>COD Handling Fee</span>
                <span>{formatCurrency(codFee)}</span>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex justify-between items-baseline">
            <span className="font-bold text-slate-900 dark:text-white text-sm">Payable Amount</span>
            <span className="font-extrabold text-brand-orange text-xl">{formatCurrency(grandTotal)}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={processing || !selectedAddress}
            className={`w-full font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg text-xs uppercase tracking-wider ${
              processing || !selectedAddress
                ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-brand-orange hover:bg-brand-orangeHover text-white'
            }`}
          >
            {processing ? 'Processing Payment...' : 'PAY NOW & PLACE ORDER'}
          </button>
        </div>
      </div>
    </div>
  );
}