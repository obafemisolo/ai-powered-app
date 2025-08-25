import Skeleton from "react-loading-skeleton";

const ReviewSkeleton = () => {
   return (
      <div>
         <Skeleton width={150} />
         <Skeleton width={100} />
         <Skeleton width={20} />
         <Skeleton height={100} width={100} />
      </div>
   );
};

export default ReviewSkeleton;
