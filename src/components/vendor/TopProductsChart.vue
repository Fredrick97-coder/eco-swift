<template>
  <div class="h-64">
    <apexchart
      type="bar"
      height="100%"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface ProductData {
  name: string;
  sales: number;
  revenue: number;
}

interface Props {
  data: ProductData[];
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
    type: "bar",
    toolbar: { show: false },
    horizontal: true,
  },
  dataLabels: { enabled: true },
  colors: ["#A3B087"],
  xaxis: {
    categories: props.data.map((d) => d.name),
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
    },
  },
  grid: {
    borderColor: "#E5E7EB",
  },
  tooltip: {
    theme: "dark",
  },
}));
</script>

