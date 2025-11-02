import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp } from "lucide-react";

export const RevenuePredictorCard = () => {
  const [visitors, setVisitors] = useState("");
  const [rating, setRating] = useState("");
  const [predictedRevenue, setPredictedRevenue] = useState<number | null>(null);

  const predictRevenue = () => {
    const v = parseFloat(visitors);
    const r = parseFloat(rating);
    
    if (isNaN(v) || isNaN(r)) {
      return;
    }

    // Linear regression coefficients from the Python model
    // Revenue ≈ 0.5 * Visitors + 50000 * Rating + base
    const predicted = (v * 0.5) + (r * 50000);
    setPredictedRevenue(predicted);
  };

  return (
    <Card className="shadow-[var(--shadow-card)] border-border/50 bg-gradient-to-b from-card to-background/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Revenue Predictor</CardTitle>
            <CardDescription>Predict tourism revenue based on visitors and rating</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="visitors">Number of Visitors</Label>
            <Input
              id="visitors"
              type="number"
              placeholder="e.g., 500000"
              value={visitors}
              onChange={(e) => setVisitors(e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Rating (1-5)</Label>
            <Input
              id="rating"
              type="number"
              step="0.1"
              min="1"
              max="5"
              placeholder="e.g., 4.5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
        
        <Button 
          onClick={predictRevenue}
          className="w-full bg-primary hover:bg-primary/90"
        >
          <TrendingUp className="mr-2 h-4 w-4" />
          Predict Revenue
        </Button>

        {predictedRevenue !== null && (
          <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground mb-1">Predicted Revenue</p>
            <p className="text-2xl font-bold text-primary">
              ${predictedRevenue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
