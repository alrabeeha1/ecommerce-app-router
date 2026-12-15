
export default function Loading() {
  return (
    <div className="container my-5 text-center">
      <div
        className="spinner-border text-primary"
        role="status"
      >
        <span className="visually-hidden">
          Loading...
        </span>
      </div>

      <h4 className="mt-3">
        Loading Products...
      </h4>

      <p className="text-muted">
        Please wait while we fetch the products.
      </p>
    </div>
  );
}
