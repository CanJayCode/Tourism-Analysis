import { useState } from "react";
import { RevenuePredictorCard } from "@/components/RevenuePredictorCard";
import { RatingClassifierCard } from "@/components/RatingClassifierCard";
import { DatasetViewer } from "@/components/DatasetViewer";
import { BarChart3, Globe } from "lucide-react";

const Index = () => {
  const [selectedModel, setSelectedModel] = useState<"revenue" | "rating" | null>(null);

  return <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 py-12 md:py-16 text-center">
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-4">
            <Globe className="h-8 w-8 md:h-12 md:w-12 flex-shrink-0" />
            <h1 className="text-2xl md:text-5xl font-bold whitespace-nowrap">Tourism Analytics</h1>
          </div>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">A machine learning models for tourism revenue prediction and destination rating classification</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm md:text-base justify-center">
            <div className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-lg backdrop-blur-sm">
              <BarChart3 className="h-4 w-4" />
              <span>6000+ Destinations</span>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-lg backdrop-blur-sm">
              <Globe className="h-4 w-4" />
              <span>10 Countries</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid gap-6 md:gap-8">
          {/* Prediction Tools */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground text-center flex items-center justify-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              Prediction Tools
            </h2>
            
            {/* Model Selection */}
            <div className="flex gap-4 justify-center mb-6">
              <button
                onClick={() => setSelectedModel(selectedModel === "revenue" ? null : "revenue")}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedModel === "revenue"
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card text-card-foreground border border-border hover:bg-accent"
                }`}
              >
                Revenue Predictor
              </button>
              <button
                onClick={() => setSelectedModel(selectedModel === "rating" ? null : "rating")}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedModel === "rating"
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card text-card-foreground border border-border hover:bg-accent"
                }`}
              >
                Rating Classifier
              </button>
            </div>

            {/* Model Cards */}
            <div className="relative min-h-[400px]">
              {selectedModel === "revenue" && (
                <div className="animate-fade-in">
                  <RevenuePredictorCard />
                </div>
              )}
              {selectedModel === "rating" && (
                <div className="animate-fade-in">
                  <RatingClassifierCard />
                </div>
              )}
              {!selectedModel && (
                <div className="text-center text-muted-foreground py-20 animate-fade-in">
                  <p className="text-lg">Select a model above to get started</p>
                </div>
              )}
            </div>
          </section>

          {/* Dataset Viewer */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground text-center">
              Dataset Overview
            </h2>
            <DatasetViewer />
          </section>
        </div>

        {/* Footer Info */}
        <footer className="mt-12 pt-8 border-t border-border">
          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Revenue Predictor</h3>
              <p className="text-muted-foreground">
                Uses linear regression to predict tourism revenue based on visitor numbers and ratings.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Rating Classifier</h3>
              <p className="text-muted-foreground">
                Employs Random Forest algorithm to classify destinations into Poor, Average, or Excellent categories.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Dataset</h3>
              <p className="text-muted-foreground">
                Contains 6000+ tourism destinations across 10 countries with visitor data, ratings, and revenue metrics.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>;
};
export default Index;