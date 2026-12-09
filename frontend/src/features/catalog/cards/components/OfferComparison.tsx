import { useState } from 'react';
import { AddToCartButton } from '@/features/cart/components/AddToCartButton';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import type { CardDetailProduct } from '../types/card.types';

function OfferActions({ id, stock, name }: { id: number; stock: number; name: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <Button asChild variant="outline" className="min-h-8 px-2.5 py-1 text-xs">
        <Link to={'/products/' + id}>Ver oferta</Link>
      </Button>
      <FavoriteButton productId={id} name={name} compact />
      <AddToCartButton productId={id} stock={stock} name={name} available={stock > 0} compact />
    </div>
  );
}

function SellerLink({ seller }: { seller: CardDetailProduct['seller'] }) {
  return (
    <Link
      to={'/stores/' + seller.id}
      className="wrap-anywhere font-semibold text-primary hover:underline"
    >
      {seller.storeName}
    </Link>
  );
}

export function OfferComparison({
  offers,
  cardName,
}: {
  offers: CardDetailProduct[];
  cardName: string;
}) {
  const [language, setLanguage] = useState('');
  const [condition, setCondition] = useState('');
  const [ascending, setAscending] = useState(true);
  const languages = [...new Set(offers.map((offer) => offer.language))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  );
  const conditions = [...new Set(offers.map((offer) => offer.condition))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  );
  const matches = offers
    .filter(
      (offer) =>
        (!language || offer.language === language) && (!condition || offer.condition === condition),
    )
    .sort((a, b) => (Number(a.price) - Number(b.price)) * (ascending ? 1 : -1) || a.id - b.id);

  return (
    <section
      id="ofertas"
      aria-labelledby="offer-heading"
      tabIndex={-1}
      className="scroll-mt-4 space-y-4"
    >
      <h2 id="offer-heading" className="text-xl font-bold tracking-tight sm:text-2xl">
        Ofertas de vendedores
      </h2>
      {!offers.length ? (
        <EmptyState message="Todavía no hay ofertas con stock para esta carta." />
      ) : (
        <>
          <div className="grid gap-3 rounded-panel border border-border bg-surface p-3 sm:grid-cols-3">
            <label className="grid min-w-0 gap-1 text-sm font-medium">
              Idioma
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="form-control border-border"
              >
                <option value="">Todos los idiomas</option>
                {languages.map((value) => (
                  <option value={value} key={value}>
                    {value.trim()}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid min-w-0 gap-1 text-sm font-medium">
              Condición
              <select
                value={condition}
                onChange={(event) => setCondition(event.target.value)}
                className="form-control border-border"
              >
                <option value="">Todas las condiciones</option>
                {conditions.map((value) => (
                  <option value={value} key={value}>
                    {value.trim()}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid min-w-0 gap-1 text-sm font-medium">
              Ordenar por precio
              <select
                value={ascending ? 'asc' : 'desc'}
                onChange={(event) => setAscending(event.target.value === 'asc')}
                className="form-control border-border"
              >
                <option value="asc">De menor a mayor</option>
                <option value="desc">De mayor a menor</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted">
            <p role="status">
              {matches.length} {matches.length === 1 ? 'oferta' : 'ofertas'}
            </p>
          </div>
          {!matches.length ? (
            <EmptyState message="Ninguna oferta coincide con estos filtros." />
          ) : (
            <>
              <div className="hidden overflow-x-auto rounded-panel border border-border bg-surface lg:block">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Comparación de ofertas con stock</caption>
                  <thead className="bg-muted-surface">
                    <tr>
                      {[
                        'Vendedor',
                        'Condición',
                        'Idioma',
                        'Stock',
                        'Precio unitario',
                        'Acciones',
                      ].map((label) => (
                        <th key={label} scope="col" className="px-4 py-3">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {matches.map((offer) => (
                      <tr key={offer.id}>
                        <th scope="row" className="px-4 py-2.5">
                          <SellerLink seller={offer.seller} />
                        </th>
                        <td className="px-4 py-2.5">{offer.condition.trim()}</td>
                        <td className="px-4 py-2.5">{offer.language.trim()}</td>
                        <td className="px-4 py-2.5">{offer.stock}</td>
                        <td className="px-4 py-2.5 font-bold whitespace-nowrap">
                          <PriceDisplay value={offer.price} />
                        </td>
                        <td className="px-4 py-2.5">
                          <OfferActions
                            id={offer.id}
                            stock={offer.stock}
                            name={cardName + ' · ' + offer.seller.storeName}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
                {matches.map((offer) => (
                  <li
                    key={offer.id}
                    className="space-y-3 rounded-panel border border-border bg-surface p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <SellerLink seller={offer.seller} />
                      <p className="shrink-0 font-bold text-primary">
                        <PriceDisplay value={offer.price} />
                      </p>
                    </div>
                    <dl className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <dt className="text-muted">Condición</dt>
                        <dd className="wrap-anywhere">{offer.condition.trim()}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Idioma</dt>
                        <dd className="wrap-anywhere">{offer.language.trim()}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Stock</dt>
                        <dd>{offer.stock}</dd>
                      </div>
                    </dl>
                    <OfferActions
                      id={offer.id}
                      stock={offer.stock}
                      name={cardName + ' · ' + offer.seller.storeName}
                    />
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  );
}
