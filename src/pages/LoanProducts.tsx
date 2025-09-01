import React, { useState } from 'react';
import { Search, Plus, Edit, Eye, Calculator, Percent } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { faker } from '@faker-js/faker';

interface LoanProduct {
  id: string;
  name: string;
  type: 'personal' | 'home' | 'auto' | 'business';
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  tenure: number[];
  eligibilityCriteria: string[];
  features: string[];
  active: boolean;
  applicationsCount: number;
  approvalRate: number;
}

const LoanProducts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showEMICalculator, setShowEMICalculator] = useState(false);

  // Generate mock data
  const [products] = useState<LoanProduct[]>(() => [
    {
      id: '1',
      name: 'Quick Personal Loan',
      type: 'personal',
      interestRate: 12.5,
      minAmount: 50000,
      maxAmount: 1000000,
      tenure: [12, 24, 36, 48, 60],
      eligibilityCriteria: ['Minimum salary ₹25,000', 'Age 21-65 years', 'CIBIL score 650+'],
      features: ['Instant approval', 'No collateral required', 'Flexible EMI options'],
      active: true,
      applicationsCount: 245,
      approvalRate: 78.5,
    },
    {
      id: '2',
      name: 'Home Purchase Loan',
      type: 'home',
      interestRate: 8.75,
      minAmount: 500000,
      maxAmount: 50000000,
      tenure: [120, 180, 240, 300, 360],
      eligibilityCriteria: ['Minimum income ₹50,000', 'Age 21-65 years', 'Property verification'],
      features: ['Low interest rates', 'Tax benefits', 'Long tenure options'],
      active: true,
      applicationsCount: 89,
      approvalRate: 85.2,
    },
    {
      id: '3',
      name: 'Car Loan Premium',
      type: 'auto',
      interestRate: 9.25,
      minAmount: 200000,
      maxAmount: 2000000,
      tenure: [12, 24, 36, 48, 60, 72, 84],
      eligibilityCriteria: ['Minimum salary ₹30,000', 'Age 21-65 years', 'Driving license'],
      features: ['100% on-road price financing', 'Quick processing', 'Insurance facility'],
      active: true,
      applicationsCount: 156,
      approvalRate: 82.1,
    },
    {
      id: '4',
      name: 'Business Growth Loan',
      type: 'business',
      interestRate: 11.5,
      minAmount: 100000,
      maxAmount: 5000000,
      tenure: [12, 24, 36, 48, 60],
      eligibilityCriteria: ['Business vintage 2+ years', 'Annual turnover ₹10L+', 'ITR for 2 years'],
      features: ['Collateral-free options', 'Working capital support', 'Flexible repayment'],
      active: true,
      applicationsCount: 67,
      approvalRate: 71.3,
    },
    {
      id: '5',
      name: 'Education Loan',
      type: 'personal',
      interestRate: 10.5,
      minAmount: 100000,
      maxAmount: 3000000,
      tenure: [60, 84, 120, 180],
      eligibilityCriteria: ['Admission confirmation', 'Co-applicant required', 'Academic records'],
      features: ['Moratorium period', 'Tax benefits', 'Covers all expenses'],
      active: true,
      applicationsCount: 134,
      approvalRate: 89.7,
    },
    {
      id: '6',
      name: 'Gold Loan Express',
      type: 'personal',
      interestRate: 9.75,
      minAmount: 25000,
      maxAmount: 1500000,
      tenure: [6, 12, 18, 24, 36],
      eligibilityCriteria: ['Gold ornaments as collateral', 'Age 18+ years', 'Valid ID proof'],
      features: ['Instant disbursement', 'Minimal documentation', 'Flexible repayment'],
      active: false,
      applicationsCount: 89,
      approvalRate: 95.2,
    },
  ]);

  const typeColors = {
    personal: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    home: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    auto: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    business: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || product.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  const EMICalculator = () => {
    const [principal, setPrincipal] = useState(500000);
    const [rate, setRate] = useState(12);
    const [tenure, setTenure] = useState(24);

    const calculateEMI = () => {
      const monthlyRate = rate / 12 / 100;
      const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                  (Math.pow(1 + monthlyRate, tenure) - 1);
      return emi;
    };

    const emi = calculateEMI();
    const totalAmount = emi * tenure;
    const totalInterest = totalAmount - principal;

    return (
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">EMI Calculator</h3>
          <Button variant="ghost" size="sm" onClick={() => setShowEMICalculator(false)}>
            ×
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Loan Amount (₹)
              </label>
              <input
                type="range"
                min="50000"
                max="5000000"
                step="10000"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>₹50K</span>
                <span className="font-medium">₹{(principal / 100000).toFixed(1)}L</span>
                <span>₹50L</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Interest Rate (%)
              </label>
              <input
                type="range"
                min="8"
                max="20"
                step="0.25"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>8%</span>
                <span className="font-medium">{rate}%</span>
                <span>20%</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tenure (Months)
              </label>
              <input
                type="range"
                min="6"
                max="360"
                step="6"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>6M</span>
                <span className="font-medium">{tenure}M</span>
                <span>360M</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100">Monthly EMI</h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                ₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400">Principal</h5>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  ₹{principal.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400">Interest</h5>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  ₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
              <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400">Total Amount</h5>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Loan Products</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage loan products and schemes</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <Button variant="outline" onClick={() => setShowEMICalculator(!showEMICalculator)}>
            <Calculator className="h-4 w-4 mr-2" />
            EMI Calculator
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Product
          </Button>
        </div>
      </div>

      {/* EMI Calculator */}
      {showEMICalculator && <EMICalculator />}

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">All Types</option>
            <option value="personal">Personal</option>
            <option value="home">Home</option>
            <option value="auto">Auto</option>
            <option value="business">Business</option>
          </select>
          <Button variant="outline">
            Export Products
          </Button>
        </div>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {product.name}
                  </h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeColors[product.type]}`}>
                    {product.type}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center">
                    <Percent className="h-4 w-4 mr-1" />
                    {product.interestRate}% p.a.
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    product.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {product.active ? 'Active' : 'Inactive'}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Amount Range</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  ₹{(product.minAmount / 100000).toFixed(1)}L - ₹{(product.maxAmount / 100000).toFixed(1)}L
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tenure Options</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {Math.min(...product.tenure)}-{Math.max(...product.tenure)} months
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Applications</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {product.applicationsCount}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Approval Rate</p>
                <p className="font-semibold text-green-600">
                  {product.approvalRate.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Key Features</p>
                <div className="flex flex-wrap gap-1">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded dark:bg-blue-900 dark:text-blue-300">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Eligibility</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {product.eligibilityCriteria.slice(0, 2).map((criteria, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                      {criteria}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                <Button size="sm">
                  Edit Product
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LoanProducts;
