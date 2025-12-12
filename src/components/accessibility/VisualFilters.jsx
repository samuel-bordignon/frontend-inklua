// components/VisualFilters.js
export default function VisualFilters() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
      <defs>
        {/* Filtros para daltonismo */}
        <filter id="protanopia">
          <feColorMatrix
            type="matrix"
            values="0.567 0.433 0 0 0 0.558 0.442 0 0 0 0 0.242 0.758 0 0 0 0 0 1 0"
          />
        </filter>
        <filter id="deuteranopia">
          <feColorMatrix
            type="matrix"
            values="0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0"
          />
        </filter>
        <filter id="tritanopia">
          <feColorMatrix
            type="matrix"
            values="0.95 0.05 0 0 0 0 0.433 0.567 0 0 0 0.475 0.525 0 0 0 0 0 1 0"
          />
        </filter>

        {/* Filtro para Inverter Cores */}
        <filter id="invertColors">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="1 0" />
            <feFuncG type="table" tableValues="1 0" />
            <feFuncB type="table" tableValues="1 0" />
          </feComponentTransfer>
        </filter>

        {/* Filtro para Alta Saturação */}
        <filter id="highSaturation">
          <feColorMatrix type="saturate" values="2" />
        </filter>

        {/* Filtro para Baixa Saturação */}
        <filter id="lowSaturation">
          <feColorMatrix type="saturate" values="0.3" />
        </filter>

        {/* Filtro para Monocromático */}
        <filter id="monochrome">
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
    </svg>
  );
}
