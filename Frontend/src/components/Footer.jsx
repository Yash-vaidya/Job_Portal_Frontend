import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="border-t border-t-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold">Job Hunt</h2>
              <p className="text-sm">@2025 Your Company. All right Reserved</p>
            </div>
            <div className="flex space-x-4 md:mt-0">
              <a
                href="https://facebook.com"
                className="hover:text-gray-400"
                aria-label="facebook"
              >
                f
              </a>

              <a
                href="https://twitter.com"
                className="hover:text-gray-400"
                aria-label="facebook"
              >
                <svg />
              </a>

              <a
                href="https://linkdin.com"
                className="hover:text-gray-400"
                aria-label="facebook"
              >
                f
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
