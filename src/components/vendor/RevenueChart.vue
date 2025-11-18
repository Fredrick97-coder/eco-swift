<template>
  <div class="h-64">
    <apexchart
      type="area"
      height="100%"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  data: Array<{ month: string; amount: number }>;
}

const props = defineProps<Props>();

const series = computed(() => [
  {
    name: "Revenue",
    data: props.data.map((d) => d.amount),
  },
]);

const chartOptions = computed(() => ({
  chart: {
    type: "area",
    toolbar: { show: false },
    zoom: { enabled: false },
  },
  dataLabels: { enabled: false },
  stroke: {
    curve: "smooth",
    width: 2,
  },
  fill: {
    type: "gradient",
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.7,
      opacityTo: 0.3,
      stops: [0, 90, 100],
    },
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

