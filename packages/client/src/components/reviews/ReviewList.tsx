import StartRating from "./StartRating";
import { useMutation, useQuery } from "@tanstack/react-query";
import { HiSparkles } from "react-icons/hi2";
import { Button } from "../ui/button";
import ReviewSkeleton from "./ReviewSkeleton";
import {
   reviewsApi,
   type GetReviewsResponse,
   type SummarizeResponse,
} from "./reviewsApi";

type Props = {
   productId: number;
};

const ReviewList = ({ productId }: Props) => {
   const reviewQuery = useQuery<GetReviewsResponse>({
      queryKey: ["review", productId],
      queryFn: () => reviewsApi.fetchReviews(productId),
   });
   const summaryMutation = useMutation<SummarizeResponse>({
      mutationFn: () => reviewsApi.summarizeReviews(productId),
   });

   const currentSummary =
      reviewQuery.data?.summary || summaryMutation.data?.summary;
   if (reviewQuery.isLoading) {
      return (
         <div className="flex flex-col gap-5">
            {[1, 2, 3].map((p) => (
               <div key={p}>
                  <ReviewSkeleton key={p} />
               </div>
            ))}
         </div>
      );
   }

   if (reviewQuery.error) {
      return <p className="text-red-500">{reviewQuery.error.message}</p>;
   }

   if (!reviewQuery.data?.reviews.length) return null;
   return (
      <div>
         <div className="mb-5">
            {currentSummary ? (
               <p>{currentSummary}</p>
            ) : (
               <div>
                  <Button
                     onClick={() => summaryMutation.mutate}
                     className="cursor-pointer"
                     disabled={summaryMutation.isPending}
                  >
                     <HiSparkles />
                     Summarize
                  </Button>
                  {summaryMutation.isPending && (
                     <div className="py-3">
                        <ReviewSkeleton />
                     </div>
                  )}
               </div>
            )}
         </div>
         <div className="flex flex-col gap-5">
            {reviewQuery.data?.reviews.map((review) => (
               <div key={review.id}>
                  <div className="font-semibold">{review.author}</div>
                  <div>
                     <StartRating value={review.rating} />
                  </div>
                  <p className="py-2">{review.content}</p>
               </div>
            ))}
         </div>
      </div>
   );
};

export default ReviewList;
