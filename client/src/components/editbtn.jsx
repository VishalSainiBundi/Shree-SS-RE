"use client";

import { useRouter } from "next/navigation";

const EditBtn = ({ id, url }) => {
  const route = useRouter();
// console.log(id,"id")
  const handleEdit = () => {
    route.push(`${url}/${id}`);
  };

  return (
    <button
      onClick={handleEdit}
      className="px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer bg-blue-500/10 text-blue-500 border border-blue-500 hover:bg-blue-500/20 transition-all"
    >
      Edit
    </button>
  );
};

export default EditBtn;