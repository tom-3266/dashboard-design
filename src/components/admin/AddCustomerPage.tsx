"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus, Save, X, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Consumer, TariffCategory, ConnectionType } from "@/data/models/Billing";
import {
  mockConsumers,
  generateConsumerNumber,
  generateMeterNumber,
  addNewConsumer,
  validateConsumerData
} from "@/data/mock/consumers";

interface NewCustomerForm {
  name: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  meterNumber: string;
  tariffCategory: TariffCategory | "";
  connectionType: ConnectionType | "";
  sanctionedLoad: string;
  securityDeposit: string;
}

const initialFormData: NewCustomerForm = {
  name: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  meterNumber: "",
  tariffCategory: "",
  connectionType: "",
  sanctionedLoad: "",
  securityDeposit: "",
};

const tariffOptions = [
  { value: "domestic", label: "Domestic" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
  { value: "agricultural", label: "Agricultural" },
];

const connectionOptions = [
  { value: "single_phase", label: "Single Phase" },
  { value: "three_phase", label: "Three Phase" },
];

export function AddCustomerPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<NewCustomerForm>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<NewCustomerForm>>({});
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [generatedConsumerNumber, setGeneratedConsumerNumber] = useState<string>("");

  // Generate consumer number when component mounts
  useState(() => {
    setGeneratedConsumerNumber(generateConsumerNumber());
  });

  const validateForm = (): boolean => {
    // Create consumer data object for validation
    const consumerData: Partial<Consumer> = {
      consumerNumber: generatedConsumerNumber,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: {
        line1: formData.addressLine1,
        line2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      meterNumber: formData.meterNumber,
      tariffCategory: formData.tariffCategory as TariffCategory,
      connectionType: formData.connectionType as ConnectionType,
      sanctionedLoad: Number(formData.sanctionedLoad),
      securityDeposit: Number(formData.securityDeposit),
    };

    const validation = validateConsumerData(consumerData);

    if (!validation.isValid) {
      const newErrors: Partial<NewCustomerForm> = {};

      // Map validation errors to form field errors
      validation.errors.forEach(error => {
        if (error.includes("Name")) newErrors.name = error;
        if (error.includes("Email")) newErrors.email = error;
        if (error.includes("Phone")) newErrors.phone = error;
        if (error.includes("Address line 1")) newErrors.addressLine1 = error;
        if (error.includes("City")) newErrors.city = error;
        if (error.includes("State")) newErrors.state = error;
        if (error.includes("PIN code")) newErrors.pincode = error;
        if (error.includes("Meter number")) newErrors.meterNumber = error;
        if (error.includes("Tariff category")) newErrors.tariffCategory = error;
        if (error.includes("Connection type")) newErrors.connectionType = error;
        if (error.includes("Sanctioned load")) newErrors.sanctionedLoad = error;
        if (error.includes("Security deposit")) newErrors.securityDeposit = error;
      });

      setErrors(newErrors);
    }

    return validation.isValid;
  };

  const handleInputChange = (field: keyof NewCustomerForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitMessage({ type: "error", message: "Please fix the errors below before submitting." });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create new consumer object
      const newConsumer: Consumer = {
        id: mockConsumers.length + 1,
        consumerNumber: generatedConsumerNumber,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: {
          line1: formData.addressLine1.trim(),
          line2: formData.addressLine2.trim() || undefined,
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim(),
        },
        meterNumber: formData.meterNumber.trim(),
        connectionDate: new Date().toISOString().split('T')[0],
        status: "active",
        tariffCategory: formData.tariffCategory as TariffCategory,
        connectionType: formData.connectionType as ConnectionType,
        sanctionedLoad: Number(formData.sanctionedLoad),
        securityDeposit: Number(formData.securityDeposit),
        totalBills: 0,
        totalAmountPaid: 0,
        outstandingAmount: 0,
        created: new Date().toISOString(),
      };

      // Add to mock data using utility function
      const success = addNewConsumer(newConsumer);

      if (!success) {
        throw new Error("Failed to add consumer - duplicate data detected");
      }

      setSubmitMessage({
        type: "success",
        message: `Customer ${newConsumer.name} has been successfully created with consumer number ${newConsumer.consumerNumber}.`
      });

      // Reset form
      setFormData(initialFormData);

      // Redirect to customers page after 3 seconds
      setTimeout(() => {
        router.push("/admin/consumers");
      }, 3000);

    } catch (error) {
      setSubmitMessage({ type: "error", message: "Failed to create customer. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setSubmitMessage(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl text-foreground flex items-center gap-2">
            <UserPlus className="h-7 w-7" />
            Add New Customer
          </h1>
          <p className="text-muted-foreground">
            Register a new electricity consumer with complete profile details
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button variant="outline" onClick={handleReset}>
            Reset Form
          </Button>
        </div>
      </div>

      {/* Consumer Number Display */}
      {generatedConsumerNumber && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Generated Consumer Number</Label>
                <div className="text-lg font-mono font-bold text-blue-600">{generatedConsumerNumber}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit Message */}
      {submitMessage && (
        <Alert className={submitMessage.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
          {submitMessage.type === "success" ? (
            <CheckCircle className="h-4 w-4 text-green-600" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-600" />
          )}
          <AlertDescription className={submitMessage.type === "success" ? "text-green-800" : "text-red-800"}>
            {submitMessage.message}
          </AlertDescription>
        </Alert>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Basic customer details and contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter full name"
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter email address"
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="Enter phone number"
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle>Address Information</CardTitle>
            <CardDescription>Physical address details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="addressLine1">Address Line 1 *</Label>
              <Input
                id="addressLine1"
                value={formData.addressLine1}
                onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                placeholder="Enter address line 1"
                className={errors.addressLine1 ? "border-red-500" : ""}
              />
              {errors.addressLine1 && <p className="text-sm text-red-600">{errors.addressLine1}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="addressLine2">Address Line 2</Label>
              <Input
                id="addressLine2"
                value={formData.addressLine2}
                onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                placeholder="Enter address line 2 (optional)"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  placeholder="Enter city"
                  className={errors.city ? "border-red-500" : ""}
                />
                {errors.city && <p className="text-sm text-red-600">{errors.city}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  placeholder="Enter state"
                  className={errors.state ? "border-red-500" : ""}
                />
                {errors.state && <p className="text-sm text-red-600">{errors.state}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="pincode">PIN Code *</Label>
                <Input
                  id="pincode"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  placeholder="Enter PIN code"
                  className={errors.pincode ? "border-red-500" : ""}
                />
                {errors.pincode && <p className="text-sm text-red-600">{errors.pincode}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Connection Details */}
        <Card>
          <CardHeader>
            <CardTitle>Connection Details</CardTitle>
            <CardDescription>Electricity connection and meter information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="meterNumber">Meter Number *</Label>
                <Input
                  id="meterNumber"
                  value={formData.meterNumber}
                  onChange={(e) => handleInputChange("meterNumber", e.target.value)}
                  placeholder="Enter meter number"
                  className={errors.meterNumber ? "border-red-500" : ""}
                />
                {errors.meterNumber && <p className="text-sm text-red-600">{errors.meterNumber}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tariffCategory">Tariff Category *</Label>
                <Select
                  value={formData.tariffCategory}
                  onValueChange={(value) => handleInputChange("tariffCategory", value)}
                >
                  <SelectTrigger className={errors.tariffCategory ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select tariff category" />
                  </SelectTrigger>
                  <SelectContent>
                    {tariffOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.tariffCategory && <p className="text-sm text-red-600">{errors.tariffCategory}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="connectionType">Connection Type *</Label>
                <Select
                  value={formData.connectionType}
                  onValueChange={(value) => handleInputChange("connectionType", value)}
                >
                  <SelectTrigger className={errors.connectionType ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select connection type" />
                  </SelectTrigger>
                  <SelectContent>
                    {connectionOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.connectionType && <p className="text-sm text-red-600">{errors.connectionType}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="sanctionedLoad">Sanctioned Load (kW) *</Label>
                <Input
                  id="sanctionedLoad"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.sanctionedLoad}
                  onChange={(e) => handleInputChange("sanctionedLoad", e.target.value)}
                  placeholder="Enter sanctioned load"
                  className={errors.sanctionedLoad ? "border-red-500" : ""}
                />
                {errors.sanctionedLoad && <p className="text-sm text-red-600">{errors.sanctionedLoad}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="securityDeposit">Security Deposit (₹) *</Label>
                <Input
                  id="securityDeposit"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.securityDeposit}
                  onChange={(e) => handleInputChange("securityDeposit", e.target.value)}
                  placeholder="Enter security deposit amount"
                  className={errors.securityDeposit ? "border-red-500" : ""}
                />
                {errors.securityDeposit && <p className="text-sm text-red-600">{errors.securityDeposit}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end gap-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="min-w-32"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Customer
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Location Note */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">Location Setup</h4>
              <p className="text-sm text-blue-800 mt-1">
                The customer's location for meter reading validation will be set up separately from their profile page.
                This ensures location accuracy and security for utility readings.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}