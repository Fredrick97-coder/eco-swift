<template>
  <div class="h-64">
    <apexchart
      type="donut"
      height="100%"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface CategoryData {
  category: string;
  revenue: number;
  color: string;
}

interface Props {
  data: CategoryData[];
}

const props = defineProps<Props>();

const series = computed(() => props.data.map((d) => d.revenue));

const chartOptions = computed(() => ({
  chart: {
    type: "donut",
    toolbar: { show: false },
  },
  labels: props.data.map((d) => d.category),
  colors: props.data.map((d) => d.color),
  dataLabels: {
    enabled: true,
    formatter: (val: number) => `$${val.toLocaleString()}`,
  },
  legend: {
    position: "bottom",
    labels: {
      colors: "#6B7280",
    },
  },
  tooltip: {
    theme: "dark",
    y: {
      formatter: (val: number) => `$${val.toLocaleString()}`,
    },
  },
}));
</script>

