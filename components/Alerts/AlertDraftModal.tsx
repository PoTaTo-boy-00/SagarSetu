"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, Eye, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

interface AlertCluster {
  id: string;
  hazardType: string;
  location: string;
  confidence: number;
  reportCount: number;
  severity: "low" | "medium" | "high";
  affectedArea: string;
  population: number;
  evidence: {
    citizenReports: number;
    satelliteConfirmed: boolean;
    sensorData: boolean;
    socialMediaMentions: number;
  };
}

interface AlertDraftModalProps {
  cluster: AlertCluster;
  isOpen: boolean;
  onClose: () => void;
}

export function AlertDraftModal({
  cluster,
  isOpen,
  onClose,
}: AlertDraftModalProps) {
  const [alertData, setAlertData] = useState({
    alertLevel:
      cluster.severity === "high"
        ? "HIGH"
        : cluster.severity === "medium"
        ? "MEDIUM"
        : "LOW",
    alertTitle: `${cluster.hazardType} Alert - ${cluster.location}`,
    description: generateAutoDescription(cluster),
    validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 16),
    affectedAreas: cluster.location,
    recommendedActions: generateRecommendedActions(cluster.hazardType),
  });

  const [isPreview, setIsPreview] = useState(false);

  function generateAutoDescription(cluster: AlertCluster): string {
    const evidenceText = [];
    if (cluster.evidence.citizenReports > 0) {
      evidenceText.push(`${cluster.evidence.citizenReports} citizen reports`);
    }
    if (cluster.evidence.satelliteConfirmed) {
      evidenceText.push("satellite imagery confirmation");
    }
    if (cluster.evidence.sensorData) {
      evidenceText.push("sensor data validation");
    }

    return `${cluster.hazardType} detected in ${
      cluster.location
    } area. AI analysis shows ${
      cluster.confidence
    }% confidence based on ${evidenceText.join(", ")}. Affected area: ${
      cluster.affectedArea
    }. Estimated population at risk: ${cluster.population.toLocaleString()}.`;
  }

  function generateRecommendedActions(hazardType: string): string {
    const actions: Record<string, string> = {
      "Oil Spill":
        "Avoid contact with contaminated water. Report oil-covered marine life. Stay away from affected beaches.",
      "High Waves":
        "Avoid sea activities. Stay away from coastal areas. Secure boats and maritime equipment.",
      "Coastal Erosion":
        "Evacuate at-risk structures. Avoid cliff edges. Report infrastructure damage.",
      Cyclone:
        "Move to higher ground. Secure outdoor equipment. Prepare emergency supplies.",
    };
    return (
      actions[hazardType] ||
      "Follow local authority guidance and monitor situation updates."
    );
  }

  const handleSendAlert = () => {
    // Simulate API call to INCOIS
    toast.success("Alert successfully sent to INCOIS system");
    onClose();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "HIGH":
        return "bg-red-100 text-red-800 border-red-200";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
            Generate INCOIS Alert Package
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Alert Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="alertLevel">Alert Level</Label>
              <div className="mt-1">
                <Badge className={getSeverityColor(alertData.alertLevel)}>
                  {alertData.alertLevel}
                </Badge>
              </div>
            </div>

            <div>
              <Label htmlFor="alertTitle">Alert Title</Label>
              <Input
                id="alertTitle"
                value={alertData.alertTitle}
                onChange={(e) =>
                  setAlertData((prev) => ({
                    ...prev,
                    alertTitle: e.target.value,
                  }))
                }
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={alertData.description}
                onChange={(e) =>
                  setAlertData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={4}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="validUntil">Valid Until</Label>
              <Input
                id="validUntil"
                type="datetime-local"
                value={alertData.validUntil}
                onChange={(e) =>
                  setAlertData((prev) => ({
                    ...prev,
                    validUntil: e.target.value,
                  }))
                }
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="affectedAreas">Affected Areas</Label>
              <Input
                id="affectedAreas"
                value={alertData.affectedAreas}
                onChange={(e) =>
                  setAlertData((prev) => ({
                    ...prev,
                    affectedAreas: e.target.value,
                  }))
                }
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="recommendedActions">Recommended Actions</Label>
              <Textarea
                id="recommendedActions"
                value={alertData.recommendedActions}
                onChange={(e) =>
                  setAlertData((prev) => ({
                    ...prev,
                    recommendedActions: e.target.value,
                  }))
                }
                rows={3}
                className="mt-1"
              />
            </div>
          </div>

          {/* Evidence Summary & Preview */}
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-3">Evidence Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>AI Confidence:</span>
                  <span className="font-medium text-green-600">
                    {cluster.confidence}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Citizen Reports:</span>
                  <span className="font-medium">
                    {cluster.evidence.citizenReports}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Satellite Data:</span>
                  <span
                    className={
                      cluster.evidence.satelliteConfirmed
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {cluster.evidence.satelliteConfirmed
                      ? "Confirmed"
                      : "Not Available"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sensor Data:</span>
                  <span
                    className={
                      cluster.evidence.sensorData
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {cluster.evidence.sensorData
                      ? "Available"
                      : "Not Available"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Social Media:</span>
                  <span className="font-medium">
                    {cluster.evidence.socialMediaMentions} mentions
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium mb-3">Alert Preview</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium">Title:</span>
                  <div>{alertData.alertTitle}</div>
                </div>
                <div>
                  <span className="font-medium">Level:</span>
                  <div>{alertData.alertLevel}</div>
                </div>
                <div>
                  <span className="font-medium">Areas:</span>
                  <div>{alertData.affectedAreas}</div>
                </div>
                <div>
                  <span className="font-medium">Valid Until:</span>
                  <div>{new Date(alertData.validUntil).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2 text-green-800">
                XAI Evidence Trail
              </h4>
              <p className="text-sm text-green-700">
                This alert is generated based on explainable AI analysis
                combining multiple data sources with confidence scoring and
                evidence correlation.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => setIsPreview(!isPreview)}>
              <Eye className="w-4 h-4 mr-2" />
              {isPreview ? "Edit" : "Preview"}
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleSendAlert}
            >
              <Send className="w-4 h-4 mr-2" />
              Send to INCOIS
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
