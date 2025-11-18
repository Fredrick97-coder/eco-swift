<template>
  <div>
    <apexchart
      type="bar"
      height="250"
      :options="chartOptions"
      :series="series"
    ></apexchart>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  data: Array<{
    month: string;
    thisYear: number;
    lastYear: number;
  }>;
}

const props = defineProps<Props>();

const series = computed(() => [
  {
    name: "This Year",
    data: props.data.map((d) => d.thisYear),
  },
  {
    name: "Last Year",
    data: props.data.map((d) => d.lastYear),
  },
]);

const chartOptions = computed(() => ({
  chart: {
    type: "bar",
    toolbar: {
      show: false,
    },
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  plotOptions: {
    bar: {
      borderRadius: 4,
      horizontal: false,
      columnWidth: "60%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: props.data.map((d) => d.month),
    labels: {
      style: {
        colors: "#6B7280",
      },
    },
  },
  yaxis: {
    labels: {
      formatter: (val: number) => `$${val}`,
      style: {
        colors: "#6B7280",
      },
    },
  },
  fill: {
    colors: ["#A3B087", "#9CA3AF"],
    opacity: 0.8,
  },
  tooltip: {
    theme: "dark",
    y: {
      formatter: (val: number) => `$${val}`,
    },
  },
  legend: {
    position: "top",
    labels: {
      colors: "#6B7280",
    },
  },
  grid: {
    borderColor: "#E5E7EB",
    strokeDashArray: 4,
  },
}));
</script>
