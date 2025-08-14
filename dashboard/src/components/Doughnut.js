// src/components/Doughnut.js

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut as ChartDoughnut } from 'react-chartjs-2'; // Rename import

ChartJS.register(ArcElement, Tooltip, Legend);

export function DoughnutChart({ data }) {
  return <ChartDoughnut data={data} />;
}
