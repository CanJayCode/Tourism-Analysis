import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Database } from "lucide-react";
import datasetCsv from "@/assets/tourism_dataset.csv?raw";

interface TourismData {
  Location: string;
  Country: string;
  Category: string;
  Visitors: number;
  Rating: number;
  Revenue: number;
  Accommodation_Available: string;
}

export const DatasetViewer = () => {
  const [data, setData] = useState<TourismData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const lines = datasetCsv.split("\n");
      const headers = lines[0].split(",");
      
      const parsedData: TourismData[] = lines.slice(1, 21).map(line => {
        const values = line.split(",");
        return {
          Location: values[0] || "",
          Country: values[1] || "",
          Category: values[2] || "",
          Visitors: parseInt(values[3]) || 0,
          Rating: parseFloat(values[4]) || 0,
          Revenue: parseFloat(values[5]) || 0,
          Accommodation_Available: values[6] || ""
        };
      }).filter(row => row.Location);
      
      setData(parsedData);
      setLoading(false);
    } catch (error) {
      console.error("Error loading dataset:", error);
      setLoading(false);
    }
  }, []);

  const getRatingBadge = (rating: number) => {
    if (rating >= 4) return <Badge className="bg-green-500 hover:bg-green-600">Excellent</Badge>;
    if (rating >= 2) return <Badge className="bg-yellow-500 hover:bg-yellow-600">Average</Badge>;
    return <Badge className="bg-red-500 hover:bg-red-600">Poor</Badge>;
  };

  return (
    <Card className="shadow-[var(--shadow-card)] border-border/50 bg-gradient-to-b from-card to-background/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Database className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Tourism Dataset</CardTitle>
            <CardDescription>Sample data from the tourism dataset (showing first 20 rows)</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-center text-muted-foreground py-8">Loading dataset...</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Location</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Visitors</TableHead>
                  <TableHead className="text-right">Rating</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead>Accommodation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, index) => (
                  <TableRow key={index} className="hover:bg-muted/30">
                    <TableCell className="font-mono text-xs">{row.Location}</TableCell>
                    <TableCell>{row.Country}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{row.Category}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{row.Visitors.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{getRatingBadge(row.Rating)}</TableCell>
                    <TableCell className="text-right">${row.Revenue.toLocaleString('en-US', { maximumFractionDigits: 2 })}</TableCell>
                    <TableCell>{row.Accommodation_Available}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
