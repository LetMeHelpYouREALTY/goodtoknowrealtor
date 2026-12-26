'use client';

import { useState, useEffect } from 'react';
import { useScreenReaderAnnouncements } from '@/components/ui/ScreenReaderAnnouncements';

export interface MarketData {
  period: string;
  averagePrice: number;
  medianPrice: number;
  pricePerSqFt: number;
  daysOnMarket: number;
  inventoryCount: number;
  salesCount: number;
  priceChange: number; // percentage
}

export interface MarketTrend {
  month: string;
  value: number;
  category: 'price' | 'inventory' | 'sales';
}

interface MarketVisualizationsProps {
  area?: string;
  className?: string;
}

export function MarketVisualizations({ area = 'Las Vegas Valley', className = '' }: MarketVisualizationsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedMetric, setSelectedMetric] = useState('price');
  const [isLoading, setIsLoading] = useState(true);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [trendData, setTrendData] = useState<MarketTrend[]>([]);
  const { announce } = useScreenReaderAnnouncements();

  // City of Las Vegas, November 2026. Source: Rechat market data.
  const sampleMarketData: MarketData = {
    period: 'November 2026',
    averagePrice: 427500,
    medianPrice: 427500,
    pricePerSqFt: 250,
    daysOnMarket: 35,
    inventoryCount: 3119,
    salesCount: 404,
    priceChange: -1.7
  };

  // City of Las Vegas, December 2025 to November 2026. Source: Rechat market data.
  const sampleTrendData: MarketTrend[] = [
    { month: 'Dec', value: 437000, category: 'price' },
    { month: 'Jan', value: 430000, category: 'price' },
    { month: 'Feb', value: 435000, category: 'price' },
    { month: 'Mar', value: 438000, category: 'price' },
    { month: 'Apr', value: 433000, category: 'price' },
    { month: 'May', value: 465000, category: 'price' },
    { month: 'Jun', value: 450000, category: 'price' },
    { month: 'Jul', value: 450000, category: 'price' },
    { month: 'Aug', value: 430000, category: 'price' },
    { month: 'Sep', value: 449000, category: 'price' },
    { month: 'Oct', value: 435000, category: 'price' },
    { month: 'Nov', value: 427500, category: 'price' },
    { month: 'Dec', value: 3209, category: 'inventory' },
    { month: 'Jan', value: 3149, category: 'inventory' },
    { month: 'Feb', value: 2918, category: 'inventory' },
    { month: 'Mar', value: 2888, category: 'inventory' },
    { month: 'Apr', value: 2938, category: 'inventory' },
    { month: 'May', value: 2920, category: 'inventory' },
    { month: 'Jun', value: 2943, category: 'inventory' },
    { month: 'Jul', value: 3065, category: 'inventory' },
    { month: 'Aug', value: 3066, category: 'inventory' },
    { month: 'Sep', value: 3138, category: 'inventory' },
    { month: 'Oct', value: 3194, category: 'inventory' },
    { month: 'Nov', value: 3119, category: 'inventory' },
    { month: 'Dec', value: 602, category: 'sales' },
    { month: 'Jan', value: 501, category: 'sales' },
    { month: 'Feb', value: 543, category: 'sales' },
    { month: 'Mar', value: 745, category: 'sales' },
    { month: 'Apr', value: 713, category: 'sales' },
    { month: 'May', value: 704, category: 'sales' },
    { month: 'Jun', value: 771, category: 'sales' },
    { month: 'Jul', value: 721, category: 'sales' },
    { month: 'Aug', value: 602, category: 'sales' },
    { month: 'Sep', value: 577, category: 'sales' },
    { month: 'Oct', value: 472, category: 'sales' },
    { month: 'Nov', value: 404, category: 'sales' }
  ];

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setMarketData(sampleMarketData);
      setTrendData(sampleTrendData);
      setIsLoading(false);
      announce(`Market data for ${area} loaded`, 'polite');
    }, 1500);

    return () => clearTimeout(timer);
  }, [area, announce, sampleMarketData, sampleTrendData]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercent = (percent: number) => {
    return `${percent > 0 ? '+' : ''}${percent.toFixed(1)}%`;
  };

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case 'price': return 'Median Sale Price';
      case 'inventory': return 'Active Listings';
      case 'sales': return 'Monthly Sales';
      default: return metric;
    }
  };

  const getMetricData = (metric: string) => {
    return trendData.filter(item => item.category === metric);
  };

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
    announce(`Time period changed to ${period}`, 'polite');
  };

  const handleMetricChange = (metric: string) => {
    setSelectedMetric(metric);
    announce(`Chart metric changed to ${getMetricLabel(metric)}`, 'polite');
  };

  if (isLoading) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!marketData) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 text-center ${className}`}>
        <div className="text-2xl mb-2">📊</div>
        <p className="text-gray-600">Market data not available for this area</p>
      </div>
    );
  }

  const currentMetricData = getMetricData(selectedMetric);
  const maxValue = Math.max(...currentMetricData.map(d => d.value));
  const minValue = Math.min(...currentMetricData.map(d => d.value));

  return (
    <div className={`bg-white rounded-lg shadow-lg ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Market Insights</h2>
            <p className="text-gray-600">City of Las Vegas · November 2026 · Source: Rechat market data</p>
          </div>
          
          {/* Time Period Selector */}
          <div className="flex gap-2">
            {[
              { value: '6months', label: '6 Months' },
              { value: '12months', label: '12 Months' },
              { value: '24months', label: '24 Months' }
            ].map(period => (
              <button
                key={period.value}
                onClick={() => handlePeriodChange(period.value)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  selectedPeriod === period.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-pressed={selectedPeriod === period.value}
                aria-label={`View ${period.label} data`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="p-6 border-b border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(marketData.medianPrice)}
            </div>
            <div className="text-sm text-blue-800">Median Sale Price</div>
            <div className={`text-xs mt-1 ${marketData.priceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercent(marketData.priceChange)} vs last year
            </div>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${marketData.pricePerSqFt}
            </div>
            <div className="text-sm text-green-800">Price per Sq Ft</div>
            <div className="text-xs text-green-600 mt-1">
              Median, homes sold
            </div>
          </div>

          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {marketData.daysOnMarket}
            </div>
            <div className="text-sm text-yellow-800">Median Days on Market</div>
            <div className="text-xs text-yellow-600 mt-1">
              Homes sold in November
            </div>
          </div>

          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {marketData.inventoryCount.toLocaleString()}
            </div>
            <div className="text-sm text-purple-800">Active Listings</div>
            <div className="text-xs text-purple-600 mt-1">
              {marketData.salesCount} sold in November
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Chart */}
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Market Trends</h3>
          
          {/* Metric Selector */}
          <div className="flex gap-2">
            {[
              { value: 'price', label: 'Price' },
              { value: 'inventory', label: 'Inventory' },
              { value: 'sales', label: 'Sales' }
            ].map(metric => (
              <button
                key={metric.value}
                onClick={() => handleMetricChange(metric.value)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  selectedMetric === metric.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-pressed={selectedMetric === metric.value}
                aria-label={`View ${metric.label} trend`}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="h-64 flex items-end justify-between gap-2">
            {currentMetricData.map((data, index) => {
              const height = ((data.value - minValue) / (maxValue - minValue)) * 100;
              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className="relative">
                    <div
                      className={`w-full rounded-t transition-all duration-500 hover:opacity-80 ${
                        selectedMetric === 'price' ? 'bg-blue-500' :
                        selectedMetric === 'inventory' ? 'bg-green-500' :
                        'bg-purple-500'
                      }`}
                      style={{ height: `${Math.max(height, 5)}%` }}
                      aria-label={`${data.month}: ${selectedMetric === 'price' ? formatCurrency(data.value) : data.value.toLocaleString()}`}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-2 text-center">
                    <div>{data.month}</div>
                    <div className="font-medium">
                      {selectedMetric === 'price' 
                        ? formatCurrency(data.value)
                        : data.value.toLocaleString()
                      }
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart Info */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-blue-600">📈</span>
            <span className="font-medium text-blue-900">
              {getMetricLabel(selectedMetric)} Trend Analysis
            </span>
          </div>
          <p className="text-sm text-blue-800">
            {selectedMetric === 'price' && 'The median sale price was $427,500 in November 2026, down 1.7% from a year earlier.'}
            {selectedMetric === 'inventory' && 'There were 3,119 active listings in November 2026, down from 3,518 a year earlier.'}
            {selectedMetric === 'sales' && '404 homes sold in November 2026, down from 515 a year earlier. Sales peaked in June with 771.'}
          </p>
        </div>
      </div>

      {/* Market Insights */}
      <div className="p-6 border-t border-gray-200 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">For Buyers</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Nearly a 7-month supply valley-wide (Las Vegas REALTORS®, November 2026)</li>
              <li>• Median days on market: {marketData.daysOnMarket}</li>
              <li>• {marketData.inventoryCount.toLocaleString('en-US')} homes for sale</li>
              <li>• Median price change from a year earlier: {formatPercent(marketData.priceChange)}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">For Sellers</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Prices slightly below a year earlier</li>
              <li>• Median price: {formatCurrency(marketData.medianPrice)}</li>
              <li>• Median price per sq ft: ${marketData.pricePerSqFt}</li>
              <li>• {marketData.salesCount} homes sold in November 2026</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="btn btn-primary flex-1">
            <span className="mr-2">📊</span>
            Get Detailed Market Report
          </button>
          <button className="btn btn-secondary flex-1">
            <span className="mr-2">💬</span>
            Discuss Market with Agent
          </button>
          <button className="btn btn-secondary flex-1">
            <span className="mr-2">📧</span>
            Subscribe to Market Updates
          </button>
        </div>
      </div>

      {/* Data Disclaimer */}
      <div className="p-4 border-t border-gray-200 bg-yellow-50">
        <p className="text-xs text-yellow-800">
          <strong>Disclaimer:</strong> Market data is provided for informational purposes only and should not be considered as investment advice. 
          Real estate markets can be unpredictable and vary significantly by neighborhood and property type. 
          Consult with a qualified real estate professional for personalized market analysis.
        </p>
      </div>
    </div>
  );
}
