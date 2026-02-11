/**
 * Bad Bunny Global Impact - Chart Visualizations
 * Uses Chart.js for interactive data visualization
 *
 * Revised: Focus on velocity/trajectory comparisons rather than static snapshots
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
 * Speed to 100B Milestone Chart (Horizontal Bar)
 * Shows career years to reach 100 billion streams
 */
function initSpeedToMilestoneChart() {
  const ctx = document.getElementById('speedToMilestoneChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bad Bunny', 'Drake', 'Shakira'],
      datasets: [{
        data: [9, 13, null], // Shakira hasn't reached 100B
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
            label: (context) => {
              if (context.raw === null) return 'Not yet reached (35B current)';
              return `${context.raw} years to 100B streams`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          min: 0,
          max: 20,
          ticks: {
            callback: (value) => `${value} yrs`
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
 * Yearly Streaming Trajectory (Line Chart)
 * Shows annual streams for each artist 2020-2025
 */
function initYearlyStreamsChart() {
  const ctx = document.getElementById('yearlyStreamsChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
      datasets: [
        {
          label: 'Bad Bunny',
          data: [8.3, 9.1, 18.5, 15.2, 17.1, 19.8],
          borderColor: colors.badBunny.primary,
          backgroundColor: colors.badBunny.primary + '20',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Drake',
          data: [5.6, 6.2, 8.9, 11.4, 14.2, 16.0],
          borderColor: colors.drake.primary,
          backgroundColor: colors.drake.primary + '20',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Shakira',
          data: [2.1, 2.4, 3.8, 5.8, 5.5, 5.2],
          borderColor: colors.shakira.primary,
          backgroundColor: colors.shakira.primary + '20',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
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
            label: (context) => `${context.dataset.label}: ${context.raw}B streams`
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
            callback: (value) => `${value}B`
          }
        }
      }
    }
  });
}

/**
 * Album Equivalent Units Chart (Bar)
 * Compares peak album impact across eras
 */
function initAlbumEquivalentChart() {
  const ctx = document.getElementById('albumEquivalentChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        "Bad Bunny\nUn Verano Sin Ti\n(2022)",
        "Shakira\nLaundry Service\n(2001)",
        "Drake\nViews\n(2016)"
      ],
      datasets: [{
        data: [16, 13, 10],
        backgroundColor: [
          colors.badBunny.primary,
          colors.shakira.primary,
          colors.drake.primary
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
            label: (context) => `${context.raw}M album-equivalent units`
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
            callback: (value) => `${value}M`
          }
        }
      }
    }
  });
}

/**
 * Touring Trajectory Chart (Line)
 * Shows cumulative career touring revenue over time
 */
function initTouringTrajectoryChart() {
  const ctx = document.getElementById('touringTrajectoryChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2000', '2003', '2007', '2010', '2011', '2012', '2014', '2016', '2018', '2019', '2022', '2023', '2024', '2025', '2026'],
      datasets: [
        {
          label: 'Bad Bunny',
          data: [null, null, null, null, null, null, null, null, 15, 65, 500, null, 750, 1050, 1300],
          borderColor: colors.badBunny.primary,
          backgroundColor: colors.badBunny.primary,
          borderWidth: 3,
          tension: 0.2,
          pointRadius: 5,
          pointHoverRadius: 7,
          spanGaps: true
        },
        {
          label: 'Drake',
          data: [null, null, null, 25, null, 80, 150, 280, 400, null, null, 650, 800, null, null],
          borderColor: colors.drake.primary,
          backgroundColor: colors.drake.primary,
          borderWidth: 3,
          tension: 0.2,
          pointRadius: 5,
          pointHoverRadius: 7,
          spanGaps: true
        },
        {
          label: 'Shakira',
          data: [30, 80, 130, null, 180, null, null, null, 260, null, null, null, null, null, 550],
          borderColor: colors.shakira.primary,
          backgroundColor: colors.shakira.primary,
          borderWidth: 3,
          tension: 0.2,
          pointRadius: 5,
          pointHoverRadius: 7,
          spanGaps: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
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
            label: (context) => {
              if (context.raw === null) return null;
              return `${context.dataset.label}: $${context.raw}M cumulative`;
            }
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
            callback: (value) => `$${value}M`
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

  // Observe animatable elements
  const selectors = [
    '.chart-card',
    '.insight-box',
    '.timeline-item',
    '.album-card',
    '.velocity-card',
    '.record-item',
    '.velocity-bar'
  ];

  document.querySelectorAll(selectors.join(', ')).forEach((el) => {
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
          const text = entry.target.textContent;
          const target = parseFloat(text.replace(/[^0-9.]/g, ''));
          const prefix = text.match(/^\D+/)?.[0] || '';
          const suffix = text.match(/\D+$/)?.[0] || '';

          // Handle 'B' suffix specially
          const hasBillion = text.includes('B');
          const hasPlus = text.includes('+');

          let current = 0;
          const increment = target / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            let displayValue = current.toFixed(target % 1 ? 1 : 0);
            let finalText = prefix + displayValue;
            if (hasBillion) finalText += 'B';
            if (hasPlus) finalText += '+';
            if (!hasBillion && !hasPlus && suffix) finalText += suffix;
            entry.target.textContent = finalText;
          }, 30);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-value, .big-number .number, .album-stat .number').forEach((el) => {
    observer.observe(el);
  });
}

/**
 * Initialize velocity bars animation
 */
function initVelocityBars() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.bar');
          if (bar) {
            setTimeout(() => {
              bar.style.width = bar.style.getPropertyValue('--width');
            }, 300);
          }
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.velocity-bar').forEach((el) => {
    const bar = el.querySelector('.bar');
    if (bar) {
      bar.style.width = '0';
      bar.style.transition = 'width 1s ease-out';
    }
    observer.observe(el);
  });
}

/**
 * Initialize all charts and animations
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize charts
  initSpeedToMilestoneChart();
  initYearlyStreamsChart();
  initAlbumEquivalentChart();
  initTouringTrajectoryChart();

  // Initialize animations
  initScrollAnimations();
  animateNumbers();
  initVelocityBars();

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
