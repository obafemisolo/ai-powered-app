import { FaRegStar, FaStar } from "react-icons/fa6";

type Props = {
   value: number;
};

const StartRating = ({ value }: Props) => {
   const placeHolders = [1, 2, 3, 4, 5];

   return (
      <div className="flex gap-1 text-yellow-500">
         {placeHolders.map((p) =>
            p <= value ? <FaStar key={p} /> : <FaRegStar key={p} />
         )}
      </div>
   );
};

export default StartRating;
