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

interface DemographicsData {
  age: string;
  count: number;
}

interface Props {
  data: DemographicsData[];
}

const props = defineProps<Props>();

const series = computed(() => [
  {
    name: "Customers",
    data: props.data.map((d) => d.count),
  },
]);

const chartOptions = computed(() => ({
  chart: {
    type: "bar",
    toolbar: { show: false },
  },
  dataLabels: { enabled: true },
  colors: ["#435663"],
  xaxis: {
    categories: props.data.map((d) => d.age),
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

