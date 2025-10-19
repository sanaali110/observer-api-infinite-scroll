export const fetchData = async (start, limit) => {
  const url = `https://jsonplaceholder.typicode.com/comments?_start=${start}&_limit=${limit}`;

  try {
    const response = await fetch(url);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
  }
};
