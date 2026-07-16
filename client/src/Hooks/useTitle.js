import { useEffect } from "react";

const useTitle = (title) => {
  useEffect(() => {
    document.title = `Wee Enterprise | ${title}`;
  }, [title]);
};

export default useTitle;
