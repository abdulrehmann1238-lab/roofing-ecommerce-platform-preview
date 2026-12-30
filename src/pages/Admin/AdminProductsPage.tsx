import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';
import { MANUFACTURERS } from '../../data/catalog';
import { formatCurrency } from '../../services/pricingEngine';
import type { MaterialCategory, RoofingProduct } from '../../types';

export function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useAppStore();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [manufacturerId, setManufacturerId] = useState('gaf');
  const [category, setCategory] = useState<MaterialCategory>('asphalt');
  const [priceAdjustment, setPriceAdjustment] = useState(1500);
  const [description, setDescription] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newProd: RoofingProduct = {
      id: `prod-${Date.now()}`,
      name,
      manufacturerId,
      category,
      materialId:
        category === 'asphalt'
          ? 'arch-shingles'
          : category === 'metal'
            ? 'standing-seam'
            : 'clay-tile',
      description: description || 'Custom architectural roofing product.',
      priceAdjustment,
      warrantyYears: 50,
      warrantyLabel: '50-Year Limited',
      availableColors: ['charcoal', 'weathered-wood', 'slate-gray'],
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      enabled: true,
    };
    addProduct(newProd);
    setShowModal(false);
    setName('');
    setDescription('');
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#282B29]">Product Catalog</h1>
          <p className="text-sm text-[#777A74]">
            Changes here immediately update the homeowner configurator.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-md bg-[#26352F] px-4 py-2 text-sm font-semibold text-[#F7F6F2]"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6E3DC] bg-[#F7F6F2] text-xs text-[#777A74]">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Manufacturer</th>
              <th className="px-4 py-3 font-medium">Price Adj.</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E3DC]">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold text-[#282B29]">{p.name}</td>
                <td className="px-4 py-3 capitalize text-[#777A74]">{p.category}</td>
                <td className="px-4 py-3">
                  {MANUFACTURERS.find((m) => m.id === p.manufacturerId)?.name || p.manufacturerId}
                </td>
                <td className="tabular-nums px-4 py-3 font-semibold">
                  {formatCurrency(p.priceAdjustment)}
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { enabled: !p.enabled })}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      p.enabled
                        ? 'bg-[#637D69]/15 text-[#637D69]'
                        : 'bg-[#B65D54]/15 text-[#B65D54]'
                    }`}
                  >
                    {p.enabled ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Enabled
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Disabled
                      </>
                    )}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => deleteProduct(p.id)}
                    className="text-[#777A74] hover:text-[#B65D54]"
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#282B29]/50 p-4">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-md space-y-4 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 shadow-xl"
          >
            <h2 className="font-heading text-lg font-bold">Add Roofing Product</h2>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">Product Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#777A74]">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MaterialCategory)}
                  className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                >
                  <option value="asphalt">Asphalt</option>
                  <option value="metal">Metal</option>
                  <option value="tile">Tile</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#777A74]">Manufacturer</label>
                <select
                  value={manufacturerId}
                  onChange={(e) => setManufacturerId(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                >
                  {MANUFACTURERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">Price Adjustment ($)</label>
              <input
                type="number"
                value={priceAdjustment}
                onChange={(e) => setPriceAdjustment(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-md border border-[#E6E3DC] px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#26352F] px-4 py-2 text-sm font-semibold text-[#F7F6F2]"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}
