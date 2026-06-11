    import { createSlice } from "@reduxjs/toolkit";

const savedtheme = localStorage.getItem("theme") || "light";

const initialState = {
  mode: savedtheme,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";

      localStorage.setItem("theme", state.mode);
    },
  },
});

export const {toggleTheme} = themeSlice.actions;
export default themeSlice.reducer;