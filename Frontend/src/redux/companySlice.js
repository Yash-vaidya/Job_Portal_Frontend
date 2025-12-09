import { createSlice } from "@reduxjs/toolkit";

const companySlice = createSlice({
  name: "companies",
  initialState: {
    companies: [],
    singleCompany: null,
    searchCompanyByText: "",
    searchJobsByText: "",
  },
  reducers: {
    setCompanies: (state, action) => {
      state.companies = action.payload;
    },
    setSingleCompany: (state, action) => {
      state.singleCompany = action.payload;
    },
    setSearchCompanyByText: (state, action) => {
      state.searchCompanyByText = action.payload;
    },
    setSearchJobsByText: (state, action) => {
      state.searchJobsByText = action.payload;
    },
  },
});

export const {
  setCompanies,
  setSingleCompany,
  setSearchCompanyByText,
  setSearchJobsByText,
} = companySlice.actions;

export default companySlice.reducer;
