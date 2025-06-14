"use client";
import React from "react";

interface MacroSummaryProps {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

const macroColors = {
  protein: "bg-green-500",
  carbs: "bg-blue-500",
  fats: "bg-yellow-500",
};

export default function MacroSummary({
  calories,
  protein,
  carbs,
  fats,
}: MacroSummaryProps) {
  // For demo, calculate % of each macro out of total calories (1g protein/carb = 4 cal, 1g fat = 9 cal)
  const totalMacroCals = protein * 4 + carbs * 4 + fats * 9;
  const proteinPct = Math.round((protein * 4 * 100) / (totalMacroCals || 1));
  const carbsPct = Math.round((carbs * 4 * 100) / (totalMacroCals || 1));
  const fatsPct = Math.round((fats * 9 * 100) / (totalMacroCals || 1));

  return (
    <div className="mb-6">
      <div className="flex items-center gap-4 mb-2">
        <span className="font-bold text-lg">Macros & Calories</span>
        <span className="ml-auto text-sm text-muted-foreground">
          {calories} kcal
        </span>
      </div>
      <div className="space-y-2">
        <MacroBar label="Protein" value={protein} percent={proteinPct} color={macroColors.protein} unit="g" />
        <MacroBar label="Carbs" value={carbs} percent={carbsPct} color={macroColors.carbs} unit="g" />
        <MacroBar label="Fats" value={fats} percent={fatsPct} color={macroColors.fats} unit="g" />
      </div>
    </div>
  );
}

function MacroBar({
  label,
  value,
  percent,
  color,
  unit,
}: {
  label: string;
  value: number;
  percent: number;
  color: string;
  unit: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium">{label}</span>
        <span>
          {value} {unit} ({percent}%)
        </span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded">
        <div
          className={`h-3 rounded ${color}`}
          style={{ width: `${percent}%`, transition: "width 0.5s" }}
        />
      </div>
    </div>
  );
}