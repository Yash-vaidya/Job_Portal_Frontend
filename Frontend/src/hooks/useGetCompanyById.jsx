import { setAllJobs } from "@/redux/jobSlice";
import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { setSingleCompany } from "@/redux/companySlice";

const useGetCompanyById = (companyId) => {
  const dispatch = useDispatch();

  const fetchSingleCompany = async () => {
    try {
      const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setSingleCompany(res.data.company));
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSingleCompany();
  }, [companyId, dispatch]);

  return null;
};

export default useGetCompanyById;
