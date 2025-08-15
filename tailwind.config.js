 module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: '350px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
      boxShadow: {
        cyanShadow: '0px 0px 20px 0px rgba(94,206,220,0.5)',
        cyanMediumShadow: "10px 10px 200px 150px rgba(94, 206, 220, 0.5)",
      orangeMediumShadow: "10px 10px 200px 150px rgba(270, 169, 79, 0.5)",
      },
    },
  },

  plugins: [],
 }

