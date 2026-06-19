# Parcial 2: Teoría de Aprendizaje de Máquina (2026-I)

**Estudiante:** Santiago Alexander Zambrano Chicunque  
**Profesor:** Diego Armando Pérez Rosero, PhD.C  
**Departamento:** Ingeniería Eléctrica, Electrónica, y Computación  
**Institución:** Universidad Nacional de Colombia - sede Manizales  

Este repositorio contiene la solución y presentación del Parcial 2 para la asignatura Teoría de Aprendizaje de Máquina. El parcial está estructurado en tres puntos principales, accesibles a través de un sitio web estático cuyo archivo principal es `index.html`.

## Estructura del Proyecto

El proyecto está dividido en las siguientes tres secciones o puntos:

### [Punto 01: Arquitecturas Deep Learning](punto_1/index.html)
Análisis comparativo matemático de las siguientes arquitecturas de Deep Learning:
- Redes Densas (Multilayer Perceptron)
- Redes Neuronales Convolucionales (CNN)
- Redes Neuronales Recurrentes (RNN)
- Transformers

*Se incluyen diagramas interactivos, descripciones y fórmulas matemáticas.*

### [Punto 02: Comparativa RT-DETR](punto_2/presentacion/index.html)
Presentación y análisis de resultados comparando las versiones de modelos de detección de objetos:
- RT-DETR V1
- RT-DETR V2

*Contiene notebooks de Jupyter con la ejecución e implementación para la competencia (`amia-public-challenge-2026-rt-detr.ipynb` y `amia-public-challenge-2026-rt-detr-v2.ipynb`) y una presentación web.*

### [Punto 03: Red Neuronal de Regresión](punto_3/index.html)
Análisis de una red neuronal para regresión.

**Fórmulas Generales:**
- **Propagación (Forward):** $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$ $\rightarrow$ $A^{[l]} = \max(0, Z^{[l]})$
  - $W^{[l]}$: Matriz de pesos de la capa $l$.
  - $A^{[l-1]}$: Activaciones de la capa anterior (entrada).
  - $b^{[l]}$: Vector de sesgos de la capa $l$.
  - $Z^{[l]}$: Combinación lineal antes de la activación.
  - $A^{[l]}$: Salida tras la función de activación (ReLU).
- **Función de Pérdida (MSE):** $J = \frac{1}{2N}\sum_{j=1}^N \left(A^{[L]}_j - Y_j\right)^2$
  - $J$: Coste o pérdida total.
  - $N$: Número total de muestras.
  - $A^{[L]}$: Predicción final de la red.
  - $Y$: Valor real u objetivo.
- **Gradientes (Backward):** $\text{d}W^{[l]} = \text{d}Z^{[l]} (A^{[l-1]})^T$, $\text{d}b^{[l]} = \sum \text{d}Z^{[l]}$
  - $\text{d}Z^{[l]}$: Error (gradiente local) propagado a la capa $l$.
  - $\text{d}W^{[l]}$, $\text{d}b^{[l]}$: Gradientes respecto a los pesos y sesgos.
- **Actualización (SGD):** $W^{[l]} \leftarrow W^{[l]} - \alpha\,\text{d}W^{[l]}$
  - $\alpha$: Tasa de aprendizaje (learning rate).

*Incluye implementaciones manuales (NumPy) y en PyTorch, detalladas en el sitio web y los notebooks asociados.*

## Cómo Visualizar el Proyecto

Para explorar el proyecto de manera fácil e interactiva:
1. Clona o descarga este repositorio en tu equipo local.
2. Abre el archivo principal `index.html` ubicado en la raíz del proyecto en cualquier navegador web moderno.
3. Desde el menú principal podrás navegar hacia cada uno de los puntos desarrollados en el parcial.

## Tecnologías Utilizadas
- Desarrollo Web: HTML5, CSS3, JavaScript Vanilla
- Data Science y Machine Learning: Python, Jupyter Notebooks, PyTorch, Matplotlib, NumPy
