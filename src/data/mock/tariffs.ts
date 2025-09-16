import { TariffConfig, TariffSlab, TariffChangeRequest } from "@/data/models/Billing";

// Mock tariff configurations for different categories and years
export const mockTariffConfigs: TariffConfig[] = [
  // Domestic - 2024
  {
    id: "TARIFF-DOM-2024",
    category: "domestic",
    year: 2024,
    effectiveDate: "2024-01-01",
    slabs: [
      {
        id: "DOM-2024-SLAB-1",
        slabFrom: 0,
        slabTo: 100,
        ratePerUnit: 3.00,
        isActive: true,
        description: "0-100 units @ ₹3.00/unit"
      },
      {
        id: "DOM-2024-SLAB-2",
        slabFrom: 101,
        slabTo: 200,
        ratePerUnit: 3.50,
        isActive: true,
        description: "101-200 units @ ₹3.50/unit"
      },
      {
        id: "DOM-2024-SLAB-3",
        slabFrom: 201,
        slabTo: 300,
        ratePerUnit: 4.00,
        isActive: true,
        description: "201-300 units @ ₹4.00/unit"
      },
      {
        id: "DOM-2024-SLAB-4",
        slabFrom: 301,
        slabTo: 9999,
        ratePerUnit: 4.50,
        isActive: true,
        description: "301+ units @ ₹4.50/unit"
      }
    ],
    fixedCharges: 150,
    meterRent: 50,
    electricityDutyPercent: 5,
    serviceTaxPercent: 5,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-01-01T00:00:00Z",
    version: 1
  },
  // Domestic - 2025 (New rates)
  {
    id: "TARIFF-DOM-2025",
    category: "domestic",
    year: 2025,
    effectiveDate: "2025-01-01",
    slabs: [
      {
        id: "DOM-2025-SLAB-1",
        slabFrom: 0,
        slabTo: 100,
        ratePerUnit: 3.20,
        isActive: true,
        description: "0-100 units @ ₹3.20/unit"
      },
      {
        id: "DOM-2025-SLAB-2",
        slabFrom: 101,
        slabTo: 200,
        ratePerUnit: 3.75,
        isActive: true,
        description: "101-200 units @ ₹3.75/unit"
      },
      {
        id: "DOM-2025-SLAB-3",
        slabFrom: 201,
        slabTo: 300,
        ratePerUnit: 4.25,
        isActive: true,
        description: "201-300 units @ ₹4.25/unit"
      },
      {
        id: "DOM-2025-SLAB-4",
        slabFrom: 301,
        slabTo: 9999,
        ratePerUnit: 4.80,
        isActive: true,
        description: "301+ units @ ₹4.80/unit"
      }
    ],
    fixedCharges: 160,
    meterRent: 55,
    electricityDutyPercent: 5.5,
    serviceTaxPercent: 5.5,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-12-01T00:00:00Z",
    version: 1
  },
  // Commercial - 2024
  {
    id: "TARIFF-COM-2024",
    category: "commercial",
    year: 2024,
    effectiveDate: "2024-01-01",
    slabs: [
      {
        id: "COM-2024-SLAB-1",
        slabFrom: 0,
        slabTo: 500,
        ratePerUnit: 5.50,
        isActive: true,
        description: "0-500 units @ ₹5.50/unit"
      },
      {
        id: "COM-2024-SLAB-2",
        slabFrom: 501,
        slabTo: 1000,
        ratePerUnit: 6.00,
        isActive: true,
        description: "501-1000 units @ ₹6.00/unit"
      },
      {
        id: "COM-2024-SLAB-3",
        slabFrom: 1001,
        slabTo: 9999,
        ratePerUnit: 6.50,
        isActive: true,
        description: "1001+ units @ ₹6.50/unit"
      }
    ],
    fixedCharges: 300,
    meterRent: 75,
    electricityDutyPercent: 8,
    serviceTaxPercent: 12,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-01-01T00:00:00Z",
    version: 1
  },
  // Industrial - 2024
  {
    id: "TARIFF-IND-2024",
    category: "industrial",
    year: 2024,
    effectiveDate: "2024-01-01",
    slabs: [
      {
        id: "IND-2024-SLAB-1",
        slabFrom: 0,
        slabTo: 2000,
        ratePerUnit: 7.00,
        isActive: true,
        description: "0-2000 units @ ₹7.00/unit"
      },
      {
        id: "IND-2024-SLAB-2",
        slabFrom: 2001,
        slabTo: 9999,
        ratePerUnit: 7.50,
        isActive: true,
        description: "2001+ units @ ₹7.50/unit"
      }
    ],
    fixedCharges: 500,
    meterRent: 100,
    electricityDutyPercent: 10,
    serviceTaxPercent: 18,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-01-01T00:00:00Z",
    version: 1
  },
  // Agricultural - 2024
  {
    id: "TARIFF-AGR-2024",
    category: "agricultural",
    year: 2024,
    effectiveDate: "2024-01-01",
    slabs: [
      {
        id: "AGR-2024-SLAB-1",
        slabFrom: 0,
        slabTo: 1000,
        ratePerUnit: 2.00, // Subsidized rate
        isActive: true,
        description: "0-1000 units @ ₹2.00/unit"
      },
      {
        id: "AGR-2024-SLAB-2",
        slabFrom: 1001,
        slabTo: 9999,
        ratePerUnit: 2.50,
        isActive: true,
        description: "1001+ units @ ₹2.50/unit"
      }
    ],
    fixedCharges: 100,
    meterRent: 30,
    electricityDutyPercent: 3,
    serviceTaxPercent: 3,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-01-01T00:00:00Z",
    version: 1
  },
  // Commercial - 2025 (Updated rates)
  {
    id: "TARIFF-COM-2025",
    category: "commercial",
    year: 2025,
    effectiveDate: "2025-01-01",
    slabs: [
      {
        id: "COM-2025-SLAB-1",
        slabFrom: 0,
        slabTo: 500,
        ratePerUnit: 5.85,
        isActive: true,
        description: "0-500 units @ ₹5.85/unit"
      },
      {
        id: "COM-2025-SLAB-2",
        slabFrom: 501,
        slabTo: 1000,
        ratePerUnit: 6.40,
        isActive: true,
        description: "501-1000 units @ ₹6.40/unit"
      },
      {
        id: "COM-2025-SLAB-3",
        slabFrom: 1001,
        slabTo: 9999,
        ratePerUnit: 6.95,
        isActive: true,
        description: "1001+ units @ ₹6.95/unit"
      }
    ],
    fixedCharges: 320,
    meterRent: 80,
    electricityDutyPercent: 8.5,
    serviceTaxPercent: 12.5,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-12-01T00:00:00Z",
    version: 1
  },
  // Industrial - 2025 (Updated rates)
  {
    id: "TARIFF-IND-2025",
    category: "industrial",
    year: 2025,
    effectiveDate: "2025-01-01",
    slabs: [
      {
        id: "IND-2025-SLAB-1",
        slabFrom: 0,
        slabTo: 2000,
        ratePerUnit: 7.50,
        isActive: true,
        description: "0-2000 units @ ₹7.50/unit"
      },
      {
        id: "IND-2025-SLAB-2",
        slabFrom: 2001,
        slabTo: 9999,
        ratePerUnit: 8.05,
        isActive: true,
        description: "2001+ units @ ₹8.05/unit"
      }
    ],
    fixedCharges: 535,
    meterRent: 110,
    electricityDutyPercent: 10.5,
    serviceTaxPercent: 18.5,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-12-01T00:00:00Z",
    version: 1
  },
  // Agricultural - 2025 (Updated rates)
  {
    id: "TARIFF-AGR-2025",
    category: "agricultural",
    year: 2025,
    effectiveDate: "2025-01-01",
    slabs: [
      {
        id: "AGR-2025-SLAB-1",
        slabFrom: 0,
        slabTo: 1000,
        ratePerUnit: 2.15,
        isActive: true,
        description: "0-1000 units @ ₹2.15/unit"
      },
      {
        id: "AGR-2025-SLAB-2",
        slabFrom: 1001,
        slabTo: 9999,
        ratePerUnit: 2.70,
        isActive: true,
        description: "1001+ units @ ₹2.70/unit"
      }
    ],
    fixedCharges: 110,
    meterRent: 35,
    electricityDutyPercent: 3.5,
    serviceTaxPercent: 3.5,
    isActive: true,
    lastModifiedBy: "admin-001",
    lastModifiedDate: "2024-12-01T00:00:00Z",
    version: 1
  }
];

