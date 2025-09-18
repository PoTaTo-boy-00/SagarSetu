'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, AlertTriangle, Home, Car, Waves } from 'lucide-react';

const impactAreas = [
  {
    id: 'IA001',
    location: 'Marina Beach, Chennai',
    hazard: 'Oil Spill',
    severity: 'High',
    area: '12.5 km²',
    population: 15000,
    infrastructure: {
      roads: '3 coastal roads affected',
      buildings: '45 beachfront properties at risk',
      facilities: '2 fishing harbors contaminated'
    },
    economicImpact: '₹2.5 Cr estimated',
    status: 'confirmed',
    lastUpdated: '15 minutes ago'
  },
  {
    id: 'IA002',
    location: 'Calangute Beach, Goa',
    hazard: 'High Waves',
    severity: 'Medium',
    area: '8.2 km²',
    population: 8500,
    infrastructure: {
      roads: 'Beach access road flooded',
      buildings: '12 shacks damaged',
      facilities: 'Tourist facilities closed'
    },
    economicImpact: '₹85 L estimated',
    status: 'reported',
    lastUpdated: '32 minutes ago'
  },
  {
    id: 'IA003',
    location: 'Kovalam, Kerala',
    hazard: 'Coastal Erosion',
    severity: 'High',
    area: '3.8 km²',
    population: 2200,
    infrastructure: {
      roads: 'Coastal highway at risk',
      buildings: '8 houses need evacuation',
      facilities: '1 lighthouse foundation weakened'
    },
    economicImpact: '₹1.2 Cr estimated',
    status: 'confirmed',
    lastUpdated: '1 hour ago'
  }
];

const damageCategories = [
  { category: 'Property Damage', count: 67, cost: '₹4.2 Cr' },
  { category: 'Infrastructure', count: 23, cost: '₹8.5 Cr' },
  { category: 'Economic Loss', count: 45, cost: '₹12.3 Cr' },
  { category: 'Environmental', count: 34, cost: '₹6.7 Cr' },
];

interface ImpactAssessmentProps {
  timeRange: string;
  region: string;
}

export function ImpactAssessment({ timeRange, region }: ImpactAssessmentProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'bg-red-100 text-red-800';
      case 'reported': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Impact Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">169</div>
            <div className="text-sm text-gray-600">Total Incidents</div>
            <div className="text-xs text-red-600">+23% this period</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">25,700</div>
            <div className="text-sm text-gray-600">People Affected</div>
            <div className="text-xs text-orange-600">Across 15 areas</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">₹31.7 Cr</div>
            <div className="text-sm text-gray-600">Economic Impact</div>
            <div className="text-xs text-purple-600">Estimated total</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">24.5 km²</div>
            <div className="text-sm text-gray-600">Affected Area</div>
            <div className="text-xs text-blue-600">Total coverage</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Impact Areas Map */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Confirmed Impact Areas</h3>
          <div className="space-y-4">
            {impactAreas.map((area) => (
              <div key={area.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                      {area.location}
                    </h4>
                    <p className="text-sm text-gray-600">{area.hazard}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge className={getSeverityColor(area.severity)}>
                      {area.severity}
                    </Badge>
                    <Badge className={getStatusColor(area.status)}>
                      {area.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-600">Affected Area:</span>
                    <div className="font-medium">{area.area}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Population:</span>
                    <div className="font-medium">{area.population.toLocaleString()}</div>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded mb-3">
                  <h5 className="text-sm font-medium mb-2">Infrastructure Impact</h5>
                  <div className="text-xs space-y-1">
                    <div className="flex items-center">
                      <Car className="w-3 h-3 mr-2 text-gray-500" />
                      {area.infrastructure.roads}
                    </div>
                    <div className="flex items-center">
                      <Home className="w-3 h-3 mr-2 text-gray-500" />
                      {area.infrastructure.buildings}
                    </div>
                    <div className="flex items-center">
                      <Waves className="w-3 h-3 mr-2 text-gray-500" />
                      {area.infrastructure.facilities}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-gray-600">Economic Impact:</span>
                    <div className="font-bold text-purple-600">{area.economicImpact}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Updated {area.lastUpdated}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Damage Categories */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Damage Assessment Summary</h3>
          <div className="space-y-4 mb-6">
            {damageCategories.map((category, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">{category.category}</h4>
                    <p className="text-sm text-gray-600">{category.count} incidents</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-purple-600">{category.cost}</div>
                    <div className="text-xs text-gray-500">estimated cost</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <h4 className="font-medium mb-3">Assessment Actions</h4>
            <div className="space-y-2">
              <Button className="w-full" variant="outline">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Mark New Damage Area
              </Button>
              <Button className="w-full" variant="outline">
                Generate Assessment Report
              </Button>
              <Button className="w-full" variant="outline">
                Export Damage Data
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Assessments */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Impact Assessments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Location</th>
                <th className="text-left p-2">Hazard</th>
                <th className="text-left p-2">Severity</th>
                <th className="text-left p-2">Area</th>
                <th className="text-left p-2">Population</th>
                <th className="text-left p-2">Economic Impact</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {impactAreas.map((area) => (
                <tr key={area.id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-medium">{area.location}</td>
                  <td className="p-2">{area.hazard}</td>
                  <td className="p-2">
                    <Badge className={getSeverityColor(area.severity)} variant="outline">
                      {area.severity}
                    </Badge>
                  </td>
                  <td className="p-2">{area.area}</td>
                  <td className="p-2">{area.population.toLocaleString()}</td>
                  <td className="p-2 text-purple-600 font-medium">{area.economicImpact}</td>
                  <td className="p-2">
                    <Badge className={getStatusColor(area.status)} variant="outline">
                      {area.status}
                    </Badge>
                  </td>
                  <td className="p-2">
                    <Button size="sm" variant="outline">
                      Update
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}