import StatusBtn from "../statusBtn";
import DeleteBtn from "../deleteBtn";

export default function CustomerPage({ customers }) {
  return (
    <div className="min-h-screen bg-[#0f172a] p-6 text-white">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        
        <div>
          <h1 className="text-4xl font-black">
            Customer Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Manage all customers in one place
          </p>
        </div>

        <button className="px-6 py-3 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20">
          + Add Customer
        </button>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-gray-400 text-sm">
            Total Customers
          </h2>

          <p className="text-4xl font-black mt-3">
            {customers.length}
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-gray-400 text-sm">
            Active Customers
          </h2>

          <p className="text-4xl font-black mt-3 text-green-400">
            {
              customers.filter((item) => item.status).length
            }
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-gray-400 text-sm">
            Inactive Customers
          </h2>

          <p className="text-4xl font-black mt-3 text-red-400">
            {
              customers.filter((item) => !item.status).length
            }
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-5 mb-8">

        <input
          type="text"
          placeholder="Search customer..."
          className="w-full h-14 px-5 rounded-2xl bg-[#1e293b] border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
        />

      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#111827] shadow-2xl">

        <table className="w-full">

          {/* Header */}
          <thead className="bg-white/5 border-b border-white/10">

            <tr>

              <th className="text-left px-6 py-5 text-gray-300 font-semibold">
                Name
              </th>

              <th className="text-left px-6 py-5 text-gray-300 font-semibold">
                Email
              </th>

              <th className="text-left px-6 py-5 text-gray-300 font-semibold">
                Contact Number
              </th>

              

              <th className="text-left px-6 py-5 text-gray-300 font-semibold">
                Status
              </th>

              <th className="text-left px-6 py-5 text-gray-300 font-semibold">
                Top
              </th>

              <th className="text-center px-6 py-5 text-gray-300 font-semibold">
                Actions
              </th>

            </tr>

          </thead>

          {/* Body */}
          <tbody className="divide-y divide-white/5">

            {customers.map((cat, index) => (

              <tr
                key={index}
                className="hover:bg-white/[0.03] transition-all duration-300"
              >

                {/* NAME */}
                <td className="px-6 py-5">

                  <h2 className="font-semibold whitespace-nowrap">
                    {cat.name}
                  </h2>

                </td>

                {/* EMAIL */}
                <td className="px-6 py-5 text-gray-300">

                  {cat.email}

                </td>

                {/* NUMBER */}
                <td className="px-6 py-5 text-gray-300">

                  {cat.number}

                </td>


                
                {/* STATUS */}
                <td className="px-6 py-5">

                  <StatusBtn status={cat.status} id={cat._id} flag="0" url={'user/'}  lable="status"/>

                </td>

                {/* TOP */}
                <td className="px-6 py-5">

                  <StatusBtn status={cat.is_top} id={cat._id} flag="1" lable="is_top" url={'user/'} />

                </td>

                {/* ACTION */}
                <td className="px-6 py-5">

                  <div className="flex justify-center">

                    <DeleteBtn id={cat._id} url={'user/'} />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}