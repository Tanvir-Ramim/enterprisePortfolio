import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const Breadcrumbs = ({ path, prevPath }) => {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {prevPath !== "" ? (
        <div className="flex items-center">
          <Link to={`/`} className="text-sm font-semibold sm:text-base ">
            Home
          </Link>
          <p className="ml-1">/</p>
          <Link
            to={`/${prevPath}`}
            className="text-sm font-semibold sm:text-base "
          >
            {prevPath}
          </Link>
        </div>
      ) : (
        <Link to="/" className="text-sm font-semibold sm:text-base ">
          Home
        </Link>
      )}
      <p className="text-xs sm:text-base">{path}</p>
    </div>
  );
};
Breadcrumbs.propTypes = {
  path: PropTypes.string,
  prevPath: PropTypes.string,
};
export default Breadcrumbs;
