import AnimalCardSkeleton from "./AnimalCardSkeleton";

function AnimalCardSkeletonGrid(): React.JSX.Element {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, index) => (
        <AnimalCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default AnimalCardSkeletonGrid;
