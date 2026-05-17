import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileText,
  AlertTriangle,
  Calendar,
  MapPin,
  Car,
  CreditCard,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

const CheckViolations = () => {
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [violations, setViolations] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Authentication Required",
        description: "Please login to check violations.",
        variant: "destructive",
      });
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast({
        title: "Enter Search Query",
        description: "Please enter a vehicle number or violation ID.",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    try {
      const results = await api.searchViolations(searchQuery);

      if (results.length > 0) {
        setViolations(results);
      } else {
        setViolations([]);
        toast({
          title: "No Violations Found",
          description: "No violations found for this vehicle number or ID.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to search violations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <Badge
            variant="destructive"
            className="bg-destructive/10 text-destructive border-0"
          >
            Pending
          </Badge>
        );
      case "paid":
        return (
          <Badge
            variant="secondary"
            className="bg-success/10 text-success border-0"
          >
            Paid
          </Badge>
        );
      default:
        return (
          <Badge
            variant="secondary"
            className="bg-warning/10 text-warning border-0"
          >
            {status}
          </Badge>
        );
    }
  };

  const pendingFines =
    violations
      ?.filter((v) => v.status === "pending")
      .reduce((sum, v) => sum + Number(v.fine_amount), 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Check Violations</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Check Your Violations
            </h1>
            <p className="text-muted-foreground">
              Enter your vehicle number or violation ID to check pending fines.
            </p>
          </div>

          <Card className="max-w-xl mx-auto mb-12">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Violations
              </CardTitle>
              <CardDescription>
                Enter vehicle number or violation ID
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-3">
                <Input
                  placeholder="Enter vehicle number or violation ID"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 flex-1"
                />
                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  disabled={isSearching}
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    "Search"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {violations !== null && (
            <div className="max-w-4xl mx-auto">
              {violations.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      No Violations Found
                    </h3>
                    <p className="text-muted-foreground">
                      No violations found for "{searchQuery}"
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {pendingFines > 0 && (
                    <Card className="mb-8 border-destructive/30 bg-destructive/5">
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-destructive/20 rounded-full flex items-center justify-center">
                              <AlertTriangle className="w-7 h-7 text-destructive" />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Total Pending Fines
                              </p>
                              <p className="font-display text-3xl font-bold text-destructive">
                                ₹{pendingFines.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <Link to="/pay-fine">
                            <Button variant="hero" size="lg" className="gap-2">
                              <CreditCard className="w-5 h-5" />
                              Pay All Fines
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-semibold text-foreground">
                      Violation History ({violations.length})
                    </h2>
                    {violations.map((violation) => (
                      <Card
                        key={violation.id}
                        className="hover:shadow-card-hover transition-shadow"
                      >
                        <CardContent className="p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-sm text-muted-foreground">
                                  {violation.violation_id}
                                </span>
                                {getStatusBadge(violation.status)}
                              </div>
                              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-destructive" />
                                {violation.violation_type}
                              </h3>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Car className="w-4 h-4" />
                                  {violation.vehicle_number}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(
                                    violation.created_at
                                  ).toLocaleDateString("en-IN")}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {violation.location}, {violation.city}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="text-sm text-muted-foreground">
                                  Fine Amount
                                </p>
                                <p className="font-display text-2xl font-bold text-foreground">
                                  ₹
                                  {Number(
                                    violation.fine_amount
                                  ).toLocaleString()}
                                </p>
                              </div>
                              {violation.status === "pending" && (
                                <Link
                                  to={`/pay-fine?id=${violation.violation_id}`}
                                >
                                  <Button variant="secondary" size="sm">
                                    Pay Now
                                  </Button>
                                </Link>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CheckViolations;
