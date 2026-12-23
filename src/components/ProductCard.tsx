import type { Product } from '@/lib/supabase';

const EMOJI: Record<string, string> = {
  'bus-la-paz':'🚌','bus-illimani':'🚐','bus-uyuni':'🏔️',
  'bus-morenada':'🎭','bus-fiesta':'🎉','avion-bolivia':'✈️',
  'micro-paceno':'🚐','minibus-paceno':'🚌','motociclista-paceno':'🏍️',
  'grupo-musical-andes':'🎵','nacimiento-andes-1':'🌟','nacimiento-andes-2':'🌟',
  'iman-balsa-andes':'🛶','ekeko-andes':'🎒','animales-andes':'🦙',
};

export default function ProductCard({ p, i }: { p: Product; i: number }) {
  const img = p.images?.[0];
  const low = p.stock <= 2;
  return (
    <article
      className="group relative bg-white rounded-2xl border shadow-sm overflow-hidden
                 transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1
                 animate-fade-up"
      style={{ animationDelay: `${i * 80}ms` }}
    >
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-sky-100 to-amber-100">
        {img ? (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-sky-50 to-amber-50 p-4">
            <img
              src={img}
              alt={p.name_es}
              className="max-h-40 max-w-40 object-contain drop-shadow-md
                         transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-7xl
                          transition-transform duration-500 group-hover:scale-110">
            {EMOJI[p.slug] ?? '🏺'}
          </div>
        )}
        {p.featured && (
          <span className="absolute top-3 left-3 text-xs font-bold bg-amber-400 text-amber-950
                           px-2 py-1 rounded-full shadow">★ Destacado</span>
        )}
      </div>
      <div className="p-4">
        <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-1 rounded">{p.route}</span>
        <h2 className="text-lg font-bold mt-2 leading-tight">{p.name_es}</h2>
        <p className="text-sm text-gray-500 italic">{p.name_en}</p>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{p.description_es}</p>
        <div className="flex items-end justify-between mt-3">
          <div>
            <span className="text-2xl font-extrabold text-sky-700">{p.price_bs} Bs</span>
            <span className="block text-xs text-gray-400">${p.price_usd} USD · {p.weight_kg} kg</span>
          </div>
          <span className={`text-xs font-semibold ${low ? 'text-red-600' : 'text-gray-500'}`}>
            {low ? `¡Últimas ${p.stock}!` : `Stock ${p.stock}`}
          </span>
        </div>
        <button className="mt-4 w-full rounded-xl bg-sky-700 text-white py-2 text-sm font-semibold
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-sky-800">
          Ver detalle →
        </button>
      </div>
    </article>
  );
}