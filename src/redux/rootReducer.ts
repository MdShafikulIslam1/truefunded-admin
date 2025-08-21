import baseApi from "./baseApi";
import challengeConfigReducer from "./features/challenge/challengeConfigSlice";
import modalReducer from "./features/modal/modalSlice";
import navbarReducer from "./features/navbarSlice";

const reducer = {
  challengeConfig: challengeConfigReducer,
  navToggle: navbarReducer,
  registerModal: modalReducer,
  [baseApi.reducerPath]: baseApi.reducer,
};
export default reducer;
