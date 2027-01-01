'use client'
import { Product, Unit } from "@/types/product";
import useFitText from "@/lib/useFitText";

interface SmallLabelProps {
  product: Product;
}

export default function SmallLabel({ product }: SmallLabelProps) {
  const descriptionRef = useFitText<HTMLSpanElement>(product.description, 24, 10);

  return (
    <div 
      className="print-label-small border border-gray-300 p-2 bg-white print:border-black print:border-2 print:break-inside-avoid print:page-break-inside-avoid relative"
      style={{ backgroundImage: 'url(/etiqueta_pequena.png)' }}
    >
      {/* Header with Unit and Price */}
      <div className="flex justify-between flex-col items-end">
        <div className="flex flex-col items-end">
          <span className="text-3xl italic text-gray-900 print:text-black">
              {product.price}
            </span>
          <span className="text-xs items-end text-right font-medium text-gray-600 print:text-black">
            €/ {product.unit === Unit.KG ? 'kg' : 'un'}
          </span>
        </div>
      </div>

      {/* Product Description */}
      <div className="mb-3 flex items-center justify-center" style={{ height: '70px', width: '100%', backgroundColor: 'oklch(0.98 0 0)' }}>
        <span ref={descriptionRef} className="font-bold leading-tight text-gray-900 print:text-black text-center">
          {product.description.split('#').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </span>
      </div>
    </div>
  );
}