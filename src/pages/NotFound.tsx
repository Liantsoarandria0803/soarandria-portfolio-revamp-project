import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center px-4 text-center">
    <div>
      <p className="eyebrow">404</p>
      <h1 className="mb-3 text-3xl font-semibold">Page not found</h1>
      <p className="mb-6 text-muted-foreground">The page you requested could not be found.</p>
      <Link className="button-primary" to="/">Return to home</Link>
    </div>
  </main>
);

export default NotFound;
