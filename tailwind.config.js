/** Same theme as the old inline <script>tailwind.config = {...}</script> */
module.exports = {
  content: ['./index.html'], // add './wholesale.html' etc. if those pages use Tailwind classes
  theme: {
    extend: {
      colors: {
        brand: {
          brown: '#42362a',
          'brown-dark': '#42362a',
          'brown-light': '#f6e9d0',
          orange: '#f39200',
          'orange-dark': '#d97f00',
          'orange-text': '#b35f00',
          'orange-light': '#fdf0d8',
          cream: '#fbf3e2',
          bg: '#fdf8ee',
          surface: '#fffdf8',
          text: '#42362a',
          muted: '#7a6c5d'
        }
      },
      fontFamily: {
        sans: ['Zilla Slab', 'serif'],
        serif: ['Zilla Slab', 'serif'],
        mono: ['Zilla Slab', 'serif']
      }
    }
  }
};