// Mock tariff change requests (for audit trail)
export const mockTariffChangeRequests: TariffChangeRequest[] = [
  {
    id: "CHANGE-REQ-001",
    configId: "TARIFF-DOM-2025",
    fieldPath: "slabs.0.ratePerUnit",
    fieldName: "Domestic Slab 1 Rate (0-100 units)",
    oldValue: 3.15,
    newValue: 3.20,
    changeReason: "Annual rate adjustment for inflation",
    requestedBy: "superadmin-001",
    requestedDate: "2024-12-01T10:30:00Z",
    status: "approved",
    approvedBy: "superadmin-001",
    approvedDate: "2024-12-01T10:31:00Z",
    effectiveDate: "2025-01-01"
  },
  {
    id: "CHANGE-REQ-002",
    configId: "TARIFF-COM-2024",
    fieldPath: "fixedCharges",
    fieldName: "Commercial Fixed Charges",
    oldValue: 280,
    newValue: 300,
    changeReason: "Infrastructure maintenance cost increase",
    requestedBy: "superadmin-001",
    requestedDate: "2024-06-15T14:20:00Z",
    status: "approved",
    approvedBy: "superadmin-001",
    approvedDate: "2024-06-15T14:25:00Z",
    effectiveDate: "2024-07-01"
  }
];

