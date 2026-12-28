export const DESTINATION_STARTING_PRICES_INR: Readonly<Record<string, number>> = {
  thailand: 11999,
  nepal: 8499,
  singapore: 16999,
  malaysia: 12999,
  dubai: 17999,
  maldives: 24999,
  himachal: 16826,
  goa: 4999,
  amarnath: 12499,
  ooty: 4999,
  kashmir: 8999,
  'golden-triangle': 11999,
  kerala: 8499,
  ladakh: 9399,
  andaman: 12500,
};

const DESTINATION_PRICE_SLUG_ALIASES: Readonly<Record<string, string>> = {
  'kullu-manali': 'himachal',
  'leh-ladakh': 'ladakh',
};

export const formatStartingPrice = (price: number | string): string => {
  const formattedPrice =
    typeof price === 'number'
      ? `₹${price.toLocaleString('en-IN')} per person`
      : price;

  return `Starting from ${formattedPrice}`;
};

export const getDestinationStartingPrice = (slug: string): string | undefined => {
  const pricingKey = DESTINATION_PRICE_SLUG_ALIASES[slug] ?? slug;
  const price = DESTINATION_STARTING_PRICES_INR[pricingKey];

  return typeof price === 'number' ? formatStartingPrice(price) : undefined;
};
