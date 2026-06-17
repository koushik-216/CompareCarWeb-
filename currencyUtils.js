const USD_TO_INR = 83.24; // Exchange rate as of a recent date

export const formatIndianPrice = (usdPrice) => {
  const inrPrice = usdPrice * USD_TO_INR;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(inrPrice);
};

export const formatCompactPrice = (usdPrice) => {
  const inrPrice = usdPrice * USD_TO_INR;
  
  if (inrPrice >= 10000000) { // 1 crore or more
    return `₹${(inrPrice / 10000000).toFixed(2)} Cr`;
  } else if (inrPrice >= 100000) { // 1 lakh or more
    return `₹${(inrPrice / 100000).toFixed(2)} L`;
  } else {
    return `₹${Math.round(inrPrice).toLocaleString('en-IN')}`;
  }
};

export const formatUSDPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);
}; 