// Utility functions for tariff management
export const getTariffConfigByCategory = (category: string, year: number = 2024): TariffConfig | undefined => {
  return mockTariffConfigs.find(config =>
    config.category === category &&
    config.year === year &&
    config.isActive
  );
};

export const getCurrentActiveTariff = (category: string): TariffConfig | undefined => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();

  return mockTariffConfigs.find(config =>
    config.category === category &&
    config.year <= currentYear &&
    new Date(config.effectiveDate) <= currentDate &&
    config.isActive
  );
};

export const calculateBillFromTariff = (
  unitsConsumed: number,
  category: string,
  year: number = 2024
) => {
  const tariff = getTariffConfigByCategory(category, year);
  if (!tariff) return null;

  let energyCharges = 0;
  let remainingUnits = unitsConsumed;

  // Calculate slab-wise charges
  for (const slab of tariff.slabs) {
    if (remainingUnits <= 0) break;

    const slabUnits = slab.slabTo === 9999
      ? remainingUnits
      : Math.min(remainingUnits, slab.slabTo - slab.slabFrom + 1);

    if (slabUnits > 0) {
      energyCharges += slabUnits * slab.ratePerUnit;
      remainingUnits -= slabUnits;
    }
  }

  // Calculate additional charges
  const electricityDuty = energyCharges * (tariff.electricityDutyPercent / 100);
  const serviceTax = (energyCharges + tariff.fixedCharges) * (tariff.serviceTaxPercent / 100);
  const totalAmount = energyCharges + tariff.fixedCharges + tariff.meterRent + electricityDuty + serviceTax;

  return {
    unitsConsumed,
    energyCharges: Math.round(energyCharges * 100) / 100,
    fixedCharges: tariff.fixedCharges,
    meterRent: tariff.meterRent,
    electricityDuty: Math.round(electricityDuty * 100) / 100,
    serviceTax: Math.round(serviceTax * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    tariffUsed: tariff
  };
};

export const getAvailableYears = (): number[] => {
  const years = [...new Set(mockTariffConfigs.map(config => config.year))];
  return years.sort((a, b) => b - a); // Latest first
};

export const getTariffsByYear = (year: number): TariffConfig[] => {
  return mockTariffConfigs.filter(config => config.year === year);
};