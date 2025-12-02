import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Upload, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Input, Select } from './ui/Input';
import { FormData, initialFormData } from '../types';

interface ApplicationFormProps {
  onBackToLanding: () => void;
}

const steps = [
  { id: 1, title: "Company Profile", description: "Organization details" },
  { id: 2, title: "Financial Health", description: "Revenue & obligations" },
  { id: 3, title: "Operations", description: "Location & logistics" },
  { id: 4, title: "Compliance", description: "Final review" },
];

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ onBackToLanding }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
    else onBackToLanding();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="relative z-20 flex min-h-screen items-center justify-center px-4">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg border border-white/20 bg-black/80 p-12 text-center backdrop-blur-2xl"
        >
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center border-2 border-white text-white">
                <Check className="h-12 w-12" />
            </div>
            <h2 className="mb-4 text-4xl font-bold text-white tracking-tighter">APPLICATION RECEIVED</h2>
            <p className="mb-12 text-lg text-white/60 font-light">
                Thank you for applying to become a Zeekr partner. Our team will review your submission and contact you within 48 hours.
            </p>
            <Button onClick={() => window.location.reload()} variant="primary" className="w-full">
                RETURN HOME
            </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative z-20 flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl">
        
        {/* Progress Header */}
        <div className="mb-12">
            <div className="flex items-end justify-between mb-6 border-b border-white/20 pb-4">
                 <div>
                    <h2 className="text-4xl font-bold text-white tracking-tighter uppercase">{steps[currentStep-1].title}</h2>
                    <span className="text-sm font-mono text-white/50 uppercase tracking-widest">{steps[currentStep-1].description}</span>
                 </div>
                 <div className="text-right">
                    <span className="text-3xl font-light text-white">0{currentStep}</span>
                    <span className="text-xl text-white/30">/04</span>
                 </div>
            </div>
        </div>

        {/* Form Container */}
        <motion.div
            layout
            className="p-2 sm:p-4"
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-12"
                >
                    {currentStep === 1 && (
                        <>
                            <Input 
                                label="Legal Company Name" 
                                value={formData.legalName}
                                onChange={(e) => updateField('legalName', e.target.value)}
                                autoFocus
                            />
                            <Select 
                                label="Type of Organization"
                                value={formData.orgType}
                                onChange={(e) => updateField('orgType', e.target.value)}
                                options={[
                                    { value: 'corporation', label: 'Corporation' },
                                    { value: 'partnership', label: 'Partnership' },
                                    { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
                                    { value: 'llc', label: 'LLC' }
                                ]}
                            />
                            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
                                <Input 
                                    label="Tax ID / Registration Number" 
                                    value={formData.taxId}
                                    onChange={(e) => updateField('taxId', e.target.value)}
                                />
                                <Input 
                                    label="Year of Incorporation" 
                                    type="number"
                                    value={formData.incorporationYear}
                                    onChange={(e) => updateField('incorporationYear', e.target.value)}
                                />
                            </div>
                        </>
                    )}

                    {currentStep === 2 && (
                        <>
                            <Input 
                                label="Total Annual Revenue (Last FY)" 
                                type="text"
                                value={formData.annualRevenue}
                                onChange={(e) => updateField('annualRevenue', e.target.value)}
                            />
                            
                            <div className="group relative w-full cursor-pointer border border-dashed border-white/30 bg-transparent px-8 py-12 text-center transition-all hover:border-white hover:bg-white/5">
                                <input type="file" className="absolute inset-0 cursor-pointer opacity-0" onChange={() => updateField('hasReferenceLetter', true)} />
                                <div className="flex flex-col items-center justify-center space-y-4">
                                    <Upload className="h-8 w-8 text-white" />
                                    <div className="text-lg font-medium text-white uppercase tracking-wider">
                                        {formData.hasReferenceLetter ? "FILE UPLOADED" : "UPLOAD REFERENCE LETTER"}
                                    </div>
                                    <div className="text-xs text-white/40 font-mono">PDF, DOCX UP TO 10MB</div>
                                </div>
                            </div>

                            <Input 
                                label="Existing Debt Obligations" 
                                value={formData.debtObligations}
                                onChange={(e) => updateField('debtObligations', e.target.value)}
                                placeholder="Approximate amount in USD"
                            />
                        </>
                    )}

                    {currentStep === 3 && (
                        <>
                            <Input 
                                label="Desired Market Area" 
                                value={formData.marketArea}
                                onChange={(e) => updateField('marketArea', e.target.value)}
                                placeholder="City, State, Region"
                            />
                            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
                                <Input 
                                    label="Showroom Address" 
                                    value={formData.showroomAddress}
                                    onChange={(e) => updateField('showroomAddress', e.target.value)}
                                />
                                <Input 
                                    label="Showroom Size (Sq. Ft.)" 
                                    type="number"
                                    value={formData.showroomSize}
                                    onChange={(e) => updateField('showroomSize', e.target.value)}
                                />
                            </div>
                            <Input 
                                label="Warehouse/Storage Address" 
                                value={formData.warehouseAddress}
                                onChange={(e) => updateField('warehouseAddress', e.target.value)}
                            />
                        </>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-8">
                            <div className="border border-white/20 p-8">
                                <h4 className="mb-6 font-bold text-white uppercase tracking-widest border-b border-white/20 pb-2">Review Summary</h4>
                                <ul className="space-y-4 text-sm">
                                    <li className="flex justify-between">
                                        <span className="text-white/50 uppercase">Company</span> 
                                        <span className="text-white font-mono">{formData.legalName || 'N/A'}</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span className="text-white/50 uppercase">Type</span> 
                                        <span className="text-white font-mono">{formData.orgType || 'N/A'}</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span className="text-white/50 uppercase">Revenue</span> 
                                        <span className="text-white font-mono">{formData.annualRevenue || 'N/A'}</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span className="text-white/50 uppercase">Market</span> 
                                        <span className="text-white font-mono">{formData.marketArea || 'N/A'}</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="space-y-6">
                                <label className="flex items-start space-x-4 cursor-pointer group">
                                    <div className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center border transition-all ${formData.agreedToTerms ? 'bg-white border-white' : 'border-white/30 group-hover:border-white'}`}>
                                        <input 
                                            type="checkbox" 
                                            className="hidden" 
                                            checked={formData.agreedToTerms}
                                            onChange={(e) => updateField('agreedToTerms', e.target.checked)}
                                        />
                                        {formData.agreedToTerms && <Check className="h-4 w-4 text-black" />}
                                    </div>
                                    <span className="text-base text-white/80 select-none font-light">I agree to the Terms & Conditions and Dealer Agreement policy.</span>
                                </label>

                                <label className="flex items-start space-x-4 cursor-pointer group">
                                     <div className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center border transition-all ${formData.complianceChecked ? 'bg-white border-white' : 'border-white/30 group-hover:border-white'}`}>
                                        <input 
                                            type="checkbox" 
                                            className="hidden" 
                                            checked={formData.complianceChecked}
                                            onChange={(e) => updateField('complianceChecked', e.target.checked)}
                                        />
                                        {formData.complianceChecked && <Check className="h-4 w-4 text-black" />}
                                    </div>
                                    <span className="text-base text-white/80 select-none font-light">I confirm that all provided information is accurate and complies with local regulations.</span>
                                </label>
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-16 flex items-center justify-between pt-8 border-t border-white/20">
                <Button 
                    variant="ghost" 
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="pl-0 hover:bg-transparent hover:text-white text-white/50"
                >
                    <ChevronLeft className="mr-2 h-4 w-4" /> BACK
                </Button>
                
                {currentStep < 4 ? (
                     <Button onClick={handleNext} variant="primary" className="group">
                        NEXT STEP <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                ) : (
                    <Button 
                        onClick={handleSubmit} 
                        isLoading={isSubmitting}
                        disabled={!formData.agreedToTerms || !formData.complianceChecked}
                        variant="primary"
                        style={{ backgroundColor: 'white', color: 'black' }}
                    >
                        CONFIRM & APPLY
                    </Button>
                )}
            </div>
        </motion.div>
      </div>
    </div>
  );
};