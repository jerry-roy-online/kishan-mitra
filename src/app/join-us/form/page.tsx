'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Check } from 'lucide-react';
import { FileUpload } from '@/components/ui/file-upload';
import { PasswordInput } from '@/components/ui/password-input';
import { MobileInput } from '@/components/ui/mobile-input';
import { WorkingHours } from '@/components/ui/working-hours';
import { CurrencyInput } from '@/components/ui/currency-input';

interface RoleConfig {
  name: string;
  emoji: string;
  color: string;
  fields: FormField[];
}

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'number' | 'password' | 'mobile' | 'file-image' | 'file-document' | 'file-video' | 'currency' | 'working-hours';
  required: boolean;
  options?: string[];
  placeholder?: string;
  fileType?: 'image' | 'document' | 'video';
  allowCamera?: boolean;
  currency?: string;
}

const roleConfigs: Record<string, RoleConfig> = {
  farmer: {
    name: 'Farmer',
    emoji: '🌾',
    color: 'green',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'mobile', required: true, placeholder: '98765 43210' },
      { name: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create a strong password' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'village', label: 'Village', type: 'text', required: true, placeholder: 'Enter your village name' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'farmerType', label: 'Type of Farmer', type: 'select', required: true, options: ['Crop', 'Dairy', 'Poultry', 'Fish', 'Horticulture'] },
      { name: 'profilePhoto', label: 'Profile Photo (Required)', type: 'file-image', required: true, allowCamera: true }
    ]
  },
  vendor: {
    name: 'Vendor / Supplier',
    emoji: '🏪',
    color: 'blue',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'mobile', required: true, placeholder: '98765 43210' },
      { name: 'alternateMobile', label: 'Alternate Mobile (Optional)', type: 'mobile', required: false, placeholder: '98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'business@example.com' },
      { name: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create a strong password' },
      { name: 'businessName', label: 'Business Name', type: 'text', required: true, placeholder: 'Your Business Name' },
      { name: 'vendorCategory', label: 'Vendor Category (Multi-select)', type: 'textarea', required: true, placeholder: 'Seeds, Fertilizers, Pesticides, Tools & Machinery, Irrigation Equipment, Organic Products' },
      { name: 'businessDescription', label: 'Business Description', type: 'textarea', required: true, placeholder: 'Describe your business and services' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'cityVillage', label: 'City / Village', type: 'text', required: true, placeholder: 'Enter your city or village' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'completeAddress', label: 'Complete Address', type: 'textarea', required: true, placeholder: 'Enter your complete business address' },
      { name: 'gstNumber', label: 'GST Number (Optional)', type: 'text', required: false, placeholder: '22AAAAA0000A1Z5' },
      { name: 'businessPan', label: 'Business PAN (Optional)', type: 'text', required: false, placeholder: 'ABCDE1234F' },
      { name: 'storeLogo', label: 'Store Logo', type: 'file-image', required: false, allowCamera: true },
      { name: 'storeBanner', label: 'Store Banner Image (Optional)', type: 'file-image', required: false, allowCamera: false },
      { name: 'workingHours', label: 'Working Hours', type: 'working-hours', required: true },
      { name: 'deliveryAvailable', label: 'Delivery Available?', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'businessRegistrationDoc', label: 'Business Registration Document (Optional)', type: 'file-document', required: false }
    ]
  },
  'agriculture-doctor': {
    name: 'Agriculture Doctor / Consultant',
    emoji: '👨‍⚕️',
    color: 'purple',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'mobile', required: true, placeholder: '98765 43210' },
      { name: 'alternateMobile', label: 'Alternate Mobile (Optional)', type: 'mobile', required: false, placeholder: '98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'doctor@example.com' },
      { name: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create a strong password' },
      { name: 'qualification', label: 'Educational Qualification', type: 'text', required: true, placeholder: 'B.Sc Agriculture, M.Sc Agriculture, etc.' },
      { name: 'specialization', label: 'Specialization Area', type: 'text', required: true, placeholder: 'Crop Diseases, Soil Management, Pest Control, etc.' },
      { name: 'experience', label: 'Years of Experience', type: 'number', required: true, placeholder: '5' },
      { name: 'consultationFee', label: 'Consultation Fee', type: 'currency', required: true, placeholder: '500' },
      { name: 'availability', label: 'Availability', type: 'select', required: true, options: ['Full Time', 'Part Time', 'Weekends Only', 'Evenings Only', 'On Call'] },
      { name: 'consultationType', label: 'Consultation Type', type: 'select', required: true, options: ['Online Only', 'Offline Only', 'Both Online & Offline'] },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'cityVillage', label: 'City / Village', type: 'text', required: true, placeholder: 'Enter your city or village' },
      { name: 'completeAddress', label: 'Complete Address', type: 'textarea', required: true, placeholder: 'Enter your complete address' },
      { name: 'profilePhoto', label: 'Profile Photo', type: 'file-image', required: true, allowCamera: true },
      { name: 'certificates', label: 'Certificates & Documents', type: 'file-document', required: false },
      { name: 'sampleVideo', label: 'Sample Video (Optional)', type: 'file-video', required: false }
    ]
  },
  'lab-tester': {
    name: 'Laboratory / Testing Center',
    emoji: '🧪',
    color: 'orange',
    fields: [
      { name: 'labName', label: 'Lab Name', type: 'text', required: true, placeholder: 'Enter your lab name' },
      { name: 'firstName', label: 'First Name (Contact Person)', type: 'text', required: true, placeholder: 'Enter first name' },
      { name: 'lastName', label: 'Last Name (Contact Person)', type: 'text', required: true, placeholder: 'Enter last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'landlineNumber', label: 'Landline Number (Optional)', type: 'tel', required: false, placeholder: '022-12345678' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'lab@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'labType', label: 'Lab Type', type: 'select', required: true, options: ['Soil Testing', 'Water Testing', 'Crop Disease Testing', 'Multi Testing'] },
      { name: 'servicesOffered', label: 'Services Offered (Multi-select)', type: 'textarea', required: true, placeholder: 'List all testing services you offer' },
      { name: 'turnaroundTime', label: 'Turnaround Time (Days)', type: 'number', required: true, placeholder: '3' },
      { name: 'fullAddress', label: 'Full Address', type: 'textarea', required: true, placeholder: 'Enter complete lab address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'labRegistrationNumber', label: 'Lab Registration Number', type: 'text', required: true, placeholder: 'Enter registration number' },
      { name: 'registrationDocument', label: 'Upload Registration Document', type: 'text', required: true, placeholder: 'Upload registration document URL' },
      { name: 'gstNumber', label: 'GST Number', type: 'text', required: true, placeholder: '22AAAAA0000A1Z5' },
      { name: 'website', label: 'Website (Optional)', type: 'text', required: false, placeholder: 'https://www.yourlab.com' },
      { name: 'labBannerImage', label: 'Lab Banner Image', type: 'text', required: false, placeholder: 'Upload lab banner image URL' }
    ]
  },
  'machinery-rental': {
    name: 'Machinery & Equipment Provider',
    emoji: '🚜',
    color: 'yellow',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'alternateMobile', label: 'Alternate Mobile', type: 'tel', required: false, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'rentals@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'businessName', label: 'Business / Service Name', type: 'text', required: true, placeholder: 'Enter your business name' },
      { name: 'equipmentType', label: 'Equipment Type (Multi-select)', type: 'textarea', required: true, placeholder: 'Tractor, Harvester, Rotavator, Drone Spraying, Seed Drill, Cultivator, Cold Storage' },
      { name: 'serviceDescription', label: 'Service Description', type: 'textarea', required: true, placeholder: 'Describe your equipment rental services' },
      { name: 'minimumRentalPrice', label: 'Minimum Rental Price (Optional)', type: 'text', required: false, placeholder: '₹1000 per day' },
      { name: 'workingHours', label: 'Working Hours', type: 'text', required: true, placeholder: '9:00 AM - 6:00 PM' },
      { name: 'serviceCoverageArea', label: 'Service Coverage Area (km)', type: 'number', required: true, placeholder: '50' },
      { name: 'fullAddress', label: 'Full Address', type: 'textarea', required: true, placeholder: 'Enter complete business address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'equipmentPhotos', label: 'Upload Equipment Photos', type: 'text', required: false, placeholder: 'Upload equipment photos URL' },
      { name: 'businessLicense', label: 'License / Business Registration (Optional)', type: 'text', required: false, placeholder: 'Upload license document URL' }
    ]
  },
  'government-finance': {
    name: 'Finance & Government Personnel',
    emoji: '🏛️',
    color: 'gray',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'official@gov.in' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'department', label: 'Department', type: 'select', required: true, options: ['Bank', 'Insurance', 'Government Agriculture Office', 'Subsidy Consultant'] },
      { name: 'positionDesignation', label: 'Position / Designation', type: 'text', required: true, placeholder: 'Enter your designation' },
      { name: 'organizationName', label: 'Organization / Office Name', type: 'text', required: true, placeholder: 'Enter your organization name' },
      { name: 'officialIdNumber', label: 'Official ID Number', type: 'text', required: true, placeholder: 'Enter your official ID number' },
      { name: 'idProof', label: 'Upload ID Proof', type: 'text', required: true, placeholder: 'Upload official ID proof URL' },
      { name: 'address', label: 'Address', type: 'textarea', required: true, placeholder: 'Enter your office address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'workingHours', label: 'Working Hours', type: 'text', required: true, placeholder: '9:00 AM - 5:00 PM' },
      { name: 'shortBio', label: 'Short Bio', type: 'textarea', required: true, placeholder: 'Tell us about your role and services' },
      { name: 'officeHelpline', label: 'Office Helpline (Optional)', type: 'tel', required: false, placeholder: '+91 98765 43210' }
    ]
  },
  'buyer-trader': {
    name: 'Buyer / Trader',
    emoji: '🛒',
    color: 'indigo',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'alternateMobile', label: 'Alternate Mobile (Optional)', type: 'tel', required: false, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'buyer@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'buyerCategory', label: 'Buyer Category', type: 'select', required: true, options: ['Retail Buyer', 'Wholesaler', 'Exporter', 'Processing Unit'] },
      { name: 'companyName', label: 'Company Name', type: 'text', required: true, placeholder: 'Enter your company name' },
      { name: 'gstNumber', label: 'GST Number', type: 'text', required: true, placeholder: '22AAAAA0000A1Z5' },
      { name: 'requiredCrops', label: 'Required Crops List (Multi-select)', type: 'textarea', required: true, placeholder: 'List crops you are interested in buying' },
      { name: 'dailyMonthlyVolume', label: 'Daily / Monthly Requirement Volume', type: 'text', required: true, placeholder: '100 tons per month' },
      { name: 'address', label: 'Address', type: 'textarea', required: true, placeholder: 'Enter your business address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'website', label: 'Website / Social Profile (Optional)', type: 'text', required: false, placeholder: 'https://www.yourcompany.com' },
      { name: 'businessCard', label: 'Upload Business Card (Optional)', type: 'text', required: false, placeholder: 'Upload business card URL' }
    ]
  },
  'trainer-expert': {
    name: 'Trainer / Agriculture Expert',
    emoji: '👨‍🏫',
    color: 'teal',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'trainer@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'trainingExpertise', label: 'Training Expertise', type: 'select', required: true, options: ['Organic Farming', 'Modern Farming', 'Hydroponics', 'Greenhouse', 'Vermicompost', 'Soil Management'] },
      { name: 'qualification', label: 'Qualification', type: 'text', required: true, placeholder: 'Enter your educational qualification' },
      { name: 'certifications', label: 'Certifications (Upload)', type: 'text', required: true, placeholder: 'Upload certification documents URL' },
      { name: 'experience', label: 'Experience (Years)', type: 'number', required: true, placeholder: '5' },
      { name: 'aboutBio', label: 'About / Trainer Bio', type: 'textarea', required: true, placeholder: 'Tell us about your training expertise' },
      { name: 'trainingMode', label: 'Training Mode', type: 'select', required: true, options: ['Online', 'Offline', 'Both'] },
      { name: 'trainingCenterAddress', label: 'Training Center Address', type: 'textarea', required: true, placeholder: 'Enter your training center address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'profilePhoto', label: 'Upload Profile Photo', type: 'text', required: false, placeholder: 'Upload profile photo URL' },
      { name: 'sampleVideo', label: 'Upload Sample Video (Optional)', type: 'text', required: false, placeholder: 'Upload training sample video URL' }
    ]
  },
  'transport-provider': {
    name: 'Logistics & Transport Provider',
    emoji: '🚛',
    color: 'red',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'alternateMobile', label: 'Alternate Mobile', type: 'tel', required: false, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'transport@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'transportType', label: 'Transport Type', type: 'select', required: true, options: ['Goods Transport', 'Cold Chain Logistics', 'Tractor Transport', 'Multi Transport'] },
      { name: 'vehicleDetails', label: 'Vehicle Details (Optional)', type: 'text', required: false, placeholder: 'Truck, Tempo, Container, etc.' },
      { name: 'routeCoverage', label: 'Route Coverage', type: 'textarea', required: true, placeholder: 'List the routes and areas you cover' },
      { name: 'fullAddress', label: 'Full Address', type: 'textarea', required: true, placeholder: 'Enter complete business address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'license', label: 'Upload License', type: 'text', required: true, placeholder: 'Upload transport license URL' },
      { name: 'vehiclePhotos', label: 'Upload Vehicle Photos (Optional)', type: 'text', required: false, placeholder: 'Upload vehicle photos URL' }
    ]
  },
  'news-data-provider': {
    name: 'News & Data Provider',
    emoji: '📰',
    color: 'cyan',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true, placeholder: 'news@example.com' },
      { name: 'password', label: 'Password', type: 'text', required: true, placeholder: 'Create a strong password' },
      { name: 'providerCategory', label: 'Provider Category', type: 'select', required: true, options: ['Agriculture News', 'Weather Updates', 'Market Data', 'Analytics'] },
      { name: 'organizationName', label: 'Organization / Channel Name', type: 'text', required: true, placeholder: 'Enter your organization name' },
      { name: 'websiteChannel', label: 'Website / YouTube Channel (Optional)', type: 'text', required: false, placeholder: 'https://www.yourchannel.com' },
      { name: 'reportingArea', label: 'Reporting Area', type: 'text', required: true, placeholder: 'National, State, Regional' },
      { name: 'address', label: 'Address', type: 'textarea', required: true, placeholder: 'Enter your office address' },
      { name: 'state', label: 'State', type: 'select', required: true, options: ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'West Bengal', 'Bihar', 'Odisha', 'Kerala', 'Haryana', 'Jharkhand', 'Chhattisgarh', 'Assam', 'Other'] },
      { name: 'district', label: 'District', type: 'text', required: true, placeholder: 'Enter your district' },
      { name: 'city', label: 'City', type: 'text', required: true, placeholder: 'Enter your city' },
      { name: 'pincode', label: 'Pincode', type: 'text', required: true, placeholder: '123456' },
      { name: 'pressId', label: 'Upload Press ID (Optional)', type: 'text', required: false, placeholder: 'Upload press ID URL' },
      { name: 'profileLogo', label: 'Profile Photo / Logo', type: 'text', required: false, placeholder: 'Upload profile photo or logo URL' }
    ]
  }
};

