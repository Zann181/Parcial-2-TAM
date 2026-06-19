'use strict';
/* ================================================================
   Infografía DL — diagrams.js
   Contiene el diseño de 48 diagramas de ecuaciones y 24 mini-gráficos.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const DIAGRAMS = {
    // ══════════════════════════════════════════════════════════════
    // MLP (Redes Densas) - 12 gráficos
    // ══════════════════════════════════════════════════════════════
    'eq-dense-preactivation': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 5)">
          <rect x="0" y="5" width="45" height="35" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.2"/>
          <text x="22.5" y="27" text-anchor="middle" fill="var(--dense)" font-size="11" font-family="JetBrains Mono" font-weight="700">W</text>
          <text x="22.5" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">[m × n]</text>
          <text x="60" y="29" fill="var(--tx-3)" font-size="12" font-weight="700">·</text>
          <rect x="75" y="5" width="20" height="35" rx="2" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.2"/>
          <text x="85" y="27" text-anchor="middle" fill="var(--dense)" font-size="11" font-family="JetBrains Mono" font-weight="700">x</text>
          <text x="85" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">[n × 1]</text>
          <text x="110" y="29" fill="var(--tx-3)" font-size="12" font-weight="700">+</text>
          <rect x="125" y="5" width="20" height="35" rx="2" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.2"/>
          <text x="135" y="27" text-anchor="middle" fill="var(--dense)" font-size="11" font-family="JetBrains Mono" font-weight="700">b</text>
          <text x="135" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">[m × 1]</text>
          <text x="160" y="29" fill="var(--tx-3)" font-size="12" font-weight="700">=</text>
          <rect x="180" y="5" width="25" height="35" rx="3" fill="var(--dense)" opacity="0.15" stroke="var(--dense)" stroke-width="1.5"/>
          <text x="192.5" y="27" text-anchor="middle" fill="var(--dense)" font-size="11" font-family="JetBrains Mono" font-weight="700">z</text>
          <text x="192.5" y="52" text-anchor="middle" fill="var(--dense)" font-size="8" font-family="Inter">[m × 1]</text>
          <path d="M 220 22.5 L 370 22.5" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" stroke-dasharray="3,3" class="svg-flow-line"/>
          <text x="295" y="15" text-anchor="middle" fill="var(--tx-3)" font-size="9" font-family="Inter">Transformación Afín del Espacio</text>
        </g>
      </svg>
    `,
    'eq-dense-activation-flow': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="20" y="25" fill="var(--dense)" font-size="12" font-family="JetBrains Mono" font-weight="700">z</text>
          <circle cx="20" cy="38" r="4" fill="var(--dense)" />
          <path d="M 35 22 L 95 22" stroke="var(--dense)" stroke-width="1.5" marker-end="url(#ad)" />
          <rect x="110" y="5" width="60" height="35" rx="4" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.5"/>
          <text x="140" y="27" text-anchor="middle" fill="var(--dense)" font-size="12" font-family="JetBrains Mono" font-weight="700">φ(·)</text>
          <text x="140" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">Filtro de Umbral</text>
          <path d="M 185 22 L 245 22" stroke="var(--dense)" stroke-width="1.5" marker-end="url(#ad)" />
          <text x="270" y="25" fill="var(--dense-l)" font-size="12" font-family="JetBrains Mono" font-weight="700">a</text>
          <circle cx="270" cy="38" r="4" fill="var(--dense-l)" />
          <text x="330" y="25" fill="var(--tx-3)" font-size="9" font-family="Inter">Inyección de</text>
          <text x="330" y="38" fill="var(--tx-3)" font-size="9" font-family="Inter">No-Linealidad</text>
        </g>
      </svg>
    `,
    'eq-dense-complete-network': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 15)">
          <text x="10" y="20" fill="var(--dense)" font-size="11" font-family="JetBrains Mono" font-weight="700">x</text>
          <path d="M 25 16 L 55 16" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" />
          <rect x="65" y="2" width="40" height="28" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1"/>
          <text x="85" y="19" text-anchor="middle" fill="var(--dense)" font-size="9" font-family="JetBrains Mono">Capa 1</text>
          <path d="M 115 16 L 145 16" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" />
          <rect x="155" y="2" width="40" height="28" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1"/>
          <text x="175" y="19" text-anchor="middle" fill="var(--dense)" font-size="9" font-family="JetBrains Mono">Capa 2</text>
          <path d="M 205 16 L 235 16" stroke="var(--dense)" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#ad)" />
          <rect x="245" y="2" width="40" height="28" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1"/>
          <text x="265" y="19" text-anchor="middle" fill="var(--dense)" font-size="9" font-family="JetBrains Mono">Capa L</text>
          <path d="M 295 16 L 325 16" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" />
          <text x="340" y="20" fill="var(--dense-l)" font-size="11" font-family="JetBrains Mono" font-weight="700">ŷ</text>
        </g>
      </svg>
    `,
    'eq-dense-loss': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="15" y="30" width="12" height="15" rx="1" fill="var(--tx-4)" />
          <rect x="30" y="5" width="12" height="40" rx="1" fill="var(--dense)" />
          <rect x="45" y="38" width="12" height="7" rx="1" fill="var(--tx-4)" />
          <text x="36" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">y</text>
          <path d="M 70 25 L 110 25" stroke="var(--dense)" stroke-width="1" marker-end="url(#ad)" />
          <text x="90" y="18" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">D(y || ŷ)</text>
          <rect x="135" y="22" width="12" height="23" rx="1" fill="var(--tx-4)" opacity="0.6" />
          <rect x="150" y="15" width="12" height="30" rx="1" fill="var(--dense-l)" />
          <rect x="165" y="28" width="12" height="17" rx="1" fill="var(--tx-4)" opacity="0.6" />
          <text x="156" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">ŷ</text>
          <text x="200" y="20" fill="var(--dense)" font-size="9.5" font-family="Inter" font-weight="700">Entropía Cruzada</text>
          <text x="200" y="32" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Mide la distancia de</text>
          <text x="200" y="43" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Kullback-Leibler (divergencia)</text>
        </g>
      </svg>
    `,
    'eq-dense-sgd': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <path d="M 20 45 Q 80 5 140 45" stroke="var(--tx-4)" stroke-width="1.2" fill="none"/>
          <circle cx="50" cy="24" r="4.5" fill="var(--dense)" />
          <text x="45" y="15" fill="var(--dense)" font-size="8" font-family="JetBrains Mono">W_t</text>
          <path d="M 50 24 L 75 32" stroke="var(--dense-l)" stroke-width="1.8" marker-end="url(#ad)"/>
          <text x="75" y="24" fill="var(--dense-l)" font-size="7.5" font-family="JetBrains Mono">-η ∇L</text>
          <circle cx="80" cy="33" r="4.5" fill="var(--dense)" />
          <text x="85" y="45" fill="var(--dense)" font-size="8" font-family="JetBrains Mono">W_t+1</text>
          <text x="180" y="20" fill="var(--dense)" font-size="9.5" font-family="Inter" font-weight="700">Descenso de Gradiente</text>
          <text x="180" y="32" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Ajuste de parámetros en dirección</text>
          <text x="180" y="43" fill="var(--tx-3)" font-size="8.5" font-family="Inter">opuesta al gradiente (SGD)</text>
        </g>
      </svg>
    `,
    'eq-dense-backprop': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <circle cx="30" cy="25" r="12" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.2" />
          <text x="30" y="28" text-anchor="middle" fill="var(--dense)" font-size="9" font-family="JetBrains Mono">δ^[l]</text>
          <path d="M 125 25 L 55 25" stroke="var(--dense)" stroke-width="1.5" marker-end="url(#ad)" class="svg-flow-line-reverse"/>
          <circle cx="150" cy="25" r="12" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.2" />
          <text x="150" y="28" text-anchor="middle" fill="var(--dense)" font-size="9" font-family="JetBrains Mono">δ^[l+1]</text>
          <text x="90" y="15" text-anchor="middle" fill="var(--dense-l)" font-size="8" font-family="JetBrains Mono">W^[l+1]ᵀ δ^[l+1]</text>
          <text x="200" y="20" fill="var(--dense)" font-size="9.5" font-family="Inter" font-weight="700">Regla de la Cadena</text>
          <text x="200" y="32" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Propagación del error hacia atrás</text>
          <text x="200" y="43" fill="var(--tx-3)" font-size="8.5" font-family="Inter">(derivación encadenada)</text>
        </g>
      </svg>
    `,
    'eq-activation-sigmoid': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <line x1="10" y1="40" x2="160" y2="40" stroke="var(--tx-4)" stroke-width="0.5" />
          <line x1="85" y1="5" x2="85" y2="45" stroke="var(--tx-4)" stroke-width="0.5" />
          <path d="M 10,40 C 60,40 70,40 85,22.5 C 100,5 110,5 160,5" fill="none" stroke="var(--dense)" stroke-width="1.5" />
          <text x="175" y="20" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Rango (0, 1)</text>
          <text x="175" y="34" fill="var(--tx-4)" font-size="8" font-family="Inter">Saturación en extremos (gradiente → 0)</text>
        </g>
      </svg>
    `,
    'eq-activation-tanh': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <line x1="10" y1="22.5" x2="160" y2="22.5" stroke="var(--tx-4)" stroke-width="0.5" />
          <line x1="85" y1="5" x2="85" y2="40" stroke="var(--tx-4)" stroke-width="0.5" />
          <path d="M 10,40 C 50,40 65,40 85,22.5 C 105,5 120,5 160,5" fill="none" stroke="var(--dense)" stroke-width="1.5" />
          <text x="175" y="20" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Rango (-1, 1)</text>
          <text x="175" y="34" fill="var(--tx-4)" font-size="8" font-family="Inter">Centrada en cero (mejor convergencia)</text>
        </g>
      </svg>
    `,
    'eq-activation-relu': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <line x1="10" y1="40" x2="160" y2="40" stroke="var(--tx-4)" stroke-width="0.5" />
          <line x1="85" y1="5" x2="85" y2="45" stroke="var(--tx-4)" stroke-width="0.5" />
          <path d="M 10,40 L 85,40 L 150,5" fill="none" stroke="var(--dense)" stroke-width="1.8" />
          <text x="175" y="20" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Rango [0, ∞)</text>
          <text x="175" y="34" fill="var(--tx-4)" font-size="8" font-family="Inter">Evita desvanecimiento de gradiente (x > 0)</text>
        </g>
      </svg>
    `,
    'eq-activation-leaky-relu': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <line x1="10" y1="40" x2="160" y2="40" stroke="var(--tx-4)" stroke-width="0.5" />
          <line x1="85" y1="5" x2="85" y2="45" stroke="var(--tx-4)" stroke-width="0.5" />
          <path d="M 10,43.75 L 85,40 L 150,5" fill="none" stroke="var(--dense)" stroke-width="1.8" />
          <text x="175" y="20" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Rango [αx, ∞)</text>
          <text x="175" y="34" fill="var(--tx-4)" font-size="8" font-family="Inter">Previene neuronas "muertas" (dying ReLU)</text>
        </g>
      </svg>
    `,
    'eq-activation-gelu': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <line x1="10" y1="40" x2="160" y2="40" stroke="var(--tx-4)" stroke-width="0.5" />
          <line x1="85" y1="5" x2="85" y2="45" stroke="var(--tx-4)" stroke-width="0.5" />
          <path d="M 10,40 C 40,40 65,40 80,41 C 88,42 90,38 115,22 C 135,10 145,5 160,5" fill="none" stroke="var(--dense)" stroke-width="1.8" />
          <text x="175" y="20" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Suavización estocástica</text>
          <text x="175" y="34" fill="var(--tx-4)" font-size="8" font-family="Inter">Comportamiento probabilístico tipo dropout</text>
        </g>
      </svg>
    `,
    'eq-activation-softmax': `
      <svg viewBox="0 0 470 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(22.5, 10)">
          <rect x="0" y="8" width="140" height="28" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1"/>
          <text x="70" y="24" text-anchor="middle" fill="var(--dense)" font-size="8.5" font-family="JetBrains Mono">Logits: [2.0, 1.0, 0.1]</text>
          <path d="M 143 22 L 172 22" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" />
          <rect x="175" y="2" width="65" height="38" rx="4" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="1.5"/>
          <text x="207.5" y="25" text-anchor="middle" fill="var(--dense)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">Softmax</text>
          <path d="M 243 22 L 272 22" stroke="var(--dense)" stroke-width="1.2" marker-end="url(#ad)" />
          <rect x="275" y="8" width="150" height="28" rx="3" fill="var(--dense)" fill-opacity="0.15" stroke="var(--dense)" stroke-width="1.2"/>
          <text x="350" y="24" text-anchor="middle" fill="var(--tx-1)" font-size="8.5" font-family="JetBrains Mono">Probs: [0.66, 0.24, 0.10]</text>
        </g>
      </svg>
    `,

    // ══════════════════════════════════════════════════════════════
    // CNN (Redes Convolucionales) - 12 gráficos
    // ══════════════════════════════════════════════════════════════
    'eq-cnn-crosscorr': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="0" y="0" width="36" height="36" fill="rgba(91,155,213,0.05)" stroke="var(--cnn)" stroke-width="0.8"/>
          <line x1="12" y1="0" x2="12" y2="36" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="24" y1="0" x2="24" y2="36" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="0" y1="12" x2="36" y2="12" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="0" y1="24" x2="36" y2="24" stroke="var(--cnn)" stroke-width="0.5"/>
          <text x="48" y="24" fill="var(--tx-3)" font-size="12" font-weight="700">*</text>
          <rect x="62" y="0" width="24" height="24" fill="rgba(91,155,213,0.15)" stroke="var(--cnn)" stroke-width="1.2"/>
          <line x1="74" y1="0" x2="74" y2="24" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="62" y1="12" x2="86" y2="12" stroke="var(--cnn)" stroke-width="0.5"/>
          <text x="98" y="24" fill="var(--tx-3)" font-size="12" font-weight="700">=</text>
          <rect x="115" y="0" width="24" height="24" fill="rgba(91,155,213,0.25)" stroke="var(--cnn)" stroke-width="1.5"/>
          <line x1="127" y1="0" x2="127" y2="24" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="115" y1="12" x2="139" y2="12" stroke="var(--cnn)" stroke-width="0.5"/>
          <text x="160" y="16" fill="var(--cnn)" font-size="9" font-family="Inter" font-weight="700">Operación Correlación Cruzada</text>
          <text x="160" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Desplazamiento del kernel por la entrada</text>
          <text x="160" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">multiplicando término a término</text>
        </g>
      </svg>
    `,
    'eq-cnn-featuremap': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="0" y="10" width="24" height="24" fill="none" stroke="var(--cnn-line)" stroke-width="0.8"/>
          <rect x="8" y="5" width="24" height="24" fill="none" stroke="var(--cnn)" stroke-width="0.8"/>
          <rect x="16" y="0" width="24" height="24" fill="none" stroke="var(--cnn-l)" stroke-width="0.8"/>
          <text x="22" y="44" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">C_in canales</text>
          <path d="M 50 18 L 85 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="95" y="5" width="30" height="20" rx="2" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="1.2"/>
          <text x="110" y="18" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="Inter">Filtros 3D</text>
          <path d="M 135 18 L 170 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="180" y="10" width="24" height="24" fill="none" stroke="var(--cnn-line)" stroke-width="0.8"/>
          <rect x="188" y="5" width="24" height="24" fill="none" stroke="var(--cnn)" stroke-width="0.8"/>
          <rect x="196" y="0" width="24" height="24" fill="none" stroke="var(--cnn-l)" stroke-width="0.8"/>
          <text x="202" y="44" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">C_out maps</text>
          <text x="230" y="16" fill="var(--cnn)" font-size="9" font-family="Inter" font-weight="700">Mapeo Multicanal</text>
          <text x="230" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Filtros convolucionan todos</text>
          <text x="230" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">los canales a la vez</text>
        </g>
      </svg>
    `,
    'eq-cnn-dimensions': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="2" width="40" height="32" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="30" y="15" text-anchor="middle" fill="var(--cnn)" font-size="9" font-family="Inter">W × H</text>
          <text x="30" y="28" text-anchor="middle" fill="var(--tx-4)" font-size="8" font-family="Inter">Entrada</text>
          <path d="M 60 18 L 100 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="110" y="2" width="130" height="32" rx="4" fill="rgba(91,155,213,0.08)" stroke="var(--cnn)" stroke-width="1.2"/>
          <text x="175" y="15" text-anchor="middle" fill="var(--cnn-l)" font-size="8.5" font-family="JetBrains Mono" font-weight="700">Out = ⌊(W - K + 2P)/S⌋ + 1</text>
          <text x="175" y="28" text-anchor="middle" fill="var(--tx-4)" font-size="7.5" font-family="Inter">K=kernel, P=padding, S=stride</text>
          <path d="M 250 18 L 290 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="300" y="2" width="30" height="24" rx="2" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="315" y="15" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="Inter">W_out</text>
        </g>
      </svg>
    `,
    'eq-cnn-maxpool': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="0" width="36" height="36" fill="rgba(91,155,213,0.03)" stroke="var(--cnn)" stroke-width="0.8"/>
          <line x1="28" y1="0" x2="28" y2="36" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="10" y1="18" x2="46" y2="18" stroke="var(--cnn)" stroke-width="0.5"/>
          <rect x="28" y="0" width="18" height="18" fill="var(--cnn)" opacity="0.3"/>
          <text x="19" y="12" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">1</text>
          <text x="37" y="12" text-anchor="middle" fill="var(--cnn-l)" font-size="8" font-family="JetBrains Mono" font-weight="700">9</text>
          <text x="19" y="30" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">3</text>
          <text x="37" y="30" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">4</text>
          <path d="M 65 18 L 105 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="120" y="9" width="18" height="18" fill="var(--cnn)" stroke="var(--cnn)" stroke-width="1.2"/>
          <text x="129" y="21" text-anchor="middle" fill="#000" font-size="9" font-family="JetBrains Mono" font-weight="700">9</text>
          <text x="160" y="16" fill="var(--cnn)" font-size="9.5" font-family="Inter" font-weight="700">Max Pooling (2×2)</text>
          <text x="160" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Selecciona el valor máximo. Otorga</text>
          <text x="160" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">invariancia espacial de traslación menor</text>
        </g>
      </svg>
    `,
    'eq-cnn-avgpool': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="0" width="36" height="36" fill="rgba(91,155,213,0.03)" stroke="var(--cnn)" stroke-width="0.8"/>
          <line x1="28" y1="0" x2="28" y2="36" stroke="var(--cnn)" stroke-width="0.5"/>
          <line x1="10" y1="18" x2="46" y2="18" stroke="var(--cnn)" stroke-width="0.5"/>
          <text x="19" y="12" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">1</text>
          <text x="37" y="12" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">9</text>
          <text x="19" y="30" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">3</text>
          <text x="37" y="30" text-anchor="middle" fill="var(--tx-3)" font-size="8" font-family="JetBrains Mono">3</text>
          <path d="M 65 18 L 105 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="120" y="9" width="18" height="18" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="1.2"/>
          <text x="129" y="21" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="JetBrains Mono" font-weight="700">4.0</text>
          <text x="150" y="16" fill="var(--cnn)" font-size="9.5" font-family="Inter" font-weight="700">Average Pooling (2×2)</text>
          <text x="150" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Media (1+9+3+3)/4 = 4. Suaviza</text>
          <text x="150" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">y reduce las representaciones</text>
        </g>
      </svg>
    `,
    'eq-cnn-batchnorm': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="40" height="26" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="30" y="21" text-anchor="middle" fill="var(--cnn)" font-size="9" font-family="Inter">Activas x</text>
          <path d="M 55 18 L 85 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="95" y="2" width="115" height="32" rx="4" fill="rgba(91,155,213,0.08)" stroke="var(--cnn)" stroke-width="1.2"/>
          <text x="152.5" y="14" text-anchor="middle" fill="var(--cnn-l)" font-size="8.5" font-family="JetBrains Mono">x̂ = (x - μ) / √(σ² + ε)</text>
          <text x="152.5" y="27" text-anchor="middle" fill="var(--tx-4)" font-size="7.5" font-family="JetBrains Mono">y = γ x̂ + β</text>
          <path d="M 215 18 L 245 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <rect x="255" y="5" width="40" height="26" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="275" y="21" text-anchor="middle" fill="var(--cnn)" font-size="9" font-family="Inter">Norm y</text>
        </g>
      </svg>
    `,
    'eq-cnn-conv1d': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="140" height="15" fill="rgba(91,155,213,0.03)" stroke="var(--tx-4)" stroke-width="0.8"/>
          <line x1="30" y1="10" x2="30" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="50" y1="10" x2="50" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="70" y1="10" x2="70" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="90" y1="10" x2="90" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="110" y1="10" x2="110" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="130" y1="10" x2="130" y2="25" stroke="var(--tx-4)" stroke-width="0.5"/>
          <rect x="50" y="8" width="40" height="19" rx="2" fill="none" stroke="var(--cnn)" stroke-width="1.5" />
          <path d="M 70 27 L 70 42" stroke="var(--cnn)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <circle cx="70" cy="44" r="3" fill="var(--cnn)" />
          <text x="170" y="16" fill="var(--cnn)" font-size="9.5" font-family="Inter" font-weight="700">Convolución 1D</text>
          <text x="170" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Señales temporales o texto.</text>
          <text x="170" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">El kernel desliza en 1 eje</text>
        </g>
      </svg>
    `,
    'eq-cnn-conv3d': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="30" height="24" fill="none" stroke="var(--cnn-line)" stroke-width="0.6"/>
          <rect x="18" y="5" width="30" height="24" fill="none" stroke="var(--cnn)" stroke-width="0.8"/>
          <rect x="26" y="0" width="30" height="24" fill="none" stroke="var(--cnn-l)" stroke-width="1"/>
          <path d="M 65 18 L 105 18" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
          <text x="120" y="20" fill="var(--cnn)" font-size="9.5" font-family="Inter" font-weight="700">Convolución 3D</text>
          <text x="120" y="32" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Video o resonancias. Kernel desliza en tres ejes (X, Y, Z)</text>
        </g>
      </svg>
    `,
    'eq-cnn-dilated': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="100" height="20" fill="rgba(91,155,213,0.03)" stroke="var(--tx-4)" stroke-width="0.5"/>
          <circle cx="20" cy="20" r="3.5" fill="var(--cnn)" />
          <circle cx="40" cy="20" r="2" fill="var(--tx-4)" />
          <circle cx="60" cy="20" r="3.5" fill="var(--cnn)" />
          <circle cx="80" cy="20" r="2" fill="var(--tx-4)" />
          <circle cx="100" cy="20" r="3.5" fill="var(--cnn)" />
          <text x="60" y="42" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="JetBrains Mono">Dilatación d=2</text>
          <text x="140" y="20" fill="var(--cnn)" font-size="9" font-family="Inter" font-weight="700">Convolución Dilatada (Atrosa)</text>
          <text x="140" y="32" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Expande campo receptivo exponencialmente sin añadir parámetros</text>
        </g>
      </svg>
    `,
    'eq-cnn-depthwise-separable': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="5" y="8" width="85" height="28" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="47.5" y="25" text-anchor="middle" fill="var(--cnn)" font-size="8.5" font-family="Inter" font-weight="700">1. Depthwise Conv</text>
          <text x="47.5" y="44" text-anchor="middle" fill="var(--tx-4)" font-size="7.5" font-family="Inter">1 filtro por canal</text>
          <path d="M 95 22 L 125 22" stroke="var(--cnn)" stroke-width="1" marker-end="url(#ac)"/>
          <rect x="135" y="8" width="85" height="28" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="177.5" y="25" text-anchor="middle" fill="var(--cnn)" font-size="8.5" font-family="Inter" font-weight="700">2. Pointwise Conv</text>
          <text x="177.5" y="44" text-anchor="middle" fill="var(--tx-4)" font-size="7.5" font-family="Inter">1×1 Conv lineal</text>
          <text x="235" y="20" fill="var(--cnn-l)" font-size="9" font-family="Inter" font-weight="700">Costo Computacional</text>
          <text x="235" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">DW + PW reduce operaciones</text>
          <text x="235" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">a 1/N + 1/DK²</text>
        </g>
      </svg>
    `,
    'eq-cnn-receptive-field': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <circle cx="20" cy="30" r="2" fill="var(--tx-4)"/>
          <circle cx="30" cy="30" r="2" fill="var(--tx-4)"/>
          <circle cx="40" cy="30" r="2" fill="var(--tx-4)"/>
          <circle cx="50" cy="30" r="2" fill="var(--tx-4)"/>
          <circle cx="60" cy="30" r="2" fill="var(--tx-4)"/>
          <circle cx="30" cy="18" r="3" fill="var(--cnn-line)"/>
          <circle cx="50" cy="18" r="3" fill="var(--cnn-line)"/>
          <path d="M 20 30 L 30 18" stroke="var(--tx-4)" stroke-width="0.5"/>
          <path d="M 40 30 L 30 18" stroke="var(--tx-4)" stroke-width="0.5"/>
          <path d="M 40 30 L 50 18" stroke="var(--tx-4)" stroke-width="0.5"/>
          <path d="M 60 30 L 50 18" stroke="var(--tx-4)" stroke-width="0.5"/>
          <circle cx="40" cy="6" r="4.5" fill="var(--cnn)" />
          <path d="M 30 18 L 40 6" stroke="var(--cnn)" stroke-width="0.8"/>
          <path d="M 50 18 L 40 6" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="90" y="18" fill="var(--cnn)" font-size="9" font-family="Inter" font-weight="700">Crecimiento Receptivo</text>
          <text x="90" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">RF = L × (K - 1) + 1</text>
        </g>
      </svg>
    `,
    'eq-cnn-densenet-block': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="30" height="20" rx="2" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="25" y="22" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="JetBrains Mono">x₀</text>
          <rect x="60" y="10" width="30" height="20" rx="2" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="75" y="22" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="JetBrains Mono">x₁</text>
          <rect x="110" y="10" width="30" height="20" rx="2" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
          <text x="125" y="22" text-anchor="middle" fill="var(--cnn)" font-size="8" font-family="JetBrains Mono">x₂</text>
          <path d="M 40 20 L 58 20" stroke="var(--cnn)" stroke-width="1" marker-end="url(#ac)"/>
          <path d="M 25 10 C 25,0 75,0 75,8" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
          <path d="M 25 10 C 25,-8 125,-8 125,8" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
          <path d="M 75 10 C 75,0 125,0 125,8" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
          <text x="160" y="20" fill="var(--cnn)" font-size="9" font-family="Inter" font-weight="700">Bloque Denso (DenseNet)</text>
          <text x="160" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Concatenación de todas las capas:</text>
          <text x="160" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">x_l = H([x₀, x₁, ..., x_l-₁])</text>
        </g>
      </svg>
    `,

    // ══════════════════════════════════════════════════════════════
    // RNN (Redes Recurrentes) - 15 gráficos
    // ══════════════════════════════════════════════════════════════
    'eq-rnn-hidden': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="15" fill="var(--rnn-l)" font-size="9.5" font-family="JetBrains Mono">h_t-1</text>
          <path d="M 40 12 L 85 24" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <text x="10" y="38" fill="var(--rnn-l)" font-size="9.5" font-family="JetBrains Mono">x_t</text>
          <path d="M 30 35 L 85 28" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <rect x="95" y="10" width="55" height="28" rx="4" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.5"/>
          <text x="122.5" y="27" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">tanh</text>
          <path d="M 150 24 L 195 24" stroke="var(--rnn)" stroke-width="1.5" marker-end="url(#ar)"/>
          <text x="210" y="27" fill="var(--rnn)" font-size="10.5" font-family="JetBrains Mono" font-weight="700">h_t</text>
          <path d="M 220 18 C 220,-8 122.5,-8 122.5,5" fill="none" stroke="var(--rnn-line)" stroke-width="1" stroke-dasharray="3,3" marker-end="url(#ar)"/>
          <text x="230" y="16" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">Célula Recurrente</text>
          <text x="230" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Actualiza estado con la</text>
          <text x="230" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">memoria e input actual</text>
        </g>
      </svg>
    `,
    'eq-rnn-output': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="30" height="20" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1"/>
          <text x="25" y="22" text-anchor="middle" fill="var(--rnn)" font-size="9" font-family="JetBrains Mono">h_t</text>
          <path d="M 40 20 L 100 20" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <text x="70" y="12" text-anchor="middle" fill="var(--rnn-l)" font-size="8.5" font-family="JetBrains Mono">W_hy</text>
          <rect x="110" y="10" width="30" height="20" rx="3" fill="var(--rnn)" opacity="0.2" stroke="var(--rnn)" stroke-width="1.5"/>
          <text x="125" y="22" text-anchor="middle" fill="var(--rnn)" font-size="9" font-family="JetBrains Mono" font-weight="700">y_t</text>
          <text x="160" y="16" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">Ecuación de Salida</text>
          <text x="160" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Mapeo del estado oculto</text>
          <text x="160" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">h_t a la predicción final y_t</text>
        </g>
      </svg>
    `,
    'eq-rnn-bptt': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <circle cx="20" cy="20" r="10" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.8"/>
          <text x="20" y="23" text-anchor="middle" fill="var(--rnn)" font-size="7.5" font-family="JetBrains Mono">L_t</text>
          <path d="M 20 30 L 20 45" stroke="#FF6080" stroke-width="1" marker-end="url(#ar)"/>
          <circle cx="20" cy="45" r="2" fill="#FF6080"/>
          <path d="M 60 20 L 30 20" stroke="#FF6080" stroke-width="1.2" marker-end="url(#ar)"/>
          <text x="45" y="12" text-anchor="middle" fill="#FF6080" font-size="7" font-family="Inter">Time</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">BPTT en el Tiempo</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Acumula gradientes sumando pérdidas en cada paso temporal</text>
        </g>
      </svg>
    `,
    'eq-rnn-gradient-problem': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <path d="M 10 25 L 140 25" stroke="#FF6080" stroke-width="1.5" />
          <circle cx="20" cy="25" r="5" fill="#FF6080"/>
          <circle cx="50" cy="25" r="4" fill="#FF6080" opacity="0.7"/>
          <circle cx="80" cy="25" r="3" fill="#FF6080" opacity="0.4"/>
          <circle cx="110" cy="25" r="2" fill="#FF6080" opacity="0.2"/>
          <circle cx="140" cy="25" r="1" fill="#FF6080" opacity="0.05"/>
          <text x="80" y="42" text-anchor="middle" fill="#FF6080" font-size="8.5" font-family="Inter">Atenuación Exponencial del Gradiente</text>
          <text x="170" y="16" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">Desvanecimiento de Gradiente</text>
          <text x="170" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">El producto de W_hhᵀ contrae los</text>
          <text x="170" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">gradientes para pasos T > 20</text>
        </g>
      </svg>
    `,
    'eq-lstm-forget': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">f_t (σ)</text>
          <path d="M 65 20 L 105 20" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <circle cx="120" cy="20" r="7.5" fill="#02040C" stroke="var(--rnn-l)" stroke-width="1.5" />
          <text x="120" y="23.5" text-anchor="middle" fill="var(--rnn-l)" font-size="9" font-weight="700">×</text>
          <path d="M 120 0 L 120 12.5" stroke="var(--rnn-l)" stroke-width="1"/>
          <text x="135" y="8" fill="var(--rnn-l)" font-size="8" font-family="JetBrains Mono">C_t-1</text>
          <text x="160" y="16" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">1. Compuerta de Olvido</text>
          <text x="160" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Decide qué porcentaje de la</text>
          <text x="160" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">memoria pasada C_t-1 retener</text>
        </g>
      </svg>
    `,
    'eq-lstm-input': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">i_t (σ)</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">2. Compuerta de Entrada</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Controla la cantidad de nueva información que se guardará en la memoria</text>
        </g>
      </svg>
    `,
    'eq-lstm-candidate': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">C̃_t (tanh)</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">3. Estado de Celda Candidato</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Candidato de memoria propuesto combinando x_t y h_t-1</text>
        </g>
      </svg>
    `,
    'eq-lstm-cell-state': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--rnn-l)" font-size="9" font-family="JetBrains Mono">f_t × C_t-1</text>
          <text x="75" y="24" fill="var(--tx-3)" font-size="11" font-weight="700">+</text>
          <text x="95" y="24" fill="var(--rnn-l)" font-size="9" font-family="JetBrains Mono">i_t × C̃_t</text>
          <path d="M 155 20 L 185 20" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <rect x="195" y="5" width="35" height="30" rx="3" fill="var(--rnn)" opacity="0.2" stroke="var(--rnn)" stroke-width="1.5"/>
          <text x="212.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="10.5" font-family="JetBrains Mono" font-weight="700">C_t</text>
          <text x="240" y="16" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">4. Estado de Celda</text>
          <text x="240" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">La "autopista" de memoria que</text>
          <text x="240" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">fluye a lo largo del tiempo</text>
        </g>
      </svg>
    `,
    'eq-lstm-output-gate': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">o_t (σ)</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">5. Compuerta de Salida</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Determina qué parte del estado de la celda C_t se exporta</text>
        </g>
      </svg>
    `,
    'eq-lstm-hidden-state': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--rnn-l)" font-size="9" font-family="JetBrains Mono">o_t × tanh(C_t)</text>
          <path d="M 95 20 L 135 20" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <rect x="145" y="5" width="35" height="30" rx="3" fill="var(--rnn)" opacity="0.2" stroke="var(--rnn)" stroke-width="1.5"/>
          <text x="162.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="10.5" font-family="JetBrains Mono" font-weight="700">h_t</text>
          <text x="190" y="16" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">6. Estado Oculto LSTM</text>
          <text x="190" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Memoria de corto plazo y salida</text>
          <text x="190" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">final del paso actual</text>
        </g>
      </svg>
    `,
    'eq-gru-update': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">z_t (σ)</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">Compuerta de Actualización</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Combina olvido y entrada en una sola puerta</text>
        </g>
      </svg>
    `,
    'eq-gru-reset': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="55" height="30" rx="3" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="37.5" y="23" text-anchor="middle" fill="var(--rnn)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">r_t (σ)</text>
          <text x="100" y="18" fill="var(--rnn)" font-size="9.5" font-family="Inter" font-weight="700">Compuerta de Restablecimiento</text>
          <text x="100" y="30" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Decide cuánto del pasado olvidar al formular candidato</text>
        </g>
      </svg>
    `,
    'eq-gru-candidate-hidden': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--rnn-l)" font-size="9" font-family="JetBrains Mono">h_t = (1 - z_t) × h_t-1 + z_t × h̃_t</text>
          <text x="195" y="16" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">Interpolación de Estado</text>
          <text x="195" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">El estado es una mezcla lineal</text>
          <text x="195" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">gobernada por la puerta z_t</text>
        </g>
      </svg>
    `,
    'eq-rnn-birnn-eq': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <path d="M 10 12 L 60 12" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
          <text x="80" y="15" fill="var(--rnn)" font-size="9" font-family="JetBrains Mono">h⃗_t</text>
          <path d="M 60 38 L 10 38" stroke="var(--rnn-l)" stroke-width="1.2" marker-end="url(#ar)"/>
          <text x="80" y="42" fill="var(--rnn-l)" font-size="9" font-family="JetBrains Mono">h⃖_t</text>
          <path d="M 100 25 L 140 25" stroke="var(--rnn)" stroke-width="1.5" marker-end="url(#ar)"/>
          <rect x="150" y="10" width="70" height="30" rx="3" fill="var(--rnn)" opacity="0.15" stroke="var(--rnn)" stroke-width="1.2"/>
          <text x="185" y="29" text-anchor="middle" fill="var(--tx-1)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">[h⃗_t ; h⃖_t]</text>
          <text x="230" y="16" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">Unión Bidireccional</text>
          <text x="230" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Captura el contexto del pasado</text>
          <text x="230" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">y del futuro simultáneamente</text>
        </g>
      </svg>
    `,
    'eq-rnn-seq2seq-attn': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="5" width="40" height="20" rx="2" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.8"/>
          <text x="30" y="17" text-anchor="middle" fill="var(--rnn)" font-size="8" font-family="JetBrains Mono">Encoder</text>
          <rect x="70" y="5" width="40" height="20" rx="2" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.8"/>
          <text x="90" y="17" text-anchor="middle" fill="var(--rnn)" font-size="8" font-family="JetBrains Mono">Decoder</text>
          <path d="M 30 25 L 60 40" stroke="var(--rnn-l)" stroke-width="1"/>
          <path d="M 90 25 L 60 40" stroke="var(--rnn-l)" stroke-width="1"/>
          <circle cx="60" cy="40" r="10" fill="var(--rnn)" opacity="0.2" stroke="var(--rnn)" stroke-width="1"/>
          <text x="60" y="44" text-anchor="middle" fill="var(--tx-1)" font-size="9" font-family="Inter" font-weight="700">α</text>
          <text x="130" y="16" fill="var(--rnn)" font-size="9" font-family="Inter" font-weight="700">Atención Bahdanau</text>
          <text x="130" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Mapeo dinámico del decoder hacia</text>
          <text x="130" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">los estados del encoder</text>
        </g>
      </svg>
    `,

    // ══════════════════════════════════════════════════════════════
    // Transformers (Atención) - 9 gráficos
    // ══════════════════════════════════════════════════════════════
    'eq-transformer-projections': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="0" y="5" width="30" height="30" rx="2" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="15" y="23" text-anchor="middle" fill="var(--att)" font-size="9.5" font-family="JetBrains Mono" font-weight="700">X</text>
          <text x="15" y="48" text-anchor="middle" fill="var(--tx-4)" font-size="7.5" font-family="Inter">[n × d]</text>
          <path d="M 40 20 L 75 10" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <path d="M 40 20 L 75 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <path d="M 40 20 L 75 30" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="85" y="0" width="15" height="12" rx="1" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
          <text x="92.5" y="9" text-anchor="middle" fill="var(--att)" font-size="8" font-family="JetBrains Mono">Q</text>
          <rect x="85" y="14" width="15" height="12" rx="1" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
          <text x="92.5" y="23" text-anchor="middle" fill="var(--att)" font-size="8" font-family="JetBrains Mono">K</text>
          <rect x="85" y="28" width="15" height="12" rx="1" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
          <text x="92.5" y="37" text-anchor="middle" fill="var(--att)" font-size="8" font-family="JetBrains Mono">V</text>
          <text x="120" y="16" fill="var(--att)" font-size="9.5" font-family="Inter" font-weight="700">Espacios de Proyección</text>
          <text x="120" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Proyecta la entrada en espacios de</text>
          <text x="120" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">consulta, clave y valor (Q, K, V)</text>
        </g>
      </svg>
    `,
    'eq-transformer-scaled-dot': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--att-l)" font-size="9.5" font-family="JetBrains Mono">Q × Kᵀ</text>
          <path d="M 55 20 L 75 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="85" y="8" width="40" height="24" rx="2" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
          <text x="105" y="23" text-anchor="middle" fill="var(--att)" font-size="8" font-family="Inter">/ √d_k</text>
          <path d="M 130 20 L 150 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="160" y="8" width="45" height="24" rx="2" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
          <text x="182.5" y="23" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter" font-weight="700">softmax</text>
          <path d="M 210 20 L 230 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <text x="245" y="24" fill="var(--att-l)" font-size="9.5" font-family="JetBrains Mono">× V</text>
          <text x="270" y="16" fill="var(--att)" font-size="9" font-family="Inter" font-weight="700">Cálculo de Atención</text>
          <text x="270" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">El producto QKᵀ da las</text>
          <text x="270" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">afinidades relativas entre tokens</text>
        </g>
      </svg>
    `,
    'eq-transformer-mha': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="10" width="20" height="15" rx="1" fill="none" stroke="var(--att-line)" stroke-width="0.6"/>
          <rect x="15" y="5" width="20" height="15" rx="1" fill="none" stroke="var(--att)" stroke-width="0.8"/>
          <rect x="20" y="0" width="20" height="15" rx="1" fill="none" stroke="var(--att-l)" stroke-width="1"/>
          <text x="50" y="13" fill="var(--att-l)" font-size="8.5" font-family="Inter">h heads</text>
          <path d="M 70 18 L 105 18" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="115" y="5" width="60" height="26" rx="3" fill="var(--att)" opacity="0.15" stroke="var(--att)" stroke-width="1.2"/>
          <text x="145" y="21" text-anchor="middle" fill="var(--tx-1)" font-size="9" font-family="JetBrains Mono" font-weight="700">Concat · Wᴼ</text>
          <text x="190" y="16" fill="var(--att)" font-size="9" font-family="Inter" font-weight="700">Atención Multicabezal</text>
          <text x="190" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Busca relaciones en paralelo</text>
          <text x="190" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">en múltiples subespacios</text>
        </g>
      </svg>
    `,
    'eq-transformer-ffn': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--att-l)" font-size="9.5" font-family="JetBrains Mono">x</text>
          <path d="M 25 20 L 50 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="60" y="5" width="45" height="26" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="82.5" y="21" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter">Linear 1</text>
          <path d="M 110 20 L 135 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="145" y="5" width="40" height="26" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="165" y="21" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter">ReLU/G</text>
          <path d="M 190 20 L 215 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="225" y="5" width="45" height="26" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="247.5" y="21" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter">Linear 2</text>
          <path d="M 275 20 L 300 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <text x="315" y="24" fill="var(--att-l)" font-size="9.5" font-family="JetBrains Mono">out</text>
        </g>
      </svg>
    `,
    'eq-transformer-block': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <text x="10" y="24" fill="var(--att-l)" font-size="9.5" font-family="JetBrains Mono">x</text>
          <path d="M 25 20 L 55 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="65" y="5" width="40" height="26" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="85" y="21" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter">LN</text>
          <path d="M 110 20 L 140 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <rect x="150" y="5" width="45" height="26" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
          <text x="172.5" y="21" text-anchor="middle" fill="var(--att)" font-size="8.5" font-family="Inter">MHA</text>
          <path d="M 200 20 L 235 20" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
          <path d="M 20 20 C 20,-5 220,-5 220,12" fill="none" stroke="var(--att-l)" stroke-width="0.8" stroke-dasharray="2,2" marker-end="url(#aa)"/>
          <circle cx="220" cy="20" r="4.5" fill="var(--att)" />
          <text x="220" y="23" text-anchor="middle" fill="#000" font-size="7" font-weight="700">+</text>
          <text x="235" y="24" fill="var(--tx-3)" font-size="9" font-family="Inter">Pre-LN Block</text>
        </g>
      </svg>
    `,
    'eq-transformer-pe-sinusoidal': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <path d="M 10 20 Q 40 -5 70 20 T 130 20 T 190 20" fill="none" stroke="var(--att)" stroke-width="1.2"/>
          <path d="M 10 20 Q 30 5 50 20 T 90 20 T 130 20 T 170 20 T 190 20" fill="none" stroke="var(--att-l)" stroke-width="0.8" opacity="0.7"/>
          <text x="100" y="42" text-anchor="middle" fill="var(--att)" font-size="8" font-family="Inter">Ondas sin/cos con frecuencias espaciadas</text>
          <text x="195" y="16" fill="var(--att)" font-size="9" font-family="Inter" font-weight="700">Codificación Sinusoidal</text>
          <text x="195" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Añade posición absoluta de</text>
          <text x="195" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">manera determinista</text>
        </g>
      </svg>
    `,
    'eq-transformer-pe-rope': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <circle cx="40" cy="22" r="18" stroke="var(--tx-4)" stroke-width="0.5" stroke-dasharray="2,2"/>
          <line x1="40" y1="2" x2="40" y2="42" stroke="var(--tx-4)" stroke-width="0.5"/>
          <line x1="20" y1="22" x2="60" y2="22" stroke="var(--tx-4)" stroke-width="0.5"/>
          <path d="M 40 22 L 54 10" stroke="var(--att-l)" stroke-width="1.5" marker-end="url(#aa)"/>
          <text x="56" y="8" fill="var(--att-l)" font-size="7" font-family="JetBrains Mono">R_m q</text>
          <text x="90" y="16" fill="var(--att)" font-size="9" font-family="Inter" font-weight="700">Rotary Positional Embedding (RoPE)</text>
          <text x="90" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Codifica posición de forma relativa</text>
          <text x="90" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">aplicando rotación 2D compleja</text>
        </g>
      </svg>
    `,
    'eq-transformer-complexity': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <path d="M 10 35 Q 80 30 140 2" fill="none" stroke="var(--att)" stroke-width="1.8"/>
          <text x="110" y="12" fill="var(--att)" font-size="8" font-family="JetBrains Mono">O(n² · d)</text>
          <line x1="10" y1="35" x2="140" y2="35" stroke="var(--tx-4)" stroke-width="0.5" />
          <text x="170" y="16" fill="var(--att)" font-size="9.5" font-family="Inter" font-weight="700">Complejidad Cuadrática</text>
          <text x="170" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">El costo crece cuadráticamente con</text>
          <text x="170" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">la longitud de secuencia n (O(n²))</text>
        </g>
      </svg>
    `,
    'eq-transformer-causal-mask': `
      <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 10)">
          <rect x="10" y="0" width="36" height="36" fill="rgba(112,48,160,0.05)" stroke="var(--att)" stroke-width="0.8"/>
          <line x1="22" y1="0" x2="22" y2="36" stroke="var(--att)" stroke-width="0.5"/>
          <line x1="34" y1="0" x2="34" y2="36" stroke="var(--att)" stroke-width="0.5"/>
          <line x1="10" y1="12" x2="46" y2="12" stroke="var(--att)" stroke-width="0.5"/>
          <line x1="10" y1="24" x2="46" y2="24" stroke="var(--att)" stroke-width="0.5"/>
          <rect x="22" y="0" width="12" height="12" fill="#FF6080" opacity="0.3"/>
          <rect x="34" y="0" width="12" height="24" fill="#FF6080" opacity="0.3"/>
          <text x="40" y="8" fill="#FF6080" font-size="7" font-family="JetBrains Mono">-∞</text>
          <text x="70" y="16" fill="var(--att)" font-size="9.5" font-family="Inter" font-weight="700">Enmascaramiento Causal</text>
          <text x="70" y="28" fill="var(--tx-3)" font-size="8.5" font-family="Inter">Evita atender a tokens futuros</text>
          <text x="70" y="39" fill="var(--tx-3)" font-size="8.5" font-family="Inter">en generación autorregresiva</text>
        </g>
      </svg>
    `
  };

  const MINI_CHARTS = {
    // DENSES
    'sub-chart-mlp-clasico': `
      <svg viewBox="0 0 200 80">
        <circle cx="30" cy="20" r="4" fill="var(--dense)"/>
        <circle cx="30" cy="40" r="4" fill="var(--dense)"/>
        <circle cx="30" cy="60" r="4" fill="var(--dense)"/>
        
        <circle cx="100" cy="15" r="4" fill="var(--dense)"/>
        <circle cx="100" cy="30" r="4" fill="var(--dense)"/>
        <circle cx="100" cy="45" r="4" fill="var(--dense)"/>
        <circle cx="100" cy="60" r="4" fill="var(--dense)"/>
        
        <circle cx="170" cy="30" r="4" fill="var(--dense)"/>
        <circle cx="170" cy="50" r="4" fill="var(--dense)"/>
        
        <!-- lines -->
        <g stroke="var(--dense)" stroke-width="0.3" opacity="0.3">
          <line x1="30" y1="20" x2="100" y2="15"/><line x1="30" y1="20" x2="100" y2="30"/><line x1="30" y1="20" x2="100" y2="45"/><line x1="30" y1="20" x2="100" y2="60"/>
          <line x1="30" y1="40" x2="100" y2="15"/><line x1="30" y1="40" x2="100" y2="30"/><line x1="30" y1="40" x2="100" y2="45"/><line x1="30" y1="40" x2="100" y2="60"/>
          <line x1="30" y1="60" x2="100" y2="15"/><line x1="30" y1="60" x2="100" y2="30"/><line x1="30" y1="60" x2="100" y2="45"/><line x1="30" y1="60" x2="100" y2="60"/>
          
          <line x1="100" y1="15" x2="170" y2="30"/><line x1="100" y1="15" x2="170" y2="50"/>
          <line x1="100" y1="30" x2="170" y2="30"/><line x1="100" y1="30" x2="170" y2="50"/>
          <line x1="100" y1="45" x2="170" y2="30"/><line x1="100" y1="45" x2="170" y2="50"/>
          <line x1="100" y1="60" x2="170" y2="30"/><line x1="100" y1="60" x2="170" y2="50"/>
        </g>
      </svg>
    `,
    'sub-chart-deep-ff': `
      <svg viewBox="0 0 200 80">
        <rect x="20" y="20" width="10" height="40" rx="2" fill="var(--dense-d)" />
        <rect x="60" y="20" width="10" height="40" rx="2" fill="var(--dense)" />
        <rect x="100" y="20" width="10" height="40" rx="2" fill="var(--dense)" />
        <rect x="140" y="20" width="10" height="40" rx="2" fill="var(--dense)" />
        <rect x="180" y="20" width="10" height="40" rx="2" fill="var(--dense-d)" />
        
        <path d="M 35 40 L 55 40" stroke="var(--dense)" stroke-width="0.8" marker-end="url(#ad)" />
        <path d="M 75 40 L 95 40" stroke="var(--dense)" stroke-width="0.8" marker-end="url(#ad)" />
        <path d="M 115 40 L 135 40" stroke="var(--dense)" stroke-width="0.8" marker-end="url(#ad)" />
        <path d="M 155 40 L 175 40" stroke="var(--dense)" stroke-width="0.8" marker-end="url(#ad)" />
      </svg>
    `,
    'sub-chart-residual-dense': `
      <svg viewBox="0 0 200 80">
        <rect x="50" y="25" width="35" height="30" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        <rect x="110" y="25" width="35" height="30" rx="3" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        <text x="67" y="43" fill="var(--dense)" font-size="8" font-family="Inter" text-anchor="middle">F(x)</text>
        <text x="127" y="43" fill="var(--dense)" font-size="8" font-family="Inter" text-anchor="middle">Layer</text>
        
        <path d="M 15 40 L 45 40" stroke="var(--dense)" stroke-width="0.8" />
        <path d="M 85 40 L 105 40" stroke="var(--dense)" stroke-width="0.8" />
        <path d="M 145 40 L 185 40" stroke="var(--dense)" stroke-width="0.8" />
        
        <path d="M 25 40 C 25,10 165,10 165,37" fill="none" stroke="var(--dense-l)" stroke-dasharray="3,3" stroke-width="1.2" marker-end="url(#ad)" />
        <circle cx="165" cy="40" r="5" fill="none" stroke="var(--dense)" stroke-width="1"/>
        <text x="165" y="43" fill="var(--dense)" font-size="9" text-anchor="middle">+</text>
      </svg>
    `,
    'sub-chart-autoencoder': `
      <svg viewBox="0 0 200 80">
        <polygon points="20,15 65,30 65,50 20,65" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        <polygon points="180,15 135,30 135,50 180,65" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        
        <rect x="85" y="30" width="30" height="20" rx="2" fill="var(--dense-d)" stroke="var(--dense)" stroke-width="1" />
        <text x="100" y="43" fill="var(--bg-base)" font-size="8" font-family="Inter" text-anchor="middle">Latent</text>
        
        <path d="M 67 40 L 82 40" stroke="var(--dense)" stroke-width="0.8" />
        <path d="M 118 40 L 133 40" stroke="var(--dense)" stroke-width="0.8" />
      </svg>
    `,
    'sub-chart-vae': `
      <svg viewBox="0 0 200 80">
        <polygon points="20,15 65,30 65,50 20,65" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        <polygon points="180,15 135,30 135,50 180,65" fill="var(--dense-bg)" stroke="var(--dense)" stroke-width="0.8"/>
        
        <rect x="80" y="20" width="20" height="12" rx="1.5" fill="none" stroke="var(--dense)" stroke-width="0.7"/>
        <text x="90" y="29" fill="var(--dense)" font-size="7" font-family="JetBrains Mono" text-anchor="middle">μ</text>
        
        <rect x="80" y="48" width="20" height="12" rx="1.5" fill="none" stroke="var(--dense)" stroke-width="0.7"/>
        <text x="90" y="57" fill="var(--dense)" font-size="7" font-family="JetBrains Mono" text-anchor="middle">σ</text>

        <circle cx="118" cy="40" r="6" fill="var(--dense)" />
        <text x="118" y="43.5" fill="#000" font-size="8.5" font-family="JetBrains Mono" text-anchor="middle">z</text>

        <path d="M 65 40 L 78 30" stroke="var(--dense)" stroke-width="0.6"/>
        <path d="M 65 40 L 78 50" stroke="var(--dense)" stroke-width="0.6"/>
        <path d="M 100 26 L 114 36" stroke="var(--dense)" stroke-width="0.6"/>
        <path d="M 100 54 L 114 44" stroke="var(--dense)" stroke-width="0.6"/>
        <path d="M 124 40 L 135 40" stroke="var(--dense)" stroke-width="0.6"/>
      </svg>
    `,
    'sub-chart-rbfn': `
      <svg viewBox="0 0 200 80">
        <circle cx="100" cy="40" r="8" fill="var(--dense)" opacity="0.8"/>
        <circle cx="100" cy="40" r="20" fill="none" stroke="var(--dense)" stroke-width="0.8" opacity="0.6" stroke-dasharray="2,2"/>
        <circle cx="100" cy="40" r="32" fill="none" stroke="var(--dense)" stroke-width="0.6" opacity="0.3" stroke-dasharray="4,4"/>
        <circle cx="100" cy="40" r="2" fill="var(--bg-base)" />
        
        <line x1="100" y1="40" x2="114" y2="26" stroke="var(--tx-2)" stroke-width="1" />
        <text x="111" y="21" fill="var(--dense)" font-size="7.5" font-family="JetBrains Mono">||x-c||</text>
      </svg>
    `,

    // CNNs
    'sub-chart-resnet': `
      <svg viewBox="0 0 200 80">
        <rect x="50" y="25" width="35" height="30" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
        <rect x="110" y="25" width="35" height="30" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8"/>
        <text x="67" y="43" fill="var(--cnn)" font-size="8" font-family="Inter" text-anchor="middle">Conv</text>
        <text x="127" y="43" fill="var(--cnn)" font-size="8" font-family="Inter" text-anchor="middle">Conv</text>
        
        <path d="M 15 40 L 45 40" stroke="var(--cnn)" stroke-width="0.8" />
        <path d="M 85 40 L 105 40" stroke="var(--cnn)" stroke-width="0.8" />
        <path d="M 145 40 L 185 40" stroke="var(--cnn)" stroke-width="0.8" />
        
        <path d="M 25 40 C 25,10 165,10 165,37" fill="none" stroke="var(--cnn-l)" stroke-dasharray="3,3" stroke-width="1.2" marker-end="url(#ac)" />
        <circle cx="165" cy="40" r="5" fill="none" stroke="var(--cnn)" stroke-width="1"/>
        <text x="165" y="43.5" fill="var(--cnn)" font-size="9" text-anchor="middle">+</text>
      </svg>
    `,
    'sub-chart-densenet': `
      <svg viewBox="0 0 200 80">
        <rect x="40" y="25" width="22" height="30" rx="2" fill="none" stroke="var(--cnn)" stroke-width="1" />
        <rect x="90" y="25" width="22" height="30" rx="2" fill="none" stroke="var(--cnn)" stroke-width="1" />
        <rect x="140" y="25" width="22" height="30" rx="2" fill="none" stroke="var(--cnn)" stroke-width="1" />
        
        <path d="M 51 25 C 51,10 101,10 101,23" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
        <path d="M 51 25 C 51,2 151,2 151,23" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
        <path d="M 101 25 C 101,10 151,10 151,23" fill="none" stroke="var(--cnn-l)" stroke-width="0.8" marker-end="url(#ac)"/>
        
        <path d="M 15 40 L 38 40" stroke="var(--cnn)" stroke-width="0.8" />
        <path d="M 62 40 L 88 40" stroke="var(--cnn)" stroke-width="0.8" />
        <path d="M 112 40 L 138 40" stroke="var(--cnn)" stroke-width="0.8" />
        <path d="M 162 40 L 185 40" stroke="var(--cnn)" stroke-width="0.8" />
      </svg>
    `,
    'sub-chart-unet': `
      <svg viewBox="0 0 200 80">
        <path d="M 30 20 L 30 60 L 170 60 L 170 20" stroke="var(--cnn)" stroke-width="1.5" fill="none" />
        
        <path d="M 30 30 L 170 30" stroke="var(--cnn-l)" stroke-dasharray="3,3" stroke-width="1" marker-end="url(#ac)"/>
        <path d="M 30 45 L 170 45" stroke="var(--cnn-l)" stroke-dasharray="3,3" stroke-width="1" marker-end="url(#ac)"/>
        
        <circle cx="30" cy="20" r="4" fill="var(--cnn)"/>
        <circle cx="30" cy="40" r="4" fill="var(--cnn)"/>
        <circle cx="30" cy="60" r="4" fill="var(--cnn)"/>
        <circle cx="170" cy="20" r="4" fill="var(--cnn)"/>
        <circle cx="170" cy="40" r="4" fill="var(--cnn)"/>
        <circle cx="170" cy="60" r="4" fill="var(--cnn)"/>
      </svg>
    `,
    'sub-chart-yolo': `
      <svg viewBox="0 0 200 80">
        <g stroke="var(--tx-4)" stroke-width="0.5" opacity="0.5">
          <rect x="70" y="10" width="60" height="60" fill="var(--cnn-bg)"/>
          <line x1="85" y1="10" x2="85" y2="70" />
          <line x1="100" y1="10" x2="100" y2="70" />
          <line x1="115" y1="10" x2="115" y2="70" />
          <line x1="70" y1="25" x2="130" y2="25" />
          <line x1="70" y1="40" x2="130" y2="40" />
          <line x1="70" y1="55" x2="130" y2="55" />
        </g>
        <rect x="78" y="18" width="38" height="44" stroke="var(--cnn)" stroke-width="1.5" fill="none" />
        <rect x="78" y="18" width="12" height="6" fill="var(--cnn)" />
        <text x="84" y="23" fill="#000" font-size="5" font-family="Inter" text-anchor="middle">Car</text>
      </svg>
    `,
    'sub-chart-vgg16': `
      <svg viewBox="0 0 200 80">
        <g fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="0.8">
          <rect x="20" y="20" width="15" height="40" />
          <rect x="40" y="20" width="15" height="40" />
          <rect x="60" y="20" width="15" height="40" />
          <rect x="80" y="20" width="15" height="40" />
          <rect x="100" y="25" width="15" height="30" />
          <rect x="120" y="25" width="15" height="30" />
          <rect x="140" y="30" width="15" height="20" />
          <rect x="160" y="30" width="15" height="20" />
        </g>
        <path d="M 35 40 L 40 40 M 55 40 L 60 40 M 75 40 L 80 40" stroke="var(--cnn)" stroke-width="0.8" />
      </svg>
    `,
    'sub-chart-mobilenet': `
      <svg viewBox="0 0 200 80">
        <rect x="30" y="20" width="55" height="40" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="1"/>
        <text x="57.5" y="40" text-anchor="middle" fill="var(--cnn-l)" font-size="8.5" font-family="Inter" font-weight="700">Depthwise</text>
        <text x="57.5" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="6.5" font-family="JetBrains Mono">3×3 conv</text>
        <path d="M 90 40 L 110 40" stroke="var(--cnn)" stroke-width="1.2" marker-end="url(#ac)"/>
        <rect x="115" y="20" width="55" height="40" rx="3" fill="var(--cnn-bg)" stroke="var(--cnn)" stroke-width="1"/>
        <text x="142.5" y="40" text-anchor="middle" fill="var(--cnn-l)" font-size="8.5" font-family="Inter" font-weight="700">Pointwise</text>
        <text x="142.5" y="52" text-anchor="middle" fill="var(--tx-4)" font-size="6.5" font-family="JetBrains Mono">1×1 conv</text>
      </svg>
    `,

    // RNNs
    'sub-chart-rnn-vanilla': `
      <svg viewBox="0 0 200 80">
        <circle cx="100" cy="40" r="14" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.5" />
        <text x="100" y="43" text-anchor="middle" fill="var(--rnn)" font-size="8.5" font-family="JetBrains Mono" font-weight="700">RNN</text>
        <path d="M 100 75 L 100 56" stroke="var(--rnn)" stroke-width="1" marker-end="url(#ar)"/>
        <path d="M 100 24 L 100 5" stroke="var(--rnn)" stroke-width="1" />
        <path d="M 114 36 A 12 12 0 1 1 114 44" fill="none" stroke="var(--rnn-l)" stroke-width="1" marker-end="url(#ar)" />
      </svg>
    `,
    'sub-chart-rnn-lstm': `
      <svg viewBox="0 0 200 80">
        <rect x="40" y="15" width="120" height="50" rx="5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
        <line x1="20" y1="25" x2="180" y2="25" stroke="var(--rnn-l)" stroke-width="1" />
        <line x1="20" y1="55" x2="180" y2="55" stroke="var(--rnn)" stroke-width="1" />
        <rect x="55" y="32" width="18" height="12" rx="1" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.5"/>
        <text x="64" y="41" text-anchor="middle" fill="var(--rnn)" font-size="6" font-family="Inter">f</text>
        <rect x="90" y="32" width="18" height="12" rx="1" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.5"/>
        <text x="99" y="41" text-anchor="middle" fill="var(--rnn)" font-size="6" font-family="Inter">i</text>
        <rect x="125" y="32" width="18" height="12" rx="1" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.5"/>
        <text x="134" y="41" text-anchor="middle" fill="var(--rnn)" font-size="6" font-family="Inter">o</text>
      </svg>
    `,
    'sub-chart-rnn-gru': `
      <svg viewBox="0 0 200 80">
        <rect x="40" y="15" width="120" height="50" rx="5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1.2"/>
        <line x1="20" y1="40" x2="180" y2="40" stroke="var(--rnn)" stroke-width="1.2" />
        <rect x="60" y="25" width="22" height="14" rx="1" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.6"/>
        <text x="71" y="35" text-anchor="middle" fill="var(--rnn)" font-size="6.5" font-family="Inter">reset</text>
        <rect x="110" y="25" width="28" height="14" rx="1" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.6"/>
        <text x="124" y="35" text-anchor="middle" fill="var(--rnn)" font-size="6.5" font-family="Inter">update</text>
      </svg>
    `,
    'sub-chart-rnn-birnn': `
      <svg viewBox="0 0 200 80">
        <path d="M 20 25 L 180 25" stroke="var(--rnn-l)" stroke-width="1" />
        <circle cx="50" cy="25" r="5" fill="var(--rnn-bg)" stroke="var(--rnn-l)" stroke-width="1"/>
        <circle cx="100" cy="25" r="5" fill="var(--rnn-bg)" stroke="var(--rnn-l)" stroke-width="1"/>
        <circle cx="150" cy="25" r="5" fill="var(--rnn-bg)" stroke="var(--rnn-l)" stroke-width="1"/>
        <path d="M 180 55 L 20 55" stroke="var(--rnn)" stroke-width="1" />
        <circle cx="50" cy="55" r="5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1"/>
        <circle cx="100" cy="55" r="5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1"/>
        <circle cx="150" cy="55" r="5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="1"/>
        <line x1="50" y1="30" x2="50" y2="50" stroke="var(--tx-4)" stroke-width="0.6" stroke-dasharray="2,2"/>
        <line x1="100" y1="30" x2="100" y2="50" stroke="var(--tx-4)" stroke-width="0.6" stroke-dasharray="2,2"/>
        <line x1="150" y1="30" x2="150" y2="50" stroke="var(--tx-4)" stroke-width="0.6" stroke-dasharray="2,2"/>
      </svg>
    `,
    'sub-chart-rnn-stacked': `
      <svg viewBox="0 0 200 80">
        <circle cx="50" cy="20" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <circle cx="100" cy="20" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <circle cx="150" cy="20" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <line x1="54.5" y1="20" x2="95.5" y2="20" stroke="var(--rnn)" stroke-width="0.6" />
        <line x1="104.5" y1="20" x2="145.5" y2="20" stroke="var(--rnn)" stroke-width="0.6" />
        <circle cx="50" cy="45" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <circle cx="100" cy="45" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <circle cx="150" cy="45" r="4.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.7"/>
        <line x1="54.5" y1="45" x2="95.5" y2="45" stroke="var(--rnn)" stroke-width="0.6" />
        <line x1="104.5" y1="45" x2="145.5" y2="45" stroke="var(--rnn)" stroke-width="0.6" />
        <line x1="50" y1="39.5" x2="50" y2="24.5" stroke="var(--rnn-l)" stroke-width="0.6" />
        <line x1="100" y1="39.5" x2="100" y2="24.5" stroke="var(--rnn-l)" stroke-width="0.6" />
        <line x1="150" y1="39.5" x2="150" y2="24.5" stroke="var(--rnn-l)" stroke-width="0.6" />
      </svg>
    `,
    'sub-chart-rnn-seq2seq': `
      <svg viewBox="0 0 200 80">
        <rect x="15" y="30" width="45" height="20" rx="2.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.8"/>
        <text x="37.5" y="42" text-anchor="middle" fill="var(--rnn-l)" font-size="7" font-family="Inter">Encoder</text>
        <path d="M 60 40 L 95 40" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
        <rect x="95" y="27" width="22" height="26" rx="2" fill="none" stroke="var(--rnn)" stroke-width="1" />
        <text x="106" y="42" text-anchor="middle" fill="var(--rnn)" font-size="8.5" font-family="JetBrains Mono">c</text>
        <path d="M 117 40 L 140 40" stroke="var(--rnn)" stroke-width="1.2" marker-end="url(#ar)"/>
        <rect x="140" y="30" width="45" height="20" rx="2.5" fill="var(--rnn-bg)" stroke="var(--rnn)" stroke-width="0.8"/>
        <text x="162.5" y="42" text-anchor="middle" fill="var(--rnn-l)" font-size="7" font-family="Inter">Decoder</text>
      </svg>
    `,

    // TRANSFORMERS
    'sub-chart-att-bert': `
      <svg viewBox="0 0 200 80">
        <circle cx="30" cy="40" r="5" fill="var(--att)"/>
        <circle cx="70" cy="20" r="5" fill="var(--att)"/>
        <circle cx="70" cy="60" r="5" fill="var(--att)"/>
        <circle cx="130" cy="20" r="5" fill="var(--att)"/>
        <circle cx="130" cy="60" r="5" fill="var(--att)"/>
        <circle cx="170" cy="40" r="5" fill="var(--att)"/>
        <g stroke="var(--att)" stroke-width="0.25" opacity="0.35">
          <line x1="30" y1="40" x2="70" y2="20"/><line x1="30" y1="40" x2="70" y2="60"/><line x1="30" y1="40" x2="130" y2="20"/><line x1="30" y1="40" x2="130" y2="60"/><line x1="30" y1="40" x2="170" y2="40"/>
          <line x1="70" y1="20" x2="70" y2="60"/><line x1="70" y1="20" x2="130" y2="20"/><line x1="70" y1="20" x2="130" y2="60"/><line x1="70" y1="20" x2="170" y2="40"/>
          <line x1="70" y1="60" x2="130" y2="20"/><line x1="70" y1="60" x2="130" y2="60"/><line x1="70" y1="60" x2="170" y2="40"/>
          <line x1="130" y1="20" x2="130" y2="60"/><line x1="130" y1="20" x2="170" y2="40"/>
          <line x1="130" y1="60" x2="170" y2="40"/>
        </g>
      </svg>
    `,
    'sub-chart-att-gpt': `
      <svg viewBox="0 0 200 80">
        <circle cx="30" cy="40" r="5" fill="var(--att)"/>
        <circle cx="65" cy="40" r="5" fill="var(--att)"/>
        <circle cx="100" cy="40" r="5" fill="var(--att)"/>
        <circle cx="135" cy="40" r="5" fill="var(--att)"/>
        <circle cx="170" cy="40" r="5" fill="var(--att)"/>
        <path d="M 65 40 Q 47.5,25 30 40" fill="none" stroke="var(--att)" stroke-width="0.8" marker-end="url(#aa)"/>
        <path d="M 100 40 Q 82.5,25 65 40" fill="none" stroke="var(--att)" stroke-width="0.8" marker-end="url(#aa)"/>
        <path d="M 100 40 Q 65,15 30 40" fill="none" stroke="var(--att)" stroke-width="0.8" marker-end="url(#aa)"/>
        <path d="M 135 40 Q 117.5,25 100 40" fill="none" stroke="var(--att)" stroke-width="0.8" marker-end="url(#aa)"/>
        <path d="M 170 40 Q 152.5,25 135 40" fill="none" stroke="var(--att)" stroke-width="0.8" marker-end="url(#aa)"/>
      </svg>
    `,
    'sub-chart-att-t5': `
      <svg viewBox="0 0 200 80">
        <line x1="20" y1="25" x2="90" y2="25" stroke="var(--att-d)" stroke-width="1.5" />
        <circle cx="35" cy="25" r="4.5" fill="var(--att-bg)" stroke="var(--att-l)" stroke-width="0.8"/>
        <circle cx="55" cy="25" r="4.5" fill="var(--att-bg)" stroke="var(--att-l)" stroke-width="0.8"/>
        <circle cx="75" cy="25" r="4.5" fill="var(--att-bg)" stroke="var(--att-l)" stroke-width="0.8"/>
        <line x1="110" y1="55" x2="180" y2="55" stroke="var(--att-d)" stroke-width="1.5" />
        <circle cx="125" cy="55" r="4.5" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
        <circle cx="145" cy="55" r="4.5" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
        <circle cx="165" cy="55" r="4.5" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
        <g stroke="var(--att)" stroke-width="0.5" opacity="0.4">
          <line x1="35" y1="25" x2="125" y2="55"/>
          <line x1="55" y1="25" x2="125" y2="55"/>
          <line x1="75" y1="25" x2="125" y2="55"/>
          <line x1="75" y1="25" x2="145" y2="55"/>
          <line x1="55" y1="25" x2="145" y2="55"/>
          <line x1="75" y1="25" x2="145" y2="55"/>
          <line x1="75" y1="25" x2="165" y2="55"/>
        </g>
      </svg>
    `,
    'sub-chart-att-vit': `
      <svg viewBox="0 0 200 80">
        <rect x="25" y="20" width="30" height="30" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
        <line x1="40" y1="20" x2="40" y2="50" stroke="var(--att-line)" stroke-width="0.5"/>
        <line x1="25" y1="35" x2="55" y2="35" stroke="var(--att-line)" stroke-width="0.5"/>
        <text x="40" y="60" text-anchor="middle" fill="var(--tx-3)" font-size="7" font-family="Inter">Image Patches</text>
        <path d="M 60 35 L 85 35" stroke="var(--att)" stroke-width="1.2" marker-end="url(#aa)"/>
        <circle cx="100" cy="35" r="4" fill="var(--att-l)"/>
        <circle cx="115" cy="35" r="4" fill="var(--att-l)"/>
        <circle cx="130" cy="35" r="4" fill="var(--att-l)"/>
        <circle cx="145" cy="35" r="4" fill="var(--att-l)"/>
        <rect x="160" y="20" width="22" height="30" rx="2" fill="none" stroke="var(--att)" stroke-width="1"/>
        <text x="171" y="38" text-anchor="middle" fill="var(--att)" font-size="8" font-family="Inter">T_B</text>
      </svg>
    `,
    'sub-chart-att-llama': `
      <svg viewBox="0 0 200 80">
        <circle cx="100" cy="40" r="24" stroke="var(--tx-4)" stroke-width="0.5" stroke-dasharray="2,2"/>
        <line x1="100" y1="10" x2="100" y2="70" stroke="var(--tx-4)" stroke-width="0.4" />
        <line x1="70" y1="40" x2="130" y2="40" stroke="var(--tx-4)" stroke-width="0.4" />
        <path d="M 100 40 L 118 22" stroke="var(--att-l)" stroke-width="1.5" marker-end="url(#aa)"/>
        <path d="M 100 40 L 123 35" stroke="var(--att)" stroke-width="1.2" marker-end="url(#aa)"/>
        <text x="127" y="19" fill="var(--att-l)" font-size="6.5" font-family="JetBrains Mono">RoPE</text>
      </svg>
    `,
    'sub-chart-att-dit': `
      <svg viewBox="0 0 200 80">
        <rect x="15" y="20" width="30" height="30" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.5"/>
        <circle cx="23" cy="27" r="1.5" fill="var(--att)" opacity="0.4"/>
        <circle cx="34" cy="36" r="1" fill="var(--att)" opacity="0.6"/>
        <circle cx="41" cy="25" r="1.2" fill="var(--att)" opacity="0.5"/>
        <path d="M 52 35 L 75 35" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
        <rect x="80" y="20" width="45" height="30" rx="3" fill="var(--att-bg)" stroke="var(--att)" stroke-width="1"/>
        <text x="102.5" y="38" text-anchor="middle" fill="var(--att-l)" font-size="8.5" font-family="Inter" font-weight="700">DiT</text>
        <path d="M 130 35 L 152 35" stroke="var(--att)" stroke-width="1" marker-end="url(#aa)"/>
        <rect x="157" y="20" width="30" height="30" fill="var(--att-bg)" stroke="var(--att)" stroke-width="0.8"/>
        <circle cx="172" cy="35" r="5" fill="var(--att-l)" />
      </svg>
    `
  };

  // ══════════════════════════════════════════════════════════════
  // INYECCIÓN DE DIAGRAMAS
  // ══════════════════════════════════════════════════════════════

  // Inyectar gráficos de ecuaciones
  Object.keys(DIAGRAMS).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = DIAGRAMS[id];
    }
  });

  // Inyectar mini-gráficos de subdivisiones
  Object.keys(MINI_CHARTS).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = MINI_CHARTS[id];
    }
  });

  // Agregar marcadores SVG en tiempo de ejecución para evitar redundancia
  const addMarkers = () => {
    const svgs = document.querySelectorAll('.diagram-placeholder svg, .sub-chart-placeholder svg, .eq-chart svg');
    svgs.forEach(svg => {
      let defs = svg.querySelector('defs');
      if (!defs) {
        defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        svg.insertBefore(defs, svg.firstChild);
      }
      
      // Marker ad (dense orange arrow)
      if (!svg.querySelector('#ad')) {
        defs.innerHTML += `
          <marker id="ad" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0,0 6,3 0,6" fill="var(--dense)"/>
          </marker>
        `;
      }
      // Marker ac (cnn cyan arrow)
      if (!svg.querySelector('#ac')) {
        defs.innerHTML += `
          <marker id="ac" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0,0 6,3 0,6" fill="var(--cnn)"/>
          </marker>
        `;
      }
      // Marker ar (rnn green arrow)
      if (!svg.querySelector('#ar')) {
        defs.innerHTML += `
          <marker id="ar" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0,0 6,3 0,6" fill="var(--rnn)"/>
          </marker>
        `;
      }
      // Marker aa (att violet arrow)
      if (!svg.querySelector('#aa')) {
        defs.innerHTML += `
          <marker id="aa" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0,0 6,3 0,6" fill="var(--att)"/>
          </marker>
        `;
      }
    });
  };

  addMarkers();
});
