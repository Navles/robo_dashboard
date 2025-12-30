import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Contact,
  Upload,
  Wifi,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Map,
  Box,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Basic Details", icon: Building2 },
  { id: 2, title: "Map Assets", icon: Map },
  { id: 3, title: "Facilities", icon: Box },
  { id: 4, title: "Infrastructure", icon: Wifi },
];

export function AddOrganizationScreen() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    emergencyContact: "",
    restroomTypes: [] as string[],
    restroomDetails: {} as Record<string, { fixtures: number; washbasins: number; mirrors: number; urinaryBasins: number; bins: number }>,
    wifi: false,
    industry: "",
  });

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const restroomTypesList = ["Male", "Female", "Unisex", "Disabled"];

  const toggleRestroomType = (type: string) => {
    setFormData((prev) => {
      const types = prev.restroomTypes.includes(type)
        ? prev.restroomTypes.filter((t) => t !== type)
        : [...prev.restroomTypes, type];
      
      const details = { ...prev.restroomDetails };
      if (!prev.restroomTypes.includes(type)) {
        details[type] = { fixtures: 0, washbasins: 0, mirrors: 0, urinaryBasins: 0, bins: 0 };
      } else {
        delete details[type];
      }

      return { ...prev, restroomTypes: types, restroomDetails: details };
    });
  };

  const updateRestroomDetail = (type: string, field: string, value: number) => {
    setFormData((prev) => ({
      ...prev,
      restroomDetails: {
        ...prev.restroomDetails,
        [type]: {
          ...prev.restroomDetails[type],
          [field]: value,
        },
      },
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Add Organization</h1>
        <p className="text-muted-foreground text-lg">Set up a new organization profile and its facilities.</p>
      </div>

      {/* Stepper */}
      <div className="relative px-8">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-border -translate-y-1/2" />
        <div className="relative flex justify-between">
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isActive = currentStep === step.id;

            return (
              <div key={step.id} className="flex flex-col items-center gap-2 group">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 relative z-10",
                    isActive
                      ? "bg-primary text-primary-foreground scale-110 shadow-lg"
                      : isCompleted
                      ? "bg-success text-success-foreground"
                      : "bg-muted text-muted-foreground border-2 border-border"
                  )}
                >
                  {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
                </div>
                <span
                  className={cn(
                    "text-xs font-medium transition-colors",
                    isActive ? "text-primary font-bold" : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Card className="p-8 gradient-card border-border shadow-soft backdrop-blur-sm">
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Organization Name</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="Enter organization name"
                    className="pl-10"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="contact@org.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency">Emergency Contact</Label>
                <div className="relative">
                  <Contact className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="emergency"
                    placeholder="Name / Phone"
                    className="pl-10"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData("emergencyContact", e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Full Address</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Textarea
                  id="address"
                  placeholder="Enter organization address"
                  className="pl-10 min-h-[100px]"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <Label className="text-lg">2D Floor Map</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-12 flex flex-col items-center gap-4 hover:border-primary transition-colors cursor-pointer group bg-muted/30">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">Click to upload 2D layout</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG, SVG (Max 10MB)</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <Label className="text-lg">3D Map File</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-12 flex flex-col items-center gap-4 hover:border-primary transition-colors cursor-pointer group bg-muted/30">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">Click to upload 3D model</p>
                    <p className="text-xs text-muted-foreground mt-1">GLB, OBJ, FBX (Max 50MB)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <Label className="text-lg">Select Restroom Types</Label>
              <div className="flex flex-wrap gap-3">
                {restroomTypesList.map((type) => (
                  <button
                    key={type}
                    onClick={() => toggleRestroomType(type)}
                    className={cn(
                      "px-6 py-2.5 rounded-full border-2 transition-all duration-200 font-medium",
                      formData.restroomTypes.includes(type)
                        ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20"
                        : "border-white/10 bg-white/5 text-muted-foreground hover:border-white/20"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {formData.restroomTypes.map((type) => (
                <div
                  key={type}
                  className="p-6 rounded-xl border border-border bg-muted/30 space-y-4 animate-in zoom-in-95 duration-300"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                      <Box className="w-5 h-5 text-primary" />
                      {type} Restroom Configuration
                    </h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => toggleRestroomType(type)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-5 gap-4">
                    {[
                      { id: "fixtures", label: "Fixtures" },
                      { id: "washbasins", label: "Washbasins" },
                      { id: "mirrors", label: "Mirrors" },
                      { id: "urinaryBasins", label: "Urinary Basins" },
                      { id: "bins", label: "Bins" },
                    ].map((field) => (
                      <div key={field.id} className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground">{field.label}</Label>
                        <Input
                          type="number"
                          min="0"
                          className="bg-background border-border"
                          value={formData.restroomDetails[type]?.[field.id as keyof typeof formData.restroomDetails[string]] || 0}
                          onChange={(e) => updateRestroomDetail(type, field.id, parseInt(e.target.value) || 0)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {formData.restroomTypes.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-xl bg-muted/20">
                  <p className="text-muted-foreground">Select at least one restroom type to configure details</p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl border border-border bg-muted/30 flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-lg">Wi-Fi Connection</Label>
                  <p className="text-sm text-muted-foreground">Is Wi-Fi available at this location?</p>
                </div>
                <Switch
                  checked={formData.wifi}
                  onCheckedChange={(checked) => updateFormData("wifi", checked)}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="space-y-4">
                <Label>Industry Type</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. Healthcare, Corporate, Retail"
                    className="pl-10"
                    value={formData.industry}
                    onChange={(e) => updateFormData("industry", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Any Additional Requirements?</h3>
              <Textarea
                placeholder="Describe any other specific requirements or details..."
                className="min-h-[150px] bg-background"
              />
            </div>

            <div className="p-12 border border-primary/20 rounded-3xl bg-primary/5 flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-foreground">Ready to Launch</h4>
                <p className="text-muted-foreground">All details for {formData.name || "the organization"} are captured.</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={currentStep === steps.length ? () => console.log("Submit", formData) : handleNext}
            className="bg-primary text-primary-foreground hover:opacity-90 px-8 shadow-lg shadow-primary/20"
          >
            {currentStep === steps.length ? "Complete Setup" : "Next"}
            {currentStep !== steps.length && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </Card>
    </div>
  );
}
