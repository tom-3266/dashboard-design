"use client";

import { useState, useEffect } from "react";
import { Edit2, Save, X, Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TariffConfig, TariffSlab, TariffCategory, TariffChangeRequest } from "@/data/models/Billing";
import {
  mockTariffConfigs,
  mockTariffChangeRequests,
  getTariffsByYear,
  getAvailableYears
} from "@/data/mock/tariffs";

interface EditingState {
  configId: string;
  fieldPath: string;
  fieldName: string;
  currentValue: number;
  newValue: string;
  isEditing: boolean;
}

export function TariffManagementPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [tariffConfigs, setTariffConfigs] = useState<TariffConfig[]>(mockTariffConfigs);
  const [changeRequests] = useState<TariffChangeRequest[]>(mockTariffChangeRequests);
  const [editingState, setEditingState] = useState<EditingState | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showInactive, setShowInactive] = useState(false);

  const availableYears = getAvailableYears();
  const categories: TariffCategory[] = ["domestic", "commercial", "industrial", "agricultural"];

  // Filter tariff configs based on selected filters
  const filteredConfigs = tariffConfigs.filter(config => {
    const yearMatch = config.year === selectedYear;
    const categoryMatch = selectedCategory === "all" || config.category === selectedCategory;
    const activeMatch = showInactive || config.isActive;
    return yearMatch && categoryMatch && activeMatch;
  });

  const handleEditClick = (
    configId: string,
    fieldPath: string,
    fieldName: string,
    currentValue: number
  ) => {
    setEditingState({
      configId,
      fieldPath,
      fieldName,
      currentValue,
      newValue: currentValue.toString(),
      isEditing: true
    });
  };

  const handleSaveClick = () => {
    if (!editingState) return;

    const newValue = parseFloat(editingState.newValue);
    if (isNaN(newValue) || newValue < 0) {
      alert("Please enter a valid positive number");
      return;
    }

    if (newValue === editingState.currentValue) {
      setEditingState(null);
      return;
    }

    setShowConfirmDialog(true);
  };

  const confirmChange = () => {
    if (!editingState) return;

    const newValue = parseFloat(editingState.newValue);

    // Update the tariff configuration
    setTariffConfigs(prev => prev.map(config => {
      if (config.id !== editingState.configId) return config;

      const updated = { ...config };
      const pathParts = editingState.fieldPath.split('.');

      if (pathParts.length === 1) {
        // Direct field update
        (updated as any)[pathParts[0]] = newValue;
      } else if (pathParts[0] === 'slabs' && pathParts.length === 3) {
        // Slab field update
        const slabIndex = parseInt(pathParts[1]);
        const slabField = pathParts[2];
        if (updated.slabs[slabIndex]) {
          (updated.slabs[slabIndex] as any)[slabField] = newValue;
        }
      }

      return updated;
    }));

    setShowConfirmDialog(false);
    setEditingState(null);
  };

  const cancelEdit = () => {
    setEditingState(null);
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
        Active
      </Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">
        Inactive
      </Badge>
    );
  };

  const EditableField = ({
    configId,
    fieldPath,
    fieldName,
    value,
    unit = "",
    isPercentage = false
  }: {
    configId: string;
    fieldPath: string;
    fieldName: string;
    value: number;
    unit?: string;
    isPercentage?: boolean;
  }) => {
    const isCurrentlyEditing = editingState?.configId === configId && editingState?.fieldPath === fieldPath;

    return (
      <div className="flex items-center gap-2 group">
        {isCurrentlyEditing ? (
          <>
            <Input
              value={editingState.newValue}
              onChange={(e) =>
                setEditingState(prev => prev ? { ...prev, newValue: e.target.value } : null)
              }
              className="w-20 h-8"
              autoFocus
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={handleSaveClick}
              className="h-6 w-6 p-0 hover:bg-green-100"
            >
              <Save className="h-3 w-3 text-green-600" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={cancelEdit}
              className="h-6 w-6 p-0 hover:bg-red-100"
            >
              <X className="h-3 w-3 text-red-600" />
            </Button>
          </>
        ) : (
          <>
            <span className="text-sm">
              {isPercentage ? `${value}%` : `${unit}${value.toLocaleString()}`}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleEditClick(configId, fieldPath, fieldName, value)}
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-blue-100"
            >
              <Edit2 className="h-3 w-3 text-blue-600" />
            </Button>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl text-foreground">Tariff Management</h1>
          <p className="text-muted-foreground">
            Configure electricity tariff rates, slabs, and pricing structures
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowInactive(!showInactive)}
          >
            {showInactive ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showInactive ? "Hide Inactive" : "Show Inactive"}
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Tariff
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium">Year</Label>
              <Select
                value={selectedYear.toString()}
                onValueChange={(value) => setSelectedYear(parseInt(value))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableYears.map(year => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="domestic">Domestic</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                  <SelectItem value="agricultural">Agricultural</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tariff Configurations */}
      <div className="space-y-4">
        {filteredConfigs.map(config => (
          <Card key={config.id}>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="capitalize">
                    {config.category} Tariff - {config.year}
                  </CardTitle>
                  <CardDescription>
                    Effective from {config.effectiveDate} | Version {config.version}
                  </CardDescription>
                </div>
                {getStatusBadge(config.isActive)}
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="slabs" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="slabs">Rate Slabs</TabsTrigger>
                  <TabsTrigger value="charges">Fixed Charges</TabsTrigger>
                  <TabsTrigger value="taxes">Taxes & Duties</TabsTrigger>
                </TabsList>

                <TabsContent value="slabs" className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Slab Range (kWh)</TableHead>
                        <TableHead>Rate per Unit</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {config.slabs.map((slab, index) => (
                        <TableRow key={slab.id}>
                          <TableCell>
                            {slab.slabFrom} - {slab.slabTo === 9999 ? '∞' : slab.slabTo}
                          </TableCell>
                          <TableCell>
                            <EditableField
                              configId={config.id}
                              fieldPath={`slabs.${index}.ratePerUnit`}
                              fieldName={`${config.category} Slab ${index + 1} Rate`}
                              value={slab.ratePerUnit}
                              unit="₹"
                            />
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {slab.description}
                          </TableCell>
                          <TableCell>
                            {slab.isActive ? (
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="charges" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Fixed Charges (Monthly)</Label>
                      <EditableField
                        configId={config.id}
                        fieldPath="fixedCharges"
                        fieldName={`${config.category} Fixed Charges`}
                        value={config.fixedCharges}
                        unit="₹"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Meter Rent (Monthly)</Label>
                      <EditableField
                        configId={config.id}
                        fieldPath="meterRent"
                        fieldName={`${config.category} Meter Rent`}
                        value={config.meterRent}
                        unit="₹"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="taxes" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Electricity Duty</Label>
                      <EditableField
                        configId={config.id}
                        fieldPath="electricityDutyPercent"
                        fieldName={`${config.category} Electricity Duty`}
                        value={config.electricityDutyPercent}
                        isPercentage={true}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Service Tax</Label>
                      <EditableField
                        configId={config.id}
                        fieldPath="serviceTaxPercent"
                        fieldName={`${config.category} Service Tax`}
                        value={config.serviceTaxPercent}
                        isPercentage={true}
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Changes */}
      {changeRequests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Tariff Changes</CardTitle>
            <CardDescription>
              Track of all tariff modifications and their approval status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Field Changed</TableHead>
                  <TableHead>Old Value</TableHead>
                  <TableHead>New Value</TableHead>
                  <TableHead>Requested Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {changeRequests.slice(0, 5).map(request => (
                  <TableRow key={request.id}>
                    <TableCell className="text-sm">
                      {request.fieldName}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      ₹{request.oldValue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      ₹{request.newValue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(request.requestedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge className={
                        request.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : request.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }>
                        {request.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Tariff Change</DialogTitle>
            <DialogDescription>
              You are about to modify a tariff rate. This change will affect all future bill calculations.
            </DialogDescription>
          </DialogHeader>
          {editingState && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Field Being Changed</Label>
                <div className="text-sm text-muted-foreground">
                  {editingState.fieldName}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Current Value</Label>
                  <div className="text-sm font-medium">
                    ₹{editingState.currentValue.toLocaleString()}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>New Value</Label>
                  <div className="text-sm font-medium text-blue-600">
                    ₹{parseFloat(editingState.newValue).toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Change Reason (Optional)</Label>
                <Textarea
                  placeholder="Describe the reason for this change..."
                  className="resize-none"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmChange}>
              Confirm Change
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}