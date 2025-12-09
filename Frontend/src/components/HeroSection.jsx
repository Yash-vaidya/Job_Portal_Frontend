import React from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";

const HeroSection = () => {
  return (
    <>
      <div className="text-center">
        <div className="flex flex-col gap-5 my-10">
          <span className=" mx-auto px-4 py-4 rounded-full bg-gray-100 text-red-600 font-medium">
            no. 1 job hunt website{" "}
          </span>
          <h1 className="text-5xl font-bold ">
            Search, Apply & <br />
            Get Your <span className="text-purple-400 "> Dream job</span>
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad odio
            nemo molestias itaque, eos nostrum.
          </p>
          <div className="flex w-40% shadow-lg border border-gray-200 pl-3 rounded items-center mx-auto">
            <input
              type="text"
              placeholder="Find your Dream job "
              className="outline-none border-none w-full "
            />
            <Button className="rounded-right-full bg-purple-400">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
