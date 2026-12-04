import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { getListing } from '../../api/listings.js';

export function ListingPage() {
  const { id } = useParams();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['listing', id],
    queryFn: () => getListing(id),
    retry: (count, err) => (!err.status || err.status >= 500) && count < 3,
  });

  if (isPending) return <p>Завантаження...</p>;

  if (isError) {
    return (
      <section>
        <h1>{error.status === 404 ? 'Оголошення не знайдено' : `Помилка ${error.message}`}</h1>
        <Link to="/search">Повернутися до пошуку</Link>
      </section>
    );
  }

  const listing = data.data;

  return (
    <article>
      <Link to="/search">Повернутися до пошуку</Link>
      <h1>{listing.name}</h1>
      <img src={listing.pictureUrl} alt={listing.name} width="600" height="400" />
      <p>
        {listing.neighbourhood} / {listing.roomType} / до {listing.accommodates} осіб{' '}
      </p>
      <p>
        {listing.rating}/5 | {listing.reviewsCount} відгуків
      </p>
      <p>${listing.price} /ніч </p>
    </article>
  );
}
