<template>
  <div class="h-64">
    <apexchart
      type="line"
      height="100%"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  data: Array<{ month: string; sales: number }>;
}

const props = defineProps<Props>();

const series = computed(() => [
  {
    name: "Sales",
    data: props.data.map((d) => d.sales),
  },
]);

const chartOptions = computed(() => ({
  chart: {
    type: "line",
    toolbar: { show: false },
    zoom: { enabled: false },
  },
  dataLabels: { enabled: false },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  colors: ["#A3B087"],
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
      style: {
        colors: "#6B7280",
      },
      formatter: (val: number) => `$${val.toLocaleString()}`,
    },
  },
  grid: {
    borderColor: "#E5E7EB",
  },
  tooltip: {
    theme: "dark",
    y: {
      formatter: (val: number) => `$${val.toLocaleString()}`,
    },
  },
}));
</script>

