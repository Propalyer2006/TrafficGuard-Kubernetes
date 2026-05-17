import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  AlertTriangle,
  Calendar,
  MapPin,
  Car,
  CreditCard,
  Eye,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const MyReports = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [violations, setViolations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Authentication Required",
        description: "Please login to view your reports.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (user) {
      fetchMyViolations();
    }
  }, [user, authLoading, navigate]);

  const fetchMyViolations = async () => {
    try {
      setIsLoading(true);
      if (!user?.id) return;

      const data = await api.getMyViolations(user.id);
      setViolations(data);

      setViolations(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch your reports.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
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
      case "resolved":
        return (
          <Badge
            variant="secondary"
            className="bg-success/10 text-success border-0"
          >
            Resolved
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

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 flex justify-center items-center min-h-[50vh]">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">My Reports</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Your Reported Violations
            </h1>
            <p className="text-muted-foreground">
              View all violations you have reported.
            </p>
          </div>

          {violations.length === 0 ? (
            <Card className="max-w-xl mx-auto">
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  No Reports Yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  You haven't reported any violations yet.
                </p>
                <Link to="/report">
                  <Button variant="hero">Report a Violation</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Your Reports ({violations.length})
                </h2>
                <Link to="/report">
                  <Button variant="hero">Report New Violation</Button>
                </Link>
              </div>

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
                            {new Date(violation.created_at).toLocaleDateString(
                              "en-IN"
                            )}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {violation.location}, {violation.city}
                          </span>
                        </div>
                        {violation.description && (
                          <p className="text-sm text-muted-foreground">
                            {violation.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            Fine Amount
                          </p>
                          <p className="font-display text-2xl font-bold text-foreground">
                            ₹{Number(violation.fine_amount).toLocaleString()}
                          </p>
                        </div>
                        {violation.image_url && (
                          <a
                            href={violation.image_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1"
                            >
                              <Eye className="w-4 h-4" />
                              View Photo
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyReports;
