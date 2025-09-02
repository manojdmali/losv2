import React from 'react';
import { Users, CreditCard, FileText, TrendingUp, DollarSign, CheckCircle } from 'lucide-react';
import Card from '../components/UI/Card';
// Charts temporarily disabled
// import { Line, Doughnut, Bar } from 'react-chartjs-2';
// import { Chart as ChartJS, ... } from 'chart.js';

const Dashboard: React.FC = () => {
  const stats = [
    {
      name: 'Total Leads',
      value: '2,847',
      change: '+12%',
      changeType: 'increase',
      icon: TrendingUp,
    },
    {
      name: 'Active Customers',
      value: '1,234',
      change: '+8%',
      changeType: 'increase',
      icon: Users,
    },
    {
      name: 'Loan Applications',
      value: '456',
      change: '+24%',
      changeType: 'increase',
      icon: FileText,
    },
    {
      name: 'Approved Loans',
      value: '278',
      change: '+16%',
      changeType: 'increase',
      icon: CheckCircle,
    },
    {
      name: 'Total Disbursed',
      value: '₹2.4Cr',
      change: '+32%',
      changeType: 'increase',
      icon: DollarSign,
    },
    {
      name: 'Active Products',
      value: '12',
      change: '0%',
      changeType: 'neutral',
      icon: CreditCard,
    },
  ];

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Loan Applications',
        data: [65, 78, 90, 81, 96, 105],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Approvals',
        data: [45, 62, 68, 61, 75, 82],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const doughnutChartData = {
    labels: ['Personal Loans', 'Home Loans', 'Auto Loans', 'Business Loans'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: [
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(251, 191, 36)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Leads Generated',
        data: [12, 19, 15, 25, 22, 18, 8],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your loan origination system</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="p-4">
            <div className="flex flex-col space-y-3">
              <div className="flex items-center justify-between">
                <stat.icon className="h-6 w-6 text-blue-600 flex-shrink-0" />
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.changeType === 'increase' ? 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/30' : 
                  stat.changeType === 'decrease' ? 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/30' : 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-700'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  {stat.name}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Application Trends
          </h3>
          <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Line Chart</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Loan Distribution
          </h3>
          <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Doughnut Chart</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Lead Generation
          </h3>
          <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Bar Chart</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activities
          </h3>
          <div className="space-y-4">
            {[
              { action: 'New loan application submitted', time: '2 minutes ago', type: 'application' },
              { action: 'KYC verification completed', time: '15 minutes ago', type: 'kyc' },
              { action: 'Loan approved for John Doe', time: '1 hour ago', type: 'approval' },
              { action: 'New lead generated from website', time: '2 hours ago', type: 'lead' },
              { action: 'Document uploaded by customer', time: '3 hours ago', type: 'document' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'approval' ? 'bg-green-500' :
                  activity.type === 'application' ? 'bg-blue-500' :
                  activity.type === 'lead' ? 'bg-yellow-500' :
                  activity.type === 'kyc' ? 'bg-purple-500' : 'bg-gray-500'
                }`} />
                <div>
                  <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