const colorClasses = {
  green: 'bg-green-500 hover:bg-green-600',
  blue: 'bg-blue-500 hover:bg-blue-600',
  emerald: 'bg-emerald-500 hover:bg-emerald-600',
  purple: 'bg-purple-500 hover:bg-purple-600',
  orange: 'bg-orange-500 hover:bg-orange-600',
  yellow: 'bg-yellow-500 hover:bg-yellow-600',
  indigo: 'bg-indigo-500 hover:bg-indigo-600',
  red: 'bg-red-500 hover:bg-red-600',
  teal: 'bg-teal-500 hover:bg-teal-600',
  gray: 'bg-gray-500 hover:bg-gray-600',
  cyan: 'bg-cyan-500 hover:bg-cyan-600'
};

function JoinUsFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roleId = searchParams.get('role') || '';
  const roleConfig = roleConfigs[roleId];

  useEffect(() => {
    if (!roleConfig) {
      router.push('/join-us');
    }
  }, [roleId, roleConfig, router]);

  if (!roleConfig) {
    return null;
  }

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Redirect to success page
    router.push(`/join-us/success?role=${roleId}`);
  };

  const goBack = () => {
    router.push('/join-us');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8" suppressHydrationWarning>
      <div className="container mx-auto px-4 max-w-2xl" suppressHydrationWarning>
        {/* Header */}
        <div className="flex items-center mb-8" suppressHydrationWarning>
          <Button variant="ghost" size="sm" onClick={goBack} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center" suppressHydrationWarning>
            <span className="text-3xl mr-3" suppressHydrationWarning>{roleConfig.emoji}</span>
            <div suppressHydrationWarning>
              <h1 className="text-2xl font-bold text-gray-900" suppressHydrationWarning>
                Join as {roleConfig.name}
              </h1>
              <p className="text-gray-600" suppressHydrationWarning>Complete your registration</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <Card className="shadow-xl" suppressHydrationWarning>
          <CardHeader suppressHydrationWarning>
            <CardTitle suppressHydrationWarning>Registration Form</CardTitle>
            <CardDescription suppressHydrationWarning>
              Please fill in your details to complete the registration process
            </CardDescription>
          </CardHeader>
          <CardContent suppressHydrationWarning>
            <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
              {roleConfig.fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name}>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  
                  {field.type === 'select' ? (
                    <Select
                      value={formData[field.name] || ''}
                      onValueChange={(value) => handleInputChange(field.name, value)}
                      required={field.required}
                    >
                      <SelectTrigger id={field.name}>
                        <SelectValue placeholder={field.placeholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : field.type === 'textarea' ? (
                    <Textarea
                      id={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                      rows={3}
                    />
                  ) : field.type === 'password' ? (
                    <PasswordInput
                      id={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  ) : field.type === 'mobile' ? (
                    <MobileInput
                      id={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  ) : field.type === 'currency' ? (
                    <CurrencyInput
                      id={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  ) : field.type === 'working-hours' ? (
                    <WorkingHours
                      id={field.name}
                      value={formData[field.name] || ''}
                      onChange={(value) => handleInputChange(field.name, value)}
                      required={field.required}
                    />
                  ) : field.type === 'file-image' ? (
                    <FileUpload
                      id={field.name}
                      type="image"
                      accept="image/*"
                      allowCamera={field.allowCamera}
                      value={formData[field.name] || ''}
                      onChange={(value) => handleInputChange(field.name, value)}
                      required={field.required}
                    />
                  ) : field.type === 'file-document' ? (
                    <FileUpload
                      id={field.name}
                      type="document"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      value={formData[field.name] || ''}
                      onChange={(value) => handleInputChange(field.name, value)}
                      required={field.required}
                    />
                  ) : field.type === 'file-video' ? (
                    <FileUpload
                      id={field.name}
                      type="video"
                      accept="video/*"
                      value={formData[field.name] || ''}
                      onChange={(value) => handleInputChange(field.name, value)}
                      required={field.required}
                    />
                  ) : (
                    <Input
                      id={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  )}
                </div>
              ))}

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={goBack}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className={`flex-1 ${colorClasses[roleConfig.color as keyof typeof colorClasses]}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Complete Registration
                      <Check className="ml-2 h-4 w-4" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function JoinUsFormPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading form...</p>
      </div>
    </div>}>
      <JoinUsFormContent />
    </Suspense>
  );
}