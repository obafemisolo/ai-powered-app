import { FaArrowUp } from "react-icons/fa6";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";

export type ChatFormData = {
   prompt: string;
};

type Props = {
   onSubmit: (data: ChatFormData) => void;
};
const ChatInput = ({ onSubmit }: Props) => {
   const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

   const handleFormSubmit = handleSubmit((data) => {
      reset({ prompt: "" });
      onSubmit(data);
   });

   const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
         e.preventDefault();
         handleFormSubmit();
      }
   };
   return ( 
      <form
         onSubmit={handleFormSubmit}
         onKeyDown={handleKeyDown}
         className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl"
      >
         <textarea
            {...register("prompt", {
               required: true,
               validate: (data) => data.trim().length > 0,
            })}
            autoFocus
            placeholder="Ask Anything..."
            maxLength={1000}
            className="w-full border-0 focus:outline-0 resize-none"
         />
         <Button
            disabled={!formState.isValid}
            className="bg-black text-white rounded-full w-9 h-9"
         >
            <FaArrowUp />
         </Button>
      </form>
   );
};

export default ChatInput;
