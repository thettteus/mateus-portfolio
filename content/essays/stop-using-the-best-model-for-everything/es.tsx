import Code from '@/components/sections/Writing/code/Code';
import Ext from '../Ext';
import type { EssayMeta } from '../types';
import * as code from './code';
import References from './References';

export const meta: EssayMeta = {
  title: 'Deja de usar el mejor modelo para todo:',
  subtitle: 'cómo diseñar un stack de IA según costo, riesgo y complejidad',
  dek: 'El modelo más potente tiene mucho trabajo por hacer. Solo que no debería ser responsable de todo.',
  lede: '¿Por qué no usar el mejor modelo en cada tarea de IA? Debería rendir mejor, ¿no? Es cierto si miramos solo el modelo. Pero un flujo de IA no es solo el modelo.',
  description:
    'Un flujo de IA no es solo el modelo. También tiene validación, reintentos, presupuestos, permisos, herramientas y consecuencias reales cuando algo sale mal. Sobre cómo diseñar un stack de IA según costo, riesgo y complejidad.',
};

export default function Body() {
  return (
    <>
      <p>¿Por qué no usar el mejor modelo en cada tarea de IA? Debería rendir mejor, ¿no?</p>
      <p>
        Es cierto si miramos solo el modelo. Pero un flujo de IA no es solo el modelo. También tiene
        entradas, validación, reintentos, presupuestos, permisos, herramientas, personas que revisan
        el resultado y consecuencias reales cuando algo sale mal.
      </p>
      <p>
        Imagina que construyes un puente. Necesitas un buen diseño, una estimación de costos, un
        prototipo, la obra y las pruebas. Tener al mejor arquitecto disponible no significa que deba
        calcular cada número, comprar cada material e inspeccionar cada tornillo. Cada parte cumple
        un papel distinto.
      </p>
      <p>
        Llegué a la misma conclusión mientras construía{' '}
        <Ext href="https://github.com/thettteus/workflow-execution-engine">WEE</Ext>, un motor de
        ejecución de flujos para procesos de ingeniería.
      </p>
      <p>
        El flujo completo que validé tiene 21 pasos. Siete son workers de IA; los otros catorce son
        herramientas deterministas. Los workers revisan código, encuentran los archivos relevantes,
        proponen cambios e inspeccionan el resultado. WEE se encarga del acceso al repositorio, los
        archivos, las pruebas, los reintentos, las ramas, los artefactos, los presupuestos y el
        flujo del pull request.
      </p>
      <p>
        Podría llevar más de eso a los prompts y escribir menos código de orquestación al principio.
        Pero haría que la ejecución fuera más difícil de controlar y de explicar después.
      </p>
      <p>
        Una prueba que falla tiene un conjunto conocido de siguientes pasos. Un presupuesto agotado
        significa parar. Una salida inválida se rechaza. Los permisos los aplica la aplicación.
      </p>
      <p>No necesito un agente que razone sobre esas cosas.</p>
      <p>
        Esa distinción también cambió mi forma de pensar la elección de modelos. Clasificar un ticket
        y hacer un cambio en varios archivos pueden usar un LLM, pero tienen modos de falla,
        requisitos de validación y costos de error distintos. Mandar ambos al modelo más potente
        disponible suele ser una opción por defecto, no una decisión de diseño.
      </p>

      <h2>El precio por token no es el costo real</h2>

      <p>La inferencia se ha vuelto mucho más barata.</p>
      <p>
        El{' '}
        <Ext href="https://hai.stanford.edu/ai-index/2025-ai-index-report">
          Stanford AI Index 2025
        </Ext>{' '}
        informa que el costo de consultar un modelo con un rendimiento al nivel de GPT-3.5 en MMLU
        bajó de 20 USD a 0,07 USD por millón de tokens entre noviembre de 2022 y octubre de 2024.
      </p>
      <p>
        Es una comparación de capacidad, no el historial de precios de un modelo concreto. Los
        modelos pequeños mejoraron, el hardware mejoró y la inferencia se volvió más eficiente. Los
        precios de los proveedores también dejan claro que modelos de la misma generación pueden
        tener costos de entrada y salida muy distintos.
      </p>
      <p>Aun así, el precio por token no es el número que yo optimizaría.</p>
      <p>
        Un modelo más barato puede fallar la validación, reintentar, escalar a un modelo más potente
        y aun así terminar en revisión humana. Al final, la ruta “barata” puede costar más y tardar
        más. Pero si un modelo más pequeño ya resuelve con fiabilidad una tarea acotada, un modelo de
        frontera es solo capacidad de sobra.
      </p>
      <p>La métrica más útil es el costo por tarea completada con éxito:</p>

      <Code snippet={code.costFormula} />

      <p>
        Un <Ext href="https://arxiv.org/abs/2603.21389">estudio sobre eficiencia por tarea</Ext>{' '}
        reportó un 91,7 % de precisión para Qwen2.5 0.5B en la clasificación de reseñas de IMDB. La
        versión de 72B obtuvo un 88,6 % en la misma tarea. En el mismo estudio, los modelos más
        grandes rindieron mucho mejor en razonamiento matemático.
      </p>
      <p>
        No usaría ese resultado para afirmar que los modelos pequeños son mejores. Respalda algo más
        acotado: si una tarea está limitada y ya está bien resuelta, más capacidad general puede no
        mejorar el resultado.
      </p>
      <p>
        <Ext href="https://prismml.com/news/bonsai-27b">Bonsai 27B</Ext>, de PrismML, es otro
        ejemplo útil. Es un modelo de 1 bit de unos 3,9 GB, y los{' '}
        <Ext href="https://huggingface.co/prism-ml/Bonsai-27B-mlx-1bit">resultados publicados</Ext>{' '}
        muestran que conserva el 89,5 % de la puntuación media del modelo FP16 en 15 benchmarks.
      </p>
      <p>
        Si esa pérdida restante importa es una decisión de producto. Un modelo local pequeño puede
        encajar bien en software offline o en cargas donde los datos deben quedarse en local.
        Probablemente no sea el equilibrio correcto si pequeñas pérdidas de precisión generan
        conciliaciones financieras caras.
      </p>
      <p>
        La pregunta no es “¿este modelo es barato?”. Es “¿es lo bastante barato para esta tarea, con
        esta validación y este costo de falla?”.
      </p>

      <h2>Primero, haz deterministas las partes que no son IA</h2>

      <p>Antes de elegir un modelo más pequeño, compruebo si la tarea necesita un modelo.</p>
      <p>
        La validación de esquemas, los controles de permisos, los cálculos deterministas, las
        consultas conocidas y las transiciones de estado deberían ser software. Es una de las razones
        por las que WEE tiene siete workers de IA y catorce herramientas deterministas. El modelo
        está para la ambigüedad y el criterio; todo lo predecible se queda en el código.
      </p>
      <p>Eso también da a las fallas un significado claro.</p>
      <p>
        Si las pruebas fallan, el flujo tiene una falla de prueba. Si la salida no coincide con el
        esquema esperado, tiene una falla de validación. Si alcanza su límite de costo, se detiene
        por política. Prefiero esos eventos concretos a un estado genérico de “el agente falló”.
      </p>
      <p>
        Una vez que existe esa separación, el enrutamiento no necesita ser especialmente ingenioso
        al principio. Necesita entender el trabajo.
      </p>
      <p>Una extracción de orden de compra se puede describir así:</p>

      <Code snippet={code.profileExtraction} />

      <p>Un cambio en un repositorio tiene otros requisitos:</p>

      <Code snippet={code.profileRepoChange} />

      <p>
        Estas definiciones de tarea pertenecen al producto. Los nombres de los modelos cambiarán.{' '}
        <code>purchase_order_extraction</code> seguirá significando más o menos lo mismo.
      </p>
      <p>
        La política puede entonces definir límites que tengan sentido para cada tarea: costo máximo,
        latencia, intentos y si una persona tiene que aprobar el resultado. Una tarea puede permitir
        0,08 USD, 12 segundos y dos intentos. Otra puede justificar 1,50 USD, 60 segundos, tres
        intentos y aprobación humana.
      </p>
      <p>El código de enrutamiento puede seguir siendo simple:</p>

      <Code snippet={code.router} />

      <p>
        No diría que este código está resuelto. Reintentar operaciones que escriben datos plantea
        preguntas de idempotencia. Las fallas del proveedor, la cancelación, los límites de uso y la
        concurrencia necesitan su propio tratamiento.
      </p>
      <p>
        Pero el límite importa: la política del producto decide qué es aceptable, el evaluador
        decide si el resultado pasó y el proveedor de inferencia ejecuta el modelo. Mantener esas
        responsabilidades separadas hace que el modelo se pueda reemplazar más adelante.
      </p>

      <h2>Valida el resultado, no la confianza del modelo</h2>

      <p>
        No usaría la confianza que declara el propio modelo como razón principal para aceptar o
        escalar un resultado. La aplicación suele tener evidencia más sólida.
      </p>
      <p>
        Una extracción pasa su esquema o no lo pasa. Los IDs referenciados se pueden verificar. El
        SQL se puede analizar y ejecutar en modo solo lectura. El código puede compilar, pasar las
        pruebas y el análisis estático. Una respuesta basada en documentos se puede contrastar con
        los documentos que cita.
      </p>
      <p>
        Estos controles no son perfectos, pero miden el resultado que el producto necesita. Para
        tareas sin un control objetivo, un conjunto de evaluación con ejemplos representativos y
        criterios humanos sigue siendo más útil que probar salidas en un playground hasta que un
        modelo parezca más fuerte.
      </p>
      <p>
        La investigación sugiere que el enrutamiento funciona cuando está ligado a la calidad de la
        tarea. <Ext href="https://arxiv.org/abs/2305.05176">FrugalGPT</Ext> evaluó cascadas que
        elegían modelos según la solicitud y la calidad estimada de la respuesta. En algunos
        experimentos igualó al mejor modelo individual con reducciones de costo de hasta el 98 %.
      </p>
      <p>
        <Ext href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html">
          RouteLLM
        </Ext>
        , publicado en ICLR 2025, usó datos de preferencia para enrutar entre un modelo más potente y
        uno más barato. Los autores reportaron una reducción de costo de más del doble sin una
        pérdida de calidad significativa en los escenarios que probaron.
      </p>
      <p>
        Esos resultados son evidencia útil. No son un pronóstico de producción para cualquier
        sistema.
      </p>
      <p>
        Por ejemplo, si <code>invoice_line_item_extraction</code> empieza a verse así:
      </p>

      <Code snippet={code.metricsGood} />

      <p>entonces la ruta pequeña probablemente sea la opción por defecto correcta para esa tarea.</p>
      <p>
        Si <code>multi_file_bug_fix</code> se ve así:
      </p>

      <Code snippet={code.metricsBad} />

      <p>
        empezar por el modelo más barato es, sobre todo, ceremonia. Puede tener un precio por token
        menor y aun así perder cuando se suman los reintentos y la escalada.
      </p>
      <p>Aquí es donde los datos de producción deberían reemplazar a la intuición arquitectónica.</p>
      <p>
        También quiero saber <em>por qué</em> escaló una tarea. <code>schema_validation_failed</code>,{' '}
        <code>tool_call_failed</code>, <code>test_suite_failed</code>,{' '}
        <code>provider_timeout</code> y <code>human_review_required</code> me dicen cosas
        distintas.
      </p>
      <p>
        Si la extracción de órdenes de compra pasa de un 4 % de escalada a un 18 %, tengo por dónde
        investigar. Puede que el prompt haya cambiado. Puede que el proveedor se comporte distinto.
        Puede que los clientes estén subiendo un formato nuevo. Puede que un campo, de pronto, cause
        la mayoría de las fallas.
      </p>
      <p>“Subió el gasto en IA” no basta para actuar.</p>

      <h2>El modelo debería ser reemplazable</h2>

      <p>
        Un modelo de frontera alojado puede tener todo el sentido económico con poco volumen. Alojarlo
        por cuenta propia suma aprovisionamiento de GPU, actualizaciones, monitoreo, capacidad
        ociosa y tiempo de ingeniería. Los modelos locales pueden mejorar la privacidad, la latencia
        o el uso sin conexión, pero traen restricciones de memoria, compatibilidad de hardware,
        distribución, actualizaciones y batería.
      </p>
      <p>Esos costos forman parte de la misma decisión.</p>
      <p>
        Gartner{' '}
        <Ext href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">
          predice que para 2027
        </Ext>{' '}
        las organizaciones usarán modelos de IA pequeños y específicos por tarea al menos tres veces
        más que LLMs de propósito general. Lo leo como una predicción de especialización, no como el
        fin de los modelos grandes.
      </p>
      <p>
        Para que eso funcione, la lógica del producto no puede estar atada a nombres de modelos
        repartidos por todo el código. El producto debería pedir capacidades:
      </p>

      <Code snippet={code.capabilities} />

      <p>
        Hoy, una capacidad puede usar un modelo de frontera alojado. Más adelante, puede usar un
        modelo de API más pequeño, un modelo local o software determinista.
      </p>
      <p>
        En cada ejecución sigo queriendo el tipo de tarea, las versiones de la política y del prompt,
        la versión del modelo, el tamaño de la entrada, el costo, la latencia, las validaciones, los
        reintentos, el motivo de escalada y el resultado final. Con eso alcanza para explicar la
        mayoría de las decisiones cuando alguien necesita entender por qué el sistema se comportó de
        cierta manera.
      </p>
      <p>
        Construir WEE reforzó una preferencia de arquitectura simple: usa software donde el sistema
        puede dar garantías. Usa modelos donde la tarea necesita criterio. Invierte más capacidad
        cuando la tarea y el costo de la falla lo justifican.
      </p>
      <p className="article-close">
        El modelo más potente tiene mucho trabajo por hacer. Solo que no debería ser responsable de
        todo.
      </p>

      <hr />

      <References title="Referencias" />
    </>
  );
}
