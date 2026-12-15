interface CategoryCardProps {
  name: string;
}

export default function CategoryCard({
  name,
}: CategoryCardProps) {
  return (
    <div className="card text-center p-4 h-100">

      <div className="card-body">

        <h4 className="card-title">
          {name}
        </h4>

        <button className="btn btn-outline-primary">
          Explore
        </button>

      </div>
    </div>
  );
}