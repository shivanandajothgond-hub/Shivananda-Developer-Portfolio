import { useEffect, useState, type FormEvent } from 'react';
import { Check, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type ModalTab = 'overview' | 'demo';

interface ExpenseEntry {
  id: number;
  title: string;
  category: 'Food' | 'Travel' | 'Study' | 'Utilities';
  amount: number;
}

interface StudentRow {
  roll: string;
  label: string;
  attended: number;
  total: number;
  today: 'Present' | 'Absent';
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
}

const INITIAL_EXPENSES: ExpenseEntry[] = [
  { id: 1, title: 'Textbooks & Lab Notes', category: 'Study', amount: 420 },
  { id: 2, title: 'Campus Bus Pass', category: 'Travel', amount: 350 },
  { id: 3, title: 'Lunch & Tea', category: 'Food', amount: 140 },
];

const INITIAL_ATTENDANCE: StudentRow[] = [
  { roll: 'CS-101', label: 'Student Record 01', attended: 18, total: 20, today: 'Present' },
  { roll: 'CS-102', label: 'Student Record 02', attended: 15, total: 20, today: 'Present' },
  { roll: 'CS-103', label: 'Student Record 03', attended: 14, total: 20, today: 'Absent' },
  { roll: 'CS-104', label: 'Student Record 04', attended: 19, total: 20, today: 'Present' },
];

const FOODHUB_MENU: MenuItem[] = [
  { id: 'dosa', name: 'Masala Dosa', category: 'South Indian', price: 80 },
  { id: 'biryani', name: 'Vegetable Biryani', category: 'Mains', price: 160 },
  { id: 'wrap', name: 'Grilled Paneer Wrap', category: 'Quick Bites', price: 120 },
  { id: 'coffee', name: 'Filter Coffee', category: 'Beverages', price: 45 },
];

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  // Interactive Expense Tracker demo state
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(INITIAL_EXPENSES);
  const [expTitle, setExpTitle] = useState('');
  const [expCategory, setExpCategory] = useState<ExpenseEntry['category']>('Food');
  const [expAmount, setExpAmount] = useState('');
  const [expFilter, setExpFilter] = useState<'All' | ExpenseEntry['category']>('All');

  // Interactive Attendance demo state
  const [attendance, setAttendance] = useState<StudentRow[]>(INITIAL_ATTENDANCE);

  // Interactive FoodHub demo state
  const [cart, setCart] = useState<Record<string, number>>({ dosa: 1, coffee: 1 });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setOrderPlaced(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    const amt = Number(expAmount);
    if (!expTitle.trim() || !Number.isFinite(amt) || amt <= 0) return;
    setExpenses((prev) => [
      { id: Date.now(), title: expTitle.trim(), category: expCategory, amount: amt },
      ...prev,
    ]);
    setExpTitle('');
    setExpAmount('');
  };

  const filteredExpenses =
    expFilter === 'All' ? expenses : expenses.filter((item) => item.category === expFilter);
  const totalExpense = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  const toggleAttendanceStatus = (roll: string) => {
    setAttendance((prev) =>
      prev.map((row) => {
        if (row.roll !== roll) return row;
        const nextStatus = row.today === 'Present' ? 'Absent' : 'Present';
        const delta = nextStatus === 'Present' ? 1 : -1;
        return {
          ...row,
          today: nextStatus,
          attended: Math.max(0, Math.min(row.total, row.attended + delta)),
        };
      })
    );
  };

  const updateCart = (id: string, delta: number) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const cartTotal = FOODHUB_MENU.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.price, 0);
  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B111E] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium text-blue-400">
              {project.category}
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-400">{project.stack.join(' · ')}</span>
            </p>
            <h3 id="project-modal-title" className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0E1525] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div className="border-b border-slate-800/80 px-6 py-3 sm:px-8">
          <div className="inline-flex gap-1 rounded-lg border border-slate-800 bg-[#070B14] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Case Study
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'demo'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Interactive Demo
            </button>
          </div>
        </div>

        {/* Tab Body */}
        <div className="p-6 sm:p-8">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#070B14]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-blue-400">Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{project.summary}</p>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <h4 className="text-sm font-semibold text-white">Key Capabilities Implemented</h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#0E1525] p-5">
                <h4 className="text-xs font-semibold text-slate-400">Engineering Focus</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{project.architectureNote}</p>
              </div>
            </div>
          ) : (
            <div>
              {project.id === 'expense-tracker' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div>
                      <p className="text-xs font-medium text-blue-400">Interactive Simulation</p>
                      <h4 className="font-display text-lg font-bold text-white">Personal Expense Ledger</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">Filtered Total</p>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        ₹{totalExpense.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleAddExpense} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <input
                      type="text"
                      value={expTitle}
                      onChange={(e) => setExpTitle(e.target.value)}
                      placeholder="Expense description"
                      className="sm:col-span-5 rounded-lg border border-slate-700 bg-[#070B14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                    <select
                      value={expCategory}
                      onChange={(e) => setExpCategory(e.target.value as ExpenseEntry['category'])}
                      className="sm:col-span-3 rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="Food">Food</option>
                      <option value="Travel">Travel</option>
                      <option value="Study">Study</option>
                      <option value="Utilities">Utilities</option>
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={expAmount}
                      onChange={(e) => setExpAmount(e.target.value)}
                      placeholder="Amount (₹)"
                      className="sm:col-span-2 rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none tabular-nums"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </form>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['All', 'Food', 'Travel', 'Study', 'Utilities'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setExpFilter(cat)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          expFilter === cat
                            ? 'bg-blue-600 text-white'
                            : 'bg-[#0E1525] text-slate-300 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 bg-[#0E1525]">
                    {filteredExpenses.length === 0 ? (
                      <p className="p-5 text-center text-sm text-slate-400">No expenses in this category yet.</p>
                    ) : (
                      filteredExpenses.map((entry) => (
                        <div key={entry.id} className="flex items-center justify-between gap-4 px-4 py-3">
                          <div>
                            <p className="text-sm font-medium text-white">{entry.title}</p>
                            <p className="text-xs text-slate-400">{entry.category}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-sm font-medium text-slate-100 tabular-nums">
                              ₹{entry.amount.toLocaleString('en-IN')}
                            </span>
                            <button
                              type="button"
                              onClick={() => setExpenses((prev) => prev.filter((item) => item.id !== entry.id))}
                              aria-label={`Remove ${entry.title}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {project.id === 'attendance-system' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div>
                      <p className="text-xs font-medium text-blue-400">Interactive Simulation</p>
                      <h4 className="font-display text-lg font-bold text-white">Daily Session Attendance Grid</h4>
                    </div>
                    <p className="text-xs text-slate-400">Click status to toggle Present / Absent</p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-800/80 bg-[#0E1525]">
                    <table className="w-full min-w-[460px] text-left text-sm">
                      <thead className="border-b border-slate-800 text-xs text-slate-400">
                        <tr>
                          <th className="px-4 py-3 font-medium">Roll Code</th>
                          <th className="px-4 py-3 font-medium">Record</th>
                          <th className="px-4 py-3 font-medium">Attended</th>
                          <th className="px-4 py-3 font-medium">Rate</th>
                          <th className="px-4 py-3 text-right font-medium">Today</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {attendance.map((row) => {
                          const pct = Math.round((row.attended / row.total) * 100);
                          return (
                            <tr key={row.roll}>
                              <td className="px-4 py-3 font-mono text-xs text-slate-300 tabular-nums">{row.roll}</td>
                              <td className="px-4 py-3 text-slate-100">{row.label}</td>
                              <td className="px-4 py-3 font-mono text-xs text-slate-300 tabular-nums">
                                {row.attended} / {row.total}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums">
                                <span className={pct < 75 ? 'text-amber-300' : 'text-blue-400'}>{pct}%</span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => toggleAttendanceStatus(row.roll)}
                                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    row.today === 'Present'
                                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40 hover:bg-blue-600/30'
                                      : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'
                                  }`}
                                >
                                  {row.today}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {project.id === 'foodhub' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div>
                      <p className="text-xs font-medium text-blue-400">Interactive Simulation</p>
                      <h4 className="font-display text-lg font-bold text-white">FoodHub Menu &amp; Order Cart</h4>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white tabular-nums">
                      <ShoppingBag className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>
                        {cartCount} items · ₹{cartTotal}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {FOODHUB_MENU.map((dish) => {
                      const qty = cart[dish.id] ?? 0;
                      return (
                        <div
                          key={dish.id}
                          className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-[#0E1525] p-4"
                        >
                          <div>
                            <p className="text-xs text-blue-400">{dish.category}</p>
                            <p className="mt-0.5 text-sm font-semibold text-white">{dish.name}</p>
                            <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">₹{dish.price}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            {qty > 0 ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => updateCart(dish.id, -1)}
                                  aria-label={`Decrease ${dish.name} quantity`}
                                  className="h-9 w-9 rounded-md border border-slate-700 bg-[#070B14] text-sm font-semibold text-white hover:border-blue-500 cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="w-5 text-center font-mono text-xs text-white tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCart(dish.id, 1)}
                                  aria-label={`Increase ${dish.name} quantity`}
                                  className="h-9 w-9 rounded-md border border-slate-700 bg-[#070B14] text-sm font-semibold text-white hover:border-blue-500 cursor-pointer"
                                >
                                  +
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => updateCart(dish.id, 1)}
                                className="min-h-[36px] rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
                              >
                                Add
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-[#0E1525] p-4">
                    <div>
                      <p className="text-xs text-slate-400">Order Subtotal</p>
                      <p className="font-display text-xl font-bold text-white tabular-nums">₹{cartTotal}</p>
                    </div>

                    {orderPlaced ? (
                      <p className="text-sm font-medium text-blue-400">Order placed in demo preview.</p>
                    ) : (
                      <button
                        type="button"
                        disabled={cartCount === 0}
                        onClick={() => setOrderPlaced(true)}
                        className="min-h-[40px] rounded-lg bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-40 cursor-pointer"
                      >
                        Place Demo Order
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
