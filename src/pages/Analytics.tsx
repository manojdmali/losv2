import React, { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Users, CreditCard, DollarSign, FileText } from 'lucide-react';
import Card from '../components/UI/Card';
import StatsCard from '../components/common/StatsCard';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6m');

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
      tooltip: { mode: 'index' as const, intersect: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.1)' } },
      x: { grid: { display: false } }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' as const },
      tooltip: { callbacks: { label: (context: any) => `${context.label}: ${context.parsed}%` } }
    }
  };

  const stats = useMemo(() => ({
    totalApplications: 2847,
    approvedApplications: 1923,
    totalAmount: 45600000,
    activeUsers: 1247,
    approvalRate: 67.5,
    avgProcessingTime: 3.2
  }), []);

  const applicationTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Applications Received',
        data: [320, 285, 410, 380, 450, 520, 480, 390],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Applications Approved',
        data: [210, 195, 275, 255, 305, 350, 325, 265],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const loanTypeData = {
    labels: ['Personal Loan', 'Home Loan', 'Auto Loan', 'Business Loan', 'Education Loan'],
    datasets: [{
      data: [35, 28, 18, 12, 7],
      backgroundColor: ['#3B82F6', '#10B981', '#8B5CF6', '#F97316', '#EF4444'],
      borderWidth: 0
    }]
  };

  const statusDistributionData = {
    labels: ['Approved', 'Pending', 'Under Review', 'Rejected'],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: ['#10B981', '#F59E0B', '#3B82F6', '#EF4444'],
      borderWidth: 0
    }]
  };

  const monthlyVolumeData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [{
      label: 'Loan Amount (₹ Crores)',
      data: [12.5, 15.2, 18.7, 16.3, 22.1, 25.8, 23.4, 19.6],
      backgroundColor: 'rgba(139, 92, 246, 0.8)',
      borderColor: '#8B5CF6',
      borderWidth: 1
    }]
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Comprehensive insights and performance metrics</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="1m">Last Month</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Applications"
          value={stats.totalApplications.toLocaleString()}
          icon={FileText}
          color="blue"
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatsCard
          title="Approved Applications"
          value={stats.approvedApplications.toLocaleString()}
          icon={TrendingUp}
          color="green"
          trend={{ value: 8.3, isPositive: true }}
        />
        <StatsCard
          title="Total Loan Amount"
          value={`₹${(stats.totalAmount / 10000000).toFixed(1)}Cr`}
          icon={DollarSign}
          color="purple"
          trend={{ value: 15.2, isPositive: true }}
        />
        <StatsCard
          title="Active Users"
          value={stats.activeUsers.toLocaleString()}
          icon={Users}
          color="yellow"
          trend={{ value: 5.7, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Application Trends</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span>Received</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span>Approved</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <Line data={applicationTrendData} options={chartOptions} />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Loan Type Distribution</h3>
          <div className="h-80">
            <Pie data={loanTypeData} options={pieOptions} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Loan Volume</h3>
          <div className="h-80">
            <Bar data={monthlyVolumeData} options={chartOptions} />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Application Status</h3>
          <div className="h-80">
            <Doughnut data={statusDistributionData} options={pieOptions} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {stats.approvalRate}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Approval Rate</div>
            <div className="flex items-center justify-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.3% from last month
            </div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {stats.avgProcessingTime} days
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Avg Processing Time</div>
            <div className="flex items-center justify-center text-xs text-green-600">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.5 days improved
            </div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              ₹{(stats.totalAmount / stats.approvedApplications / 100000).toFixed(1)}L
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Avg Loan Amount</div>
            <div className="flex items-center justify-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8.2% from last month
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
