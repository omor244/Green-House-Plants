import { useState } from "react";
import PlantCard from "../Component/PlantCard/PlantCard";
import useHooks from "../Hooks/useHooks";

const Plants = () => {
    const { data } = useHooks();
    const [sortOrder, setSortOrder] = useState("asc"); // asc | desc

    // Sort logic
    const sortedData = [...data].sort((a, b) => {
        if (sortOrder === "asc") {
            return a.price - b.price; // Ascending
        }
        return b.price - a.price; // Descending
    });

    return (
        <div className="bg-base-300 pb-10">
            <h1 className="text-4xl font-bold text-gray-700 pt-16 animate-bounce text-center">
                Bring Fresh Air Home with Nature’s Touch
            </h1>

            {/* Sorting Dropdown */}
            <div className="w-10/12 mx-auto mt-10 flex justify-end">
                <select
                    className="select select-bordered pr-6 w-40"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="asc">Price: Low to High</option>
                    <option value="desc">Price: High to Low</option>
                </select>
            </div>

            {/* Grid */}
            <div className="my-14 w-10/12 mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {sortedData.map((plant) => (
                    <PlantCard key={plant.plantId} Plant={plant} />
                ))}
            </div>
        </div>
    );
};

export default Plants;
