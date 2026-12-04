import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { getListings } from '../../api/listings.js';
// styles

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ['listings', page],
    queryFn: () => getListings({ page }),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <p>Завантаження...</p>;
  if (isError) return <p>Помилка: {error.message}</p>;

  const { data: listings, meta } = data;

  return (
    <section>
      <h1>Сторінка пошуку: знайдено {meta.total} результатів</h1>

      <ul className="">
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
        <button disabled={page <= 1} onClick={() => setSearchParams({ page: page - 1 })}>
          Назад
        </button>
        <span>
          {page}/{meta.totalPages}
        </span>
        <button disabled={page >= meta.totalPages} onClick={() => setSearchParams({ page: page + 1 })}>
          Далі
        </button>
      </div>
    </section>
  );
}
