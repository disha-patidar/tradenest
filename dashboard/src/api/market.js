import API from "./axios";

export const getQuote = async (symbol) => {
  const res = await API.get(`/market/quote/${symbol}`);
  return res.data.quote;
};
