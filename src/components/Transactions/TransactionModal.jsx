import { useState, useEffect } from 'react';
import Modal from '../UI/Modal';
import { categories } from '../../data/mockData';

const emptyForm = {
  date: new Date().toISOString().split('T')[0],
  amount: '',
  category: 'Food',
  type: 'expense',
  description: '',
  merchant: '',
};

export default function TransactionModal({ isOpen, onClose, onSubmit, transaction = null }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEditing = !!transaction;

  useEffect(() => {
    if (transaction) {
      setForm({
        date: transaction.date,
        amount: transaction.amount.toString(),
        category: transaction.category,
        type: transaction.type,
        description: transaction.description,
        merchant: transaction.merchant,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [transaction, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.date) newErrors.date = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      newErrors.amount = 'Enter a valid positive amount';
    if (!form.description.trim()) newErrors.description = 'Required';
    if (!form.merchant.trim()) newErrors.merchant = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, amount: Number(form.amount) });
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const inputClass = (field) =>
    `w-full bg-navy-800 border ${
      errors[field] ? 'border-red-400/40' : 'border-white/[0.06]'
    } text-white/70 text-[13px] rounded-lg px-3.5 py-2
    placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-cyan-400/20 focus:border-cyan-400/20 transition-colors font-sans`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Transaction' : 'Add Transaction'}>
      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="txn-date" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Date</label>
            <input id="txn-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass('date')} />
            {errors.date && <p className="text-[10px] text-red-400 mt-1">{errors.date}</p>}
          </div>
          <div>
            <label htmlFor="txn-type" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Type</label>
            <select id="txn-type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputClass('type')} >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="txn-amount" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Amount (₹)</label>
            <input id="txn-amount" type="number" placeholder="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={`${inputClass('amount')} font-mono`} min="1" />
            {errors.amount && <p className="text-[10px] text-red-400 mt-1">{errors.amount}</p>}
          </div>
          <div>
            <label htmlFor="txn-category" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Category</label>
            <select id="txn-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass('category')} >
              {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="txn-merchant" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Merchant</label>
          <input id="txn-merchant" type="text" placeholder="e.g., Amazon India" value={form.merchant} onChange={(e) => setForm({ ...form, merchant: e.target.value })} className={inputClass('merchant')} />
          {errors.merchant && <p className="text-[10px] text-red-400 mt-1">{errors.merchant}</p>}
        </div>

        <div>
          <label htmlFor="txn-description" className="block text-[10px] text-white/35 mb-1 font-sans uppercase tracking-[0.08em]">Description</label>
          <input id="txn-description" type="text" placeholder="e.g., Monthly grocery shopping" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass('description')} />
          {errors.description && <p className="text-[10px] text-red-400 mt-1">{errors.description}</p>}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button type="button" onClick={onClose} className="px-3.5 py-2 text-[12px] text-white/40 hover:text-white/60 rounded-lg hover:bg-white/[0.04] transition-colors">
            Cancel
          </button>
          <button type="submit" className="px-5 py-2 text-[12px] font-semibold text-navy-900 bg-cyan-400 rounded-lg hover:bg-cyan-500 transition-colors">
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
