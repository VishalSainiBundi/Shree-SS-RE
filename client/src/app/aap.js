function formatIndianPrice(price) {

  if (price >= 10000000) {
    return (price / 10000000).toFixed(1) + " Cr";
  }

  if (price >= 100000) {
    return (price / 100000).toFixed(1) + " Lac";
  }

  if (price >= 1000) {
    return (price / 1000).toFixed(1) + " K";
  }

  return price;
}

export default formatIndianPrice