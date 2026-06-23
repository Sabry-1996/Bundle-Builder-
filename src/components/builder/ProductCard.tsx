import { useState } from 'react';
import { useBundleStore } from '../../store/useBundleStore';
import type { Product } from '../../types';
import { QuantityStepper } from '../ui/QuantityStepper';
import { getProductImage } from '../../utils/imageLoader';

export const ProductCard = ({ product }: { product: Product; }) => {
  const { items, updateQuantity } = useBundleStore();
  const [activeVar, setActiveVar] = useState(product.variants[0]?.id || '');

  const item = items.find(i => i.productId === product.id && i.variantId === activeVar);
  const qty = item?.quantity || 0;

  return (
    <div className={`h-full p-4 rounded-2xl border-2 bg-white transition-all relative flex flex-col ${qty > 0 ? 'border-indigo-600 shadow-md' : 'border-transparent'}`}>
      {product.discount && (
        <span className="absolute top-4 left-4 text-[10px] font-bold bg-[#4136F1] text-white px-3 py-1 rounded-full z-10">{product.discount}</span>
      )}

      <div className="flex gap-2 h-full">
        <div className={`w-28 flex-shrink-0 ${product.discount ? 'pt-8' : ''}`}>
          {product.image !== 'image-placeholder' ? (
            <img src={getProductImage(product.image)} alt={product.title} className="w-full h-auto object-contain mix-blend-multiply" />
          ) : (
            <div className="w-full h-24 bg-gray-100 rounded-lg"></div>
          )}
        </div>

        <div className="flex-1 flex flex-col pt-1">
          <h3 className="font-bold text-[#1F1F1F] leading-tight mb-1">{product.title}</h3>
          <div className="flex-1 mb-4 pt-1">
            <p className="text-[11px] text-[#1F1F1FBF] leading-[1.4] m-0">
              {product.description}
              <a href={product.learnMoreUrl} className="text-[#4136F1] font-bold underline ml-1 hover:text-blue-800 transition-colors">
                Learn More
              </a>
            </p>
          </div>

          {product.variants.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {product.variants.map(v => (
                <button
                  key={v.id}
                  onClick={() => setActiveVar(v.id)}
                  className={`flex items-center gap-1.5 text-[10px] font-bold border rounded-md px-2 py-1 transition-all ${activeVar === v.id ? 'border-gray-900 bg-gray-50 shadow-sm' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                >
                  <img src={getProductImage(v.image)} alt={v.name} className="w-6 h-6 object-contain" />
                  {v.name}
                </button>
              ))}
            </div>
          )}

          <div className="flex justify-between items-end mt-auto pt-2">
            <QuantityStepper value={qty} onChange={(q) => updateQuantity(product.id, q, activeVar)} />
            <div className="font-black flex flex-col items-end leading-tight">
              {product.compareAtPrice && <span className="text-red-400 line-through text-[11px] font-bold">${product.compareAtPrice.toFixed(2)}</span>}
              <span className={`text-base ${product.price === 0 ? 'text-[#4136F1]' : 'text-gray-900'}`}>{product.price === 0 ? 'FREE' : `$${product.price.toFixed(2)}`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};