import { useBundleStore } from '../../store/useBundleStore';
import { QuantityStepper } from '../ui/QuantityStepper';
import type { Step, Product, CartItem } from '../../types';
import { getProductImage } from '../../utils/imageLoader';
import carbonDeliveryImg from '../../assets/carbon_delivery.png';
import satisfactionImg from '../../assets/satisfaction.png';

export const ReviewPanel = ({ steps }: { steps: Step[]; }) => {
  const { items, updateQuantity, saveSystem } = useBundleStore();

  const allProducts = steps.flatMap(s => s.products);

  const getProduct = (productId: string) => allProducts.find(p => p.id === productId);

  const getItemPrice = (item: CartItem, product: Product) => {
    return (product.price * item.quantity);
  };
  const getItemComparePrice = (item: CartItem, product: Product) => {
    return ((product.compareAtPrice || product.price) * item.quantity);
  };

  const total = items.reduce((acc, item) => {
    const product = getProduct(item.productId);
    if (!product) return acc;
    return acc + getItemPrice(item, product);
  }, 0);

  const compareTotal = items.reduce((acc, item) => {
    const product = getProduct(item.productId);
    if (!product) return acc;
    return acc + getItemComparePrice(item, product);
  }, 0);

  const savings = compareTotal - total;

  // reorder steps to put 'plan' at the bottom
  const orderedSteps = [...steps].sort((a, b) => (a.id === 'plan' ? 1 : 0) - (b.id === 'plan' ? 1 : 0));

  return (
    <div className="bg-[#EDF4FF] p-4 rounded-xl flex flex-col sticky top-8 max-h-[calc(100vh-4rem)] overflow-hidden">
      <p className="text-sm text-gray-500 mb-2 font-medium flex-shrink-0">
        Review
      </p>
      <div className='ms-2 flex flex-col flex-1 overflow-hidden'>
        <div className="flex-shrink-0">
          <h2 className="text-xl font-black font-semibold mb-1">Your security system</h2>
          <p className="text-sm text-[#1F1F1FBF] mb-2 font-medium">Review your personalized protection system<br />designed to keep what matters most safe.</p>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-8 pr-2 mt-2">
          {orderedSteps.map(step => {
            const stepItems = items.filter(i => i.quantity > 0 && step.products.some(p => p.id === i.productId));
            if (stepItems.length === 0) return null;

            return (
              <div key={step.id}>
                <h3 className="text-[11px] font-bold text-[#A8B2BD] uppercase tracking-wider mb-2 mt-4 pt-4 border-t border-[#CED6DE] pb-2">
                  {step.id === 'protection' ? 'ACCESSORIES' : step.id}
                </h3>
                <div className="space-y-4">
                  {stepItems.map(item => {
                    const product = getProduct(item.productId);
                    if (!product) return null;
                    const variant = product.variants.find(v => v.id === item.variantId);

                    return (
                      <div key={`${item.productId}-${item.variantId}`} className="flex gap-3 items-center">
                        <div className="w-10 h-10 flex-shrink-0 bg-white rounded-md flex items-center justify-center p-1 border border-gray-100">
                          {product.image !== 'image-placeholder' ? (
                            <img src={getProductImage(product.image)} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                          ) : (
                            <div className="w-full h-full bg-gray-100 rounded"></div>
                          )}
                        </div>
                        <div className="flex-1 leading-tight">
                          <p className="font-bold text-sm text-gray-900">{product.title}</p>
                          {variant && <p className="text-xs text-gray-500">{variant.name}</p>}
                        </div>
                        <QuantityStepper value={item.quantity} onChange={(q) => updateQuantity(item.productId, q, item.variantId)} />
                        <div className="text-right ml-3 font-bold flex flex-col justify-center min-w-[50px]">
                          {product.compareAtPrice && <span className="text-[11px] text-gray-400 line-through">${(product.compareAtPrice * item.quantity).toFixed(2)}</span>}
                          <span className="text-sm text-indigo-700">{product.price === 0 ? 'FREE' : `$${(product.price * item.quantity).toFixed(2)}`}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 flex-shrink-0">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-emerald-500 text-emerald-500 flex items-center justify-center text-lg overflow-hidden p-1">
                <img src={carbonDeliveryImg} alt="Fast Shipping" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-sm">Fast Shipping</span>
            </div>
            <div className="text-right font-bold flex flex-col">
              <span className="text-[11px] text-gray-400 line-through">$5.99</span>
              <span className="text-sm text-indigo-700">FREE</span>
            </div>
          </div>

          <div className="flex justify-between items-end mb-2 ">
            <div className='md:w-16 '>
              <img src={satisfactionImg} alt="100% Wyze Satisfaction Guarantee" className="w-full h-full object-contain" />
            </div>
            <div className="text-right">
              <div className="inline-block bg-indigo-700 text-white text-[10px] font-bold px-3 py-1 rounded mb-2">
                as low as $19.19 / mo
              </div>
              <div className="flex items-center justify-end gap-2 text-3xl font-black tracking-tight">
                {savings > 0 && <span className="text-xl text-gray-400 line-through font-semibold">${compareTotal.toFixed(2)}</span>}
                <span className="text-indigo-700">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {savings > 0 && (
            <p className="text-center text-[11px] font-bold text-emerald-600 mb-1 bg-emerald-50 px-2 py-1 rounded">
              Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
            </p>
          )}

          <button className="w-full bg-[#4136F1] text-white py-4 rounded font-bold hover:bg-blue-800 transition-all">
            Checkout
          </button>
          <button onClick={saveSystem} className="w-full text-center mt-4 text-xs font-semibold text-gray-500 underline hover:text-gray-900 transition-colors">
            Save my system for later
          </button>
        </div>
      </div>
    </div>
  );
};