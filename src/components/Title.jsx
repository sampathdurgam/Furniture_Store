import React from 'react'

const Title = ({title}) => {
  return (
         <>
          <div className="flex items-center gap-2 text-gray-500 text-base sm:text-lg font-medium">
        {/* Home Link */}
        <a href="/" aria-label="Home" className="flex items-center hover:text-orange-500 transition-colors">
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 7.609c.352 0 .69.122.96.343l.111.1 6.25 6.25v.001a1.5 1.5 0 0 1 .445 1.071v7.5a.89.89 0 0 1-.891.891H9.125a.89.89 0 0 1-.89-.89v-7.5l.006-.149a1.5 1.5 0 0 1 .337-.813l.1-.11 6.25-6.25c.285-.285.67-.444 1.072-.444Zm5.984 7.876L16 9.5l-5.984 5.985v6.499h11.968z"
              fill="#475569"
              stroke="#475569"
              strokeWidth=".094"
            />
          </svg>
        </a>

        {/* Separator Icon */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="m14.413 10.663-6.25 6.25a.939.939 0 1 1-1.328-1.328L12.42 10 6.836 4.413a.939.939 0 1 1 1.328-1.328l6.25 6.25a.94.94 0 0 1-.001 1.328"
            fill="#CBD5E1"
          />
        </svg>

        {/* Current Page */}
        <span className="text-orange-500 font-semibold">{title}</span>
      </div>
         </>
  )
}

export default Title
