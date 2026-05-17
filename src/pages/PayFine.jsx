import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Smartphone,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Printer,
  FileCheck,
  Send,
  QrCode,
  Download
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useAuth } from "@/contexts/AuthContext.jsx";

const PayFine = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [violationId, setViolationId] = useState(searchParams.get("id") || "");
  const [violation, setViolation] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isAcknowledged, setIsAcknowledged] = useState(false);
  const [paymentMode, setPaymentMode] = useState("collect"); // 'collect' or 'direct'
  const [userUpiId, setUserUpiId] = useState("");
  const [receiptData, setReceiptData] = useState(null);

  useEffect(() => {
    if (searchParams.get("id")) {
      handleSearch();
    }
  }, [searchParams]);

  const handleSearch = async () => {
    if (!violationId) return;

    setIsSearching(true);
    setPaymentSuccess(false);
    setViolation(null);
    setReceiptData(null);

    try {
      const results = await api.searchViolations(violationId);
      const found = results.find(v => v.violation_id === violationId || v.vehicle_number === violationId);

      if (found) {
        if (found.status === 'paid') {
          toast({
            title: "Already Paid",
            description: "This violation has already been paid.",
          });
        }
        setViolation(found);
      } else {
        toast({
          title: "Not Found",
          description: "No violation found with this ID or Vehicle Number.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch violation details.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!violation) return;
    if (!isAcknowledged) {
      toast({
        title: "Compliance Required",
        description: "Please acknowledge the violation details to proceed.",
        variant: "destructive",
      });
      return;
    }

    if (paymentMode === 'collect' && !userUpiId.includes('@')) {
      toast({
        title: "Invalid UPI ID",
        description: "Please enter a valid UPI ID to receive payment request.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate Payment Process
      if (paymentMode === 'collect') {
        await new Promise(resolve => setTimeout(resolve, 2000));
        toast({
          title: "Request Sent",
          description: `Payment request sent to ${userUpiId}. Completion pending...`,
        });
        await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate user approving on phone
      } else {
        // Direct mode - user manually confirming they paid
        await new Promise(resolve => setTimeout(resolve, 1500));
      }

      // Real status update
      await api.updateViolationStatus(violation.id, 'paid');

      const transactionId = `TRX-${Math.floor(Math.random() * 1000000000)}`;
      const timestamp = new Date().toLocaleString();

      // Record payment in database
      await api.createPayment({
        transactionId,
        amount: violation.fine_amount,
        method: paymentMode === 'collect' ? 'UPI Request' : 'Direct UPI Transfer',
        violationId: violation.violation_id,
        vehicleNumber: violation.vehicle_number,
        email: user?.email // Pass email for receipt notification
      });

      setReceiptData({
        transactionId,
        timestamp,
        amount: violation.fine_amount,
        method: paymentMode === 'collect' ? 'UPI Request' : 'Direct UPI Transfer',
        violationId: violation.violation_id,
        vehicleNumber: violation.vehicle_number
      });

      setPaymentSuccess(true);
      setViolation({ ...violation, status: 'paid' });

      toast({
        title: "Payment Successful",
        description: `Fine of ₹${violation.fine_amount} paid successfully.`,
      });
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Transaction failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const receiptRef = useRef(null);

  const handleDownloadPDF = async () => {
    if (!receiptRef.current) return;

    try {
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save(`Traffic_Challan_${receiptData.violationId}.pdf`);

      toast({
        title: "Download Started",
        description: "Your official receipt is being downloaded.",
      });
    } catch (error) {
      console.error("PDF Error:", error);
      toast({
        title: "Download Failed",
        description: "Could not generate PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (paymentSuccess && receiptData) {
    return (
      <div className="min-h-screen bg-muted/20 py-12 print:bg-white print:py-0">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card ref={receiptRef} className="print:shadow-none print:border-none">
            <CardHeader className="text-center border-b pb-8 print:pb-4">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 print:hidden">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <CardTitle className="text-2xl font-bold text-success font-display mb-2 print:text-black">
                Payment Successful
              </CardTitle>
              <CardDescription className="print:hidden">
                Your file has been paid successfully. Please save this receipt.
              </CardDescription>
              <div className="hidden print:block text-2xl font-bold text-black mb-2">OFFICIAL TRAFFIC POLICE RECEIPT</div>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-muted-foreground">Transaction ID</div>
                <div className="font-mono font-medium text-right">{receiptData.transactionId}</div>

                <div className="text-muted-foreground">Date & Time</div>
                <div className="font-medium text-right">{receiptData.timestamp}</div>

                <div className="text-muted-foreground">Payment Method</div>
                <div className="font-medium text-right capitalize">{receiptData.method}</div>

                <div className="col-span-2 my-2 border-t" />

                <div className="text-muted-foreground">Violation ID</div>
                <div className="font-mono font-medium text-right">{receiptData.violationId}</div>

                <div className="text-muted-foreground">Vehicle Number</div>
                <div className="font-medium text-right">{receiptData.vehicleNumber}</div>

                <div className="col-span-2 my-2 border-t" />

                <div className="text-lg font-semibold">Total Amount Paid</div>
                <div className="text-lg font-bold text-primary text-right">₹{receiptData.amount}</div>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg text-xs text-muted-foreground text-center print:bg-transparent print:border print:border-gray-200">
                <ShieldCheck className="w-4 h-4 mx-auto mb-2 text-primary" />
                This is an electronically generated receipt and does not require a physical signature.
                <br />Authorized by City Traffic Police Department.
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 pt-6 print:hidden">
              <div className="flex gap-3 w-full">
                <Button variant="outline" className="flex-1" onClick={handleDownloadPDF}>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" className="flex-1" onClick={handlePrint}>
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
              </div>

              <Button className="w-full" onClick={() => {
                setPaymentSuccess(false);
                setViolationId("");
                setViolation(null);
                setReceiptData(null);
                navigate('/check-violations');
              }}>
                Check Another
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Pay Your Traffic Fine
            </h1>
            <p className="text-muted-foreground">
              Secure, convenient, and compliant online fine payment system.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Search & Details */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Look Up Challan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Violation ID / Vehicle No</Label>
                    <Input
                      placeholder="e.g. TV20251234"
                      value={violationId}
                      onChange={(e) => setViolationId(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleSearch} disabled={isSearching} className="w-full">
                    {isSearching ? <Loader2 className="animate-spin w-4 h-4" /> : "Search"}
                  </Button>
                </CardContent>
              </Card>

              {violation && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Violation Details</CardTitle>
                    <CardDescription>{violation.violation_id}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vehicle</span>
                      <span className="font-medium">{violation.vehicle_number}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <span className="font-medium text-right">{violation.violation_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium text-right">{violation.location}, {violation.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-medium">{new Date(violation.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="font-semibold">Fine Amount</span>
                      <span className="text-xl font-bold text-primary">₹{violation.fine_amount}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column: Payment Form */}
            <div className="lg:col-span-2">
              {violation ? (
                violation.status === 'paid' ? (
                  <Card className="h-full flex flex-col items-center justify-center p-8 text-center bg-muted/10">
                    <CheckCircle2 className="w-16 h-16 text-success mb-4" />
                    <h3 className="text-2xl font-bold text-foreground">Detailed Paid</h3>
                    <p className="text-muted-foreground mt-2">This violation has already been cleared.</p>
                  </Card>
                ) : (
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-primary" />
                        UPI Payment
                      </CardTitle>
                      <CardDescription>Fast & Secure payment via UPI</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="collect" onValueChange={setPaymentMode} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                          <TabsTrigger value="collect" className="flex items-center gap-2">
                            <Send className="w-4 h-4" /> Request to UPI ID
                          </TabsTrigger>
                          <TabsTrigger value="direct" className="flex items-center gap-2">
                            <QrCode className="w-4 h-4" /> Scan QR / Pay
                          </TabsTrigger>
                        </TabsList>

                        <TabsContent value="collect" className="space-y-4 min-h-[180px]">
                          <div className="space-y-3 pt-2">
                            <Label>Your UPI ID</Label>
                            <Input
                              placeholder="e.g. 9876543210@upi"
                              value={userUpiId}
                              onChange={(e) => setUserUpiId(e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">
                              Enter your UPI ID. We will send a payment request notification to your app.
                            </p>
                          </div>
                        </TabsContent>

                        <TabsContent value="direct" className="space-y-4 py-2 min-h-[180px]">
                          <div className="text-center p-4 border rounded-lg bg-muted/10">
                            <p className="text-sm font-medium mb-3">Pay to Official Traffic Department</p>
                            <div className="bg-white p-3 inline-block rounded-lg border shadow-sm mb-3">
                              {/* Placeholder for QR Code */}
                              <div className="w-32 h-32 flex items-center justify-center bg-gray-100 text-xs text-muted-foreground">
                                [QR CODE]
                              </div>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">UPI ID (VPA)</p>
                              <p className="font-mono font-medium text-lg text-primary select-all cursor-pointer bg-muted/50 py-1 px-3 rounded inline-block">
                                9347327988@ybl
                              </p>
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>

                      {/* Compliance Section */}
                      <div className="mt-6 pt-6 border-t space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                          <Checkbox
                            id="terms"
                            checked={isAcknowledged}
                            onCheckedChange={setIsAcknowledged}
                            className="mt-1"
                          />
                          <div className="grid gap-1.5 leading-none">
                            <Label
                              htmlFor="terms"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              I acknowledge this violation and agree to pay the fine.
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              By proceeding, I declare that I am the owner/driver of the vehicle and accept the charges as per the Motor Vehicles Act.
                            </p>
                          </div>
                        </div>

                        <Button
                          onClick={handlePayment}
                          className="w-full gap-2 text-lg h-12"
                          size="lg"
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              {paymentMode === 'collect' ? 'Sending Request...' : 'Verifying Payment...'}
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-5 h-5" />
                              {paymentMode === 'collect' ? 'Verify & Pay' : 'I Have Paid Successfully'}
                            </>
                          )}
                        </Button>

                        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                          <ShieldCheck className="w-3 h-3" />
                          Official Government Payment Gateway
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed rounded-xl p-8 text-muted-foreground">
                  <FileCheck className="w-16 h-16 mb-4 opacity-20" />
                  <p>Enter a Violation ID to view payment details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PayFine;
