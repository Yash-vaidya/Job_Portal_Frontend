import React, { useEffect } from "react";
import Navbar from "../Navbar";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplications } from "@/redux/applicationSlice";

const Applicants = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((state) => state.application);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${id}/applicants`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setAllApplications(res.data.applicants));
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchAllApplicants();
  }, [id, dispatch]);

  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-xl my-5">
          Applicants ({applicants?.length || 0})
        </h1>

        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;
