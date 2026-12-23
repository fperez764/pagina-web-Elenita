import { supabase, Product } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';

export default async function Home() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('featured', { ascending: false });

  if (error) {
    return (
      <main className="p-8 text-red-600">
        Error leyendo Supabase: {error.message}
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-2">¡Bolivia se mueve! 🚌</h1>
      <p className="text-gray-600 mb-8">
        Miniaturas de cerámica policromada hechas a mano en La Paz.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(products as Product[]).map((p, i) => (
          <ProductCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </main>
  );
}