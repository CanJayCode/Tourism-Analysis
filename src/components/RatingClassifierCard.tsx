import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Sparkles } from "lucide-react";

export const RatingClassifierCard = () => {
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [visitors, setVisitors] = useState("");
  const [revenue, setRevenue] = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [classification, setClassification] = useState<string | null>(null);

  const classifyRating = () => {
    const v = parseFloat(visitors);
    const r = parseFloat(revenue);
    
    if (isNaN(v) || isNaN(r) || !country || !category || !accommodation) {
      return;
    }

    // Simplified classification logic based on revenue and visitors ratio
    const revenuePerVisitor = r / v;
    
    let result = "";
    if (revenuePerVisitor < 0.3) {
      result = "Poor";
    } else if (revenuePerVisitor < 0.6) {
      result = "Average";
    } else {
      result = "Excellent";
    }
    
    setClassification(result);
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "Excellent": return "text-green-600 bg-green-50 border-green-200";
      case "Average": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "Poor": return "text-red-600 bg-red-50 border-red-200";
      default: return "";
    }
  };

  return (
    <Card className="shadow-[var(--shadow-card)] border-border/50 bg-gradient-to-b from-card to-background/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-accent/10">
            <Star className="h-5 w-5 text-accent" />
          </div>
          <div>
            <CardTitle>Rating Classifier</CardTitle>
            <CardDescription>Classify destination into Poor, Average, or Excellent</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="USA">USA</SelectItem>
                <SelectItem value="France">France</SelectItem>
                <SelectItem value="Italy">Italy</SelectItem>
                <SelectItem value="Spain">Spain</SelectItem>
                <SelectItem value="Japan">Japan</SelectItem>
                <SelectItem value="China">China</SelectItem>
                <SelectItem value="India">India</SelectItem>
                <SelectItem value="Brazil">Brazil</SelectItem>
                <SelectItem value="Australia">Australia</SelectItem>
                <SelectItem value="Egypt">Egypt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="Beach">Beach</SelectItem>
                <SelectItem value="Adventure">Adventure</SelectItem>
                <SelectItem value="Urban">Urban</SelectItem>
                <SelectItem value="Cultural">Cultural</SelectItem>
                <SelectItem value="Nature">Nature</SelectItem>
                <SelectItem value="Historical">Historical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="classifier-visitors">Visitors</Label>
            <Input
              id="classifier-visitors"
              type="number"
              placeholder="e.g., 500000"
              value={visitors}
              onChange={(e) => setVisitors(e.target.value)}
              className="bg-background"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="revenue-input">Revenue</Label>
            <Input
              id="revenue-input"
              type="number"
              placeholder="e.g., 350000"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="bg-background"
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="accommodation">Accommodation Available</Label>
            <Select value={accommodation} onValueChange={setAccommodation}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="Yes">Yes</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button 
          onClick={classifyRating}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Classify Rating
        </Button>

        {classification && (
          <div className={`mt-4 p-4 rounded-lg border ${getClassificationColor(classification)}`}>
            <p className="text-sm mb-1">Classification Result</p>
            <p className="text-2xl font-bold">
              {classification}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
