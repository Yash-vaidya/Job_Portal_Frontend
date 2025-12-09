import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Job from "./Job";
import { useSelector, useDispatch } from "react-redux";
import { setAllJobs } from "../redux/jobSlice";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";

const Browse = () => {
  const dispatch = useDispatch();
  const { allJobs } = useSelector((store) => store.job);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${JOB_API_END_POINT}/get`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setAllJobs(res.data.jobs));
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch jobs");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto my-10">
      <Navbar />

      <div>
        <h1 className="font-bold text-xl my-10">
          Search Results ({allJobs.length})
        </h1>

        <div className="grid grid-cols-3 gap-4 mt-5">
          {allJobs.map((job) => (
            <Job key={job._id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
