import { MoreHorizontal } from "lucide-react";
import React from "react";
import {
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { useSelector } from "react-redux";

const shortListionStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.applicants);

  return (
    <div>
      <table className="w-full border-collapse">
        <TableCaption>A List of your recent applied users</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Fullname</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants &&
            applicants.applicantions.map((item) => {
              <tr>
                <TableRow>
                  <TableCell>John Doe</TableCell>
                  <TableCell>john@example.com</TableCell>
                  <TableCell>+91 1234567890</TableCell>
                  <TableCell>Resume.pdf</TableCell>
                  <TableCell>09/12/2025</TableCell>
                  <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger asChild>
                        <button>
                          <MoreHorizontal />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-32">
                        {shortListionStatus.map((status, index) => (
                          <div key={index} className="py-1">
                            {status}
                          </div>
                        ))}
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              </tr>;
            })}

          {/* Repeat TableRow for other applicants */}
        </TableBody>
      </table>
    </div>
  );
};

export default ApplicantsTable;
