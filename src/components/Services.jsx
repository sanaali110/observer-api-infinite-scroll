export const fetchData = async (page, limit) => {
  const url = `https://jsonplaceholder.typicode.com/comments?_page=${page}&_limit=${limit}&_offset=5`;

  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error);
  }
};
