import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-950 px-4 text-center">
      <h1 className="text-6xl font-bold text-primary-600 dark:text-primary-400 mb-4">404</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Oops! The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn-primary">
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
