import { X } from "lucide-react";
import React from "react";

type Props = {
  bodyParts: string[];
  equipments: string[];
  selectedBodyPart: string;
  selectedEquipment: string;
  onBodyPartChange: (value: string) => void;
  onEquipmentChange: (value: string) => void;
};

export default function ExerciseFilters({
  bodyParts,
  equipments,
  selectedBodyPart,
  selectedEquipment,
  onBodyPartChange,
  onEquipmentChange,
}: Props) {
  const isFiltered = selectedBodyPart !== "" || selectedEquipment !== "";

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
      <select
        className="border border-gray-300 bg-gray-900 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        value={selectedBodyPart}
        onChange={(e) => onBodyPartChange(e.target.value)}
      >
        <option value="">All Body Parts</option>
        {bodyParts.map((part) => (
          <option key={part} value={part}>
            {part}
          </option>
        ))}
      </select>
      <select
        className="border border-gray-300 bg-gray-900 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        value={selectedEquipment}
        onChange={(e) => onEquipmentChange(e.target.value)}
      >
        <option value="">All Equipment</option>
        {equipments.map((eq) => (
          <option key={eq} value={eq}>
            {eq}
          </option>
        ))}
      </select>
      {isFiltered && (
  <button
    className="flex items-center px-3 py-2 rounded bg-red-500 text-white border border-red-600 hover:bg-red-600 transition"
    onClick={() => {
      onBodyPartChange("");
      onEquipmentChange("");
    }}
    type="button"
    aria-label="Clear all filters"
    title="Clear all filters"
  >
    <X className="w-4 h-4 mr-1" />
    Clear Filters
  </button>
)}
    </div>
  );
}