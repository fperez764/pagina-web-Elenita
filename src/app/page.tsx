import { supabase, Product } from '@/lib/supabase';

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
        {(products as Product[]).map((p) => (
          <article
            key={p.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 border"
          >
            <span className="text-xs font-semibold text-yellow-700 bg-yellow-50 px-2 py-1 rounded">
              {p.route}
            </span>
            <h2 className="text-xl font-bold mt-2">{p.name_es}</h2>
            <p className="text-sm text-gray-500 italic">{p.name_en}</p>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {p.description_es}
            </p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-2xl font-bold text-blue-700">
                {p.price_bs} Bs
              </span>
              <span className="text-xs text-gray-500">
                ${p.price_usd} USD · {p.weight_kg} kg
              </span>
            </div>
            <p className="text-xs mt-2 text-gray-500">
              Stock: {p.stock}{' '}
              {p.stock <= 2 && (
                <span className="text-red-600 font-semibold">
                  · ¡Últimas piezas!
                </span>
              )}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}