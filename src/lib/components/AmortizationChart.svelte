<script>
  import Chart from 'chart.js/auto';

  let { principal = 0, interest = 0 } = $props();
  let canvas = $state(null);

  $effect(() => {
    const p = principal;
    const i = interest;
    if (!canvas || (p <= 0 && i <= 0)) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let currentChart = null;

    function render() {
      if (currentChart) currentChart.destroy();
      currentChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Principal', 'Interest'],
          datasets: [{
            data: [p, i],
            backgroundColor: ['#6366f1', '#f59e0b'],
            borderColor: ['#6366f1', '#f59e0b'],
            borderWidth: 0,
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          cutout: '70%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#a1a1aa',
                padding: 20,
                usePointStyle: true,
                pointStyleWidth: 10,
                font: { family: 'Inter', size: 13 }
              }
            },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const val = ctx.parsed;
                  const total = p + i;
                  const pct = total > 0 ? ((val / total) * 100).toFixed(1) : '0.0';
                  return ` ${ctx.label}: $${val.toLocaleString()} (${pct}%)`;
                }
              }
            }
          }
        }
      });
    }

    render();

    return () => {
      if (currentChart) currentChart.destroy();
    };
  });
</script>

<div class="flex items-center justify-center">
  <canvas bind:this={canvas}></canvas>
</div>
