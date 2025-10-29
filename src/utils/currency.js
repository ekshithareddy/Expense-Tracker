export const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  JPY: '¥',
};

export const getCurrencySymbol = (currencyCode = 'INR') => {
  return currencySymbols[currencyCode] || '₹';
};

export const formatCurrency = (amount, currencyCode = 'INR') => {
  const symbol = getCurrencySymbol(currencyCode);
  const value = typeof amount === 'number' ? amount : 0;
  
  // Format for Indian numbering system if INR
  if (currencyCode === 'INR') {
    return `${symbol}${value.toLocaleString('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    })}`;
  }

  return `${symbol}${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};
