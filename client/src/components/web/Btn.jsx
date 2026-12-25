import Link from "next/link"

const BuyBtn = ({ Main }) => {
  return (
    <Link href="/buyform">

      <button className="group relative overflow-hidden bg-[#24231e] text-white px-3 py-2 rounded-xl font-medium text-sm shadow-lg hover:scale-105 transition-all duration-300">

        {/* Hover Gradient */}
        <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></span>

        {/* Button Content */}
        <span className="relative z-10 flex items-center gap-2">

          {Main.type === "Sale" ? "Buy" : "Rent"}

          <span className="text-lg group-hover:translate-x-1 transition duration-300">
            →
          </span>

        </span>

      </button>

    </Link>
  )
}

export default BuyBtn