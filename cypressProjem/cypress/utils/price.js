export function parsePrices($elements) {
  const prices = [...$elements].map((el) => {
    const text = el.innerText.replace(/[^0-9,]/g, "").replace(",", ".");
    return parseFloat(text);
  });

  return prices;
}
export function verifyPricesAscending(prices) {
  for (let i = 0; i < prices.length - 1; i++) {
    if (prices[i] > prices[i + 1]) {
      throw new Error(
        `Price sorting is incorrect! Index ${i}: ${prices[i]} > ${prices[i + 1]}`
      );
    }
  }
  return true;
}