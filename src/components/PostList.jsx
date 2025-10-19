import { useEffect, useState, useRef, useCallback } from "react";
import { fetchData } from "./services";

const PostsList = () => {
  /**https://www.freecodecamp.org/news/infinite-scrolling-in-react/ */
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const observer = useRef();
  //console.log("FetchPosts mounted");

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const loadMorePosts = async () => {
    setLoading(true);
    const newPosts = await fetchData(page, 5);
    setPosts((prevPosts) => [...prevPosts, ...newPosts]);
    setLoading(false);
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
          {loading && <p>Loading...</p>}
        </div>
      ))}
    </div>
  );
};

export default PostsList;
