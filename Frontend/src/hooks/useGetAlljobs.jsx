import { setAllJobs } from "@/redux/jobSlice";
import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { JOB_API_END_POINT } from "../utils/constant";

const useGetAllJobs = () => {
  const dispatch = useDispatch();

  const fetchAllJobs = async () => {
    try {
      const res = await axios.get(`${JOB_API_END_POINT}/get`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setAllJobs(res.data.jobs));
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAllJobs();
  }, []);

  return null;
};

export default useGetAllJobs;
