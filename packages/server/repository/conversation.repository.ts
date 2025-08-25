//implementation details
const conversation = new Map<string, string>();

export const conversationRepository = {
   getLastConversatiionId(conversationId: string) {
      return conversation.get(conversationId);
   },

   setLastConversatiionId(conversationId: string, responseId: string) {
      return conversation.set(conversationId, responseId);
   },
};
