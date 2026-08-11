export default function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="grid-auto">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton" key={index} />
      ))}
    </div>
  );
}
