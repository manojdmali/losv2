import React from 'react';
import Card from '../components/UI/Card';
import { Line, Bar, Pie } from 'react-chartjs-2';

const Analytics: React.FC = () => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' as const } },
  };

  const loanApprovalData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Approval Rate (%)', data: [65, 72, 78, 75, 82, 85], borderColor: 'rgb(34, 197, 94)', tension: 0.3 },
    ],
  };

  const portfolioData = {
    labels: ['Personal', 'Home', 'Auto', 'Business'],
    datasets: [{ data: [40, 30, 15, 15], backgroundColor: ['#3B82F6', '#10B981', '#8B5CF6', '#F97316'] }],
  };

  const funnelData = {
    labels: ['Leads', 'Applications', 'Approved', 'Disbursed'],
    datasets: [{ label: 'Conversion Funnel', data: [1000, 450, 280, 250], backgroundColor: '#3B82F6' }],
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Loan Approval Rate</h3>
          <div className="h-64"><Line data={loanApprovalData} options={chartOptions} /></div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold mb-4">Loan Portfolio Distribution</h3>
          <div className="h-64"><Pie data={portfolioData} options={chartOptions} /></div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold mb-4">Application Conversion Funnel</h3>
        <div className="h-80"><Bar data={funnelData} options={chartOptions} /></div>
      </Card>
    </div>
  );
};

export default Analytics;
