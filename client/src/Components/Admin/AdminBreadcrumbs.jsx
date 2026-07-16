import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const AdminBreadcrumbs = ({ path }) => {
  return (
    <div>
      {path !== "dashboard" && (
        <div className="flex items-center gap-1">
          <Link to="/admin" className="font-semibold">
            Dashboard
          </Link>
          <p className="text-sm sm:text-base">{path}</p>
        </div>
      )}
    </div>
  );
};
AdminBreadcrumbs.propTypes = {
  path: PropTypes.string,
};
export default AdminBreadcrumbs;
