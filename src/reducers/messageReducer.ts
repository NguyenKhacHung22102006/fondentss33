type MessageAction =
  | { type: "SET_MESSAGE"; payload: string }
  | { type: "CLEAR_MESSAGE" };

export const messageReducer = (state: string = "", action: MessageAction): string => {
  switch (action.type) {
    case "SET_MESSAGE":
      return action.payload;
    case "CLEAR_MESSAGE":
      return "";
    default:
      return state;
  }
};
