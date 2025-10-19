import { useEffect, useState, useRef, useCallback } from "react";
import { fetchData } from "../services";

const PostsList = () => {
  /**https://www.freecodecamp.org/news/infinite-scrolling-in-react/ */
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const observer = useRef();

  // This is not required because adding dependecy in useEffect means,
  // it will get called everytime when value of the page state changes.
  // useEffect(() => {
  //   fetchData(page);
  // }, [page]);

  const loadMorePosts = async () => {
    setLoading(true);
    const newPosts = await fetchData(page * 5, 5);
    setTimeout(() => {
      setPosts((prevPosts) => [...prevPosts, ...newPosts]);
      setLoading(false);
    }, 3000)
  };

  useEffect(() => {
    loadMorePosts();
  }, [page]);

  const lastPostElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading]
  );

  return (
    <div className="jobs">
      <h1>Posts</h1>
      {posts.map((item, index) => (
        <div
          className="jobItems"
          key={item.id}
          ref={posts.length === index + 1 ? lastPostElementRef : null}
        >
          <h3>Title: {item.name}</h3>
          <p>
            Email:
            <b>{item.email}</b>
          </p>
          <div>{item.body}</div>

        </div>
      ))}
      {loading && <p>Loading...</p>}
    </div>
  );
};

export default PostsList;
