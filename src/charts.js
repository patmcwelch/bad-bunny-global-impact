/**
 * Bad Bunny Global Impact - Chart Visualizations
 * Uses Chart.js for interactive data visualization
 */

// Artist color scheme
const colors = {
  badBunny: {
    primary: '#FFD700',
    accent: '#FFA500',
    gradient: ['#FFD700', '#FFA500']
  },
  shakira: {
    primary: '#FF1493',
    accent: '#FF69B4',
    gradient: ['#FF1493', '#FF69B4']
  },
  drake: {
    primary: '#8B5CF6',
    accent: '#A78BFA',
    gradient: ['#8B5CF6', '#A78BFA']
  }
};

// Chart.js global defaults
Chart.defaults.color = '#8e8e93';
Chart.defaults.borderColor = '#2c2c34';
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

/**
 * Create gradient for chart backgrounds
 */
function createGradient(ctx, colorStart, colorEnd, vertical = true) {
  const gradient = vertical
    ? ctx.createLinearGradient(0, 0, 0, 400)
    : ctx.createLinearGradient(0, 0, 400, 0);
  gradient.addColorStop(0, colorStart);
  gradient.addColorStop(1, colorEnd);
  return gradient;
}

/**
 * Monthly Listeners Chart (Horizontal Bar)
 */
function initMonthlyListenersChart() {
  const ctx = document.getElementById('monthlyListenersChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bad Bunny', 'Drake', 'Shakira'],
      datasets: [{
        data: [92.9, 79.8, 61.5],
        backgroundColor: [
          colors.badBunny.primary,
          colors.drake.primary,
          colors.shakira.primary
        ],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw}M monthly listeners`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            callback: (value) => `${value}M`
          }
        },
        y: {
          grid: { display: false }
        }
      }
    }
  });
}

/**
 * All-Time Streams Chart (Horizontal Bar)
 */
function initAllTimeStreamsChart() {
  const ctx = document.getElementById('allTimeStreamsChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bad Bunny', 'Drake', 'Shakira'],
      datasets: [{
        data: [85.45, 84.45, 32.0],
        backgroundColor: [
          colors.badBunny.primary,
          colors.drake.primary,
          colors.shakira.primary
        ],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw}B total streams`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            callback: (value) => `${value}B`
          }
        },
        y: {
          grid: { display: false }
        }
      }
    }
  });
}

/**
 * Peak Tour Revenue Chart (Bar with annotations)
 */
function initPeakTourChart() {
  const ctx = document.getElementById('peakTourChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        "Shakira\nLas Mujeres Ya No Lloran\n(2025-26)",
        "Drake\nIt's All A Blur\n(2023-24)",
        "Bad Bunny\nWorld's Hottest Tour\n(2022)"
      ],
      datasets: [{
        data: [421.6, 320.5, 314.4],
        backgroundColor: [
          colors.shakira.primary,
          colors.drake.primary,
          colors.badBunny.primary
        ],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `$${context.raw}M gross revenue`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 11 },
            maxRotation: 0
          }
        },
        y: {
          grid: { color: '#2c2c34' },
          ticks: {
            callback: (value) => `$${value}M`
          }
        }
      }
    }
  });
}

/**
 * Diamond Certifications Chart (Doughnut)
 */
function initDiamondChart() {
  const ctx = document.getElementById('diamondChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Drake', 'Bad Bunny', 'Shakira'],
      datasets: [{
        data: [16, 2, 0],
        backgroundColor: [
          colors.drake.primary,
          colors.badBunny.primary,
          colors.shakira.primary
        ],
        borderWidth: 0,
        spacing: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw} Diamond certifications`
          }
        }
      }
    }
  });
}

/**
 * Total Certified Units Chart (Bar)
 */
function initCertifiedUnitsChart() {
  const ctx = document.getElementById('certifiedUnitsChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Drake', 'Bad Bunny', 'Shakira'],
      datasets: [{
        data: [227, 45, 25],
        backgroundColor: [
          colors.drake.primary,
          colors.badBunny.primary,
          colors.shakira.primary
        ],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw}M certified units`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false }
        },
        y: {
          grid: { color: '#2c2c34' },
          ticks: {
            callback: (value) => `${value}M`
          }
        }
      }
    }
  });
}

/**
 * Animate elements on scroll
 */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    },
    { threshold: 0.1 }
  );

  // Observe chart cards and insight boxes
  document.querySelectorAll('.chart-card, .insight-box, .timeline-item').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Add animation class styles
const style = document.createElement('style');
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

/**
 * Number counter animation
 */
function animateNumbers() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = 'true';
          const target = parseFloat(entry.target.textContent.replace(/[^0-9.]/g, ''));
          const prefix = entry.target.textContent.match(/^\D+/)?.[0] || '';
          const suffix = entry.target.textContent.match(/\D+$/)?.[0] || '';

          let current = 0;
          const increment = target / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = prefix + current.toFixed(target % 1 ? 2 : 0) + suffix;
          }, 30);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-value, .big-number .number').forEach((el) => {
    observer.observe(el);
  });
}

/**
 * Initialize all charts and animations
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize charts
  initMonthlyListenersChart();
  initAllTimeStreamsChart();
  initPeakTourChart();
  initDiamondChart();
  initCertifiedUnitsChart();

  // Initialize animations
  initScrollAnimations();
  animateNumbers();

  // Smooth scroll for hero scroll indicator
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      document.querySelector('.context-section')?.scrollIntoView({
        behavior: 'smooth'
      });
    });
    scrollIndicator.style.cursor = 'pointer';
  }
});
