
"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductsError({ reset }: ErrorProps) {
  return (
    <div className="container my-5 text-center">
      <div className="alert alert-danger">
        <h4>Something went wrong!</h4>
        <p>
          We could not load the products.
        </p>
      </div>

      <button
        className="btn btn-primary"
        onClick={() => reset()}
      >
        Try Again
      </button>
    </div>
  );
}
