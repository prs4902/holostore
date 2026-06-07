import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check, Package, DollarSign, Tag, FileText, Image, Hash } from 'lucide-react';
import { toast } from '../../lib/toast';
import { CATEGORIES, type Category } from '../../lib/product-validation';

interface FormState {
  title: string;
  price: string;
  description: string;
  category: Category | '';
  imageUrl: string;
  stock: string;
}

interface ProductFormProps {
  mode?: 'add' | 'edit';
  productId?: number;
  initialData?: {
    title: string;
    price: string;
    description: string;
    category: string;
    imageUrl: string;
    stock: string;
  };
}

const emptyState: FormState = {
  title: '',
  price: '',
  description: '',
  category: '',
  imageUrl: '',
  stock: '0',
};

function GlassInput({
  id,
  label,
  value,
  onChange,
  type = 'text',
  icon: Icon,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  icon: React.FC<{ className?: string }>;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`
            w-full pl-11 pr-4 py-3.5 rounded-xl text-sm dark:text-white text-slate-900
            backdrop-blur-md bg-[var(--surface)] border outline-none
            transition-all duration-300
            placeholder:text-slate-500
            focus:bg-[var(--glass-hover-bg)] focus:border-holographic-cyan/40
            ${error
              ? 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              : 'border-[var(--glass-border)]'}
          `}
        />
      </div>
      {error && <p className="text-red-400 text-xs mt-1.5 pl-1">{error}</p>}
    </div>
  );
}

function GlassTextarea({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <div className="relative">
        <FileText className="absolute left-4 top-4 w-4 h-4 text-slate-500" />
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={`
            w-full pl-11 pr-4 py-3.5 rounded-xl text-sm dark:text-white text-slate-900 resize-none
            backdrop-blur-md bg-[var(--surface)] border outline-none
            transition-all duration-300
            placeholder:text-slate-500
            focus:bg-[var(--glass-hover-bg)] focus:border-holographic-cyan/40
            ${error
              ? 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              : 'border-[var(--glass-border)]'}
          `}
        />
      </div>
      {error && <p className="text-red-400 text-xs mt-1.5 pl-1">{error}</p>}
    </div>
  );
}

function GlassSelect({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <div className="relative">
        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`
            w-full pl-11 pr-4 py-3.5 rounded-xl text-sm dark:text-white text-slate-900 appearance-none
            backdrop-blur-md bg-[var(--surface)] border outline-none cursor-pointer
            transition-all duration-300
            focus:bg-[var(--glass-hover-bg)] focus:border-holographic-cyan/40
            ${!value ? 'text-slate-500' : ''}
            ${error
              ? 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              : 'border-[var(--glass-border)]'}
          `}
        >
          <option value="" className="dark:bg-slate-900 bg-white">Select a category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="dark:bg-slate-900 bg-white capitalize">
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>
      {error && <p className="text-red-400 text-xs mt-1.5 pl-1">{error}</p>}
    </div>
  );
}

