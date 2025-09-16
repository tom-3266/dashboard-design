"use client";

import { useState, useEffect } from "react";
import { MapPin, Edit, Save, X, Navigation, CheckCircle, AlertCircle, Phone, Mail, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { mockConsumers } from "@/data/mock/consumers";
import { Consumer, Geolocation } from "@/data/models/Billing";

// Mock current user - in real app this would come from authentication
const currentConsumer = mockConsumers[0]; // Alice Johnson

interface LocationManagerProps {
  consumer: Consumer;
  onLocationUpdate: (location: Geolocation) => void;
}

function LocationManager({ consumer, onLocationUpdate }: LocationManagerProps) {
  const [isCapturing, setIsCapturing] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<Geolocation | null>(consumer.geolocation || null);

  const captureLocation = () => {
    setIsCapturing(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      setIsCapturing(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        // Simulate reverse geocoding (in real app, use Google Geocoding API)
        const address = `${consumer.address.line1}, ${consumer.address.city}, ${consumer.address.state} ${consumer.address.pincode}`;

        const newLocation: Geolocation = {
          latitude,
          longitude,
          accuracy: accuracy || 0,
          address,
          lastUpdated: new Date().toISOString(),
          method: "gps",
          isVerified: true
        };

        setCurrentLocation(newLocation);
        onLocationUpdate(newLocation);
        setIsCapturing(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert(`Failed to get location: ${error.message}`);
        setIsCapturing(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Location Management
        </CardTitle>
        <CardDescription>
          Set your location for meter reading validation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentLocation ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Location:</span>
              <Badge variant={currentLocation.isVerified ? "default" : "secondary"}>
                {currentLocation.isVerified ? "Verified" : "Pending"}
              </Badge>
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <div>Latitude: {currentLocation.latitude.toFixed(6)}°</div>
              <div>Longitude: {currentLocation.longitude.toFixed(6)}°</div>
              <div>Accuracy: ±{Math.round(currentLocation.accuracy)}m</div>
              <div>Last Updated: {new Date(currentLocation.lastUpdated).toLocaleString()}</div>
            </div>

            <div className="p-3 bg-muted rounded-lg">
              <div className="text-sm font-medium mb-1">Address:</div>
              <div className="text-sm text-muted-foreground">{currentLocation.address}</div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground mb-4">No location set</p>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            onClick={captureLocation}
            disabled={isCapturing}
            className="flex-1"
          >
            <Navigation className="h-4 w-4 mr-2" />
            {isCapturing ? "Getting Location..." : "Set My Location"}
          </Button>

          <Button variant="outline" disabled>
            <MapPin className="h-4 w-4 mr-2" />
            Open Map
          </Button>
        </div>

        {currentLocation && (
          <div className="text-xs text-muted-foreground text-center">
            Location will be used to validate future meter reading uploads
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function CustomerProfilePage() {
  const [consumer, setConsumer] = useState<Consumer>(currentConsumer);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: consumer.name,
    email: consumer.email,
    phone: consumer.phone,
    address: { ...consumer.address }
  });

  const handleSave = () => {
    setConsumer({
      ...consumer,
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      address: editForm.address
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      name: consumer.name,
      email: consumer.email,
      phone: consumer.phone,
      address: { ...consumer.address }
    });
    setIsEditing(false);
  };

  const handleLocationUpdate = (location: Geolocation) => {
    setConsumer({
      ...consumer,
      geolocation: location
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "inactive": return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
      case "suspended": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your personal information and location settings
          </p>
        </div>

        <Button
          onClick={() => setIsEditing(true)}
          disabled={isEditing}
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Your basic contact and account details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button onClick={handleCancel} variant="outline" size="sm">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {consumer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium">{consumer.name}</div>
                    <div className="text-sm text-muted-foreground">Consumer ID: {consumer.consumerNumber}</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{consumer.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{consumer.phone}</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Connection Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Connection Details
            </CardTitle>
            <CardDescription>
              Your electricity connection information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Status</Label>
                <div className="mt-1">
                  <Badge className={getStatusColor(consumer.status)}>
                    {consumer.status.charAt(0).toUpperCase() + consumer.status.slice(1)}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Connection Type</Label>
                <div className="text-sm font-medium mt-1">
                  {consumer.connectionType.replace('_', ' ').split(' ').map(w =>
                    w.charAt(0).toUpperCase() + w.slice(1)
                  ).join(' ')}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Meter Number</Label>
                <div className="text-sm font-medium mt-1">{consumer.meterNumber}</div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Tariff Category</Label>
                <div className="text-sm font-medium mt-1">
                  {consumer.tariffCategory.charAt(0).toUpperCase() + consumer.tariffCategory.slice(1)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Sanctioned Load</Label>
                <div className="text-sm font-medium mt-1">{consumer.sanctionedLoad} kW</div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Connection Date</Label>
                <div className="text-sm font-medium mt-1">
                  {new Date(consumer.connectionDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Home className="h-5 w-5" />
              Address Information
            </CardTitle>
            <CardDescription>
              Your registered address
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="line1">Address Line 1</Label>
                  <Input
                    id="line1"
                    value={editForm.address.line1}
                    onChange={(e) => setEditForm({
                      ...editForm,
                      address: {...editForm.address, line1: e.target.value}
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="line2">Address Line 2 (Optional)</Label>
                  <Input
                    id="line2"
                    value={editForm.address.line2 || ""}
                    onChange={(e) => setEditForm({
                      ...editForm,
                      address: {...editForm.address, line2: e.target.value}
                    })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={editForm.address.city}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        address: {...editForm.address, city: e.target.value}
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={editForm.address.state}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        address: {...editForm.address, state: e.target.value}
                      })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    value={editForm.address.pincode}
                    onChange={(e) => setEditForm({
                      ...editForm,
                      address: {...editForm.address, pincode: e.target.value}
                    })}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-sm">
                  <div>{consumer.address.line1}</div>
                  {consumer.address.line2 && <div>{consumer.address.line2}</div>}
                  <div>{consumer.address.city}, {consumer.address.state}</div>
                  <div>Pincode: {consumer.address.pincode}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Location Management */}
        <LocationManager
          consumer={consumer}
          onLocationUpdate={handleLocationUpdate}
        />
      </div>
    </div>
  );
}