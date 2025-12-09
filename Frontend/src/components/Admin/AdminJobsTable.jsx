import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import React, { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table.jsx";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminJobsTable = () => {
  const { allAdminJobs } = useSelector((state) => state.job);
  const { searchJobsByText } = useSelector((state) => state.companies);

  const [filteredJobs, setFilteredJobs] = useState(allAdminJobs || []);
  const navigate = useNavigate();

  // useEffect(() => {
  //   const filtered = allAdminJobs?.filter((job) => {
  //     if (!searchJobsByText) return true;

  //     return (
  //       job?.title?.name
  //         ?.toLowerCase()
  //         .includes(searchJobsByText.toLowerCase()) ||
  //       job?.company?.name
  //         ?.toLowerCase()
  //         .includes(searchJobsByText.toLowerCase())
  //       job?.title?.toLowerCase().includes(searchJobsByText.toLowerCase()) ||
  //       job?.company?.name
  //         ?.toLowerCase()
  //         .includes(searchJobsByText.toLowerCase())
  //     );
  //   });

  //   setFilteredJobs(filtered);
  // }, [allAdminJobs, searchJobsByText]);
  useEffect(() => {
    const filtered = allAdminJobs?.filter((job) => {
      if (!searchJobsByText) return true;

      const title = job?.title?.toLowerCase() || "";
      const company = job?.company?.name?.toLowerCase() || "";
      const search = searchJobsByText.toLowerCase();

      return title.includes(search) || company.includes(search);
    });

    setFilteredJobs(filtered);
  }, [allAdminJobs, searchJobsByText]);

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent posted jobs</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>

            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredJobs?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center">
                No jobs available
              </TableCell>
            </TableRow>
          ) : (
            filteredJobs.map((job) => (
              <TableRow key={job._id}>
                <TableCell>{job?.company?.name}</TableCell>
                <TableCell>{job?.title?.name || job?.title}</TableCell>

                <TableCell>
                  {new Date(job?.updatedAt).toLocaleDateString()}
                </TableCell>

                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>

                    <PopoverContent className="w-32">
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/companies/${job._id}`)
                        }
                        className="flex items-center gap-2 w-full cursor-pointer"
                      >
                        <Edit2 className="w-4" />
                        <span>Edit</span>
                      </div>
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}/applicants`)
                        }
                        className="flex items-center w-full gap-2 cursor-pointer mt-2"
                      >
                        <Eye className="w-4" />
                        <span>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
