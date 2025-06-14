import RecipeGenerator from "@/components/RecipeGenerator";

export default function RecipesPage() {
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">AI Recipe Generator</h1>
      <RecipeGenerator />
    </div>
  );
}