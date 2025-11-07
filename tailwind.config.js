/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {
            screens: {
                'xs': '300px',
                'sm': '640px',
                'md': '768px',
                'lg': '1024px',
                'xl': '1280px',
                '2xl': '1536px',
                '3xl': '1700px',
                '4xl': '2000px',
            },
            colors: {
                'primary': '#27548A',
                'secondary': '#222222',
                'BgFC': '#FCFCFC',
                'BgF5': '#F5F5F5',
                'BgFA': '#FAFAFA',
                'colorCF': '#CFCFCF',
                'color98': '#989898',
                'colorD9': '#D9D9D9',
            },
            fontFamily: {
                'Poppins': ['Poppins'],
            }
        },
    },
    plugins: [],
};
