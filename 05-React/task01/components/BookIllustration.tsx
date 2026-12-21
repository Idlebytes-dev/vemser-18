export function BookIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 260"
      className="hidden w-1/3 max-w-90 shrink-0 md:block lg:mr-10"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <g id="book">
          {/* Capa e contorno do livro. A cor vem de cada <use>. */}
          <path d="M46 86 195 24 316 74V109L167 173 46 121Q29 103 46 86Z" />

          {/* Bloco de páginas à direita */}
          <path
            d="M167 139 316 74V109L167 173Q151 156 167 139Z"
            className="fill-stone-50"
          />

          {/* Linhas que separam as folhas */}
          <path d="M177 149 303 94 M178 157 270 117" fill="none" />

          {/* Lombada sombreada à esquerda */}
          <path
            d="M46 86 167 139Q151 156 167 173L46 121Q29 103 46 86Z"
            fillOpacity=".18"
            fill="currentColor"
          />
        </g>
      </defs>

      {/* Livros da base ao topo, com 34 unidades de distância vertical */}
      <use href="#book" y="68" className="fill-teal-200" />
      <use href="#book" x="13" y="34" className="fill-amber-300" />
      <use href="#book" className="fill-teal-700" />

      {/* Fita marca-páginas do livro de cima */}
      <path
        d="M221 116 244 106V150L232 146 221 160Z"
        className="fill-amber-300"
      />

      {/* Símbolo de código </> inclinado no mesmo plano da capa */}
      <path
        d="M-21 -20 -43 0 -21 20 M9 -29 -9 29 M21 -20 43 0 21 20"
        transform="matrix(1 -.42 .95 .4 181 81)"
        strokeWidth="9"
        className="fill-none stroke-stone-50"
      />

      {/* Raios acima da pilha */}
      <path d="M48 56 29 47 M67 41 58 22 M90 35 94 17" strokeWidth="4" />

      {/* Sinal de mais no canto inferior direito */}
      <path d="M293 197V225 M279 211H307" strokeWidth="4" />
    </svg>
  );
}
