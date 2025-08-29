import React from "react";

const getPages = (current, total) => {
  const pages = [];

  if (total <= 5) {
    // If small number of pages, show all
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    // Always show first page
    pages.push(1);

    if (current > 3) {
      pages.push("...");
    }

    // Middle pages around current
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (current < total - 2) {
      pages.push("...");
    }

    // Always show last page
    pages.push(total);
  }

  return pages;
};

function Pagination({ page, pageHandler, dynamicPage }) {
  return (
    <div className="mt-10 space-x-4 flex items-center justify-center">
      <button
        disabled={page === 1}
        onClick={()=>page>1 &&pageHandler(page-1)}
       className={`px-3 py-1 rounded-md text-white ${
          page === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-red-500"
        }`}
      >
        Prev
      </button>
      {getPages(page, dynamicPage)?.map((item, index) => {
        return (
          <span
            key={index}
            onClick={() => typeof item === "number" && pageHandler(item)}
            className={`cursor-pointer ${
              item === page ? "font-bold text-red-500" : "text-black"
            }`}
          >
            {item}
          </span>
        );
      })}
      <button
        disabled={page === dynamicPage}
        onClick={()=>page<dynamicPage &&pageHandler(page+1)}
       className={`px-3 py-1 rounded-md text-white ${
          page === dynamicPage ? "bg-gray-400 cursor-not-allowed" : "bg-red-500"
        }`}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