// ── Live Preview Card ──
function LivePreview({ form }: { form: FormState }) {
  const hasImage = form.imageUrl.length > 0;
  const price = parseFloat(form.price);

  return (
    <motion.div
      layout
      className="glass-card overflow-hidden h-full flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-900/50">
        <AnimatePresence mode="wait">
          {hasImage ? (
            <motion.img
              key={form.imageUrl}
              src={form.imageUrl}
              alt="Preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full flex items-center justify-center"
            >
              <Package className="w-16 h-16 text-slate-700" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {form.category && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold text-holographic-cyan tracking-wider uppercase mb-1.5"
          >
            {form.category}
          </motion.span>
        )}

        <h3 className="text-base font-bold dark:text-white text-slate-900 mb-1.5 leading-tight min-h-[1.5rem]">
          {form.title || <span className="text-slate-600 font-normal italic">Product name...</span>}
        </h3>

        {form.description && (
          <p className="text-xs text-slate-500 line-clamp-2 mb-3">{form.description}</p>
        )}

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-black dark:text-white/90 text-slate-800">
            {!isNaN(price) && price > 0 ? `$${price.toFixed(2)}` : <span className="text-slate-600">$0.00</span>}
          </span>
          {form.stock && (
            <span className="text-xs text-slate-500">{form.stock} in stock</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Form ──
export const ProductForm: React.FC<ProductFormProps> = ({ mode = 'add', productId, initialData }) => {
  const [form, setForm] = useState<FormState>(
    initialData
      ? {
          title: initialData.title,
          price: initialData.price,
          description: initialData.description,
          category: (initialData.category as Category) || '',
          imageUrl: initialData.imageUrl,
          stock: initialData.stock,
        }
      : emptyState
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const isEdit = mode === 'edit';

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const updateField = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const payload = {
        ...form,
        price: parseFloat(form.price) || 0,
        stock: parseInt(form.stock) || 0,
        ...(isEdit ? { id: productId } : {}),
      };

      const endpoint = isEdit ? '/api/admin/edit-product' : '/api/admin/add-product';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 400) {
          toast.error(json.error || 'Please check your inputs and try again.');
        } else if (res.status === 401 || res.status === 403) {
          toast.error('You are not authorized to perform this action.');
        } else if (res.status === 404) {
          toast.error(json.error || 'Product not found.');
        } else if (res.status >= 500) {
          toast.error('Server error. Please try again later.');
        } else {
          toast.error(json.error || `Could not ${isEdit ? 'update' : 'add'} product.`);
        }
        triggerShake();
        return;
      }

      toast.success(isEdit ? `"${form.title}" updated successfully!` : `"${form.title}" added successfully!`);
      setSuccess(true);

      if (!isEdit) {
        setForm(emptyState);
      }

      setTimeout(() => setSuccess(false), 2500);
    } catch {
      toast.error('Server error. Please try again later.');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const successLabel = isEdit ? 'Product Updated!' : 'Product Added!';
  const loadingLabel = isEdit ? 'Saving Changes...' : 'Adding Product...';
  const idleLabel = isEdit ? 'Save Changes' : 'Add Product';

  return (
    <motion.div
      animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 lg:grid-cols-5 gap-8"
    >
        {/* Form — 3 columns */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl p-6 space-y-5">
              <GlassInput
                id="title"
                label="Product Name"
                value={form.title}
                onChange={updateField('title')}
                icon={Package}
                placeholder="e.g. Cyberpunk Jacket 2077"
                error={errors.title}
              />

              <div className="grid grid-cols-2 gap-4">
                <GlassInput
                  id="price"
                  label="Price ($)"
                  value={form.price}
                  onChange={updateField('price')}
                  type="number"
                  icon={DollarSign}
                  placeholder="299.00"
                  error={errors.price}
                />
                <GlassInput
                  id="stock"
                  label="Stock"
                  value={form.stock}
                  onChange={updateField('stock')}
                  type="number"
                  icon={Hash}
                  placeholder="0"
                  error={errors.stock}
                />
              </div>

              <GlassSelect
                id="category"
                label="Category"
                value={form.category}
                onChange={updateField('category')}
                error={errors.category}
              />

              <GlassTextarea
                id="description"
                label="Description"
                value={form.description}
                onChange={updateField('description')}
                placeholder="Brief product description..."
                error={errors.description}
              />

              <GlassInput
                id="imageUrl"
                label="Image URL"
                value={form.imageUrl}
                onChange={updateField('imageUrl')}
                icon={Image}
                placeholder="https://images.unsplash.com/..."
                error={errors.imageUrl}
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className={`
                w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-wider
                transition-all duration-300 flex items-center justify-center gap-2
                ${success
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : loading
                    ? 'bg-white/10 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-holographic-purple to-holographic-cyan text-white hover:shadow-lg hover:shadow-holographic-cyan/20'
                }
              `}
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.span key="success" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                    <Check className="w-4 h-4" /> {successLabel}
                  </motion.span>
                ) : loading ? (
                  <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> {loadingLabel}
                  </motion.span>
                ) : (
                  <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {idleLabel}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </div>

        {/* Live Preview — 2 columns */}
        <div className="lg:col-span-2">
          <div className="sticky top-28">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Live Preview</p>
            <LivePreview form={form} />
          </div>
        </div>
    </motion.div>
  );
};
