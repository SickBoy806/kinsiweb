import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function SafarisAdminPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Safaris & Events</CardTitle>
        <CardDescription>Manage your safaris and events.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Serengeti Grand Safari</TableCell>
              <TableCell>
                <Badge variant="outline">Safari</Badge>
              </TableCell>
              <TableCell>$3500</TableCell>
              <TableCell>Tanzania</TableCell>
            </TableRow>
             <TableRow>
              <TableCell className="font-medium">Masai Mara Cultural Tour</TableCell>
              <TableCell>
                <Badge variant="outline">Cultural</Badge>
              </TableCell>
              <TableCell>$1200</TableCell>
              <TableCell>Kenya</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
