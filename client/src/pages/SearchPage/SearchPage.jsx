import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { getListings } from '../../api/listings.js';
// styles

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get('page'));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ['listings', page],
    queryFn: () => getListings({ page }),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <p>Завантаження...</p>;
  if (isError) return <p>Помилка: {error.message}</p>;

  const { data: listings, meta } = data;

  if (listings.length === 0) {
    return (
      <section>
        <h1>Нічого не знайдено</h1>
        <p>Спробуйте змінити параметри пошуку.</p>
        <Link to="/search">Скинути параметри пошуку</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Сторінка пошуку: знайдено {meta.total} результатів</h1>

      <ul style={{ opacity: isFetching ? 0.5 : 1 }}>
        {listings.map((listing) => (
          <li key={listing.id}>
            <Link to={`/listings/${listing.id}`}>
              <img src={listing.pictureUrl} alt={listing.name} width="100" height="100" />
              <h3>{listing.name}</h3>
              <p>{listing.price}$ / ніч </p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="pagination">
        <button disabled={isFetching || page <= 1} onClick={() => setSearchParams({ page: page - 1 })}>
          Назад
        </button>
        <span>{isFetching ? '...' : `${page}/${meta.totalPages}`}</span>
        <button disabled={isFetching || page >= meta.totalPages} onClick={() => setSearchParams({ page: page + 1 })}>
          Далі
        </button>
      </div>
    </section>
  );
}
