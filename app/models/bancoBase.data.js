/* Banco base de preguntas (pautas oficiales + preguntas de clase).
   Datos puros: no contiene lógica. Generado desde la versión anterior de Preguntas.html. */
window.App = window.App || {};
App.BANCO_BASE = [
  {
    "id": "q2",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "Respecto a los parámetros farmacocinéticos/farmacodinámicos (PK/PD) en la optimización de antimicrobianos (PROA), ¿cuál de las siguientes asociaciones entre familia de antibióticos, índice PK/PD predictor de eficacia y estrategia de administración es CORRECTA?",
    "opciones": [
      "Betalactámicos — Tiempo sobre la CIM (fT > CIM) — Infusión extendida o continua.",
      "Aminoglucósidos — Tiempo sobre la CIM (fT > CIM) — Dosis fraccionadas cada 6 horas.",
      "Fluoroquinolonas — Cmax/CIM exclusivamente — Infusión continua en 24 horas.",
      "Vancomicina — Cmax/CIM — Dosis única diaria sin monitoreo plasmático."
    ],
    "correcta": 0,
    "explicacion": "Los betalactámicos son tiempo-dependientes (su eficacia depende del % del intervalo de dosis en que la concentración libre supera la CIM: fT > CIM), por lo que las infusiones prolongadas o continuas optimizan su rendimiento en patógenos con CIM elevada o pacientes críticos."
  },
  {
    "id": "pauta_33",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "33. La Organización Mundial de la Salud ha generado una alerta mundial, impulsando a los gobiernos de los países miembros a luchar coordinadamente contra la resistencia antimicrobiana, proyectando a las infecciones por agentes MDR como la primera causa de mortalidad en el año 2050, superando al cáncer. De los siguientes agentes, ¿cuáles son amenazas microbiológicas en relación con la emergencia de resistencia?",
    "opciones": [
      "Staphylococcus aureus productor de Betalactamasas de espectro expandido (BLEE)",
      "E. coli resistente a la vancomicina",
      "Enterobacterales resistentes a linezolid",
      "Acinetobacter baumannii resistente a carbapenémicos"
    ],
    "correcta": 3,
    "explicacion": "Acinetobacter baumannii resistente a carbapenémicos (CRAB) encabeza la lista de patógenos de prioridad crítica de la OMS. Los bacilos Gram negativos son intrínsecamente resistentes a glicopéptidos (vancomicina) y oxazolidinonas (linezolid), y S. aureus no produce BLEE."
  },
  {
    "id": "moodle_76",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "76. Paciente con NAC en quien se informa resultado de antígeno urinario (+) para Legionella, ¿cuál de estos antibióticos está bien indicado?",
    "opciones": [
      "Ceftriaxona 1 gr/día iv",
      "Ceftriaxona 1 gr c/12 hrs iv",
      "Levofloxacino 500 mg/día iv",
      "Levofloxacino 750 mg/día iv"
    ],
    "correcta": 3,
    "explicacion": "Legionella pneumophila es un patógeno intracelular sin pared de peptidoglicano convencional, por lo que los betalactámicos son ineficaces. El tratamiento de elección son fluoroquinolonas respiratorias (Levofloxacino 750 mg/día) o macrólidos (Azitromicina)."
  },
  {
    "id": "moodle_77",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "77. Usted está de turno en UCI. Desde laboratorio informan AETC (Cultivo aspirado endotraqueal cuantitativo) con criterios compatibles con NAVM. Cultivo: Pseudomonas aeruginosa sp. multisensible. ¿Qué esquema de tratamiento estaría correctamente indicado?",
    "opciones": [
      "Ceftazidima 1 gr c/8 hrs IV, en infusión prolongada en 3 hrs",
      "Piperacilina Tazobactam 4,5 gr c/6 hrs IV en infusión prolongada en 4 hrs",
      "Ertapenem 1 gr/día IV",
      "Cefepime 1 gr c/8 hrs IV en infusión prolongada en 3 hrs"
    ],
    "correcta": 1,
    "explicacion": "En infecciones graves como NAVM por P. aeruginosa, los betalactámicos antipseudomónicos requieren dosis máximas optimizadas por PK/PD en infusión extendida: Piperacilina/Tazobactam 4,5 g c/6h en infusión de 3-4 horas (Ceftazidima y Cefepime requerirían 2 g c/8h, y Ertapenem no cubre Pseudomonas)."
  },
  {
    "id": "rec1_32",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 32] De los siguientes antibióticos, ¿cuál presenta un modelo PK/PD tiempo y concentración dependiente (AUC24/CIM)?",
    "opciones": [
      "Amikacina",
      "Vancomicina",
      "Tobramicina",
      "Meropenem"
    ],
    "correcta": 1,
    "explicacion": "La Vancomicina presenta un perfil PK/PD mixto (concentración y tiempo dependiente), cuyo principal predictor de eficacia es el área bajo la curva sobre la CIM en 24 horas (AUC24/CIM ≥ 400). Amikacina y tobramicina son concentración-dependientes puros (Cmax/CIM) y meropenem es tiempo-dependiente (fT > CIM)."
  },
  {
    "id": "rec1_33",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 33] ¿Cuál de los siguientes antibióticos NO pertenece a la familia de los betalactámicos?",
    "opciones": [
      "Meropenem",
      "Ceftazidima",
      "Amikacina",
      "Penicilina"
    ],
    "correcta": 2,
    "explicacion": "La Amikacina es un aminoglucósido (inhibe la síntesis proteica uniéndose a la subunidad ribosomal 30S). Meropenem (carbapenémico), Ceftazidima (cefalosporina 3ª gen) y Penicilina son betalactámicos."
  },
  {
    "id": "rec1_34",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 34] Son claves para el éxito de un Programa de Optimización de Antimicrobianos (PROA) en APS, EXCEPTO:",
    "opciones": [
      "Trabajo efectivo en equipo que incluya desde laboratorio, vacunatorio, equipos clínicos, control de infecciones, tomadores de decisiones, docencia e investigación",
      "Conocer a cabalidad la epidemiología y patrones de resistencia local",
      "Desarrollo de guías locales con lineamientos claros, contando con liderazgos cercanos y disponibles",
      "Las guías/protocolos locales y la supervisión punitiva son suficientes por sí solas"
    ],
    "correcta": 3,
    "explicacion": "Es FALSO que las guías y supervisión sean suficientes por sí solas: un PROA exitoso requiere educación continua, retroalimentación (auditoría prospectiva con feedback), trabajo multidisciplinario y adaptación constante a la microbiología local."
  },
  {
    "id": "rec1_35",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 / Integral 2025] En relación con las siguientes patologías infecciosas y optimización del uso de antimicrobianos (PROA), es VERDADERO que:",
    "opciones": [
      "Los pacientes diabéticos con bacteriuria asintomática se benefician de tratamiento antimicrobiano",
      "El uso empírico de macrólidos como azitromicina en monoterapia es una excelente primera opción en la NAC en Chile",
      "El tratamiento de elección en adultos > 30 años de toda faringoamigdalitis aguda es amoxicilina",
      "El tratamiento antimicrobiano debe ser individualizado; la evidencia de ensayos clínicos aleatorizados ha demostrado que en NAC tratamientos acortados entre 3 a 5 días (con estabilidad clínica) no son inferiores a aquellos más prolongados"
    ],
    "correcta": 3,
    "explicacion": "Acortar los cursos antibióticos en NAC no complicada a 3-5 días (una vez alcanzada la estabilidad clínica) es una estrategia PROA con evidencia nivel I de no inferioridad. La bacteriuria asintomática en diabéticos NO se trata."
  },
  {
    "id": "rec1_36",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 / Integral 2025] En relación con neumonía adquirida en la comunidad (NAC), el tratamiento de elección en población general son las aminopenicilinas; sin embargo, existen grupos particulares que requieren cobertura específica. ¿Cuál de las siguientes alternativas es VERDADERA?",
    "opciones": [
      "Legionelosis: causa cuyo factor de riesgo es exposición a aerosoles de agua tibia/cálida (jacuzzi, aire acondicionado); orientan bradicardia relativa, hiponatremia, diarrea y alteración del perfil hepático",
      "Mycoplasma pneumoniae: factores de riesgo son la edad joven, hacinamiento/contacto estrecho y manifestaciones extrapulmonares, debiendo asociar o usar macrólidos/doxiciclina",
      "Neumonía post influenza (S. aureus / S. pneumoniae) o eventos macroaspirativos: se benefician de asociar ácido clavulánico (amoxicilina/clavulánico) para cubrir S. aureus meticilino sensible, enterobacterias y anaerobios",
      "Todas las anteriores son verdaderas"
    ],
    "correcta": 3,
    "explicacion": "Todas las descripciones clínicas y microbiológicas (Legionella, Mycoplasma y NAC post-influenza / aspirativa con indicación de amoxicilina-ácido clavulánico) son verdaderas según la clase de PROA."
  },
  {
    "id": "pauta2025_48",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 48] ¿Cuál de los siguientes antimicrobianos debe administrarse con dosis de carga (25-30 mg/kg) en pacientes críticos para poder alcanzar niveles plasmáticos terapéuticos adecuados desde el día 0?",
    "opciones": [
      "Vancomicina",
      "Ertapenem",
      "Cefazolina",
      "Cotrimoxazol"
    ],
    "correcta": 0,
    "explicacion": "En infecciones graves o pacientes críticos (con aumento del volumen de distribución), la Vancomicina requiere una dosis de carga de 20-30 mg/kg (peso real) para alcanzar rápidamente el estado estacionario y un AUC/CIM ≥ 400 desde las primeras 24 horas."
  },
  {
    "id": "pauta2025_q54",
    "temaId": 1,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P54] En relación con neumonía adquirida en la comunidad el tratamiento de elección en población general son las penicilinas, sin embargo, existen algunos grupos particulares que se podrían beneficiar de combinar con ácido clavulánico. ¿De las siguientes alternativas, cuales son verdaderas?",
    "opciones": [
      "Legionelosis, causa infrecuente, cuyo factor de riesgo es la exposición a aerosoles provenientes de cuerpos de agua, habitualmente tibia a cálida, como jacuzzi, aire acondicionado. Pueden presentarse como brotes, en la clínica son orientadores la presencia de bradicardia relativa, hiponatremia y alteración del perfil hepático.",
      "Mycoplasma pneumoniae, poco frecuente, sus factores de riesgo son la edad (niños, jóvenes y adultos jóvenes), hacinamiento en contacto estrecho con grupos etarios de riesgo (profesores), presencia de manifestaciones extrapulmonares. Debiendo asociar macrólidos.",
      "Neumonía post influenza, habitualmente por S. aureus o S. pneumoniae, debiendo ampliar a amoxicilina ácido clavulánico para cobertura del primer agente. En el caso de eventos macroaspirativos incluir asociación con ácido clavulánico con el fin de ampliar cobertura a enterobacterias y anaerobios.",
      "Todas las anteriores."
    ],
    "correcta": 3,
    "explicacion": "Las tres afirmaciones describen correctamente las características y ajustes terapéuticos de agentes especiales en NAC (Legionella con bradicardia relativa/hiponatremia/transaminasas, Mycoplasma con macrólidos, y S. aureus post-influenza o macroaspiración con amoxicilina-ácido clavulánico)."
  },
  {
    "id": "q1",
    "temaId": 1,
    "origen": "Generada de Clase",
    "pregunta": "Paciente de 68 años cursando pielonefritis aguda complicada con bacteriemia por Escherichia coli. El antibiograma informa resistencia a cefotaxima y ceftazidima, sensibilidad a piperacilina/tazobactam (CIM limítrofe) y sensibilidad a ertapenem e imipenem. ¿Cuál es el mecanismo de resistencia más probable y la conducta antimicrobiana de elección según principios PROA?",
    "opciones": [
      "Producción de carbapenemasa tipo KPC; indicar ceftazidima/avibactam.",
      "Modificación de PBP; mantener piperacilina/tazobactam independientemente de la carga bacteriana.",
      "Producción de AmpC cromosómica desreprimida; indicar cefepime en dosis altas.",
      "Producción de betalactamasa de espectro extendido (BLEE); indicar ertapenem endovenoso para ahorrar carbapenémicos antipseudomónicos."
    ],
    "correcta": 3,
    "explicacion": "La resistencia a cefalosporinas de 3ª generación en E. coli con sensibilidad conservada a carbapenémicos caracteriza a las BLEE. En bacteriemias/infecciones graves por BLEE, los carbapenémicos son de elección, prefiriendo Ertapenem (grupo 1) por no tener presión selectiva sobre Pseudomonas ni Acinetobacter (principio clave de PROA)."
  },
  {
    "id": "q4",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "¿Cuál es la principal ventaja de incorporar espectrometría de masas MALDI-TOF directamente desde una colonia aislada o botella de hemocultivo positivo en el flujo de diagnóstico microbiológico?",
    "opciones": [
      "Entrega automáticamente la Concentración Inhibitoria Mínima (CIM) exacta de todos los antibióticos.",
      "Detecta exclusivamente ácidos nucleicos virales mediante amplificación isotérmica.",
      "Reemplaza por completo la necesidad de realizar hemocultivos y tinción de Gram.",
      "Permite identificar género y especie bacteriana o fúngica en minutos mediante el perfil proteico ribosomal, acortando drásticamente el tiempo para ajustar terapia empírica."
    ],
    "correcta": 3,
    "explicacion": "MALDI-TOF analiza el espectro de proteínas ribosomales permitiendo identificar el microorganismo a nivel de especie en pocos minutos, aunque no reemplaza de forma rutinaria al antibiograma fenotípico para determinar la CIM."
  },
  {
    "id": "pauta_25",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "25. ¿Cuál de las siguientes alternativas es función del laboratorio de microbiología?\nI) Identificación y susceptibilidad de bacterias y hongos.\nII) Ajustar periódicamente estudios de susceptibilidad según estándares internacionales.\nIII) Reforzar correcta toma y transporte de muestras.\nIV) Asegurar la calidad y oportunidad de los resultados.",
    "opciones": [
      "I y II",
      "I y III",
      "II, III y IV",
      "Todas."
    ],
    "correcta": 3,
    "explicacion": "Todas (I, II, III y IV) son funciones esenciales del laboratorio de microbiología clínica en las fases pre-analítica, analítica y post-analítica."
  },
  {
    "id": "pauta_26",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "26. ¿Cuál es la principal función de la tinción de Gram?",
    "opciones": [
      "Diferenciar las bacterias según su resistencia al alcohol ácido",
      "Diferenciar las bacterias capsuladas de las no capsuladas",
      "Diferenciar las bacterias según la estructura de su pared",
      "Ninguna de las anteriores"
    ],
    "correcta": 2,
    "explicacion": "La tinción de Gram diferencia las bacterias según la estructura física y grosor de su pared celular (capa gruesa de peptidoglicano en Gram positivos que retiene el cristal violeta-lugol vs membrana externa lipídica y capa delgada en Gram negativos que se decolora y toma safranina)."
  },
  {
    "id": "pauta_27",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "27. ¿Cuáles son los principales objetivos del diagnóstico microbiológico?",
    "opciones": [
      "Conocer microorganismo causal de la infección",
      "Conocer susceptibilidad antimicrobiana del patógeno",
      "Vigilar aparición de bacterias resistentes",
      "Todas las anteriores"
    ],
    "correcta": 3,
    "explicacion": "El diagnóstico microbiológico busca identificar el agente etiológico, determinar su perfil de sensibilidad antimicrobiana para dirigir la terapia y aportar a la vigilancia epidemiológica de resistencia."
  },
  {
    "id": "pauta_28",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "28. ¿Cuáles son los requisitos para una muestra de buena calidad?\nI. Usar técnica estéril\nII. Recolectar espécimen siempre con tórula\nIII. Transporte adecuado en tubo o frasco estéril\nIV. Elegir sitio anatómico representativo de la infección",
    "opciones": [
      "I y II",
      "I y III",
      "I, II y III",
      "I, III y IV"
    ],
    "correcta": 3,
    "explicacion": "Una muestra de calidad requiere técnica aséptica/estéril (I), envase y transporte adecuado (III) y sitio representativo (IV). El uso de tórula (II) tiene bajo rendimiento y alta contaminación comparado con aspirado con jeringa o biopsia de tejido."
  },
  {
    "id": "pauta_29",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "29. ¿Por qué se deben tomar hemocultivos de control después de iniciado el tratamiento en endocarditis infecciosa?",
    "opciones": [
      "Porque son necesarios para confirmar el aclaramiento de la bacteriemia y desde ahí considerar el tiempo de tratamiento efectivo.",
      "Porque son necesarios para mejorar el rendimiento de los hemocultivos.",
      "Porque son necesarios para llevar una adecuada estadística de los registros del hospital.",
      "Porque son necesarios para confirmar el diagnóstico de endocarditis infecciosa."
    ],
    "correcta": 0,
    "explicacion": "En endocarditis infecciosa y bacteriemia por S. aureus, se deben tomar hemocultivos de control cada 24-48 h hasta negativizar; el día 1 de duración total del tratamiento antibiótico efectivo se cuenta desde el primer día con hemocultivos negativos."
  },
  {
    "id": "moodle_cvc_5",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "Son criterios diagnósticos de infección del torrente sanguíneo asociada a catéter venoso central (ITS/CVC):",
    "opciones": [
      "Cultivo semicuantitativo por técnica de Maki con recuento mayor 15 UFC aisladamente sin hemocultivo periférico",
      "Tiempo diferencial con evidencia de crecimiento en hemocultivo periférico previo al de rama de CVC con diferencia > 120 min con el mismo agente y sensibilidad",
      "Tiempo diferencial con evidencia de crecimiento en hemocultivo rama de CVC previo al periférico con diferencia > 120 min con el mismo agente y sensibilidad",
      "2 hemocultivos periféricos para S. aureus sin cultivo de catéter"
    ],
    "correcta": 2,
    "explicacion": "El Tiempo Diferencial de Positividad (DTP) confirma ITS/CVC cuando el hemocultivo tomado por la rama del CVC positiviza al menos 120 minutos (2 horas) ANTES que el hemocultivo periférico tomado simultáneamente con el mismo microorganismo y antibiograma."
  },
  {
    "id": "pauta_ei_30",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Endocarditis] 30. ¿Cuál de las siguientes alternativas es una indicación de cirugía en Endocarditis Infecciosa?",
    "opciones": [
      "Endocarditis con insuficiencia respiratoria aguda secundaria a congestión pulmonar, sin manejo médico.",
      "Endocarditis por Candida albicans.",
      "Endocarditis con vegetación de 5 mm.",
      "Endocarditis por microorganismos HACEK."
    ],
    "correcta": 1,
    "explicacion": "La endocarditis fúngica (Candida spp., Aspergillus spp.) u otros organismos multirresistentes es una indicación formal de cirugía valvular por la altísima tasa de fracaso del tratamiento médico exclusivo."
  },
  {
    "id": "pauta_ei_31",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Endocarditis] 31. En cuanto a la epidemiología de la endocarditis infecciosa, es cierto que:",
    "opciones": [
      "Su edad de presentación se ha reducido.",
      "Es más frecuente en hombres.",
      "La etiología ha evolucionado, y hay menos casos de infecciones asociadas a la atención en salud.",
      "Su mortalidad es baja."
    ],
    "correcta": 1,
    "explicacion": "La endocarditis infecciosa es más frecuente en hombres que en mujeres (relación ~2:1), la edad media de presentación ha aumentado y su mortalidad hospitalaria sigue siendo elevada (~15-20%)."
  },
  {
    "id": "pauta_ei_32",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Endocarditis] 32. ¿Cuáles son los agentes etiológicos más frecuentes en endocarditis infecciosa de válvula nativa?",
    "opciones": [
      "Streptococcus spp, Bacilos Gram negativos, Enterococcus spp.",
      "Microorganismos HACEK, Candida spp, Staphylococcus spp",
      "Streptococcus spp, Staphylococcus spp, Enterococcus spp.",
      "Staphylococcus aureus, Streptococcus del grupo viridans y microorganismos HACEK."
    ],
    "correcta": 2,
    "explicacion": "Las cocáceas Gram positivas (Staphylococcus spp., Streptococcus spp. y Enterococcus spp.) representan entre el 80% y 90% de todos los casos de endocarditis infecciosa de válvula nativa."
  },
  {
    "id": "rec1_30",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 / Pauta 2025] ¿En cuáles casos se debe realizar obligatoriamente un hemocultivo de control para documentar aclaramiento de bacteriemia/fungemia?\nI. Staphylococcus aureus\nII. Candida sp.\nIII. Staphylococcus lugdunensis\nIV. Enterobacter cloacae",
    "opciones": [
      "I y II",
      "I y IV",
      "I, II y III",
      "I, II, III y IV"
    ],
    "correcta": 2,
    "explicacion": "¡Ojo de cátedra! En la clase de Diagnóstico Microbiológico se recalca que S. aureus (I), Candida spp. (II) y Staphylococcus lugdunensis (III, un estafilococo coagulasa negativo que se comporta clínicamente igual de virulento que S. aureus causando endocarditis destructiva) requieren SIEMPRE hemocultivos de control a las 48-72 h. En bacilos Gram negativos (Enterobacter cloacae) no se piden de rutina salvo foco endovascular o fiebre persistente."
  },
  {
    "id": "rec1_31",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 31] ¿Cuál de los siguientes casos NO es probable que curse con bacteriemia, por lo cual no se justifica la toma de hemocultivos?",
    "opciones": [
      "Paciente con neumonía con requerimiento de drogas vasoactivas",
      "Paciente cursando cuadro de pielonefritis aguda complicada",
      "Paciente con fiebre aislada el primer día post apendicectomía",
      "Paciente cursando con cuadro de infección de CVC"
    ],
    "correcta": 2,
    "explicacion": "La fiebre aislada en las primeras 24-48 h postoperatorias (ej. post apendicectomía no complicada) suele responder a liberación de pirógenos endógenos/inflamación quirúrgica y tiene un rendimiento de hemocultivos < 1%, por lo que no se justifica tomar hemocultivos de rutina."
  },
  {
    "id": "cap_gastro_diag_1",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] ¿Cuál de los siguientes agentes patógenos genera diarrea por invasión del epitelio intestinal (diarrea inflamatoria/disentérica)?",
    "opciones": [
      "Giardia lamblia",
      "Bacillus cereus",
      "Vibrio cholerae",
      "Clostridioides difficile",
      "Escherichia coli enteroinvasiva (ECEI) / Shigella / Salmonella"
    ],
    "correcta": 4,
    "explicacion": "Los patógenos que invaden la mucosa intestinal (Shigella, Salmonella, ECEI, Campylobacter) producen diarrea inflamatoria o disentérica con fiebre, pujo, tenesmo y leucocitos fecales. V. cholerae y B. cereus (emético) actúan por enterotoxinas (diarrea acuosa secretora)."
  },
  {
    "id": "onedrive_ex_p4",
    "temaId": 2,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 4] ¿Cuál de los siguientes patógenos se informan habitualmente en un coprocultivo corriente?",
    "opciones": [
      "Staphylococcus aureus",
      "Klebsiella oxytoca",
      "Shigella",
      "Clostridium difficile",
      "Escherichia coli"
    ],
    "correcta": 2,
    "explicacion": "El coprocultivo corriente identifica enteropatógenos invasores clásicos como Shigella, Salmonella y Campylobacter; C. difficile se estudia por toxinas/GDH/PCR y E. coli es microbiota habitual."
  },
  {
    "id": "q3",
    "temaId": 2,
    "origen": "Generada de Clase",
    "pregunta": "En un paciente con sospecha de endocarditis infecciosa asociada a catéter venoso central, se toman 2 sets de hemocultivos periféricos y 1 set a través del catéter. El hemocultivo del catéter resulta positivo para Staphylococcus aureus a las 8 horas de incubación, mientras que los periféricos positivizan a las 14 horas para el mismo agente. ¿Cómo se interpreta este hallazgo?",
    "opciones": [
      "Descarta bacteriemia asociada a catéter porque los hemocultivos periféricos también resultaron positivos.",
      "Corresponde a contaminación de la muestra del catéter por flora cutánea.",
      "Indica que el inóculo bacteriano es mayor en sangre periférica que en el lumen del catéter.",
      "El tiempo diferencial de positividad (DTP) ≥ 2 horas apoya fuertemente que el catéter es el foco primario de la bacteriemia."
    ],
    "correcta": 3,
    "explicacion": "Un Tiempo Diferencial de Positividad (DTP) ≥ 120 minutos (2 horas antes en el hemocultivo central respecto al periférico tomado simultáneamente) tiene alta sensibilidad y especificidad para diagnosticar bacteriemia relacionada con el catéter."
  },
  {
    "id": "q6",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "Para diferenciar una anemia ferropénica de una anemia de enfermedades crónicas (inflamatoria) en un paciente con patología inflamatoria activa, ¿cuál de los siguientes parámetros orienta con mayor especificidad a coexistencia de déficit real de hierro?",
    "opciones": [
      "Receptor soluble de transferrina (sTfR) elevado e índice sTfR/log(ferritina) > 2.",
      "Sideremia (hierro sérico) disminuida.",
      "Saturación de transferrina < 20%.",
      "Ferritina sérica de 120 ng/mL aislada."
    ],
    "correcta": 0,
    "explicacion": "Tanto en ferropenia como en inflamación crónica el hierro sérico y la saturación de transferrina pueden estar bajos, y la ferritina sube como reactante de fase aguda. El receptor soluble de transferrina (sTfR) se eleva en respuesta a la avidez celular por hierro y no se altera por la inflamación."
  },
  {
    "id": "pauta_14",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "14) ¿Cuál de los siguientes factores NO mide el TTPA (Tiempo de Tromboplastina Parcial Activado)?",
    "opciones": [
      "Factor VIII.",
      "Factor V.",
      "Factor VII.",
      "Factor IX."
    ],
    "correcta": 2,
    "explicacion": "El TTPA evalúa la vía intrínseca (Factores XII, XI, IX, VIII) y la vía común (X, V, II, I). El Factor VII pertenece exclusivamente a la vía extrínseca y es evaluado por el Tiempo de Protrombina (TP / INR)."
  },
  {
    "id": "pauta_15",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "15) Paciente de 22 años que se presenta a la urgencia por cuadro de fatiga y disnea. Exámenes de laboratorio destaca Hb 6,8, frotis con esquistocitos abundantes, LDH 2300, bilirrubina indirecta de 3,2, test de Coombs directo negativo. ¿Cuál es la causa más probable?",
    "opciones": [
      "Leucemia linfática aguda.",
      "Síndrome hemofagocítico.",
      "Anemia hemolítica autoinmune por anticuerpos calientes.",
      "Anemia microangiopática."
    ],
    "correcta": 3,
    "explicacion": "La presencia de anemia severa con marcadores de hemólisis intravascular/extravascular (LDH muy elevada, hiperbilirrubinemia indirecta), Coombs directo negativo (no inmune) y abundantes esquistocitos en el frotis es patognomónica de Anemia Hemolítica Microangiopática (ej. PTT, SHU)."
  },
  {
    "id": "moodle_hem_9",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "Paciente con cuadro de anemia de larga data con frotis que muestra presencia de eritrocitos falciformes (drepanocitos). ¿Con cuál examen confirma el diagnóstico?",
    "opciones": [
      "Electroforesis de proteínas",
      "Inmunofijación",
      "Electroforesis de hemoglobina",
      "Cariotipo en busca de mutación"
    ],
    "correcta": 2,
    "explicacion": "Las hemoglobinopatías estructurales como la anemia de células falciformes (presencia de HbS) y las talasemias se confirman mediante Electroforesis de Hemoglobina (o HPLC de hemoglobina)."
  },
  {
    "id": "moodle_hem_10",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "10. Con respecto a los exámenes en pacientes con anemia hemolítica, ¿qué respuesta es INCORRECTA?",
    "opciones": [
      "La presencia de esquistocitos sugiere hemólisis por microangiopatía",
      "El mielograma suele no tener grandes alteraciones en caso de hemólisis extramedular (salvo hiperplasia eritroide regenerativa)",
      "Generalmente es una anemia normocítica normocrómica (o discretamente macrocítica por reticulocitosis)",
      "Test de Coombs indirecto positivo es el examen confirmatorio de elección sugerente de anemia hemolítica autoinmune"
    ],
    "correcta": 3,
    "explicacion": "En la Anemia Hemolítica Autoinmune (AHAI), el examen diagnóstico fundamental es el Test de Coombs DIRECTO (que detecta IgG y/o complemento C3d unidos directamente a la membrana de los eritrocitos del paciente), no el indirecto (que busca anticuerpos libres en suero para pruebas pretransfusionales)."
  },
  {
    "id": "moodle_hem_11",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "11. ¿Cuál de las siguientes alteraciones en la cinética del hierro sugiere déficit (ferropenia)?\nI: Ferritina baja\nII: Saturación de transferrina baja\nIII: TIBC baja",
    "opciones": [
      "I y II",
      "II y III",
      "I, II y III",
      "I y III"
    ],
    "correcta": 0,
    "explicacion": "En la anemia ferropénica la ferritina sérica está baja (I) y el porcentaje de saturación de transferrina está bajo (< 16-20%) (II), mientras que la Capacidad Total de Fijación de Hierro (TIBC) y la transferrina se encuentran ELEVADAS."
  },
  {
    "id": "moodle_hem_12",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "12. Con respecto a la función de la coagulación, ¿cuál aseveración es CORRECTA?",
    "opciones": [
      "El tiempo de sangría es el primer examen a realizar frente a la sospecha de coagulopatía",
      "En el estudio de trombofilia inicial no es necesario solicitar Factor V de Leiden por su poca prevalencia",
      "El TTPK (TTPA) suele estar alterado (prolongado) en pacientes con Hemofilia A (déficit de factor VIII)",
      "Para estudiar síndrome antifosfolípido solo se solicita Anticoagulante lúpico y anti-glicoproteína Beta"
    ],
    "correcta": 2,
    "explicacion": "La Hemofilia A (déficit de Factor VIII) y la Hemofilia B (déficit de Factor IX) afectan la vía intrínseca, prolongando característicamente el TTPK con TP/INR normal."
  },
  {
    "id": "moodle_metamizol_6",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "El principal efecto secundario del metamizol (dipirona) que es de baja frecuencia pero muy grave en su presentación es:",
    "opciones": [
      "Hipoglicemia",
      "Agranulocitosis",
      "Shock cardiogénico",
      "Hipocalcemia"
    ],
    "correcta": 1,
    "explicacion": "El metamizol puede producir agranulocitosis idiosincrática (recuento absoluto de neutrófilos < 500/mm³), una reacción adversa infrecuente pero potencialmente letal por sepsis."
  },
  {
    "id": "rec1_50",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 50] Atiende en CESFAM a paciente de 17 años femenina, que consulta por fatiga y disnea de 2 semanas de evolución. Laboratorio destaca hemoglobina de 7,8 g/dL, VCM 70 fL (normal 80-100), plaquetas 570.000/mm³, glóbulos blancos 4.500/mm³. ¿Cuál es la alternativa correcta?",
    "opciones": [
      "Se debe solicitar electroforesis de hemoglobina dada la sospecha de talasemia mayor",
      "Se debe iniciar vitamina B12 IM por sospecha de déficit",
      "Se debe iniciar prednisona por probable anemia hemolítica",
      "Se puede iniciar tratamiento con hierro dada la alta sospecha de anemia ferropénica"
    ],
    "correcta": 3,
    "explicacion": "Mujer joven con anemia microcítica (VCM 70 fL) asociada a trombocitosis reactiva (570.000 plaquetas, muy clásica de la ferropenia por estimulación cruzada de megacariocitos) corresponde a una Anemia Ferropénica hasta demostrar lo contrario, teniendo indicación de iniciar ferroterapia."
  },
  {
    "id": "rec1_51",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 51] Con respecto a la paciente anterior (mujer de 17 años con anemia ferropénica severa), en cuanto a la etiología, ¿cuál es la alternativa más indicada?",
    "opciones": [
      "El origen más probable es sangrado ginecológico (hipermenorrea/menometrorragia)",
      "Se debe estudiar de entrada síndrome malabsortivo con biopsia duodenal",
      "Causa autoinmune",
      "Se debe solicitar colonoscopía de urgencia como primera medida"
    ],
    "correcta": 0,
    "explicacion": "En mujeres jóvenes en edad fértil (17 años), la causa número uno de anemia ferropénica es la pérdida sanguínea ginecológica por menstruaciones abundantes."
  },
  {
    "id": "internado_11",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 11] Mujer de 30 años acude a urgencias por debilidad de 2 días y orina oscura. Durante la última semana tuvo tos seca persistente y febrículas. Al examen: palidez, ictericia escleral y crépitos bibasales; Rx tórax con infiltrados intersticiales parcheados bilaterales. Laboratorio: Hb 7,1 g/dL, VCM 94 fL, BT 4,3 mg/dL (predominio indirecto), LDH 1251 U/L, Haptoglobina disminuida (5,8 mg/dL) y microesferocitos en el frotis. ¿Cuál es el agente causal más probable de este cuadro?",
    "opciones": [
      "Moraxella catarrhalis",
      "Serratia marcescens",
      "Mycoplasma pneumoniae",
      "Chlamydia pneumoniae",
      "Legionella pneumophila"
    ],
    "correcta": 2,
    "explicacion": "Mycoplasma pneumoniae produce neumonía atípica y se asocia clásicamente al desarrollo de Anemia Hemolítica Autoinmune por anticuerpos fríos (crioaglutininas IgM dirigidas contra el antígeno I eritrocitario, con Coombs directo positivo para C3d)."
  },
  {
    "id": "moodle422_q55_hemoA",
    "temaId": 3,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P55] ¿En cuál de las siguientes condiciones debería ser normal el tiempo de sangrado?",
    "opciones": [
      "Tromboastenia de Glanzmann",
      "Enfermedad de Von Willebrand",
      "Hemofilia A",
      "Síndrome de Bernard Soulier",
      "Enfermedad de Pseudo Von Willebrand"
    ],
    "correcta": 2,
    "explicacion": "La hemofilia A (déficit de factor VIII) altera la hemostasia secundaria (prolonga TTPA) pero mantiene normal la hemostasia primaria y el tiempo de sangrado; todas las demás son trombocitopatías/vWD con tiempo de sangrado prolongado. (Clave corregida clínicamente)."
  },
  {
    "id": "q5",
    "temaId": 3,
    "origen": "Generada de Clase",
    "pregunta": "Mujer de 58 años consulta por astenia progresiva y parestesias distales. El hemograma muestra: Hb 8,2 g/dL, VCM 114 fL, HCM 36 pg, reticulocitos 0,6%, leucocitos 3.400/mm³ y plaquetas 98.000/mm³. Al frotis sanguíneo destacan neutrófilos hipersegmentados (≥ 6 lóbulos) y macroovalocitos. ¿Cuál es el perfil bioquímico que espera encontrar?",
    "opciones": [
      "Esquistocitos abundantes con prolongación del TP y TTPK.",
      "Reticulocitosis marcada con test de Coombs directo positivo IgG.",
      "LDH muy elevada, bilirrubina indirecta elevada y haptoglobina disminuida por eritropoyesis ineficaz (hemólisis intramedular).",
      "LDH normal, ferritina disminuida y capacidad total de fijación de fierro (TIBC) elevada."
    ],
    "correcta": 2,
    "explicacion": "La anemia megaloblástica (déficit de B12 o folato) cursa con pancitopenia leve-moderada, macroovalocitos, neutrófilos hipersegmentados y eritropoyesis ineficaz (aborto intramedular de precursores), lo que eleva marcadamente la LDH y la bilirrubina indirecta con reticulocitos bajos."
  },
  {
    "id": "q8",
    "temaId": 4,
    "origen": "Oficial / Pauta",
    "pregunta": "A las 2 horas de finalizar una transfusión de plasma fresco congelado y glóbulos rojos, un paciente desarrolla disnea aguda severa, hipoxemia (PaFi 180), fiebre de 38,5 °C, presión arterial 95/60 mmHg, PVC normal, péptido natriurético normal e infiltrados alveolares bilaterales en la radiografía de tórax sin cardiomegalia. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "TRALI (Injuria pulmonar aguda relacionada con la transfusión).",
      "Reacción hemolítica aguda por incompatibilidad ABO.",
      "TACO (Sobrecarga circulatoria asociada a la transfusión).",
      "Reacción febril no hemolítica benigna."
    ],
    "correcta": 0,
    "explicacion": "El TRALI ocurre dentro de las primeras 6 horas post-transfusión (especialmente componentes ricos en plasma con anticuerpos anti-HLA o anti-HNA del donante), produciendo edema pulmonar no cardiogénico (hipoxemia, infiltrados bilaterales, sin signos de sobrecarga de volumen/ICC y a menudo con fiebre e hipotensión)."
  },
  {
    "id": "rec1_52",
    "temaId": 4,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 52] ¿Cuál de los siguientes escenarios clínicos tendría indicación clara de transfusión de hemoderivados?",
    "opciones": [
      "Anemia asintomática con Hb de 8 g/dL en paciente enfermo renal crónico",
      "Púrpura trombocitopénica inmune (PTI) sin sangrado activo con plaquetas de 8.000/mm³",
      "Paciente politraumatizado con shock hemorrágico/hemodinámico sin respuesta a volemización inicial con cristaloides",
      "Paciente estable con cáncer de próstata con Hb de 7,5 g/dL"
    ],
    "correcta": 2,
    "explicacion": "En sangrado agudo traumático con inestabilidad hemodinámica (shock hemorrágico), el valor aislado de Hb no refleja aún la pérdida real y existe indicación inmediata de transfusión de glóbulos rojos / protocolo de transfusión masiva. En PTI sin sangrado grave no se transfunden plaquetas porque los autoanticuerpos las destruyen rápidamente."
  },
  {
    "id": "rec1_53",
    "temaId": 4,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 53] Paciente masculino Testigo de Jehová (rechaza transfusión de componentes sanguíneos) hospitalizado por hemorragia digestiva alta controlada endoscópicamente, evolucionando con hemoglobina de 6,0 g/dL. ¿Cuál alternativa de tratamiento médico complementario plantearía para estimular la eritropoyesis?",
    "opciones": [
      "Ninguna, no existe ninguna medida médica que apoye la recuperación hematológica",
      "Eritropoyetina recombinante humana (asociada a fierro endovenoso, B12 y folato)",
      "Plasma Fresco Congelado",
      "Solo ácido fólico oral en monoterapia"
    ],
    "correcta": 1,
    "explicacion": "En pacientes que rechazan hemoderivados (Patient Blood Management), el manejo de la anemia aguda severa post-sangrado incluye optimizar la eritropoyesis con Eritropoyetina recombinante en altas dosis + Hierro endovenoso + Vitamina B12 y Ácido Fólico, además de minimizar flebotomías."
  },
  {
    "id": "rec1_54",
    "temaId": 4,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 54] Paciente recibiendo transfusión de glóbulos rojos por anemia sintomática. Presenta cuadro de fiebre hasta 38,5 °C durante la infusión, sin otro síntoma. ¿Cuál sería la conducta inicial más adecuada?",
    "opciones": [
      "Suspender transfusión e iniciar meropenem empírico inmediato",
      "Mantener la transfusión a goteo rápido y administrar antipiréticos",
      "Suspender (detener) inmediatamente la transfusión, mantener vía venosa permeable, verificar identificación, solicitar cultivos/estudio de reacción transfusional y mantener en evaluación al paciente",
      "Acelerar la transfusión para terminarla antes de que suba más la fiebre"
    ],
    "correcta": 2,
    "explicacion": "Regla de oro en Medicina Transfusional: Ante CUALQUIER reacción adversa aguda durante una transfusión (incluida fiebre aislada, que puede ser el primer signo de una reacción hemolítica aguda o contaminación bacteriana antes que una reacción febril no hemolítica), el primer paso obligatorio es DETENER/SUSPENDER la infusión de inmediato, evaluar signos vitales, chequear bolsas y estudiar."
  },
  {
    "id": "q7",
    "temaId": 4,
    "origen": "Generada de Clase",
    "pregunta": "Paciente hospitalizado sin patología coronaria aguda y hemodinámicamente estable presenta Hb de 7,6 g/dL. ¿Cuál es el umbral transfusional restrictivo recomendado por la evidencia actual para transfundir glóbulos rojos y cuánto se espera que aumente la hemoglobina por cada unidad transfundida en un adulto de 70 kg sin sangrado activo?",
    "opciones": [
      "Umbral de Hb < 10,0 g/dL; cada unidad aumenta 2,5 g/dL la Hb.",
      "Transfundir de inmediato 2 unidades porque tiene Hb < 8,0 g/dL independiente de su estabilidad.",
      "Umbral de Hb < 7,0 g/dL; cada unidad aumenta aproximadamente 1 g/dL la Hb y 3% el hematocrito.",
      "Umbral de Hb < 9,0 g/dL; cada unidad aumenta 0,5 g/dL la Hb."
    ],
    "correcta": 2,
    "explicacion": "La estrategia restrictiva (Hb < 7 g/dL en paciente estable hospitalizado/UCI, y < 8 g/dL en cirugía ortopédica o enfermedad cardiovascular preexistente) es igual o más segura que la liberal (< 9-10 g/dL). Una unidad de GR eleva ~1 g/dL la Hb y ~3% el Hto."
  },
  {
    "id": "q10",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "Ante un paciente asintomático con elevación aislada de fosfatasa alcalina (FA) 3 veces sobre el límite superior normal y transaminasas normales, ¿cuál es el paso inicial para confirmar que la elevación es de origen hepatobiliar y cuál es el estudio de imagen de primera línea?",
    "opciones": [
      "Medir amilasa y lipasa sérica.",
      "Medir GGT (o fracción 5'-nucleotidasa) y solicitar ecografía abdominal para evaluar dilatación de vía biliar.",
      "Solicitar CPRE diagnóstica de entrada.",
      "Solicitar biopsia hepática percutánea de inmediato."
    ],
    "correcta": 1,
    "explicacion": "La FA proviene de hígado, hueso, intestino y placenta. Una GGT elevada simultáneamente confirma el origen hepatobiliar de la colestasia. Luego, la ecografía abdominal es el primer examen para distinguir colestasia extrahepática (vía biliar dilatada) de intrahepática."
  },
  {
    "id": "moodle_hep_49",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "49. Consulta a usted paciente de 50 años. Tiene antecedentes de DM e HTA. Sus fármacos habituales son metformina, glibenclamida, losartán. Ocasionalmente usa paracetamol cuando tiene cefalea y bebe alcohol solo en reuniones familiares. Refiere dispepsia de varios años de evolución. Ud. solicita ecografía de abdomen, la cual informa: Esteatosis moderada con leve hepatomegalia. ¿Qué conducta tomaría con la paciente?",
    "opciones": [
      "Derivo a gastroenterología para biopsia hepática",
      "Solicito perfil hepático para ver si existe elevación de transaminasas",
      "No pido mayor análisis, pues presenta los antecedentes suficientes para justificar el hallazgo en la ecografía",
      "Corresponde a NASH, derivo para seguimiento por gastroenterología"
    ],
    "correcta": 1,
    "explicacion": "Ante el hallazgo ecográfico de esteatosis hepática (MASLD/NAFLD) en un paciente con síndrome metabólico, el paso inicial es solicitar perfil hepático completo (transaminasas GOT/GPT, FA, GGT, bilirrubina) y hemograma/plaquetas para evaluar inflamación y calcular scores de fibrosis (FIB-4)."
  },
  {
    "id": "moodle_hep_36",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "36. La mayor proporción (prevalencia poblacional) de enfermedad por hígado graso / esteatohepatitis no alcohólica (NAFLD/MASLD) a nivel mundial está en:",
    "opciones": [
      "África y Europa",
      "Sudamérica y Asia",
      "Sudamérica y Medio Oriente",
      "Norteamérica y Sudamérica"
    ],
    "correcta": 2,
    "explicacion": "Según los estudios epidemiológicos globales (Younossi et al.) revisados en clase, las regiones con mayor prevalencia de NAFLD/MASLD en el mundo son Sudamérica y Medio Oriente (> 30%)."
  },
  {
    "id": "moodle_hep_5",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "5. Es indicación de uso de albúmina endovenosa en pacientes cirróticos, EXCEPTO:",
    "opciones": [
      "Evacuación de paracentesis de gran volumen (> 5 litros)",
      "Injuria renal aguda AKI 1a",
      "Peritonitis Bacteriana Espontánea (PBE)",
      "Injuria renal aguda AKI 1b / Síndrome hepatorrenal"
    ],
    "correcta": 1,
    "explicacion": "Las indicaciones clásicas de albúmina en cirrosis son: prevención de disfunción circulatoria post-paracentesis (> 5 L), PBE (1,5 g/kg día 1 y 1 g/kg día 3) y manejo diagnóstico/terapéutico de AKI ≥ 1B o Síndrome Hepatorrenal. En AKI 1A (creatinina < 1,5 mg/dL) se suspenden diuréticos/nefrotóxicos y si requiere volumen se usa cristaloide."
  },
  {
    "id": "moodle_gastro_1",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 1] Si le practica una punción ascítica (paracentesis diagnóstica) a un paciente cirrótico y objetiva un recuento de Polimorfonucleares (PMN) de 251 /µL, ¿cuál es la conducta clínica recomendada?",
    "opciones": [
      "Inicio de terapia antibiótica en forma empírica (y albúmina EV según criterios).",
      "Evaluar exclusivamente con estudios de imágenes.",
      "Esperar el resultado del cultivo de líquido ascítico antes de iniciar antibióticos.",
      "Todas son correctas.",
      "Realizar paracentesis evacuadora total sin antibióticos."
    ],
    "correcta": 0,
    "explicacion": "Un recuento absoluto de PMN ≥ 250 células/mm³ (µL) en líquido ascítico establece el diagnóstico de Peritonitis Bacteriana Espontánea (PBE) y obliga a iniciar tratamiento antibiótico empírico inmediato (ej. ceftriaxona EV) sin esperar el resultado del cultivo."
  },
  {
    "id": "moodle_gastro_3",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 3] ¿Qué conducta se debe tomar en un paciente masculino de 30 años, fisicoculturista, usuario de esteroides anabólicos/hormonas para desarrollar su musculatura y que al realizarse una ecografía abdominal se pesquisa una Lesión Focal Hepática sólida de 1 cm de diámetro?\nI. No se justifica realizar conducta\nII. Suspender terapia hormonal\nIII. Cirugía resectiva urgente\nIV. Controlar y caracterizar con Resonancia Magnética",
    "opciones": [
      "Solo I",
      "II y IV",
      "Ninguna es correcta",
      "Todas son correctas",
      "I, III y IV"
    ],
    "correcta": 1,
    "explicacion": "El uso de esteroides anabólicos androgénicos se asocia al desarrollo de Adenomas Hepatocelulares (con riesgo de transformación maligna y hemorragia). En lesiones pequeñas se debe suspender de inmediato la terapia hormonal (II) y caracterizar/controlar con Resonancia Magnética con contraste hepatobiliar (IV)."
  },
  {
    "id": "moodle_gastro_4",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 4] ¿Cuál es la forma bioquímica más objetiva para evaluar la respuesta renal al tratamiento diurético/dieta hiposódica en el síndrome ascítico?",
    "opciones": [
      "Medición del peso diario aisladamente.",
      "Medición del perímetro abdominal.",
      "Todas son correctas.",
      "Medición de la diuresis en 24 h.",
      "Cuantificación de la excreción de sodio urinario."
    ],
    "correcta": 4,
    "explicacion": "Según pauta oficial de Moodle: Mientras el peso diario sirve para el monitoreo clínico práctico, la cuantificación del Sodio Urinario (en 24 h > 78 mEq/día o relación Na/K urinario > 1 en muestra aislada) es el parámetro más objetivo para evaluar la natriuresis efectiva y distinguir falta de adherencia a la restricción de sal vs resistencia a diuréticos."
  },
  {
    "id": "moodle_gastro_6",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 6] ¿Cuál es la lesión focal hepática SÓLIDA benigna más frecuente?",
    "opciones": [
      "Hepatocarcinoma.",
      "Hiperplasia nodular focal.",
      "Quiste simple.",
      "Ninguna es correcta.",
      "Hemangioma."
    ],
    "correcta": 4,
    "explicacion": "La lesión focal hepática más frecuente en general es el quiste simple (líquida), mientras que la lesión focal hepática SÓLIDA benigna más frecuente es el Hemangioma cavernoso (seguido por la Hiperplasia Nodular Focal)."
  },
  {
    "id": "moodle_gastro_7",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 7] En relación con el Daño Hepático Crónico (DHC), señale lo INCORRECTO:",
    "opciones": [
      "Las consecuencias son el deterioro de la función hepatocelular y aumento de la resistencia intrahepática (hipertensión portal).",
      "En todas las etapas el daño es completamente irreversible.",
      "Las causas más frecuentes son Virus hepatitis C, NASH (MASLD) y Alcohol.",
      "No es necesario la toma de biopsia y estudio histopatológico en todos los casos para hacer el diagnóstico.",
      "Es el principal factor de riesgo de Hepatocarcinoma."
    ],
    "correcta": 1,
    "explicacion": "Es INCORRECTO que en todas las etapas el daño sea irreversible: la fibrosis hepática (e incluso la cirrosis inicial compensada) puede regresar parcialmente si se elimina el factor etiológico (ej. erradicación de VHC, abstinencia alcohólica, baja de peso)."
  },
  {
    "id": "moodle_gastro_8",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 8] Con relación a las Lesiones Focales Hepáticas en general, señale lo CORRECTO:",
    "opciones": [
      "Habitualmente son muy sintomáticas.",
      "La conducta terapéutica es idéntica en todas ellas.",
      "En su totalidad se pesquisan por síntomas dirigidos.",
      "Su incidencia ha disminuido con el tiempo.",
      "La más frecuente de todas (incluyendo quísticas y sólidas) es el quiste hepático simple."
    ],
    "correcta": 4,
    "explicacion": "Según pauta oficial de Moodle: La lesión focal hepática más frecuente de hallar incidentalmente en imágenes es el quiste hepático simple."
  },
  {
    "id": "moodle_gastro_9",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 9] ¿Cuáles son los hechos fisiopatológicos fundamentales que no pueden faltar en la patogenia de la encefalopatía hepática?\nI. Falla renal aguda\nII. Insuficiencia hepatocelular\nIII. Shunts o cortocircuitos portosistémicos\nIV. Daño neurológico estructural irreversible",
    "opciones": [
      "Sólo II",
      "II, III y IV",
      "Todas son correctas",
      "II y III"
    ],
    "correcta": 3,
    "explicacion": "La patogenia de la encefalopatía hepática requiere la combinación de insuficiencia hepatocelular (disminución de la capacidad de detoxificación de amonio en el ciclo de la urea/glutamina) (II) y shunts portosistémicos (III) que derivan sangre portal rica en neurotoxinas intestinales directo a la circulación sistémica."
  },
  {
    "id": "moodle_gastro_11",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 11 / Prueba 2021] ¿Cuál es la medida terapéutica más efectiva y pilar fundamental en el tratamiento de la Esteatosis Hepática No Alcohólica (NAFLD/MASLD)?",
    "opciones": [
      "Vitamina E.",
      "Baja de peso (cambios en estilo de vida, logrando reducción ≥ 7-10% del peso corporal).",
      "Liraglutida en monoterapia sin dieta.",
      "Ninguna es correcta.",
      "Cirugía metabólica de entrada en todos los pacientes."
    ],
    "correcta": 1,
    "explicacion": "La baja de peso (≥ 5% disminuye esteatosis, ≥ 7% resuelve esteatohepatitis/NASH y ≥ 10% regresa fibrosis) mediante dieta mediterránea hipocalórica y ejercicio es la intervención más eficaz y de primera línea."
  },
  {
    "id": "moodle_gastro_14_dhc",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 14] En un paciente con Daño Hepático Crónico (DHC) avanzado y colestásico, es característico que puedan presentar malabsorción predominantemente de:",
    "opciones": [
      "Lípidos (y vitaminas liposolubles A, D, E, K).",
      "Proteínas exclusivamente.",
      "Todas son correctas.",
      "Vitamina B12.",
      "Carbohidratos."
    ],
    "correcta": 0,
    "explicacion": "La disminución de la síntesis y excreción biliar de sales biliares en el DHC avanzado/colestásico altera la formación de micelas, provocando malabsorción de lípidos (esteatorrea) y de vitaminas liposolubles (A, D, E, K)."
  },
  {
    "id": "moodle_gastro_15",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 15] De las siguientes patologías hepáticas, ¿cuál(es) es(son) factor(es) de riesgo para desarrollar Hepatocarcinoma (CHC)?\nI. NASH / MASLD\nII. Cirrosis por alcohol\nIII. Cirrosis por virus hepatotropos (VHB, VHC)\nIV. Daño hepático crónico por autoinmunidad",
    "opciones": [
      "I y II",
      "Ninguna es correcta",
      "Sólo II",
      "Todas son correctas (I, II, III y IV)",
      "II y IV"
    ],
    "correcta": 3,
    "explicacion": "Cualquier causa de cirrosis hepática (alcohol, VHB, VHC, NASH/MASLD, hepatitis autoinmune, CBP, hemocromatosis) constituye un factor de riesgo para el desarrollo de Hepatocarcinoma."
  },
  {
    "id": "moodle_gastro_16",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 16 / Prueba 2021] ¿Cuál de las siguientes enfermedades autoinmunes tiene la mayor asociación frecuencia con la Colangitis Biliar Primaria (CBP)?",
    "opciones": [
      "Síndrome de Sjögren.",
      "Esclerodermia.",
      "Ninguna es correcta.",
      "Acidosis tubular renal.",
      "Tiroiditis de Hashimoto."
    ],
    "correcta": 0,
    "explicacion": "Aunque la CBP puede asociarse a tiroiditis y esclerosis sistémica limitada, la asociación extrahepática más frecuente (presente hasta en 50-70% de los pacientes) es el Síndrome Sicca / Síndrome de Sjögren."
  },
  {
    "id": "moodle_gastro_18",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 18 / Prueba 2021] Para establecer el diagnóstico de Colangitis Biliar Primaria (CBP) se requiere:",
    "opciones": [
      "Obligatoriamente una colangiorresonancia patológica.",
      "Solo la ausencia de marcadores virales para VHB y VHC.",
      "La asociación de IgG baja con ASMA (+).",
      "Solo con biopsia hepática se puede hacer el diagnóstico.",
      "Perfil hepático alterado de predominio colestásico (FA elevada) asociado a anticuerpos antimitocondriales (AMA) positivos."
    ],
    "correcta": 4,
    "explicacion": "El diagnóstico de CBP se confirma de manera no invasiva (sin necesidad de biopsia hepática) cuando coexisten colestasia bioquímica (elevación de FA de origen hepático por ≥ 6 meses) y Anticuerpos Antimitocondriales (AMA ≥ 1:40, presentes en > 90-95% de los casos)."
  },
  {
    "id": "moodle_gastro_23",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 23] En la población de riesgo de Hepatocarcinoma (pacientes cirróticos Child A/B o Child C en lista de trasplante), ¿cuál es el screening semestral indicado?\nI. Medición de Alfafetoproteína (AFP)\nII. Biopsia hepática seriada\nIII. Estudio imagenológico (Ecografía abdominal cada 6 meses)\nIV. Perfil hepático mensual",
    "opciones": [
      "II, III y IV",
      "I, II y IV",
      "I y III",
      "Solo I",
      "Todas son correctas"
    ],
    "correcta": 2,
    "explicacion": "La vigilancia (screening) de Hepatocarcinoma en pacientes con cirrosis se realiza cada 6 meses mediante Ecografía Abdominal (III) asociada a la medición de Alfafetoproteína sérica (AFP) (I)."
  },
  {
    "id": "moodle_gastro_25",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 25] ¿Qué medidas terapéuticas forman parte del manejo de la encefalopatía hepática?",
    "opciones": [
      "Disminución de la producción y absorción de amonio intestinal (disacáridos no absorbibles como lactulosa y antibióticos no absorbibles como rifaximina).",
      "Identificar y corregir precozmente los factores precipitantes (infecciones, HDA, constipación, deshidratación/diuréticos, psicofármacos).",
      "Todas son correctas.",
      "Uso de potenciadores del metabolismo del amonio (ej. L-ornitina L-aspartato).",
      "Medidas nutricionales y de soporte general (evitar restricción proteica severa)."
    ],
    "correcta": 2,
    "explicacion": "Todas las alternativas mencionadas forman parte integral del manejo de la encefalopatía hepática."
  },
  {
    "id": "moodle_gastro_27",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 27] ¿En cuál de las siguientes situaciones clínicas usted debe realizar una Paracentesis Diagnóstica?",
    "opciones": [
      "Todas son correctas.",
      "Deterioro clínico o de laboratorio (encefalopatía, AKI, leucocitosis) de un cirrótico con ascitis.",
      "Debut de un síndrome ascítico (ascitis de novo).",
      "Toda hospitalización de un paciente cirrótico con ascitis.",
      "Sospecha clínica de Peritonitis Bacteriana Espontánea (fiebre, dolor abdominal)."
    ],
    "correcta": 0,
    "explicacion": "La paracentesis diagnóstica está indicada en todo debut de ascitis, en todo paciente cirrótico con ascitis que ingresa al hospital (aunque esté asintomático) y ante cualquier signo de infección, encefalopatía, HDA o deterioro renal."
  },
  {
    "id": "moodle_gastro_29",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 29] ¿Cuál es el evento fisiopatológico central más relevante en la patogenia de las descompensaciones del Daño Hepático Crónico (ascitis, hemorragia variceal, encefalopatía, SHR)?",
    "opciones": [
      "Insuficiencia renal aguda primaria.",
      "Hipertensión portal.",
      "Hipoglicemia en ayuno.",
      "Colestasia intrahepática aislada.",
      "Malabsorción de grasas."
    ],
    "correcta": 1,
    "explicacion": "La Hipertensión Portal (especialmente cuando supera el umbral clínicamente significativo de HVPG ≥ 10 mmHg) desencadena la vasodilatación esplácnica, circulación hiperdinámica, formación de colaterales/várices, ascitis y síndrome hepatorrenal."
  },
  {
    "id": "moodle_gastro_30_shr",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 30] Paciente cirrótico en tratamiento con diuréticos a dosis máximas se hospitaliza con sospecha de falla renal. ¿Qué medidas se deben indicar para prevenir la aparición de Síndrome Hepatorrenal?\nI. Evitar uso exagerado de diuréticos (suspenderlos en AKI)\nII. Expansión plasmática con albúmina humana según indicación\nIII. Prevenir y tratar precozmente infecciones (ej. PBE)\nIV. Evitar estrictamente el uso de AINEs y nefrotóxicos",
    "opciones": [
      "II, III y IV",
      "I y II",
      "I, III y IV",
      "Todas son correctas (I, II, III y IV)",
      "Solo I"
    ],
    "correcta": 3,
    "explicacion": "Todas (suspender diuréticos y betabloqueadores en AKI, prohibir AINEs porque inhiben prostaglandinas vasodilatadoras de la arteriola aferente, tratar infecciones y usar albúmina en PBE/paracentesis masiva/AKI ≥ 1B) previenen el Síndrome Hepatorrenal."
  },
  {
    "id": "prueba2_2021_27",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 27] Mujer de 38 años ingresa a urgencias por segunda vez en 2 días por dolor abdominal intenso en epigastrio de carácter cólico, afebril. Laboratorio día 1: BT 2,0 mg/dL, GPT 350 U/L, GOT 400 U/L, FA 170, GGT 110. Laboratorio día 2 (24 h después): BT 1,5 mg/dL, GPT 90 U/L, GOT 100 U/L, FA 180, GGT 130. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Hepatitis alcohólica",
      "Gastroenteritis aguda",
      "Hepatitis aguda viral",
      "Obstrucción aguda transitoria de la vía biliar (coledocolitiasis con migración de cálculo)"
    ],
    "correcta": 3,
    "explicacion": "Caso clínico clásico de Perfil Hepático Alterado: La coledocolitiasis aguda produce inicialmente dolor cólico biliar e importante ascenso agudo de transaminasas (GOT/GPT 300-1.000 U/L por hipertensión ductal brusca) que caen rápidamente (> 50% en 24-48 h) tras el paso del cálculo, persistiendo o subiendo luego la FA y GGT."
  },
  {
    "id": "prueba2_2021_31",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 31] ¿Cuál de los siguientes fármacos se utiliza como terapia de segunda línea asociado al Ácido Ursodesoxicólico (AUDC) para tratar pacientes con Colangitis Biliar Primaria (CBP) con respuesta bioquímica incompleta?",
    "opciones": [
      "Atorvastatina",
      "Bezafibrato (o Ácido Obeticólico)",
      "Ezetimiba",
      "Simvastatina"
    ],
    "correcta": 1,
    "explicacion": "En pacientes con CBP que no logran respuesta bioquímica completa tras 12 meses de Ácido Ursodesoxicólico (AUDC 13-15 mg/kg/día), se asocia Bezafibrato (agonista PPAR, estudio BEZURSO) o Ácido Obeticólico."
  },
  {
    "id": "prueba2_2021_36",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 36] Ud. recibe interconsulta de un paciente con síndrome metabólico y perfil hepático alterado. Solicita un FibroScan que informa 10 kPa, equivalente a estadio F3 en la escala METAVIR. Esto corresponde a:",
    "opciones": [
      "Ausencia de fibrosis (F0)",
      "Fibrosis leve (F1)",
      "Fibrosis severa / avanzada en puentes (F3)",
      "Cirrosis descompensada (F4)"
    ],
    "correcta": 2,
    "explicacion": "En la escala METAVIR: F0 = sin fibrosis, F1 = fibrosis portal sin septos, F2 = fibrosis significativa (pocos septos), F3 = fibrosis severa/avanzada (numerosos septos en puentes sin cirrosis) y F4 = cirrosis."
  },
  {
    "id": "prueba2_2021_38",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 38] Un Gradiente de Albúmina Suero-Ascitis (GASA = Albúmina sérica - Albúmina en líquido ascítico) ≥ 1,1 g/dL indica hipertensión portal y corresponde característicamente a:",
    "opciones": [
      "Cirrosis hepática (e insuficiencia cardíaca / síndrome de Budd-Chiari)",
      "Serositis lúpica",
      "Carcinomatosis peritoneal",
      "Síndrome nefrótico"
    ],
    "correcta": 0,
    "explicacion": "Un GASA ≥ 1,1 g/dL tiene un 97% de exactitud para diagnosticar ascitis secundaria a Hipertensión Portal (siendo la Cirrosis Hepática su causa más frecuente, con proteínas en líquido ascítico < 2,5 g/dL). Carcinomatosis peritoneal, TBC peritoneal, pancreatitis y síndrome nefrótico cursan con GASA < 1,1 g/dL."
  },
  {
    "id": "prueba2_2021_41",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 41] Si usted realiza una paracentesis de control a las 48 horas de iniciado el tratamiento antibiótico en un paciente con Peritonitis Bacteriana Espontánea (PBE), ¿en qué porcentaje mínimo se espera que caiga el recuento de PMN para definir respuesta adecuada al tratamiento?",
    "opciones": [
      "10%",
      "≥ 25% respecto al valor basal",
      "5%",
      "Solo importa la glucosa"
    ],
    "correcta": 1,
    "explicacion": "El éxito terapéutico a las 48 horas en la PBE se define por una reducción de al menos un 25% en el recuento absoluto de PMN en el líquido ascítico respecto al basal; si no disminuye al menos un 25%, se define fracaso terapéutico y obliga a ampliar cobertura antibiótica y descartar peritonitis secundaria."
  },
  {
    "id": "prueba2_2021_42",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 42] En un paciente cirrótico con ascitis con proteínas bajas en líquido ascítico (< 1,5 g/dL) sin episodio previo de PBE, es indicación de quimioprofilaxis antibiótica primaria permanente (ej. norfloxacino/ciprofloxacino) la presencia de:",
    "opciones": [
      "Child-Pugh A (5 puntos)",
      "Bilirrubina total de 1,2 mg/dL",
      "Función renal alterada (Creatinina ≥ 1,2 mg/dL o BUN ≥ 25 mg/dL) y/o hiponatremia (Na ≤ 130 mEq/L) o Child-Pugh ≥ 9 con BT ≥ 3 mg/dL",
      "Solo tener GASA > 1,1 g/dL sin insuficiencia hepática ni renal"
    ],
    "correcta": 2,
    "explicacion": "La profilaxis primaria crónica de PBE está indicada en cirróticos con proteínas en líquido ascítico < 1,5 g/dL que además cumplen criterios de alto riesgo: insuficiencia hepática avanzada (Child-Pugh ≥ 9 puntos y bilirrubina ≥ 3 mg/dL) o disfunción renal/hiponatremia (Creatinina ≥ 1,2 mg/dL, BUN ≥ 25 mg/dL o Na ≤ 130 mEq/L)."
  },
  {
    "id": "internado_32_cep",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 32] Hombre de 44 años con antecedente de Colitis Ulcerosa desde hace 5 años (en remisión con mesalazina) es evaluado por exámenes de control que revelan: Fosfatasa alcalina 412 U/L, GPT 78 U/L, GOT 62 U/L, Bilirrubina total 2,0 mg/dL (directa 1,5 mg/dL) y Anticuerpos Antimitocondriales (AMA) negativos. ¿Cuál de los siguientes diagnósticos es el más probable?",
    "opciones": [
      "Colangitis biliar primaria con AMA negativos",
      "Daño hepático inducido por mesalazina",
      "Esteatosis hepática no alcohólica",
      "Colangitis Esclerosante Primaria (CEP)",
      "Cirrosis hepática alcohólica"
    ],
    "correcta": 3,
    "explicacion": "Todo perfil hepático colestásico (FA muy elevada) con AMA negativo en un hombre con antecedente de Colitis Ulcerosa obliga a diagnosticar Colangitis Esclerosante Primaria (CEP); si la colangio-RM es normal pero la clínica/laboratorio es típica, corresponde a una CEP de pequeño conducto (confirmada por biopsia hepática con fibrosis periductal en 'tela de cebolla')."
  },
  {
    "id": "pauta2025_2_hvpg",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 2] De las siguientes alternativas, ¿a partir de qué valor de Gradiente de Presión Venosa Hepática (HVPG) se define 'Hipertensión Portal Clínicamente Significativa' (CSPH)?",
    "opciones": [
      "HVPG > 8 mmHg",
      "HVPG > 5 mmHg (define hipertensión portal sinusoidal, pero aún subclínica entre 6 y 9 mmHg)",
      "HVPG ≥ 10 mmHg",
      "Ninguna de las anteriores"
    ],
    "correcta": 2,
    "explicacion": "Según los consensos de Baveno VII: el HVPG normal es 1-5 mmHg; un HVPG > 5 mmHg define hipertensión portal, y un HVPG ≥ 10 mmHg define Hipertensión Portal Clínicamente Significativa (umbral a partir del cual aparecen várices gastroesofágicas y descompensaciones como ascitis)."
  },
  {
    "id": "prueba2_2021_17",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 17] ¿A partir de cuántos gramos de alcohol al día en un varón (y la mitad en mujeres) mantenidos en el tiempo aumenta significativamente el riesgo de desarrollar Daño Hepático Crónico por alcohol?",
    "opciones": [
      "10 g/día",
      "20 g/día",
      "30 g/día (30-40 g/día en hombres y ≥ 20 g/día en mujeres)",
      "150 g/día exclusivamente"
    ],
    "correcta": 2,
    "explicacion": "Según los apuntes de hepatología, el umbral de riesgo hepatotóxico para desarrollar esteatohepatitis y cirrosis alcohólica se sitúa a partir de ≥ 30 g/día de etanol en hombres y ≥ 20 g/día en mujeres."
  },
  {
    "id": "prueba2_2021_18",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 18] ¿Cuál es el factor de riesgo individual más prevalente y relevante asociado al desarrollo de hígado graso metabólico (NAFLD/MASLD)?",
    "opciones": [
      "Hipotrigliceridemia",
      "Bajo peso",
      "Obesidad (especialmente obesidad visceral / síndrome metabólico)",
      "Consumo de café"
    ],
    "correcta": 2,
    "explicacion": "Según la pauta de la 2ª Prueba 2021, la Obesidad (presente en > 70-80% de los pacientes con esteatosis y NASH) y el síndrome metabólico son los factores de riesgo más relevantes."
  },
  {
    "id": "prueba2_2021_19",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 19] Si un paciente con hígado graso tiene un NAFLD Fibrosis Score (NFS) de +1,1 (mayor al punto de corte alto de +0,676), significa que:",
    "opciones": [
      "Probablemente no tiene hígado graso",
      "Tiene bajo riesgo de fibrosis (F0-F1)",
      "Tiene fibrosis hepática avanzada / esteatohepatitis con fibrosis F3-F4",
      "Descarta cirrosis por completo"
    ],
    "correcta": 2,
    "explicacion": "En el NAFLD Fibrosis Score (NFS), un valor < -1,455 descarta fibrosis avanzada (F0-F2), entre -1,455 y +0,676 es indeterminado, y un puntaje > +0,676 (como 1,1) predice con alta especificidad la presencia de fibrosis avanzada/severa (F3-F4)."
  },
  {
    "id": "prueba2_2021_20",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 20] Los estudios elastográficos / imágenes (ej. FibroScan / elastografía transitoria) para evaluar hepatopatías crónicas tienen por característica principal:",
    "opciones": [
      "Estimar de forma no invasiva el grado de rigidez/fibrosis hepática o cirrosis (y evitar biopsias innecesarias)",
      "Determinar con exactitud el genotipo viral",
      "Establecer por sí solos la etiología exacta del daño hepático",
      "Reemplazar a la endoscopía en una HDA aguda"
    ],
    "correcta": 0,
    "explicacion": "La elastografía hepática (FibroScan) mide la velocidad de propagación de una onda elástica en kilopascales (kPa) para estimar el estadio de fibrosis (F0 a F4) de manera no invasiva."
  },
  {
    "id": "prueba2_2021_22",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 22] Según los criterios EASL-CLIF para Falla Hepática Aguda sobre Crónica (ACLF), ¿a partir de qué nivel de creatinina sérica (sin requerimiento de terapia de reemplazo renal) se define Falla Renal como órgano en falla (CLIF-OF score = 3)?",
    "opciones": [
      "≥ 1,5 mg/dL (define disfunción renal que suma riesgo para ACLF cuando se asocia a otra falla orgánica o encefalopatía III-IV)",
      "≥ 2,0 mg/dL (define Falla Renal aislada como órgano en falla en escala CLIF-SOFA/CLIF-C OF)",
      "≥ 2,5 mg/dL",
      "≥ 3,0 mg/dL"
    ],
    "correcta": 1,
    "explicacion": "En los criterios EASL-CLIF (estudio CANONIC), una creatinina ≥ 2,0 mg/dL (o uso de diálisis) define Falla Renal establecida (mientras que una creatinina entre 1,5 y 1,9 mg/dL define disfunción renal que permite diagnosticar ACLF grado 1 si se asocia a otra falla orgánica o encefalopatía grado III-IV)."
  },
  {
    "id": "prueba2_2021_35",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 35] En un paciente con cirrosis hepática compensada y asintomática, la mediana de sobrevida estimada (comparada con los ~2 años de la cirrosis descompensada) es de aproximadamente:",
    "opciones": [
      "2 años",
      "6 meses",
      "4 años",
      "12 años (≥ 10-12 años)"
    ],
    "correcta": 3,
    "explicacion": "Según la historia natural clásica de la cirrosis (D'Amico), la mediana de sobrevida de un paciente con cirrosis compensada supera los 12 años, cayendo drásticamente a ~2 años una vez que ocurre la primera descompensación (ascitis, hemorragia variceal, encefalopatía o ictericia)."
  },
  {
    "id": "internado_26_pbs",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 26] Hombre de 72 años, cirrótico por OH Child B, consulta por CEG, ictericia y dolor abdominal difuso de 72 hrs. Paracentesis diagnóstica muestra: leucocitos 1.003/mm³ con 80% PMN (802 PMN/mm³), proteínas totales en líquido ascítico 2,9 g/dL, albúmina en líquido 1,5 g/dL (albúmina sérica 2,9 g/dL → GASA 1,4), glucosa en líquido ascítico 40 mg/dL y LDH 395 UI/L (mayor al límite superior sérico). ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Peritonitis bacteriana espontánea clásica",
      "Peritonitis bacteriana secundaria (cumple criterios de Runyon)",
      "Carcinomatosis peritoneal",
      "Ascitis neutrocítica",
      "Hidrotórax hepático"
    ],
    "correcta": 1,
    "explicacion": "Tiene PMN ≥ 250/mm³ (802 PMN) pero además cumple los 3 Criterios de Runyon para sospechar Peritonitis Bacteriana Secundaria (perforación o absceso intraabdominal): 1) Proteínas totales en LA > 1 g/dL (tiene 2,9 g/dL), 2) Glucosa en LA < 50 mg/dL (tiene 40 mg/dL) y 3) LDH en LA > límite superior normal del suero (395 UI/L). Requiere TAC de abdomen urgente y cobertura para anaerobios/enterococos."
  },
  {
    "id": "pauta2025_3_ascitis",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 3] Hombre de 45 años, hipertenso y diabético de 10 años de evolución, ingresa al servicio de urgencia por fatiga y baja de peso de 15 kg en los últimos 3 meses. Al examen físico se pesquisa debut de ascitis. ¿Cuál sería la conducta más apropiada?",
    "opciones": [
      "Exámenes de laboratorio generales, paracentesis diagnóstica y hospitalizar para estudio etiológico.",
      "Solo indicar furosemida y espironolactona sin puncionar.",
      "Alta sin estudio.",
      "Ninguna de las anteriores."
    ],
    "correcta": 0,
    "explicacion": "Todo debut de ascitis asociado a síndrome consuntivo (baja de 15 kg en 3 meses) requiere hospitalización, exámenes generales y paracentesis diagnóstica (GASA, recuento celular, proteínas totales, cultivo, citología/ADA) para diferenciar hipertensión portal/ hepatocarcinoma de carcinomatosis o tuberculosis peritoneal."
  },
  {
    "id": "pauta2025_4_eh",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 4] Paciente de 70 años cirrótico consulta por historia de irritabilidad y alteración del ciclo sueño-vigilia (insomnio nocturno y somnolencia diurna). ¿Cuál de las siguientes alternativas sería lo correcto?",
    "opciones": [
      "Derivar al neurólogo para indicar hipnóticos",
      "Iniciar benzodiazepinas (estrictamente contraindicadas porque precipitan coma hepático)",
      "Reconocer encefalopatía hepática e iniciar lactulosa (y asociar rifaximina para prevención de recurrencias/optimizar respuesta)",
      "Restringir completamente las proteínas de la dieta"
    ],
    "correcta": 2,
    "explicacion": "La inversión del ritmo sueño-vigilia e irritabilidad en un paciente cirrótico son manifestaciones clásicas de Encefalopatía Hepática grado I. Se maneja buscando precipitantes e iniciando lactulosa (titulada para lograr 2-3 deposiciones blandas/día) y rifaximina (550 mg c/12 h)."
  },
  {
    "id": "cap2021_1",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 1] ¿Cuál es el método más eficaz para tratar la esteatohepatitis no alcohólica (NASH/MASH)?",
    "opciones": [
      "Bajar de peso",
      "Liraglutida",
      "Cirugía metabólica",
      "Vitamina E",
      "Uso de metformina"
    ],
    "correcta": 0,
    "explicacion": "La baja de peso (≥ 7-10% del peso corporal mediante cambios en el estilo de vida) es la intervención de primera línea y más eficaz para revertir la esteatohepatitis y regresar la fibrosis."
  },
  {
    "id": "cap2021_3",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 3] ¿Qué conducta clínica debe tomar en un paciente con ascitis y que presenta un recuento de Polimorfonucleares (PMN) de 500 cél/mm³ en el líquido ascítico?",
    "opciones": [
      "Solicitar cultivo del líquido ascítico y esperar el resultado para decidir la conducta.",
      "Tratamiento empírico con antibióticos de inmediato (previa toma de cultivos).",
      "Observar evolución.",
      "Ninguna es correcta.",
      "Paracentesis evacuadora masiva sin antibióticos."
    ],
    "correcta": 1,
    "explicacion": "Todo recuento de PMN ≥ 250/mm³ en líquido ascítico confirma Peritonitis Bacteriana Espontánea (PBE) y obliga a iniciar tratamiento antibiótico empírico de inmediato (ej. ceftriaxona EV + albúmina según criterios) sin esperar el resultado del cultivo."
  },
  {
    "id": "cap2021_6",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 6] Con relación al Daño Hepático Crónico (DHC), señale la aseveración ERRÓNEA:",
    "opciones": [
      "Las causas más frecuentes son la etiología viral, por NASH y alcohol.",
      "La presencia de las complicaciones (descompensación) empeora drásticamente el pronóstico de la enfermedad.",
      "El diagnóstico requiere y se confirma obligatoriamente con el estudio histopatológico (biopsia) del hígado.",
      "La hipertensión portal es el hecho fisiopatológico más relevante en la génesis de las complicaciones.",
      "La fibrosis/cirrosis hepática inicial puede ser, en ciertas condiciones (al eliminar el agente causal), parcialmente reversible."
    ],
    "correcta": 2,
    "explicacion": "La aseveración ERRÓNEA es la C: para diagnosticar Daño Hepático Crónico NO es necesario realizar biopsia hepática ni estudio histopatológico de rutina, pues se diagnostica con clínica, laboratorio e imágenes/elastografía."
  },
  {
    "id": "cap2021_7",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 7] ¿Cuál es el factor de riesgo individual más relevante asociado a hígado graso / progresión de esteatohepatitis según la pauta del curso?",
    "opciones": [
      "Síndrome metabólico.",
      "Glicemia de ayuno alterada.",
      "Obesidad (y Diabetes Mellitus tipo 2 para progresión a fibrosis avanzada).",
      "Diabetes mellitus.",
      "Dislipidemia."
    ],
    "correcta": 2,
    "explicacion": "En la pauta del curso de Gastro UV se marca Obesidad como el factor de riesgo principal (nota: en la literatura actual la DM2 es el predictor más fuerte de progresión rápida a fibrosis avanzada F3-F4)."
  },
  {
    "id": "cap2021_9",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 9] De los diferentes scores que se usan en la actualidad en gastroenterología, ¿cuál o cuáles de ellos sirven para evaluar el pronóstico del Daño Hepático Crónico / Cirrosis?\nI. MELD-Na\nII. Child-Pugh\nIII. Los Ángeles (esofagitis por RGE)\nIV. Roma IV (trastornos digestivos funcionales)",
    "opciones": [
      "Solo I.",
      "Solo II.",
      "Todas son correctas.",
      "I, II y IV.",
      "I y II."
    ],
    "correcta": 4,
    "explicacion": "Las escalas pronósticas de función hepática y mortalidad en cirrosis son el score de Child-Pugh (II) y el score MELD / MELD-Na (I). Los Ángeles clasifica la esofagitis péptica y Roma IV diagnostica trastornos funcionales como SII."
  },
  {
    "id": "cap2021_10",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 10] El cáncer de vesícula biliar se correlaciona patogénicamente de forma directa con:",
    "opciones": [
      "Colesterolosis.",
      "Pólipo colesterolósico.",
      "Senos de Rokitansky-Aschoff.",
      "Colelitiasis."
    ],
    "correcta": 3,
    "explicacion": "El principal factor de riesgo para el Adenocarcinoma de Vesícula Biliar en Chile es la Colelitiasis sintomática o con cálculos grandes (> 2,5-3 cm) / inflamación crónica litiásica (presente en > 85-90% de los casos). La colesterolosis y los pólipos de colesterol son lesiones benignas sin potencial maligno."
  },
  {
    "id": "cap2021_11",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 11] El daño hepático crónico se define como la injuria prolongada del hígado producida por diversas causas. El estadio final anatomopatológico se caracteriza por:",
    "opciones": [
      "Esteatosis macrovesicular.",
      "Esteatosis microvesicular.",
      "Degeneración turbia.",
      "Cirrosis."
    ],
    "correcta": 3,
    "explicacion": "La cirrosis hepática es el estadio final histológico del DHC, caracterizado por fibrosis en puentes que distorsiona la arquitectura lobulillar y vascular formando nódulos de regeneración."
  },
  {
    "id": "cap2021_12",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 12] En Chile, la presencia de cálculos en la vesícula biliar (colelitiasis) o en las vías biliares (coledocolitiasis) es factor de riesgo directo de las siguientes patologías, EXCEPTO:",
    "opciones": [
      "Colecistitis aguda.",
      "Pancreatitis aguda biliar.",
      "Colangitis aguda bacteriana.",
      "Cáncer de vesícula biliar.",
      "Cáncer de páncreas."
    ],
    "correcta": 4,
    "explicacion": "La litiasis biliar produce colecistitis aguda, coledocolitiasis, colangitis aguda, pancreatitis aguda biliar y cáncer de vesícula biliar, pero NO es el factor etiológico del adenocarcinoma ductal de páncreas (cuyos factores principales son tabaquismo, obesidad, DM y pancreatitis crónica)."
  },
  {
    "id": "cap2021_13",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 13] En los pacientes con Cirrosis Hepática, ¿qué exámenes nunca deben faltar en su seguimiento periódico?\nI. Ecografía abdominal (cada 6 meses)\nII. Colonoscopía de rutina semestral\nIII. Endoscopía digestiva alta (según Baveno/screening de várices)\nIV. Medición de alfafetoproteína (AFP cada 6 meses)",
    "opciones": [
      "I y II.",
      "Todas son correctas.",
      "I, III y IV.",
      "I, II y III.",
      "III y IV."
    ],
    "correcta": 2,
    "explicacion": "El seguimiento estructurado del paciente cirrótico incluye tamizaje semestral de hepatocarcinoma con Ecografía abdominal (I) + Alfafetoproteína (IV), y pesquisa/seguimiento de hipertensión portal con Endoscopía Digestiva Alta (III)."
  },
  {
    "id": "cap2021_15",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 15] Hombre alcohólico presenta cuadro de ascitis a tensión (Grado 3). ¿Cuáles son las medidas terapéuticas disponibles dentro del manejo de su síndrome ascítico?\nI. Paracentesis evacuadora (asociada a reposición de albúmina)\nII. Diuréticos (espironolactona +/- furosemida y restricción de sodio)\nIII. TIPS (en casos refractarios seleccionados)\nIV. Trasplante hepático (tratamiento definitivo)",
    "opciones": [
      "I, II y III.",
      "I y II (manejo médico de primera línea de la ascitis a tensión).",
      "Solo I.",
      "I, II y IV.",
      "Todas son correctas (todas son opciones terapéuticas disponibles en el manejo escalonado)."
    ],
    "correcta": 1,
    "explicacion": "En la ascitis grado 3 (a tensión), el tratamiento de primera línea es la Paracentesis Evacuadora total (con infusión de 6-8 g de albúmina por litro extraído si > 5 L) (I) seguida de dieta hiposódica y Diuréticos (II) para evitar la reacumulación (siendo TIPS y trasplante opciones para ascitis refractaria)."
  },
  {
    "id": "cap2021_16",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 16] La causa clásica más frecuente de Cirrosis Hepática Micronodular (nódulos uniformes < 3 mm de diámetro, cirrosis de Laënnec) es:",
    "opciones": [
      "Hepatitis D",
      "Alcohol",
      "Hepatitis B",
      "Hepatitis A"
    ],
    "correcta": 1,
    "explicacion": "El consumo crónico de Alcohol es la causa prototípica de cirrosis micronodular (nódulos < 3 mm), mientras que las hepatitis virales crónicas (VHB, VHC) suelen producir cirrosis macronodular o mixta."
  },
  {
    "id": "cap2021_17",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 17] Histopatológicamente, la Cirrosis Hepática consiste en:",
    "opciones": [
      "Fibrosis portal aislada sin nódulos.",
      "Inflamación crónica portal con necrosis.",
      "Fibrosis difusa con formación de nódulos de regeneración (y distorsión de la arquitectura vascular).",
      "Inflamación aguda con cuerpos de Councilman."
    ],
    "correcta": 2,
    "explicacion": "La definición histológica de cirrosis exige la presencia simultánea de septos fibrosos en puentes y nódulos parenquimatosos de regeneración."
  },
  {
    "id": "cap2021_21",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 21] Paciente femenina de 45 años que consulta al Servicio de Urgencia por dolor persistente de inicio brusco en hipocondrio derecho de 7 horas de evolución, fiebre, sudoración, náuseas y vómitos. A la anamnesis destaca ingesta de comida grasa ('pollo con papas fritas') y antecedente de colelitiasis. Al examen físico presenta dolor a la palpación en hipocondrio derecho con tope inspiratorio (Murphy +) y defensa abdominal local. ¿Cuál es su diagnóstico inicial?",
    "opciones": [
      "Colecistitis aguda litiásica.",
      "Apendicitis aguda.",
      "Obstrucción intestinal.",
      "Colecistitis aguda alitiásica."
    ],
    "correcta": 0,
    "explicacion": "Dolor biliar prolongado (> 4-6 horas) + fiebre + signo de Murphy positivo en paciente con antecedente de cálculos vesiculares configura el diagnóstico clásico de Colecistitis Aguda Litiásica (Criterios de Tokio)."
  },
  {
    "id": "cap2021_22",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 22] Paciente masculino de 65 años con cuadro de ictericia progresiva, coluria y acolia de 2 meses de evolución. Al examen físico se palpa vesícula biliar distendida e indolora (Signo de Courvoisier-Terrier). Con estos antecedentes semiológicos, usted esperaría encontrar con mayor probabilidad:",
    "opciones": [
      "Carcinoma ductal de la cabeza del páncreas (neoplasia periampular).",
      "Coledocolitiasis benigna.",
      "Carcinoma acinar de la cola del páncreas.",
      "Colecistitis crónica escleroatrófica."
    ],
    "correcta": 0,
    "explicacion": "La Ley de Courvoisier-Terrier (ictericia obstructiva silenciosa + vesícula biliar palpable e indolora) orienta a obstrucción maligna distal del colédoco por una neoplasia periampular, siendo la más frecuente el Adenocarcinoma Ductal de la Cabeza del Páncreas (a diferencia de la coledocolitiasis donde la vesícula suele tener paredes fibrosas por colecistitis crónica y no se distiende)."
  },
  {
    "id": "cap2021_26",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 26] Según las diferentes etiologías de la Cirrosis Hepática, ¿cuál es la población que debe ser sometida a programa de tamizaje (screening) semestral de hepatocarcinoma?",
    "opciones": [
      "Cirrosis por virus hepatitis C.",
      "Todas son correctas (toda cirrosis Child A/B o Child C en espera de trasplante, independiente de su etiología).",
      "Cirrosis por alcohol.",
      "Cirrosis por hemocromatosis.",
      "Cirrosis por virus hepatitis B."
    ],
    "correcta": 1,
    "explicacion": "Todas las etiologías de cirrosis (VHC, VHB, alcohol, hemocromatosis, NASH, CBP, HAI) tienen indicación de vigilancia semestral con ecografía abdominal + AFP."
  },
  {
    "id": "cap2021_28",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 28] Usted está operando una colecistectomía. Al palpar la vesícula nota un área de consistencia pétrea/dura, difusa. Al disecarla se observa una lesión polipoidea friable con áreas de necrosis, hemorragia y engrosamiento parietal mal definido, con múltiples cálculos en su interior. ¿Cuál es su diagnóstico macroscópico más probable?",
    "opciones": [
      "Colecistitis crónica simple.",
      "Cáncer vesicular (Adenocarcinoma de vesícula biliar) y colelitiasis múltiple.",
      "Colesterolosis vesicular.",
      "Vesícula biliar normal."
    ],
    "correcta": 1,
    "explicacion": "Una pared vesicular indurada/pétrea, mal delimitada, con masa polipoidea friable y necrótica asociada a colelitiasis corresponde macroscópicamente a un Cáncer de Vesícula Biliar."
  },
  {
    "id": "cap_gastro_diag_2",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] ¿La elastasa fecal se utiliza para determinar diarrea por déficit de:",
    "opciones": [
      "Factor intrínseco gástrico",
      "Colecistoquinina",
      "Lipasa pancreática (insuficiencia pancreática exocrina)",
      "Amilasa pancreática",
      "Insuficiencia pancreática exocrina global"
    ],
    "correcta": 2,
    "explicacion": "La elastasa-1 fecal es una enzima resistente a la degradación proteolítica intestinal; niveles bajos (< 200 µg/g) confirman Insuficiencia Pancreática Exocrina (déficit de lipasa/amilasa/proteasas)."
  },
  {
    "id": "cap_gastro_diag_6",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] En relación a la Tomografía Axial Computada (TAC) en el estudio de un paciente con diagnóstico de abdomen agudo, es correcto que:",
    "opciones": [
      "Se debe solicitar siempre de entrada a todos los pacientes.",
      "Es un examen de baja radiación.",
      "Es operador dependiente.",
      "Es de alta sensibilidad y especificidad para patología intraabdominal aguda.",
      "Útil solo en duda diagnóstica menor."
    ],
    "correcta": 3,
    "explicacion": "La TAC de abdomen y pelvis con contraste es el estándar de oro en el abdomen agudo por su extraordinaria sensibilidad y especificidad para identificar causas quirúrgicas y médicas."
  },
  {
    "id": "cap_gastro_diag_8",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Es(son) criterios de gravedad en enfermedades diarreicas agudas infecciosas, EXCEPTO:",
    "opciones": [
      "Uso reciente de antibióticos (riesgo de C. difficile)",
      "Antecedente de Enfermedad de Crohn o EII previa (no es un criterio de gravedad per se de una EDA aislada)",
      "Temperatura ≥ 38,5 °C",
      "Disentería (deposiciones con sangre/moco)",
      "Signos de hipovolemia / deshidratación severa"
    ],
    "correcta": 1,
    "explicacion": "Los criterios de severidad en EDA son: fiebre alta, disentería, dolor abdominal intenso, signos de hipovolemia, uso reciente de ATB, edad > 65 años e inmunosupresión. Tener EII de base es una condición de riesgo pero no un criterio definitorio de gravedad de una EDA infecciosa."
  },
  {
    "id": "onedrive_ex_p16",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 16] ¿Cuál de los siguientes exámenes de laboratorio tiene mejor rendimiento en la sospecha de coledocolitiasis?",
    "opciones": [
      "Ninguna es correcta",
      "Pruebas hepáticas: GGT, fosfatasas alcalinas y bilirrubina directa",
      "Lipasa, amilasa, hemograma y proteína C reactiva",
      "Uremia, amilasa y lipasa",
      "Pruebas hepáticas: GOT, GPT y bilirrubina indirecta"
    ],
    "correcta": 1,
    "explicacion": "La obstrucción biliar por coledocolitiasis produce un patrón colestásico en el perfil hepático con elevación predominante de fosfatasas alcalinas (FA), GGT y bilirrubina directa."
  },
  {
    "id": "onedrive_ex_p42",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 42] En un paciente con cirrosis descompensada (encefalopatía mínima) por NASH/MASLD, MELD-Na 14 puntos y FibroScan 14,5 kPa, ¿cada cuánto tiempo realizaría tamizaje de Hepatocarcinoma (HCC)?",
    "opciones": [
      "Cada 6 meses",
      "Cada 15 meses",
      "Cada 3 meses",
      "Cada 12 meses",
      "Cada 9 meses"
    ],
    "correcta": 0,
    "explicacion": "Todo paciente cirrótico en programa de vigilancia tiene indicación de tamizaje de hepatocarcinoma mediante ecografía abdominal cada 6 meses."
  },
  {
    "id": "onedrive_ex_p83",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 83] ¿Qué porcentaje mínimo de grasa debe existir en el hígado para definir esteatosis hepática (hígado graso)?",
    "opciones": [
      "25%",
      "20%",
      "10%",
      "15%",
      "5%"
    ],
    "correcta": 4,
    "explicacion": "La esteatosis hepática (hígado graso / NAFLD / MASLD) se define histológicamente por la acumulación de grasa en ≥ 5% de los hepatocitos."
  },
  {
    "id": "integ21_011",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q7] ¿Cuál es el factor de riesgo más relevante para fibrosis avanzada en hígado graso?",
    "opciones": [
      "Síndrome metabólico.",
      "Glicemia ayuna alterada.",
      "Obesidad.",
      "Diabetes mellitus.",
      "Dislipidemia."
    ],
    "correcta": 3,
    "explicacion": "Entre los factores metabólicos asociados a hígado graso (EHGNA/MASLD), la diabetes mellitus tipo 2 es el factor de riesgo clínico independiente más potente para progresión a esteatohepatitis y fibrosis hepática avanzada (F3–F4)."
  },
  {
    "id": "integ21_020",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q18] Los exámenes de imágenes para estimar fibrosis tienen por característica:",
    "opciones": [
      "Evitar una biopsia hepática.",
      "Establecer la etiología del daño hepático.",
      "Evitar realizar una imagen.",
      "Estimar el grado de fibrosis o cirrosis.",
      "Pesquisar hepatocarcinoma."
    ],
    "correcta": 3,
    "explicacion": "Métodos no invasivos basados en imágenes como la elastografía hepática (FibroScan/ARFI/elastografía por RM) permiten cuantificar la rigidez hepática para estimar el grado de fibrosis o la presencia de cirrosis."
  },
  {
    "id": "moodle422_q27_calcio_dhc",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P27] ¿Cuál de los siguientes factores es responsable de disminuir el calcio sérico total sin cambiar los niveles de calcio ionizado en pacientes con enfermedad hepática crónica?",
    "opciones": [
      "Ascitis",
      "Hiperoxalosis",
      "Hipoalbuminemia",
      "Hipoprotrombinemia",
      "Sangrado"
    ],
    "correcta": 2,
    "explicacion": "Cerca del 40–45% del calcio sérico circula unido a albúmina; la hipoalbuminemia por insuficiencia hepática crónica reduce el calcio total medido manteniendo normal la fracción biológicamente activa (calcio ionizado). (Clave corregida clínicamente)."
  },
  {
    "id": "preg2_q6_56",
    "temaId": 5,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P6] ¿Cuántos gramos de alcohol/día debe consumir un varón para desarrollar DHC por alcohol?",
    "opciones": [
      "40",
      "20",
      "25",
      "50",
      "30"
    ],
    "correcta": 4,
    "explicacion": "El umbral de consumo de riesgo para desarrollar daño hepático crónico alcohólico se sitúa en >30 g/día en hombres (>20 g/día en mujeres)."
  },
  {
    "id": "q9",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "Hombre de 52 años con antecedente de consumo crónico de alcohol ingresa por ictericia y fiebre. Su perfil hepático muestra: Bilirrubina total 8,5 mg/dL (directa 6,2 mg/dL), GOT (AST) 240 U/L, GPT (ALT) 95 U/L, FA 190 U/L, GGT 680 U/L e INR 1,8. ¿Qué patrón caracteriza esta alteración?",
    "opciones": [
      "Elevación moderada de transaminasas (< 400-500 U/L) con relación GOT/GPT (AST/ALT) > 2 sugerente de hepatitis alcohólica.",
      "Patrón hepatocelular agudo severo con transaminasas > 1.000 U/L típico de hepatitis isquémica.",
      "Hiperbilirrubinemia indirecta aislada compatible con síndrome de Gilbert.",
      "Colestasia disociada (elevación marcada de FA con bilirrubina normal) típica de granulomatosis hepática."
    ],
    "correcta": 0,
    "explicacion": "En la hepatitis alcohólica las transaminasas rara vez superan las 300-400 U/L y característicamente presentan un índice AST/ALT (GOT/GPT) > 2 debido a la depleción hepática de piridoxal-5'-fosfato (vitamina B6), cofactor requerido en mayor medida por la ALT, sumado al daño mitocondrial que libera AST."
  },
  {
    "id": "p2rev_hep_3",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis / Baveno VII] Se evalúa a una paciente con cirrosis previamente descompensada por VHC que logró Respuesta Viral Sostenida (curación virológica). Tras 15 meses, tiene Child-Pugh A, albúmina 3,9 g/dL, bilirrubina 1,1 mg/dL e INR 1,1, pero continúa tomando Espironolactona 100 mg/día y Rifaximina para evitar ascitis y encefalopatía. Según el Consenso de Baveno VII, ¿cumple criterios de 'Recompensación Hepática'?",
    "opciones": [
      "Sí, porque su Child-Pugh actual es A.",
      "No cumple aún el criterio de Recompensación según Baveno VII, ya que esta exige: 1) curación/supresión de la causa, 2) resolución sostenida de ascitis y encefalopatía por ≥ 12 meses DESPUÉS de haber suspendido completamente los diuréticos y fármacos para encefalopatía (además de ausencia de HDA por ≥ 12 meses), y 3) mejoría estable de la función sintética (albúmina, INR, bilirrubina).",
      "La cirrosis nunca puede mejorar su función.",
      "Solo requiere una ecografía normal."
    ],
    "correcta": 1,
    "explicacion": "Según Baveno VII, para declarar una cirrosis como 'Recompensada' se exige que el paciente permanezca libre de ascitis y encefalopatía hepática durante al menos 12 meses SIN estar usando diuréticos ni terapias profilácticas para EH (lactulosa/rifaximina), junto con erradicación/control del factor etiológico y recuperación de la función sintética."
  },
  {
    "id": "p2rev_hep_8",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis / DILI] En Chile y países occidentales, ¿cuál es el antimicrobiano de uso ambulatorio más frecuentemente implicado en Daño Hepático Inducido por Fármacos (DILI) idiosincrático?",
    "opciones": [
      "Amoxicilina - Ácido Clavulánico",
      "Penicilina G sódica",
      "Gentamicina",
      "Metronidazol"
    ],
    "correcta": 0,
    "explicacion": "Mientras el Paracetamol es la primera causa de hepatotoxicidad intrínseca (dosis-dependiente), la Amoxicilina-Ácido Clavulánico es el fármaco número uno causante de DILI idiosincrático (habitualmente con patrón colestásico o mixto debido al componente de ácido clavulánico)."
  },
  {
    "id": "p2rev_dhc_1",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis] ¿Cuál es el evento celular clave dentro del espacio perisinusoidal de Disse que inicia la fibrogénesis hepática y el aumento de la resistencia vascular intrahepática en el Daño Hepático Crónico?",
    "opciones": [
      "Proliferación de colangiocitos.",
      "Activación y transdiferenciación de las Células Estrelladas Hepáticas (células de Ito, que normalmente almacenan vitamina A) hacia miofibroblastos contráctiles productores de colágeno tipo I y III.",
      "Acumulación de glucógeno en el hepatocito.",
      "Hiperplasia de células endoteliales."
    ],
    "correcta": 1,
    "explicacion": "Ante la injuria e inflamación crónica, las Células Estrelladas Hepáticas (células de Ito) ubicadas en el espacio de Disse pierden sus gotas de retinoides y se transforman en miofibroblastos fibrogénicos y contráctiles, depositando matriz extracelular (colágeno) y provocando capilarización sinusoidal e hipertensión portal."
  },
  {
    "id": "p2rev_dhc_3",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis] ¿A partir de qué puntaje del Score MELD-Na se establece habitualmente el umbral mínimo de beneficio para enlistar/postular a un paciente cirrótico a Trasplante Hepático?",
    "opciones": [
      "MELD-Na ≥ 6 puntos.",
      "MELD-Na ≥ 15 puntos (salvo excepciones de puntaje como Hepatocarcinoma dentro de criterios de Milán).",
      "Solo con MELD-Na de 40 puntos.",
      "El MELD-Na no se usa para trasplante."
    ],
    "correcta": 1,
    "explicacion": "Un puntaje MELD-Na ≥ 15 marca el punto de inflexión donde la sobrevida con el trasplante hepático supera el riesgo propio de la cirugía y la espera en lista."
  },
  {
    "id": "p2rev_dhc_5",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis] En el manejo médico de la ascitis moderada (Grado 2), la combinación diurética oral y su proporción estándar de titulación (hasta la dosis máxima antes de definir resistencia) es:",
    "opciones": [
      "Hidroclorotiazida 50 mg + Amiloride 5 mg.",
      "Espironolactona 100 mg/día + Furosemida 40 mg/día (manteniendo proporción 100:40 mg, hasta un máximo de 400 mg/día de espironolactona y 160 mg/día de furosemida).",
      "Furosemida 200 mg EV cada 6 horas en todos los pacientes.",
      "Acetazolamida en monoterapia."
    ],
    "correcta": 1,
    "explicacion": "Dado que el hiperaldosteronismo secundario es el principal motor de la retención distal de sodio en el cirrótico, la base es la Espironolactona (iniciando en 100 mg/día) combinada con Furosemida (40 mg/día) en proporción 100:40 para potenciar la natriuresis y mantener la normokalemia, titulando hasta un tope de 400/160 mg/día."
  },
  {
    "id": "p2rev_dhc_6",
    "temaId": 5,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis] Para poder establecer el diagnóstico de Síndrome Hepatorrenal (SHR-AKI) en un paciente cirrótico con ascitis e injuria renal aguda, además de descartar shock, nefrotóxicos y daño parenquimatoso, ¿qué prueba terapéutica obligatoria debe haberse realizado sin obtener mejoría de la creatinina?",
    "opciones": [
      "Administrar furosemida en altas dosis por 24 horas.",
      "Suspender todos los diuréticos y realizar expansión plasmática con Albúmina humana (1 g/kg/día, máximo 100 g/día) durante 48 horas (2 días consecutivos).",
      "Restricción hídrica a 500 cc/día.",
      "Indicar ciprofloxacino oral."
    ],
    "correcta": 1,
    "explicacion": "Criterio diagnóstico indispensable del Club Internacional de la Ascitis para SHR-AKI: ausencia de respuesta renal tras al menos 2 días (48 h) de suspensión completa de diuréticos y expansión de volumen con Albúmina EV a dosis de 1 g/kg de peso al día (hasta un máximo de 100 g/día). Una vez confirmado el SHR-AKI, el tratamiento médico es Terlipresina (o Noradrenalina en UCI) + Albúmina."
  },
  {
    "id": "q12",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "¿Cuál es el criterio fundamental que define el paso de una Hepatitis Aguda Grave a una Insuficiencia Hepática Fulminante (Aguda) en un paciente sin daño hepático crónico previo?",
    "opciones": [
      "La aparición de cualquier grado de encefalopatía hepática asociada a coagulopatía (INR ≥ 1,5).",
      "La persistencia de HBsAg positivo por más de 6 meses.",
      "La presencia de ictericia con bilirrubina total mayor a 15 mg/dL.",
      "El ascenso de transaminasas por sobre 3.000 U/L."
    ],
    "correcta": 0,
    "explicacion": "Una hepatitis aguda con INR ≥ 1,5 sin encefalopatía se denomina Hepatitis Aguda Grave. La aparición de encefalopatía hepática (junto a INR ≥ 1,5 en < 26 semanas en hígado sano) define la Falla Hepática Fulminante y obliga a activar evaluación para trasplante hepático."
  },
  {
    "id": "moodle_hep_20",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "20. A su consulta acude un varón de 50 años, quien pide consejería para evitar ITS. Dice que estudió en una facultad de medicina a los 20 años y 'que al parecer tuvo vacunación contra VHB'. ¿Qué elementos serológicos debe buscar para saber si el paciente está efectivamente inmunizado por vacuna?",
    "opciones": [
      "HBsAg (-) y Anti-HBs (+) con Anti-HBc (-)",
      "HBsAg (+) y Anti-HBc IgM (+)",
      "HBsAg (-) y Anti-HBc total (+) aislado",
      "HBeAg (+) y Anti-HBe (-)"
    ],
    "correcta": 0,
    "explicacion": "La inmunidad inducida por vacunación contra Hepatitis B (que contiene solo antígeno de superficie recombinante) se caracteriza por Anti-HBs positivo (≥ 10 mUI/mL) con HBsAg negativo y Anti-HBc negativo."
  },
  {
    "id": "moodle_gastro_12",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 12 / Prueba 2021] Un paciente ingresa a su consulta con los siguientes marcadores virales: HBsAg (+), Anti-HBc total (+), IgM Anti-HBc (+), Anti-HBs (-). Esto corresponde a:",
    "opciones": [
      "Portador sano.",
      "Inmunidad por vacunas.",
      "Inmunidad natural.",
      "Infección crónica.",
      "Infección aguda por VHB."
    ],
    "correcta": 4,
    "explicacion": "La presencia conjunta de HBsAg (+) e IgM Anti-HBc (+) en títulos altos confirma el diagnóstico de Hepatitis B Aguda (o reactivación aguda severa)."
  },
  {
    "id": "moodle_gastro_13",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 13 / Prueba 2021] El Virus Hepatitis C (VHC) se puede transmitir por distintos mecanismos. Señale la alternativa correcta respecto a VHC:",
    "opciones": [
      "En la mayoría de los casos se puede establecer con total certeza la vía de transmisión solo con la anamnesis.",
      "La prevalencia de infección es idéntica en todos los grupos de edad.",
      "El uso de drogas intravenosas no se asocia al riesgo de infección.",
      "La transfusión de hemoderivados antes del año 1996 es una de las causas históricas más frecuentes en Chile.",
      "Todas son correctas."
    ],
    "correcta": 3,
    "explicacion": "En Chile, el tamizaje universal obligatorio de VHC en bancos de sangre se implementó a mediados de los años 90 (1996), por lo que el antecedente de transfusiones previas a ese año es un factor de riesgo clásico."
  },
  {
    "id": "moodle_gastro_19",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 19 / Prueba 2021] Es causa reconocida de Falla Hepática Aguda (Fulminante), EXCEPTO:",
    "opciones": [
      "Hepatitis autoinmune.",
      "Enfermedad de Wilson.",
      "Fármacos (ej. intoxicación por paracetamol, DILI idiosincrático).",
      "Virus hepatotropos (VHA, VHB, VHE).",
      "NASH (Esteatohepatitis no alcohólica)."
    ],
    "correcta": 4,
    "explicacion": "El NASH (MASLD) produce daño hepático crónico progresivo e indolente, pero NO es causa de Falla Hepática Aguda Fulminante."
  },
  {
    "id": "prueba2_2021_33",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 33] En un paciente que está siendo tratado por Hepatitis Alcohólica Grave (Maddrey ≥ 32) con corticoides (prednisolona 40 mg/día), ¿qué Score debo aplicar al 7° día de tratamiento para evaluar la respuesta y decidir la continuación o suspensión del corticoide?",
    "opciones": [
      "Score de Hennes",
      "Modelo de Lille",
      "Índice de Maddrey",
      "Global PBC Score"
    ],
    "correcta": 1,
    "explicacion": "El Índice de Maddrey (≥ 32) o MELD (> 20) define la indicación de iniciar corticoides en hepatitis alcohólica grave, mientras que el Modelo de Lille se calcula al día 7 (o día 4) para evaluar respuesta: si el Lille es ≥ 0,45 indica falta de respuesta y obliga a suspender los corticoides por riesgo de infección."
  },
  {
    "id": "prueba2_2021_34",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 34] ¿Cuál es el antídoto específico y esquema clásico para la intoxicación aguda por paracetamol?",
    "opciones": [
      "N-acetilcisteína 70 mg dosis única",
      "N-acetilcisteína (NAC): 140 mg/kg dosis de carga y luego 70 mg/kg cada 4 h por 17 dosis VO (o protocolo EV de 300 mg/kg en 20-21 h)",
      "Azatioprina 50 mg cada 12 hrs",
      "Prednisona 40 mg/día"
    ],
    "correcta": 1,
    "explicacion": "El antídoto de la hepatotoxicidad por paracetamol (que depleta el glutatión por acumulación del metabolito tóxico NAPQI) es la N-acetilcisteína (NAC), cuyo protocolo oral clásico de 72 h (Rumack-Matthew) es 140 mg/kg de carga seguido de 17 dosis de 70 mg/kg cada 4 horas."
  },
  {
    "id": "pauta2025_27_hai",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 27] ¿Cuál de los siguientes autoanticuerpos apoyaría específicamente el diagnóstico de Hepatitis Autoinmune (HAI tipo 1) en el estudio de una hepatitis aguda o crónica?",
    "opciones": [
      "Anticuerpos Antimitocondriales (AMA, propios de CBP)",
      "Anticuerpos anti-centrómero",
      "Anticuerpos Anti-músculo liso (ASMA / anti-actina, junto con ANA e hipergammaglobulinemia IgG)",
      "Anticuerpos anti-Saccharomyces cerevisiae (ASCA, asociados a Enfermedad de Crohn)"
    ],
    "correcta": 2,
    "explicacion": "La Hepatitis Autoinmune tipo 1 se caracteriza serológicamente por elevación policlonal de IgG asociada a Anticuerpos Anti-Músculo Liso (ASMA) y/o ANA positivos (mientras que la tipo 2 se asocia a anti-LKM1)."
  },
  {
    "id": "prueba2_2021_24",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 24] De las siguientes etiologías virales hepatotropas, ¿cuál es la causa viral más frecuente de Falla Hepática Aguda (Fulminante) en nuestro medio?",
    "opciones": [
      "Virus Hepatitis A (VHA) y Virus Hepatitis B (VHB)",
      "Virus Hepatitis C (VHC) exclusivamente",
      "Rinovirus",
      "Rotavirus"
    ],
    "correcta": 0,
    "explicacion": "Dentro de los virus hepatotropos, el VHB y el VHA son los principales causantes de insuficiencia hepática aguda fulminante (mientras que el VHC excepcionalmente produce falla fulminante en inmunocompetentes, aunque es la principal causa de infección crónica)."
  },
  {
    "id": "prueba2_2021_26",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 26] La hepatitis B aguda en adultos inmunocompetentes se resuelve espontáneamente en > 95% de los casos y no requiere antivirales, EXCEPTO en situaciones especiales. ¿Cuál es indicación de tratamiento antiviral (entecavir/tenofovir) en infección por VHB, EXCEPTO?",
    "opciones": [
      "Hepatitis B aguda leve-moderada anictérica o con bilirrubina < 3 mg/dL e INR normal (NO requiere antivirales)",
      "Falla hepática fulminante por VHB",
      "Profilaxis de reactivación en inmunosuprimidos por quimioterapia / rituximab",
      "Hepatitis B aguda grave (INR ≥ 1,5 o curso prolongado con bilirrubina muy elevada)"
    ],
    "correcta": 0,
    "explicacion": "En la Hepatitis B aguda solo se indican análogos de nucleós(t)idos (entecavir o tenofovir) si cursa como Hepatitis Aguda Grave (INR ≥ 1,5), Falla Hepática Fulminante o curso severo prolongado (> 4 semanas con bilirrubina en ascenso > 10 mg/dL), además de la profilaxis en inmunosupresión."
  },
  {
    "id": "cap2021_8",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 8] De las siguientes etiologías virales, ¿cuál es la que genera con mayor frecuencia casos de falla hepática aguda en nuestro medio?",
    "opciones": [
      "VHA (y VHB)",
      "VHD",
      "VHC",
      "VHE",
      "CMV"
    ],
    "correcta": 0,
    "explicacion": "En Chile y Latinoamérica, el Virus Hepatitis A (VHA) y el VHB son las causas virales más frecuentes de insuficiencia hepática aguda."
  },
  {
    "id": "navor_hep_20_perinatal",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo 2024 - Preg 20] ¿Qué porcentaje aproximado de paso a la cronicidad (infección crónica por VHB) se describe si la infección por Virus Hepatitis B se adquiere por vía perinatal (vertical, en madre HBeAg positivo)?",
    "opciones": [
      "90% (a diferencia de los adultos inmunocompetentes donde < 5% cronifica)",
      "50%",
      "20%",
      "5%"
    ],
    "correcta": 0,
    "explicacion": "La edad al momento de la infección por VHB determina inversamente el riesgo de cronicidad: en recién nacidos por transmisión vertical/perinatal el ~90% evoluciona a hepatitis B crónica, en niños de 1-5 años el 20-30%, y en adultos inmunocompetentes menos del 5%."
  },
  {
    "id": "navor_hep_2_ap",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Digestivo Integrales - Preg 2] Respecto a la anatomía patológica e historia natural de las hepatitis virales, ¿cuál de las siguientes alternativas es INCORRECTA?",
    "opciones": [
      "Tanto la clínica como la histología de las hepatitis virales agudas son muy similares entre los distintos virus hepatotropos.",
      "El virus A es responsable de hepatitis viral aguda autolimitada y el virus D (en coinfección/sobreinfección con B) puede causar enfermedad crónica severa.",
      "El virus B es responsable de complicaciones crónicas como cirrosis y hepatocarcinoma.",
      "Los cuerpos de Mallory son patognomónicos exclusivos de hepatitis viral aguda y representan acumulaciones de lípidos.",
      "En la hepatitis viral aguda es característica la apoptosis hepatocitaria (cuerpos acidófilos de Councilman) y degeneración balonizante."
    ],
    "correcta": 3,
    "explicacion": "En la hepatitis viral aguda se observan cuerpos apoptóticos acidófilos de Councilman; en cambio, los cuerpos hialinos de Mallory-Denk no son lípidos sino agregados de filamentos intermedios de citoqueratina (ubicuitinados) típicos de la esteatohepatitis alcohólica y metabólica."
  },
  {
    "id": "navor_hep_67_vhc",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Primera Integral Digestivo 2024 - Preg 67] ¿Cuál de los siguientes es un factor clínico asociado a mayor probabilidad de aclaramiento viral espontáneo (resolución sin cronificar) tras una infección aguda por Virus Hepatitis C (VHC)?",
    "opciones": [
      "Sexo masculino",
      "Inmunosupresión o coinfección con VIH",
      "Infección aguda clínicamente sintomática (con ictericia) y sexo femenino (además del polimorfismo IL28B CC)",
      "Consumo concomitante de alcohol"
    ],
    "correcta": 2,
    "explicacion": "Aunque el 75-85% de las infecciones por VHC evolucionan a la cronicidad, el 15-25% logra aclaramiento espontáneo; los factores que favorecen la eliminación espontánea son presentar una hepatitis aguda sintomática/ictérica (traduce respuesta inmune T vigorosa), sexo femenino, edad joven y genotipo favorable de IL28B (IFNL3)."
  },
  {
    "id": "navor_hep_68_vhc",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Primera Integral Digestivo 2024 - Preg 68 / 3ª Prueba 2021] Respecto a la epidemiología e historia natural del Virus Hepatitis C (VHC), es correcto que se asocia a:",
    "opciones": [
      "Hepatitis crónica en solo un 20% de los infectados (falso: cronifica en ~80%)",
      "Cerca del 70% de todas las causas de cirrosis en Chile",
      "Cerca del 25% de los casos de Hepatocarcinoma (HCC) a nivel global/occidental",
      "En caso de cirrosis compensada, una tasa de descompensación anual del 50%"
    ],
    "correcta": 2,
    "explicacion": "Según la pauta oficial de Hepatología UV: El VHC evoluciona a la cronicidad en ~80% de los casos, ~20% de ellos desarrolla cirrosis a 20 años, y es responsable de cerca del 25% de los Hepatocarcinomas (HCC)."
  },
  {
    "id": "pauta2025_q26",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P26] Con cuál de los siguientes exámenes podría diagnosticar hepatitis aguda por VHB:",
    "opciones": [
      "Anticore VHB +; Antígeno superficie VHB –",
      "Anticore VHB +; Anti antígeno superficie VHB –",
      "Anticore VHB -; Anti antígeno superficie VHB +",
      "Anticore VHB +; Antígeno superficie VHB +"
    ],
    "correcta": 3,
    "explicacion": "La presencia de HBsAg (+) y anticuerpo anti-HBc (+) (específicamente IgM anti-HBc+) confirma la infección aguda por VHB; anti-HBs (+) aislado indica vacunación."
  },
  {
    "id": "moodle422_q22_vhb",
    "temaId": 6,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P22] Una mujer de 47 años de edad se presenta con fatiga, malestar general, anorexia, pérdida de peso e ictericia. Presenta acolia y su orina es de color ámbar. A la exploración tiene hepatomegalia. Las transaminasas séricas están elevadas. El antígeno sérico contra hepatitis B ha estado elevado durante los últimos 6 meses. Su biopsia hepática muestra necrosis compatible con hepatitis crónica activa. ¿Qué es recomendable para el tratamiento médico de la hepatitis B crónica?",
    "opciones": [
      "Antibióticos",
      "Interferón alfa",
      "Vacuna recombinante contra la hepatitis B",
      "Trasplante de hígado",
      "Esteroides"
    ],
    "correcta": 1,
    "explicacion": "El interferón alfa pegilado (junto a análogos de nucleós(t)idos como tenofovir/entecavir) es una terapia aprobada para VHB crónica; los corticoides empeoran la replicación viral y la vacuna no es terapéutica."
  },
  {
    "id": "q11",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "Paciente presenta el siguiente perfil serológico para virus hepatitis B: HBsAg (-), Anti-HBs (+), Anti-HBc total (+), IgM Anti-HBc (-). ¿Cuál es la interpretación correcta de este estado serológico?",
    "opciones": [
      "Hepatitis B aguda en período de ventana inmunológica.",
      "Hepatitis B crónica HBeAg negativo.",
      "Infección pasada por virus hepatitis B resuelta con inmunidad natural adquirida.",
      "Inmunidad adquirida exclusivamente por vacunación contra hepatitis B."
    ],
    "correcta": 2,
    "explicacion": "El Anti-HBc (anticuerpo contra el core) positivo indica contacto con el virus real (infección natural), mientras que la desaparición del HBsAg con aparición de Anti-HBs (+) e IgM (-) confirma infección resuelta. En vacunados, el único marcador positivo es el Anti-HBs."
  },
  {
    "id": "p2rev_hep_1",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis] Paciente masculino ingresa con ictericia (BT 12 mg/dL), transaminasas en 1.800 U/L y coagulopatía (INR 1,8), pero se encuentra completamente vigil, orientado, sin flapping (asterixis) ni signos de compromiso neurológico. ¿Cuál es el diagnóstico preciso actual y qué marcaría su evolución a Falla Hepática Fulminante?",
    "opciones": [
      "Hepatitis aguda simple de manejo ambulatorio.",
      "Hepatitis Aguda Grave (definida por INR ≥ 1,5 sin encefalopatía); la aparición de cualquier grado de encefalopatía hepática definiría el paso a Falla Hepática Fulminante (Aguda).",
      "Cirrosis hepática compensada.",
      "Síndrome de Gilbert."
    ],
    "correcta": 1,
    "explicacion": "Toda hepatitis aguda con INR ≥ 1,5 (protrombina < 50%) sin encefalopatía se clasifica como Hepatitis Aguda Grave y tiene indicación absoluta de hospitalización; si desarrolla encefalopatía hepática en < 26 semanas se convierte en Falla Hepática Fulminante."
  },
  {
    "id": "p2rev_hep_4",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis] Un paciente en UCI desarrolla shock séptico e hipoperfusión severa. A las 36 horas su perfil hepático muestra GOT 4.800 U/L, GPT 3.200 U/L y LDH muy elevada. Tras recuperar la hemodinamia, 4 días después sus transaminasas han caído en > 50% (a < 500 U/L). ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Hepatitis B aguda sobreagregada.",
      "Hepatitis Hipóxica (Hepatitis Isquémica / 'Hígado de Shock'), caracterizada por un ascenso masivo (25 a 250 veces el LSN) con caída rápida en 7-10 días al corregir la perfusión.",
      "Hepatitis alcohólica.",
      "Colangitis biliar primaria."
    ],
    "correcta": 1,
    "explicacion": "La Hepatitis Hipóxica (isquémica) produce necrosis centrolobulillar (zona 3 de Rappaport) manifestándose con elevación extrema de transaminasas (> 1.000 a > 5.000 U/L) y LDH (relación ALT/LDH < 1,5), que descienden abruptamente en pocos días una vez restaurado el gasto cardíaco y la perfusión."
  },
  {
    "id": "p2rev_hep_5",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis] Un paciente de 55 años con consumo crónico activo de alcohol ingresa con ictericia, GOT 180 U/L, GPT 70 U/L y función discriminante de Maddrey (DFM) calculada en 28 puntos. ¿Cuál es la indicación respecto al uso de corticoides sistémicos?",
    "opciones": [
      "Iniciar Prednisolona 40 mg/día de inmediato a todos los pacientes sin importar el puntaje.",
      "El Score de Maddrey de 28 es menor a 32 (hepatitis alcohólica no grave), por lo que NO tiene indicación de corticoides; el tratamiento con Prednisolona 40 mg/día está indicado cuando el Maddrey es ≥ 32 (o MELD > 20) en ausencia de infección activa o HDA.",
      "Administrar pulsos de 1 gramo de metilprednisolona.",
      "Indicar trasplante hepático de emergencia hoy."
    ],
    "correcta": 1,
    "explicacion": "En la Hepatitis Alcohólica, los corticoides (prednisolona 40 mg/día) solo han demostrado beneficio en sobrevida a 28 días en las formas GRAVES, definidas por una Función Discriminante de Maddrey ≥ 32 (o score MELD > 20 / presencia de encefalopatía), evaluando luego respuesta al día 7 con el Score de Lille."
  },
  {
    "id": "p2rev_hep_6",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis] Una mujer de 22 años con Falla Hepática Aguda por intoxicación por Paracetamol presenta, tras la reanimación con fluidos, un pH arterial de 7,25, INR de 3,5 y Creatinina de 0,9 mg/dL. Basándose en los Criterios del King's College para intoxicación por paracetamol, ¿cuál es la conducta crítica?",
    "opciones": [
      "No cumple criterios de trasplante.",
      "Cumple criterio mayor del King's College para Paracetamol (pH arterial < 7,30 independiente del grado de encefalopatía), por lo que debe activarse de inmediato como candidata a Trasplante Hepático de urgencia.",
      "Dar de alta con N-acetilcisteína oral.",
      "Esperar 2 semanas de evolución."
    ],
    "correcta": 1,
    "explicacion": "En la Falla Hepática Fulminante por Paracetamol, los Criterios del King's College para indicar Trasplante Hepático de urgencia son: 1) pH arterial < 7,30 (tras reanimación con volumen, independiente del grado de encefalopatía), O BIEN 2) La coexistencia de los tres siguientes: Encefalopatía grado III-IV + INR > 6,5 (TP > 100 s) + Creatinina > 3,4 mg/dL."
  },
  {
    "id": "p2rev_hep_7",
    "temaId": 6,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hepatitis] Una paciente de 30 años cursando su tercer trimestre de embarazo presenta una hepatitis viral aguda ictérica. Tras descartar VHA, VHB y VHC, se confirma infección por Virus Hepatitis E (VHE). ¿Cuál es la relevancia clínica fundamental del VHE en embarazadas?",
    "opciones": [
      "Es completamente asintomático en el embarazo.",
      "Presenta un altísimo riesgo de evolucionar a Falla Hepática Fulminante con una mortalidad materna del 15% al 25% en el tercer trimestre.",
      "Cronifica en el 100% de las embarazadas.",
      "Se transmite exclusivamente por vía sexual."
    ],
    "correcta": 1,
    "explicacion": "El Virus Hepatitis E (VHE, transmitido por vía fecal-oral / agua contaminada o carne de cerdo mal cocida) suele ser autolimitado, pero en mujeres embarazadas (especialmente en el 3er trimestre) tiene una letalidad del 15-25% por Falla Hepática Fulminante (y puede cronificar en trasplantados de órgano sólido)."
  },
  {
    "id": "q14",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "En la endoscopía digestiva alta de un paciente con hemorragia digestiva alta no variceal se observa una úlcera bulbar duodenal con un vaso visible no sangrante en su base. ¿A qué clasificación de Forrest corresponde y cuál es el manejo endoscópico indicado?",
    "opciones": [
      "Forrest IIa; requiere terapia endoscópica combinada (ej. adrenalina + método térmico o clip) más IBP en altas dosis.",
      "Forrest IIc; no requiere hemostasia endoscópica y puede darse de alta precoz con IBP oral.",
      "Forrest III; riesgo de resangrado > 50% por lo que requiere cirugía inmediata.",
      "Forrest Ib; manejo exclusivo con adrenalina diluida como monoterapia."
    ],
    "correcta": 0,
    "explicacion": "Forrest Ia (sangrado pulsátil), Ib (babeante) y IIa (vaso visible no sangrante) son estigmas de alto riesgo de resangrado y requieren hemostasia endoscópica dual (inyección de epinefrina nunca sola, siempre asociada a clip o termocoagulación) + IBP EV."
  },
  {
    "id": "moodle_gastro_14_hda",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 14] ¿Cuáles son factores de riesgo de sangramiento por ruptura de várices esofágicas?",
    "opciones": [
      "Presencia de puntos rojos (estigmas de sangrado en la pared variceal).",
      "Todas son correctas.",
      "Deterioro de la función hepática (Child-Pugh B o C).",
      "Tamaño de las várices (a mayor tamaño, mayor tensión parietal y mayor riesgo).",
      "Gradiente de presión venosa hepática (HVPG) > 12 mmHg."
    ],
    "correcta": 1,
    "explicacion": "El riesgo de hemorragia variceal depende de un HVPG > 12 mmHg, del diámetro de las várices (medianas/grandes), de la presencia de signos rojos en la endoscopía y de la severidad de la insuficiencia hepática (Child-Pugh C)."
  },
  {
    "id": "moodle_gastro_28",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro - Preg 28] Ingresa a urgencias paciente varón de 50 años con cuadro de hemorragia digestiva alta y antecedente de cirrosis hepática. Tras estabilización y vasoactivos, se realiza endoscopía digestiva alta, la cual demuestra la presencia de várices esofágicas grandes con signos de sangramiento reciente. ¿Cuál es el procedimiento endoscópico terapéutico de elección?",
    "opciones": [
      "Uso de betabloqueadores no selectivos endovenosos.",
      "Uso de ligadura elástica con bandas de várices esofágicas.",
      "Instalación de sonda de Sengstaken-Blakemore de primera línea.",
      "Instalación de TIPS de entrada antes de endoscopía.",
      "Inyección de adrenalina diluida en la várice."
    ],
    "correcta": 1,
    "explicacion": "El tratamiento hemostático endoscópico de elección para la hemorragia aguda por várices esofágicas (y para su erradicación en profilaxis secundaria junto a betabloqueadores) es la Ligadura Elástica con bandas."
  },
  {
    "id": "prueba2_2021_40",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 40] Un paciente con DHC ingresa por hematemesis variceal. Se realiza manejo exitoso con ligadura endoscópica con bandas, terlipresina y ceftriaxona. Para lograr la erradicación completa de las várices (profilaxis secundaria junto a betabloqueadores), ¿cada cuánto tiempo debería repetir las sesiones de ligadura endoscópica?",
    "opciones": [
      "Cada 24 horas",
      "Cada 2 a 4 semanas hasta erradicar las várices",
      "En 6 meses más",
      "En 2 años más"
    ],
    "correcta": 1,
    "explicacion": "Tras un episodio de hemorragia variceal, las sesiones de ligadura endoscópica se repiten cada 2 a 4 semanas hasta lograr la obliteración completa de las várices, realizando luego control endoscópico a los 3-6 meses."
  },
  {
    "id": "prueba2_2021_37",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 37] Un paciente con hepatitis autoinmune y DHC compensado se encuentra en tratamiento inmunosupresor con enfermedad controlada/en remisión. Tenía una endoscopía digestiva alta (EDA) el año previo SIN várices esofágicas. ¿Cada cuánto tiempo corresponde realizar una nueva EDA de vigilancia?",
    "opciones": [
      "6 meses",
      "1 año",
      "2 años",
      "3 años"
    ],
    "correcta": 3,
    "explicacion": "En cirrosis compensada SIN várices en la EDA basal: si el factor etiológico persiste activo (ej. sigue bebiendo o obeso) se repite EDA cada 2 años; si el factor etiológico está controlado/eliminado (ej. VHC curado, abstinencia o HAI en remisión) se repite EDA cada 3 años."
  },
  {
    "id": "cap2021_2",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 2] ¿Cuál o cuáles son los factores de mal pronóstico / riesgo para el sangramiento por rotura de várices esofágicas?\nI. Grado de compromiso de la función hepática (Child-Pugh)\nII. Tamaño de las várices\nIII. Presencia de puntos rojos en las várices a la endoscopía\nIV. Etiología de la cirrosis hepática",
    "opciones": [
      "II, III y IV.",
      "Solo I.",
      "I y II.",
      "I, II y III.",
      "Todas son correctas."
    ],
    "correcta": 3,
    "explicacion": "Los 3 factores determinantes del riesgo de hemorragia variceal (índice NIEC) son el grado de insuficiencia hepática Child-Pugh (I), el tamaño de las várices (II) y la presencia de signos rojos en la pared variceal (III) (además de un HVPG > 12 mmHg)."
  },
  {
    "id": "cap2021_4",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 4] CASO CLÍNICO N°1: Mujer de 81 años, diabética, obesa e hipertensa, mal controlada. Ingresa por cuadro de hematemesis, melena, compromiso general, hipotensión arterial, taquicardia y somnolencia. Al examen físico destaca gran aumento del perímetro abdominal. Se hace ecografía en el SUA la cual demuestra abundante contenido líquido peritoneal (ascitis). ¿Cuál es el diagnóstico presuntivo más probable?",
    "opciones": [
      "Hemorragia digestiva alta por rotura de várices esofágicas/gástricas (en contexto de DHC por NASH/MASLD).",
      "Ninguna es correcta.",
      "Perforación de úlcera péptica con hemoperitoneo.",
      "Pancreatitis necro-hemorrágica grave.",
      "Hemorragia digestiva alta por síndrome de Mallory-Weiss."
    ],
    "correcta": 0,
    "explicacion": "Paciente con factores de riesgo metabólicos de larga data (DM2, obesidad, HTA → cirrosis por NASH) que se presenta con signos de hipertensión portal descompensada (ascitis abundante) y hemorragia digestiva alta masiva con shock hipovolémico: la primera sospecha es HDA variceal."
  },
  {
    "id": "cap2021_5",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 5] CASO CLÍNICO N°1 (misma paciente de 81 años con HDA masiva, hipotensión, taquicardia, somnolencia y ascitis): ¿Cuál es la conducta clínica INICIAL más relevante al ingreso a urgencias?",
    "opciones": [
      "Estudio endoscópico diagnóstico y/o terapéutico inmediato antes de reanimar.",
      "Estabilización hemodinámica (ABC, protección de vía aérea si compromiso de conciencia, 2 vías venosas periféricas gruesas y reposición de volemia).",
      "Estudio imagenológico con TAC de abdomen.",
      "Ninguna es correcta.",
      "Cirugía abdominal de urgencia."
    ],
    "correcta": 1,
    "explicacion": "En toda hemorragia digestiva alta o baja con inestabilidad hemodinámica, el primer paso absoluto y prioritario es siempre la estabilización hemodinámica y aseguramiento del ABC antes de realizar la endoscopía."
  },
  {
    "id": "cap2021_20",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 20] Paciente cirrótico con ascitis ingresa a Urgencia con hemorragia digestiva alta por rotura de várices esofágicas. De las medidas terapéuticas enunciadas, ¿cuál o cuáles pueden indicarse en el manejo de este paciente?",
    "opciones": [
      "Instalación de Sonda de Sengstaken-Blakemore (como terapia puente de rescate en sangrado masivo incontrolable).",
      "Antibióticos profilácticos endovenosos (Ceftriaxona).",
      "Todas son correctas.",
      "Ligadura endoscópica de várices esofágicas.",
      "Drogas vasoconstrictoras esplácnicas (Terlipresina, Somatostatina u Octreotide)."
    ],
    "correcta": 2,
    "explicacion": "Todas forman parte del arsenal terapéutico de la HDA variceal: vasoactivos esplácnicos (terlipresina), profilaxis antibiótica (ceftriaxona), ligadura endoscópica con bandas y balón de Sengstaken-Blakemore / prótesis de Danis como puente en caso de sangrado exanguinante refractario."
  },
  {
    "id": "cap_gastro_diag_3",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] A la auscultación abdominal de un paciente con dolor y distensión abdominal, lo que usted podría escuchar que le sugiera una obstrucción intestinal mecánica NO complicada inicial sería:",
    "opciones": [
      " Ruidos intestinales frecuentes y agudos (ruidos de lucha / borborigmos metálicos)",
      "Sonidos de carácter metálico.",
      "Transmisión de ruidos torácicos.",
      "Ruidos intestinales de frecuencia disminuida.",
      "Silencio abdominal (sugiere íleo paralítico o estrangulación)."
    ],
    "correcta": 0,
    "explicacion": "En la obstrucción intestinal mecánica simple/no complicada, el peristaltismo intenta vencer el obstáculo generando ruidos de lucha aumentados, hiperactivos y metálicos (borborigmos de alta frecuencia). El silencio abdominal ocurre en íleo paralítico o peritonitis/estrangulación."
  },
  {
    "id": "cap_gastro_diag_4",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] De los siguientes factores de riesgo para el Cáncer de Colon, ¿cuál es el más importante a nivel clínico individual?",
    "opciones": [
      "Consumo de tabaco",
      "Consumo excesivo de carnes rojas y procesadas",
      "Sedentarismo",
      "Historia familiar de Cáncer colorrectal o pólipos adenomatosos",
      "Obesidad"
    ],
    "correcta": 3,
    "explicacion": "El antecedente de historia familiar de cáncer colorrectal o pólipos en familiares de primer grado es el factor de riesgo individual más potente, multiplicando el riesgo y obligando a screening precoz."
  },
  {
    "id": "cap_gastro_diag_5",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] El tumor maligno primario más frecuente del intestino delgado es:",
    "opciones": [
      "Linfoma",
      "Leiomiosarcoma",
      "GIST (Tumor del estroma gastrointestinal)",
      "Adenocarcinoma",
      "Carzinoide"
    ],
    "correcta": 3,
    "explicacion": "Aunque el intestino delgado representa el 75% de la longitud del tubo digestivo y el 90% de su superficie, los tumores malignos primarios son infrecuentes; el más frecuente de ellos es el Adenocarcinoma (seguido por tumores neuroendocrinos/carcinoide y linfomas)."
  },
  {
    "id": "cap_gastro_diag_7",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] En un paciente que sospecha malabsorción presentando diarrea crónica (esteatorrea), ¿qué examen corresponde al estudio primario de screening?",
    "opciones": [
      "Colonoscopía más biopsias",
      "Endoscopía digestiva alta con biopsias duodenales (para descartar enfermedad celíaca y giardiasis)",
      "Enterorresonancia",
      "Hormona tiroestimulante",
      "Prueba terapéutica con colestiramina"
    ],
    "correcta": 1,
    "explicacion": "Ante sospecha de malabsorción crónica, el estudio inicial incluye anticuerpos anti-transglutaminasa y Endoscopía Digestiva Alta con biopsias duodenales múltiples para descartar Enfermedad Celíaca y enteropatías."
  },
  {
    "id": "cap_gastro_diag_9",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Es factor de riesgo reconocido para constipación crónica funcional:",
    "opciones": [
      "Alta ingesta calórica",
      "Etapa adolescencia",
      "Actividad física moderada-intensa",
      "Raza caucásica",
      "Sexo femenino (predominio 2-3:1 por factores hormonales y tránsito colónico más lento)"
    ],
    "correcta": 4,
    "explicacion": "El sexo femenino, la edad avanzada, el sedentarismo, la baja ingesta de fibra/agua y ciertos fármacos son los principales factores de riesgo para constipación."
  },
  {
    "id": "cap_gastro_diag_10",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Es síntoma o signo de alarma (red flags) en constipación que obliga a estudio endoscópico urgente:",
    "opciones": [
      "Presencia de trombocitosis en hemograma",
      "Uso crónico de laxantes osmóticos",
      "Historia familiar de Enfermedad Inflamatoria Intestinal",
      "Frecuencia defecatoria alternante asociada a dolor abdominal",
      "Cambio reciente de la frecuencia o consistencia defecatoria en paciente > 50 años (sospecha de cáncer colorrectal)"
    ],
    "correcta": 4,
    "explicacion": "Todo cambio reciente del hábito intestinal en mayores de 50 años, rectorragia, baja de peso, anemia o masa palpable son signos de alarma que obligan a realizar colonoscopía."
  },
  {
    "id": "cap_gastro_diag_11",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Hombre de 56 años se realiza colonoscopía por tamizaje de cáncer de colon. El resultado muestra un Pólipo pediculado de 20 mm en el colon sigmoides. ¿Cuál es la conducta clínica más apropiada?",
    "opciones": [
      "Cirugía laparoscópica de urgencia",
      "Observación y control clínico en 5 años",
      "Ninguna es correcta",
      "Resección endoscópica (polipectomía) y vigilancia endoscópica",
      "Biopsia incisional y control"
    ],
    "correcta": 3,
    "explicacion": "La gran mayoría de los pólipos colónicos (incluidos los pediculados grandes de 20 mm) son resecados de forma segura durante la misma colonoscopía (polipectomía endoscópica) para análisis histológico y prevención de cáncer."
  },
  {
    "id": "cap_gastro_diag_12",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Hombre de 56 años con pólipo pediculado de 20 mm en sigmoides. ¿Cuál es el factor de riesgo histológico/morfológico principal de malignidad en los pólipos colónicos?",
    "opciones": [
      "Forma del pólipo (sésil vs pediculado)",
      "Tamaño del pólipo (a mayor tamaño, mayor riesgo de foco de adenocarcinoma)",
      "Sexo femenino",
      "Todas son correctas",
      "Edad de la paciente"
    ],
    "correcta": 1,
    "explicacion": "El tamaño del pólipo (> 10 mm / 1 cm), el componente velloso en la histología y el grado de displasia son los determinantes mayores de malignidad en los pólipos adenomatosos."
  },
  {
    "id": "cap_gastro_diag_13",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Hombre de 62 años consulta a Servicio de Urgencia por cuadro de Hematoquezia severa con compromiso de conciencia e inestabilidad hemodinámica. ¿Cuál es la conducta clínica inicial más adecuada?",
    "opciones": [
      "Realizar Endoscopía digestiva baja o colonoscopía de urgencia sin reanimar",
      "Solicitar TAC de abdomen y pelvis con contraste",
      "Ninguna es correcta",
      "Estabilización hemodinámica (ABC, reposición agresiva de volumen y hemoderivados) como primera línea",
      "Evaluación por cirugía de urgencia para colectomía total ciega"
    ],
    "correcta": 3,
    "explicacion": "Ante cualquier hemorragia digestiva masiva (sea alta o baja) con inestabilidad hemodinámica, la prioridad absoluta número uno es la resucitación y estabilización hemodinámica."
  },
  {
    "id": "cap_gastro_diag_14",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Hombre de 62 años consulta por Hematoquezia severa con compromiso de conciencia. De los siguientes métodos diagnósticos, ¿cuál de ellos NO tiene indicación inicial de emergencia en el sangrado masivo inestable?",
    "opciones": [
      "AngioTC de abdomen",
      "Arteriografía mesentérica",
      "Colonoscopía de urgencia (con escasa preparación por el sangrado profuso)",
      "Cápsula endoscópica",
      "Endoscopía digestiva alta (descartar HDA con tránsito rápido que simule HDB)"
    ],
    "correcta": 3,
    "explicacion": "La cápsula endoscópica está contraindicada en el sangrado digestivo agudo masivo inestable (requiere tiempo de tránsito, visualización dificultada por coágulos y no permite terapia hemostática)."
  },
  {
    "id": "cap_gastro_diag_15",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] La causa más frecuente de obstrucción intestinal alta (del intestino delgado) en adultos es:",
    "opciones": [
      "Íleo biliar",
      "Intususcepción",
      "Tumor intestinal primario",
      "Hernias de la pared abdominal",
      "Adherencias / bridas peritoneales post-quirúrgicas"
    ],
    "correcta": 4,
    "explicacion": "Las adherencias o bridas peritoneales secundarias a cirugías abdominales previas representan entre el 60-75% de todas las causas de obstrucción intestinal del intestino delgado."
  },
  {
    "id": "cap_gastro_diag_16",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] La radiografía simple de abdomen en el estudio de la obstrucción intestinal puede darnos mucha información, entre otros puede indicarnos:",
    "opciones": [
      "El signo de Wahl",
      "Todas son correctas",
      "El nivel de obstrucción (niveles hidroaéreos en escalera, dilatación de asas de delgado)",
      "La necesidad estricta de cirugía sin ver clínica",
      "La estirpe histológica exacta de un tumor"
    ],
    "correcta": 2,
    "explicacion": "La radiografía simple de abdomen permite objetivar la dilatación de asas del intestino delgado y los niveles hidroaéreos dispuestos en escalera."
  },
  {
    "id": "cap_gastro_diag_17",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Los hamartomas son pólipos benignos que se pueden observar en el tracto gastrointestinal formando parte de cuadros polipósicos característicos como:",
    "opciones": [
      "Cáncer de colon hereditario no polipósico (Lynch)",
      "Enfermedad celíaca",
      "Poliposis adenomatosa familiar (FAP)",
      "Síndrome de Peutz-Jeghers",
      "Enfermedad de Crohn"
    ],
    "correcta": 3,
    "explicacion": "El Síndrome de Peutz-Jeghers se caracteriza autosómico dominante por máculas melanocíticas mucocutáneas y múltiples pólipos hamartomatosos en el tracto gastrointestinal."
  },
  {
    "id": "cap_gastro_diag_18",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Los pólipos adenomatosos del colon son considerados clásicamente como:",
    "opciones": [
      "Lesiones neoplásicas malignas invasoras desde el inicio",
      "Sin relación alguna con el cáncer",
      "Lesiones precancerosas (secuencia adenoma-carcinoma)",
      "Una alteración estrictamente congénita no evolutiva",
      "Ninguna de las anteriores"
    ],
    "correcta": 2,
    "explicacion": "Los adenomas de colon (tubular, tubulovelloso, velloso) son lesiones premalignas que siguen la secuencia adenoma-carcinoma a lo largo de los años."
  },
  {
    "id": "cap_gastro_diag_19",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Mujer de 30 años con cuadro de 8 meses de evolución de dolor abdominal de intensidad leve a severo, de 1 a 3 veces a la semana; acompañado de deposiciones duras y cada 3 días, meteorismo y ansiedad. Antecedentes no relevantes. Examen físico: buen estado general – abdomen distendido y sensible en forma difusa. Sin signos de alarma. ¿El diagnóstico más probable es?:",
    "opciones": [
      "Constipación crónica idiopática aislada",
      "Pólipos colónicos malignos",
      "Enfermedad diverticular del colon",
      "Meteorismo psicosomático",
      "Síndrome de Intestino Irritable (SII, Criterios de Roma IV)"
    ],
    "correcta": 4,
    "explicacion": "Dolor abdominal recurrentemente asociado a alteración en la frecuencia y consistencia de las deposiciones (estreñimiento o diarrea) en mujer joven sin signos de alarma cumple los criterios clínicos de Síndrome de Intestino Irritable."
  },
  {
    "id": "cap_gastro_diag_20",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Mujer de 30 años con cuadro clínico compatible con Síndrome de Intestino Irritable sin signos de alarma. ¿Cuál es la estrategia o método diagnóstico de elección inicial?",
    "opciones": [
      "Ninguna es correcta (el diagnóstico es clínico mediante criterios de Roma IV descartando alarmas)",
      "Ecografía abdominal seriada",
      "Endoscopía digestiva alta",
      "TAC de abdomen con contraste endovenoso",
      "Colonoscopia total obligatoria en menores de 45 años sin alarmas"
    ],
    "correcta": 0,
    "explicacion": "El Síndrome de Intestino Irritable es un diagnóstico positivo basado en criterios clínicos (Roma IV) en ausencia de signos de alarma (red flags); no requiere colonoscopía de rutina en menores de 45 años sin factores de riesgo."
  },
  {
    "id": "cap_gastro_diag_21",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Mujer de 50 años con historia de rectorragia intermitente, asociada a constipación, desde hace 2 años. Sin compromiso del estado general. Antecedentes de DM2 e HTA. ¿Cuál es la posible etiología más frecuente?",
    "opciones": [
      "Hemorroides (o patología anal benigna / fisura / divertículos)",
      "Neoplasia de recto",
      "Ninguna es correcta",
      "Colitis isquémica",
      "Colitis infecciosa aguda"
    ],
    "correcta": 0,
    "explicacion": "Rectorragia intermitente escasa asociada a constipación sin pérdida de peso ni alteración general en paciente de 50 años se debe estudiar, siendo la patología hemorroidal la causa benigna más frecuente (aunque siempre debe descartarse lesión proximal con colonoscopía)."
  },
  {
    "id": "cap_gastro_diag_22",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Mujer de 50 años con historia de rectorragia intermitente y constipación. ¿Cuál es el método diagnóstico de evaluación estructural indispensable a realizar para descartar patología neoplásica colónica?",
    "opciones": [
      "Endoscopía digestiva alta",
      "TAC de abdomen y pelvis",
      "No es necesario ningún método diagnóstico",
      "Rectoscopia rígida corta",
      "Colonoscopía total (por edad > 45-50 años y rectorragia)"
    ],
    "correcta": 4,
    "explicacion": "Toda rectorragia en paciente mayor de 45-50 años, aun cuando tenga enfermedad hemorroidal evidente, requiere una Colonoscopía total para descartar pólipos o cáncer colorrectal sincrónico."
  },
  {
    "id": "cap_gastro_diag_23",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Paciente de 50 años con antecedente de HTA e histerectomía, presenta por 3 días dolor abdominal cólico intenso difuso (periumbilical), de inicio súbito, asociado a vómitos alimentarios, anorexia y ausencia de deposiciones y gases por ano. Al abdomen distendido, timpánico, doloroso, con ruidos metálicos (de lucha). Su hipótesis diagnóstica es:",
    "opciones": [
      "Pancreatitis aguda",
      "Obstrucción intestinal baja",
      "Diverticulitis aguda",
      "Apendicitis aguda",
      "Obstrucción intestinal alta (del intestino delgado, secundaria a bridas por cirugía previa como histerectomía)"
    ],
    "correcta": 4,
    "explicacion": "Cuadro clínico de obstrucción intestinal mecánica con dolor cólico, vómitos, detención de tránsito (ausencia de gases/deposiciones) y ruidos metálicos en paciente con cirugía pélvica previa (histerectomía) corresponde a Oclusión Intestinal Alta (delgado) por bridas/adherencias."
  },
  {
    "id": "cap_gastro_diag_24",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Para el estudio de tamizaje de Enfermedad Celíaca en población general o de riesgo, el examen serológico inicial de elección recomendado es:",
    "opciones": [
      "Anticuerpos anti-endomisio IgA",
      "Niveles de IgA total (para descartar déficit selectivo de IgA)",
      "Tipificación genética HLA DQ2 / DQ8",
      "Anticuerpos péptidos de gliadina deaminada",
      "Anticuerpos Anti-transglutaminasa tisular IgA (tTG-IgA)"
    ],
    "correcta": 4,
    "explicacion": "El anticuerpo antitransglutaminasa tisular IgA (tTG-IgA) es el marcador serológico de screening inicial con mayor sensibilidad y especificidad para Enfermedad Celíaca."
  },
  {
    "id": "cap_gastro_diag_25",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Captura Moodle] Usted evalúa un paciente en el box de reanimación traído por el SAMU: quejumbroso, pálido, FC 120 lpm, PA 90/50 mmHg, en epigastrio se observa herida penetrante abdominal lineal de 5 cm con salida de epiplón. Su primera acción prioritaria según el ATLS será:",
    "opciones": [
      "Evaluación y soporte sistemático ABCDE (vía aérea, ventilación y circulación con reanimación hemodinámica)",
      "Derivar a cirujano de inmediato sin evaluar signos vitales",
      "Reanimar solo con suero fisiológico pasivo",
      "Realizar Eco FAST de urgencia",
      "Introducir manualmente el epiplón al interior de la cavidad abdominal"
    ],
    "correcta": 0,
    "explicacion": "Ante un paciente politraumatizado o con herida penetrante inestable, la primera acción universal en urgencias es seguir el protocolo ABCDE de reanimación del soporte vital en trauma."
  },
  {
    "id": "hda_rol_eda",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "En la hemorragia digestiva alta, ¿cuál es el rol de la endoscopia digestiva alta?\nI.- Diagnóstico.\nII.- Pronóstico.\nIII.- Terapéutico.\nIV.- Seguimiento rutinario.",
    "opciones": [
      "I y II.",
      "I y III.",
      "I, III y IV.",
      "I, II y III.",
      "Todas."
    ],
    "correcta": 3,
    "explicacion": "La EDA cumple un rol diagnóstico (identificar origen), pronóstico (clasificación de Forrest) y terapéutico (hemostasia endoscópica). El seguimiento endoscópico rutinario no se indica de forma sistemática salvo control de úlcera gástrica para descartar malignidad."
  },
  {
    "id": "hda_mal_pronostico",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "Con relación a un cuadro de Hemorragia digestiva alta por úlcera péptica, señale cuál de las siguientes aseveraciones NO corresponde a un factor de mal pronóstico:",
    "opciones": [
      "Edad mayor a 65 años.",
      "Estigmas endoscópicos de sangrado activo (Forrest Ia y Ib).",
      "Hemorragia digestiva con compromiso de conciencia y hemodinámico (shock).",
      "Enfermedades crónicas o agudas severas concomitantes.",
      "Ninguna de las anteriores (todas las mencionadas son factores de mal pronóstico)."
    ],
    "correcta": 4,
    "explicacion": "La edad avanzada (>65 años), la inestabilidad hemodinámica, la presencia de comorbilidades graves y los estigmas de alto riesgo en la endoscopia (Forrest I y IIa) son los principales predictores validados de mala evolución y mortalidad en HDA."
  },
  {
    "id": "onedrive_ex_p29",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 29] El Síndrome de Mallory-Weiss se asocia a:",
    "opciones": [
      "Desgarros de la mucosa esofágica",
      "Divertículo por pulsión",
      "Disfunción motora esofágica",
      "Megaesófago",
      "Mucosa gástrica heterotópica con metaplasia intestinal"
    ],
    "correcta": 0,
    "explicacion": "El síndrome de Mallory-Weiss es una causa frecuente de HDA no variceal producida por desgarros longitudinales de la mucosa en la unión gastroesofágica tras vómitos o arcadas intensas."
  },
  {
    "id": "onedrive_ex_p70",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 70] Paciente de 50 años con antecedentes de ingesta alcohólica exagerada de larga data que es internado de urgencia por hematemesis incoercible de varias horas de evolución. Pese a las medidas médicas, fallece en anemia aguda. Al realizar la necropsia usted esperaría encontrar:",
    "opciones": [
      "Hepatomegalia congestiva con 'hígado en nuez moscada'",
      "Caverna tuberculosa con rotura de vaso pulmonar",
      "Rotura de várices esofágicas",
      "Ninguna es correcta",
      "Cáncer de pulmón"
    ],
    "correcta": 2,
    "explicacion": "En un paciente con alcoholismo crónico (cirrosis e hipertensión portal) que cursa con hematemesis masiva incoercible y shock hipovolémico fatal, la causa más probable es la rotura de várices esofágicas."
  },
  {
    "id": "integ21_002",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q14] Hombre de 62 años consulta a Servicio de Urgencia por cuadro de hematoquecia severa con compromiso de conciencia. De los siguientes métodos diagnósticos, ¿cuál de ellos NO tiene indicación en el caso clínico?",
    "opciones": [
      "Angio TAC de abdomen.",
      "Arteriografía.",
      "Colonoscopía.",
      "Cápsula endoscópica.",
      "Endoscopía digestiva alta."
    ],
    "correcta": 3,
    "explicacion": "En la hematoquecia aguda severa se indica EDA (para descartar HDA masiva), angio-TC, arteriografía o colonoscopía tras estabilización. La cápsula endoscópica no tiene indicación en hemorragia digestiva aguda inestable (se reserva para sangrado oscuro de intestino delgado en pacientes estables)."
  },
  {
    "id": "integ21_009",
    "temaId": 7,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q5] Mujer de 81 años, diabética, obesa e hipertensa, mal controlada, que ingresa por hematemesis, melena, hipotensión arterial, taquicardia, somnolencia y abundante ascitis en ecografía. ¿Cuál es la conducta clínica inicial más relevante?",
    "opciones": [
      "Estudio endoscópico diagnóstico y/o terapéutico.",
      "Estabilización hemodinámica.",
      "Estudio imagenológico con TAC de abdomen.",
      "Ninguna es correcta.",
      "Cirugía abdominal de urgencia."
    ],
    "correcta": 1,
    "explicacion": "Ante una paciente con HDA grave en shock hipovolémico (hipotensión, taquicardia y compromiso de conciencia), la primera medida imprescindible es la estabilización hemodinámica (y protección de vía aérea) antes de realizar la endoscopía."
  },
  {
    "id": "q13",
    "temaId": 7,
    "origen": "Generada de Clase",
    "pregunta": "Paciente cirrótico ingresa por hematemesis y melena. Tras reanimación inicial con cristaloides con meta hemodinámica conservadora y transfusión restrictiva, ¿cuál es el manejo farmacológico específico que debe iniciarse ANTES de la endoscopía digestiva alta?",
    "opciones": [
      "Betabloqueador no selectivo (propranolol o carvedilol) en bolo endovenoso durante el sangrado agudo.",
      "Instalación inmediata de balón de Sengstaken-Blakemore como primera línea en todos los pacientes.",
      "Solo omeprazol en infusión continua sin antibióticos si el paciente está afebril.",
      "Vasoactivo esplácnico (terlipresina u octreotide) + profilaxis antibiótica con ceftriaxona EV + IBP."
    ],
    "correcta": 3,
    "explicacion": "En toda HDA variceal sospechada en paciente cirrótico se debe iniciar precozmente un vasoactivo (terlipresina, somatostatina u octreotide) por 2-5 días y profilaxis antibiótica (ceftriaxona 1 g/día EV por hasta 7 días), la cual disminuye infecciones, resangrado y mortalidad, realizando EDA dentro de las primeras 12 horas."
  },
  {
    "id": "p2rev_hep_9",
    "temaId": 7,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Hipertensión Portal] Respecto a los umbrales hemodinámicos del Gradiente de Presión Venosa Hepática (HVPG / GPVH) en la cirrosis, ¿cuál asociación es CORRECTA?",
    "opciones": [
      "HVPG > 5 mmHg define HTP; HVPG ≥ 10 mmHg define HTP Clínicamente Significativa (aparición de várices/ascitis); HVPG ≥ 12 mmHg marca riesgo de sangrado variceal; y HVPG ≥ 20 mmHg durante una HDA predice alto riesgo de fracaso terapéutico, resangrado precoz y mortalidad (siendo criterio para TIPS precoz).",
      "HVPG normal es de 15 mmHg.",
      "Las várices sangran con HVPG de 4 mmHg.",
      "El HVPG no tiene relación con el sangrado."
    ],
    "correcta": 0,
    "explicacion": "Escala hemodinámica portal clásica de cátedra: Normal = 1-5 mmHg; Hipertensión portal sinusoidal > 5 mmHg; HTP Clínicamente Significativa (CSPH) ≥ 10 mmHg; Umbral de ruptura/sangrado de várices ≥ 12 mmHg; Alto riesgo de fracaso hemostático y mortalidad en HDA aguda ≥ 20 mmHg."
  },
  {
    "id": "p2rev_dhc_2",
    "temaId": 7,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis / Baveno VII] Un paciente con cirrosis compensada es evaluado para decidir si requiere Endoscopía Digestiva Alta (EDA) de tamizaje de várices esofágicas. Según los criterios no invasivos de Baveno VI / VII, ¿qué combinación permite descartar con seguridad várices de alto riesgo y DIFERIR la realización de la EDA?",
    "opciones": [
      "Bilirrubina normal y transaminasas normales.",
      "Elastografía transitoria (FibroScan) < 20 kPa asociada a un recuento de Plaquetas > 150.000/mm³.",
      "GASA < 1,1 g/dL.",
      "Edad menor a 50 años."
    ],
    "correcta": 1,
    "explicacion": "Criterio de Baveno VI/VII: En pacientes con cirrosis compensada que tienen una rigidez hepática por FibroScan < 20 kPa y un recuento de plaquetas > 150.000/mm³, la probabilidad de tener várices que requieran tratamiento es < 5%, por lo que se puede evitar/diferir de forma segura la EDA de screening y repetir ambos parámetros anualmente."
  },
  {
    "id": "p2rev_dhc_4",
    "temaId": 7,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Cirrosis / Baveno VII] En la profilaxis primaria para prevenir el primer episodio de hemorragia variceal (y prevenir descompensación en pacientes con HTP clínicamente significativa), ¿cuál es actualmente el betabloqueador de primera elección por su mayor potencia en reducir la presión portal?",
    "opciones": [
      "Atenolol (cardioselectivo beta-1).",
      "Bisoprolol.",
      "Carvedilol (betabloqueador no selectivo con actividad adicional alfa-1 adrenérgica vasodilatadora intrahepática).",
      "Metoprolol."
    ],
    "correcta": 2,
    "explicacion": "Según Baveno VII, el Carvedilol es el betabloqueador no cardioselectivo de primera elección porque además de bloquear beta-1 y beta-2 (reduciendo gasto cardíaco y flujo esplácnico), posee bloqueo alfa-1 intrínseco que disminuye la resistencia vascular intrahepática, logrando mayor reducción del HVPG que el propranolol."
  },
  {
    "id": "q16",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "En un paciente con sospecha de vasculitis asociada a ANCA (síndrome riñón-pulmón), el estudio informa ANCA patrón citoplasmático (c-ANCA) por inmunofluorescencia con especificidad anti-Proteinasa 3 (PR3) positiva por ELISA. ¿A qué patología se asocia con mayor frecuencia este perfil?",
    "opciones": [
      "Arteritis de células gigantes.",
      "Granulomatosis con poliangeítis (GPA, ex Wegener).",
      "Poliarteritis nodosa clásica (PAN).",
      "Granulomatosis eosinofílica con poliangeítis (EGPA, ex Churg-Strauss)."
    ],
    "correcta": 1,
    "explicacion": "El patrón c-ANCA dirigido contra la Proteinasa 3 (anti-PR3) se asocia en > 80-90% de los casos a la Granulomatosis con Poliangeítis (GPA), mientras que el patrón p-ANCA con especificidad anti-Mieloperoxidasa (anti-MPO) predomina en la Poliangeítis Microscópica (PAM) y EGPA."
  },
  {
    "id": "moodle_reuma_1",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "1. ¿Qué es el Factor Reumatoideo y cuál es su utilidad?",
    "opciones": [
      "Es un autoanticuerpo contra IgG, que está presente en muchos casos de Artritis Reumatoidea y que es fundamental e indispensable para el diagnóstico",
      "Es un anticuerpo contra antígenos externos y que está presente en muchos casos de Artritis Reumatoidea, puede apoyar el diagnóstico",
      "Es un autoanticuerpo contra la fracción Fc de la IgG, que está presente en muchos casos de Artritis Reumatoidea y que puede apoyar el diagnóstico",
      "Es un anticuerpo dirigido contra la IgG de otros individuos de la misma especie y es el causante del rechazo de injertos"
    ],
    "correcta": 2,
    "explicacion": "El Factor Reumatoideo (generalmente de isotipo IgM) es un autoanticuerpo dirigido contra la porción Fc de la IgG humana. Está presente en ~70-80% de los pacientes con AR, por lo que apoya el diagnóstico y tiene valor pronóstico, pero no es indispensable (existen AR seronegativas) ni exclusivo de la AR."
  },
  {
    "id": "pauta_ram_22",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Inmuno/RAM] 22. Según la clasificación de Gell y Coombs y el mecanismo inmunológico involucrado en las reacciones de hipersensibilidad a fármacos, se pueden clasificar en:",
    "opciones": [
      "Tipo I: aparición retardada y causada por IgG; Tipo II y III: inicio retardado y causado por destrucción celular mediada por anticuerpos y Tipo IV: inicio inmediato y mediado por células T.",
      "Reacción tipo A, cuando los efectos secundarios son predecibles debido a la acción farmacológica, o del tipo B cuando no es predecible.",
      "Tipo I: de inicio inmediato y mediado por IgE y mastocitos y basófilos; Tipo II: inicio retardado y causado por destrucción celular mediada por anticuerpos (generalmente IgG); Tipo III: aparición retardada y causada por IgG: depósito de complejos inmunes del fármaco y activación del complemento y Tipo IV: inicio tardío y mediado por células T.",
      "Reacciones inmediatas (aparición dentro de una hora) y reacciones retardadas, según el momento de aparición de los síntomas."
    ],
    "correcta": 2,
    "explicacion": "La clasificación inmunológica de Gell y Coombs divide las reacciones en Tipo I (IgE/mastocitos, inmediata), Tipo II (citotoxicidad por anticuerpos IgG/IgM), Tipo III (inmunocomplejos y complemento) y Tipo IV (hipersensibilidad celular tardía mediada por linfocitos T)."
  },
  {
    "id": "pauta_ram_23",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Inmuno/RAM] 23. Las reacciones de tipo IV no están mediadas por anticuerpos. Implican la activación y expansión de células T, lo que requiere tiempo, normalmente muchas horas o días después de la exposición al antígeno. Según esta definición: ¿cuáles de las siguientes patologías están mediadas por este mecanismo inmunológico?",
    "opciones": [
      "Síndrome de Stevens-Johnson/necrólisis epidérmica tóxica (SJS/NET), síndrome de hipersensibilidad inducida por fármacos (DRESS), anemia hemolítica inducida por fármacos.",
      "Reacción de Arthus, Síndrome de Stevens-Johnson/necrólisis epidérmica tóxica, vasculitis.",
      "Síndrome de hipersensibilidad inducida por fármacos (DRESS), Anafilaxia y Angioedema.",
      "Síndrome de Stevens-Johnson/necrólisis epidérmica tóxica (SJS/NET), síndrome de hipersensibilidad inducida por fármacos (DRESS)."
    ],
    "correcta": 3,
    "explicacion": "Tanto el espectro SJS/NET (Tipo IVc, mediado por linfocitos T citotóxicos CD8+, perforina/granzima y granulicina) como el síndrome DRESS (Tipo IVb, Th2 y eosinófilos) son reacciones de hipersensibilidad retardada Tipo IV. La anemia hemolítica es Tipo II, Arthus es Tipo III y Anafilaxia es Tipo I."
  },
  {
    "id": "pauta_ram_24",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Inmuno/RAM] 24. El síndrome de Stevens-Johnson (SJS) y la necrólisis epidérmica tóxica (NET) son reacciones adversas cutáneas graves caracterizadas por necrosis extensa y desprendimiento de la epidermis. Según la superficie corporal total (BSA), ¿cómo podemos clasificarlos?",
    "opciones": [
      "< 8% de BSA desprendido = SJS; Del 10 al 30% de BSA = NET.",
      "No existe clasificación delimitada por BSA afectada, sólo se toma en cuenta tiempo de inicio.",
      "< 10% de BSA desprendido = SJS; Del 10 al 30% de BSA separada = superposición SJS/NET; > 30% de BSA desprendido = NET.",
      "< 8% de BSA desprendido = SJS; Del 10 al 30% de BSA NET asociado a compromiso multiorgánico."
    ],
    "correcta": 2,
    "explicacion": "La clasificación de Bastuji-Garin según porcentaje de superficie corporal (BSA) con desprendimiento epidérmico define: SJS (< 10%), Superposición SJS/NET (10% a 30%) y NET (> 30%)."
  },
  {
    "id": "prueba2_2021_77",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 77] En un paciente en que usted sospecha Lupus Eritematoso Sistémico (LES) activo, ¿cuál de las siguientes manifestaciones NO está habitualmente descrita como criterio de esta patología?",
    "opciones": [
      "Leucopenia (< 4.000/mm³) o linfopenia",
      "Derrame pericárdico o pleural (serositis)",
      "Trombocitosis reactiva marcada",
      "Convulsiones o psicosis lúpica"
    ],
    "correcta": 2,
    "explicacion": "El LES produce citopenias autoinmunes (leucopenia, linfopenia, anemia hemolítica autoinmune y TROMBOCITOPENIA < 100.000/mm³), no trombocitosis."
  },
  {
    "id": "prueba2_2021_79",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 79] En relación al compromiso cutáneo en el Lupus Eritematoso Sistémico, marque la alternativa CORRECTA:",
    "opciones": [
      "El lupus cutáneo agudo (eritema malar en alas de mariposa) es precipitado/exacerbado por la exposición a la luz solar (fotosensibilidad) y característicamente RESPETA el surco nasogeniano.",
      "El lupus cutáneo crónico tipo discoide se caracteriza por curar siempre sin dejar cicatriz ni alopecia.",
      "El lupus cutáneo subagudo aparece exclusivamente en zonas cubiertas no fotoexpuestas.",
      "El lupus cutáneo agudo compromete profundamente el surco nasogeniano dejando cicatriz atrófica."
    ],
    "correcta": 0,
    "explicacion": "El eritema malar del lupus cutáneo agudo es fotosensible, no deja cicatriz y respeta el surco nasogeniano (a diferencia de la dermatomiositis y la rosácea). El lupus discoide (crónico) sí produce tapones foliculares, cicatriz atrófica y alopecia cicatricial definitiva."
  },
  {
    "id": "prueba2_2021_80",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 80] ¿Cuál de los siguientes autoanticuerpos atraviesa la placenta y confiere alto riesgo de desarrollar Lupus Neonatal y bloqueo cardíaco congénito fetal durante el embarazo de una paciente con LES o Sjögren?",
    "opciones": [
      "Anti-centrómero positivo",
      "Anti-Ro (SS-A) y Anti-La (SS-B) positivos",
      "Anti-Sm positivo",
      "Anti-Scl-70 positivo"
    ],
    "correcta": 1,
    "explicacion": "Los anticuerpos IgG maternos Anti-Ro/SS-A (y Anti-La/SS-B) cruzan la barrera placentaria desde la semana 16 de gestación y pueden inflamación/fibrosis del nodo AV fetal causando bloqueo cardíaco congénito completo y lupus cutáneo neonatal."
  },
  {
    "id": "prueba2_2021_84",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 84] Señale los anticuerpos anti-ENA que característicamente aparecen positivos en el Síndrome de Sjögren primario:",
    "opciones": [
      "Anti-Ro (SS-A) y Anti-La (SS-B)",
      "Anti-RNP aislado",
      "Anti-Scl-70 (anti-topoisomerasa I)",
      "Anti-Sm"
    ],
    "correcta": 0,
    "explicacion": "Los anticuerpos Anti-Ro (SS-A) y Anti-La (SS-B), junto con el ANA y el Factor Reumatoideo, son los marcadores inmunológicos clásicos del Síndrome de Sjögren."
  },
  {
    "id": "prueba2_2021_85",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 85] Paciente de 40 años consulta por sensación febril, astenia, anorexia y varios episodios de epistaxis/sinusitis costrosa. En la radiografía de tórax se aprecian infiltrados pulmonares nodulares difusos bilaterales (algunos cavitados). ¿Cuál es el examen inmunológico de elección para confirmar la sospecha diagnóstica?",
    "opciones": [
      "Anticuerpos Antinucleares (ANA)",
      "Anticuerpos anti-DNA doble hebra",
      "Anticuerpos anti-citoplasma de neutrófilos (ANCA, específicamente c-ANCA / anti-PR3)",
      "Anticuerpos anti-centrómero"
    ],
    "correcta": 2,
    "explicacion": "El compromiso de vía aérea superior (epistaxis, rinosinusitis destructiva) + nódulos pulmonares cavitados + síntomas constitucionales es clásico de Granulomatosis con Poliangeítis (GPA, ex Wegener), cuyo marcador serológico es el ANCA (c-ANCA / anti-PR3)."
  },
  {
    "id": "prueba3_2021_7",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 7] Al solicitar un examen de Anticuerpos Antinucleares (ANA) en el laboratorio de inmunología, ¿qué tipo de muestra necesitamos recolectar?",
    "opciones": [
      "Sangre total (tubo con anticoagulante EDTA)",
      "Suero (tubo seco / tapa roja o amarilla con gel separador, sin anticoagulante)",
      "Suero en tubo con citrato",
      "Plasma (tubo con heparina)"
    ],
    "correcta": 1,
    "explicacion": "Las pruebas serológicas de autoanticuerpos (ANA por IFI en HEp-2, ENA, anti-DNA, Factor Reumatoideo, ANCA) se realizan en SUERO obtenido en tubo seco (sin anticoagulante)."
  },
  {
    "id": "prueba3_2021_8",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 8] En la técnica de laboratorio de aglutinación por látex para detectar Factor Reumatoideo tenemos:",
    "opciones": [
      "Partículas de látex recubiertas con factor reumatoideo que se incuban con el suero del paciente",
      "Partículas de látex sin recubrir que se exponen al suero del paciente",
      "Partículas de látex recubiertas con inmunoglobulina G (IgG) humana que aglutinan si el suero del paciente posee Factor Reumatoideo (autoanticuerpo anti-Fc de IgG)",
      "Inmunoglobulinas de conejo contra complemento"
    ],
    "correcta": 2,
    "explicacion": "Como el Factor Reumatoideo es un autoanticuerpo (habitualmente IgM pentamérica) dirigido contra la fracción Fc de la IgG humana, el test de látex utiliza partículas de látex recubiertas con IgG humana; si el suero del paciente contiene FR, une las partículas produciendo aglutinación visible."
  },
  {
    "id": "prueba3_2021_9",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 9] La técnica de ELISA indirecto utilizada para cuantificar autoanticuerpos (ej. anti-CCP, ENA, anti-PR3, anti-MPO) se basa en:",
    "opciones": [
      "La detección de anticuerpos del paciente mediante la unión de estos a un antígeno específico conocido fijado en la placa, y luego la identificación del complejo mediante un segundo anticuerpo (anti-Ig humana) marcado con una enzima que genera cambio de color",
      "La visualización subjetiva del patrón de fluorescencia en microscopio UV sobre células HEp-2",
      "La precipitación pasiva en gel de agarosa sin uso de enzimas",
      "El uso de anticuerpos para detectar enzimas hepáticas circulantes"
    ],
    "correcta": 0,
    "explicacion": "En el ELISA (Enzyme-Linked Immunosorbent Assay) indirecto para autoanticuerpos, los pocillos tienen adherido el antígeno purificado; al agregar el suero del paciente, sus anticuerpos específicos se unen al antígeno, y luego se revela con un anticuerpo secundario conjugado a una enzima que transforma un sustrato cromogénico proporcional a la concentración de anticuerpos."
  },
  {
    "id": "prueba3_2021_34",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 34] Paciente que se controla por hipotiroidismo y tiene diagnóstico de Lupus Eritematoso Sistémico (LES). ¿Cuál de estos medicamentos se asocia a mejor sobrevida global, menos recaídas (flares), mejor perfil lipídico/trombótico y debería estar tomando TODO paciente con diagnóstico de LES salvo contraindicación?",
    "opciones": [
      "Metotrexato",
      "Prednisona permanente en dosis altas",
      "Azatioprina",
      "Hidroxicloroquina"
    ],
    "correcta": 3,
    "explicacion": "La Hidroxicloroquina (antimalárico inmunomodulador) es la piedra angular del tratamiento de todo paciente con LES: disminuye brotes, protege contra daño orgánico acumulado, reduce eventos trombóticos y es el único fármaco que ha demostrado aumentar la sobrevida global en LES."
  },
  {
    "id": "examen2022_37_crest",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 37] ¿Cuál es el marcador de laboratorio clásico para la Esclerosis Sistémica Cutánea Limitada (síndrome CREST: Calcinosis, Raynaud, dismotilidad Esofágica, Esclerodactilia, Telangiectasias)?",
    "opciones": [
      "Anticuerpos antinucleares patrón moteado / anti-Sm",
      "Anticuerpos antinucleares patrón centrómero (Anti-centrómero)",
      "Anticuerpos anti-ENA para Ro",
      "p-ANCA"
    ],
    "correcta": 1,
    "explicacion": "El anticuerpo Anti-centrómero (detectado directamente como patrón centromérico en la IFI de ANA en células HEp-2) es altamente específico de la Esclerosis Sistémica Cutánea Limitada (CREST) y se asocia a riesgo de Hipertensión Arterial Pulmonar (Grupo 1). En cambio, el Anti-Scl-70 (anti-topoisomerasa I) se asocia a la forma Cutánea Difusa y Enfermedad Pulmonar Intersticial."
  },
  {
    "id": "prueba3_2021_36",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 36] ¿Cuál de todos estos fármacos antirreumáticos actúa como inmunomodulador lisosomal pero NO se clasifica como un citotóxico/inmunosupresor clásico (no aumenta el riesgo de infecciones oportunistas)?",
    "opciones": [
      "Metotrexato",
      "Hidroxicloroquina",
      "Azatioprina",
      "Ciclofosfamida"
    ],
    "correcta": 1,
    "explicacion": "La Hidroxicloroquina es un inmunomodulador (interfiere con la presentación antigénica, señalización de TLR7/9 y pH endosómico), pero no produce inmunosupresión sistémica ni mielosupresión."
  },
  {
    "id": "prueba3_2021_39",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 39] En un paciente de 60 años que presenta fiebre, baja de peso, epistaxis y púrpura palpable en extremidades inferiores, cuya Rx de tórax muestra lesiones nodulares cavitadas, orina con hematuria dismórfica, creatinina 2,0 mg/dL y ANCA (+) con anti-PR3 (+), ¿cuál es el diagnóstico más probable?",
    "opciones": [
      "Poliangeítis microscópica (PAM)",
      "Granulomatosis eosinofílica con poliangeítis (EGPA)",
      "Granulomatosis con poliangeítis (GPA)",
      "Enfermedad de Goodpasture"
    ],
    "correcta": 2,
    "explicacion": "Compromiso ORL (epistaxis/sinusitis) + nódulos pulmonares cavitados + glomerulonefritis + c-ANCA / anti-PR3 (+) es el cuadro clásico de la Granulomatosis con Poliangeítis (GPA)."
  },
  {
    "id": "examen2022_33_les",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 33] ¿Cuál de las siguientes alternativas contiene el marcador serológico que sí se utiliza para evaluar y monitorizar la actividad clínica del Lupus Eritematoso Sistémico (especialmente nefritis lúpica)?",
    "opciones": [
      "ENA positivo (anti-Ro, anti-La, anti-RNP)",
      "Títulos de ANA por IFI",
      "Factor Reumatoideo",
      "Anticuerpos anti-DNA de doble hebra (anti-dsDNA) (junto a niveles de complemento C3 y C4)"
    ],
    "correcta": 3,
    "explicacion": "Los títulos de anti-DNA de doble hebra (anti-dsDNA) y la hipocomplementemia (consumo de C3 y C4) se correlacionan directamente con la actividad inflamatoria del LES, a diferencia del ANA y los anti-ENA que no deben repetirse para medir actividad."
  },
  {
    "id": "cuestionario_41_les_farmacos",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Cuestionario MI - Preg 41] Una mujer de 55 años está tomando procainamida (o hidralazina/isoniazida). Ocho meses después desarrolla artralgias, exantema, mialgias, derrame pleural y fiebre de 39 °C. ¿Cuál de los siguientes autoanticuerpos es característicamente positivo en el Lupus Inducido por Fármacos?",
    "opciones": [
      "Anticuerpos anti-SS-A (Ro)",
      "Anticuerpos anti-DNA de doble hebra en altos títulos",
      "Anticuerpos anti-Jo-1",
      "Anticuerpos anti-centrómero",
      "Anticuerpos anti-histona"
    ],
    "correcta": 4,
    "explicacion": "Los anticuerpos anti-histonas están presentes en > 90-95% de los casos de Lupus Inducido por Fármacos (procainamida, hidralazina, isoniazida, minociclina, anti-TNF), cuadro que rara vez presenta compromiso renal o del SNC y revierte al suspender el fármaco."
  },
  {
    "id": "pauta2025_7_reuma",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 7] Mujer de 38 años consulta por disnea progresiva, artralgias y fenómeno de Raynaud. En la auscultación se evidencian crepitantes tipo velcro en bases pulmonares. La TC de tórax muestra vidrio esmerilado con reticulación subpleural. Los ANA son positivos en títulos altos y se detecta anti-Scl-70 (+). ¿Cuál es la causa más probable de la enfermedad pulmonar intersticial difusa (EPID) en esta paciente?",
    "opciones": [
      "Neumonitis por hipersensibilidad",
      "Sarcoidosis pulmonar",
      "Esclerosis sistémica (Esclerodermia)",
      "Fibrosis pulmonar idiopática"
    ],
    "correcta": 2,
    "explicacion": "Fenómeno de Raynaud + EPID basal + ANA (+) con especificidad Anti-Scl-70 (anti-topoisomerasa I) confirma el diagnóstico de Esclerosis Sistémica (variante difusa), cuya principal causa de muerte actual es la enfermedad pulmonar intersticial."
  },
  {
    "id": "internado_39_libman",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 39] Mujer de 32 años con Lupus Eritematoso Sistémico (LES) e historia de abortos espontáneos con anticuerpos antifosfolípidos y anticardiolipina positivos, consulta por episodio de amaurosis fugax (ceguera monocular izquierda transitoria de 15 minutos). Está afebril, signos vitales normales y se ausculta un soplo holosistólico 2/6 en el ápex irradiado a la axila. ¿Cuál es la causa más probable del fenómeno cardioembólico?",
    "opciones": [
      "Endocarditis bacteriana aguda por S. aureus",
      "Estenosis carotídea aterosclerótica crítica",
      "Arteritis de células gigantes",
      "Endocarditis de Libman-Sacks (endocarditis verrucosa no bacteriana asociada a LES y SAF)",
      "Síndrome de Sjögren"
    ],
    "correcta": 3,
    "explicacion": "En pacientes con LES y especialmente cuando se asocia a Síndrome Antifosfolípido (SAF), se desarrollan vegetaciones estériles fibrino-plaquetarias en las válvulas mitral y aórtica (Endocarditis de Libman-Sacks), las cuales producen insuficiencia valvular y embolias arteriales sistémicas/cerebrales (AIT/amaurosis fugax o ACV)."
  },
  {
    "id": "uv2021_p2_q11",
    "temaId": 8,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P11] ¿Cuál es el auto – anticuerpo más característico de la Granulomatosis de Wegener?",
    "opciones": [
      "cANCA",
      "p ANCA",
      "Anticuerpos anti DNA",
      "Anticuerpos anti mitocondriales"
    ],
    "correcta": 0,
    "explicacion": "La granulomatosis con poliangeítis (antes Wegener) se caracteriza por positividad de c-ANCA (patrón citoplasmático, especificidad anti-proteinasa 3 / anti-PR3)."
  },
  {
    "id": "q15",
    "temaId": 8,
    "origen": "Generada de Clase",
    "pregunta": "Respecto a la utilidad clínica de los autoanticuerpos en enfermedades del tejido conectivo, ¿cuál de las siguientes asociaciones es CORRECTA?",
    "opciones": [
      "El anticuerpo anti-Sm es el más sensible para el screening inicial de Lupus Eritematoso Sistémico.",
      "Los anticuerpos anti-DNA de doble hebra (anti-dsDNA) y niveles de complemento C3/C4 son útiles para monitorizar actividad lúpica (especialmente nefritis), mientras que los ANA no sirven para seguimiento de actividad.",
      "La negatividad del Factor Reumatoide descarta el diagnóstico de Artritis Reumatoide.",
      "El anticuerpo anti-centrómero es altamente específico de esclerosis sistémica cutánea difusa con fibrosis pulmonar grave."
    ],
    "correcta": 1,
    "explicacion": "El ANA por IFI en células HEp-2 es la prueba de tamizaje (alta sensibilidad), pero sus títulos no correlacionan con actividad clínica; en cambio, el ascenso de anti-dsDNA y el consumo de C3/C4 se correlacionan con brotes de actividad en LES (particularmente compromiso renal)."
  },
  {
    "id": "q18",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "Paciente de 28 años con Colitis Ulcerosa ingresa por 8 deposiciones sanguinolentas al día, temperatura de 38,1 °C, FC 98 lpm, Hb 9,8 g/dL y VHS 45 mm/h. Según los criterios de Truelove y Witts, ¿cómo se clasifica este brote y cuál es la conducta inicial?",
    "opciones": [
      "Brote moderado; indicar loperamida en dosis altas para frenar el tránsito intestinal.",
      "Colectomía de urgencia inmediata sin prueba terapéutica médica.",
      "Brote leve; manejo ambulatorio con mesalazina (5-ASA) tópica en supositorios.",
      "Brote grave de Colitis Ulcerosa; hospitalizar, descartar sobreinfección (C. difficile / CMV), iniciar corticoides endovenosos y tromboprofilaxis."
    ],
    "correcta": 3,
    "explicacion": "Según Truelove y Witts, ≥ 6 deposiciones con sangre/día más al menos un criterio sistémico (T° > 37,8 °C, FC > 90 lpm, Hb < 10,5 g/dL o VHS > 30 mm/h) define un brote grave. Requiere hospitalización, corticoides EV, estudio de C. difficile/CMV, radiografía de abdomen (descartar megacolon tóxico) y HBPM profiláctica (alto riesgo trombótico)."
  },
  {
    "id": "moodle_eii_2",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 2] Indique cuál sería una indicación de terapia biológica con anticuerpos monoclonales (ej. Anti-TNF como Infliximab) en un paciente con Enfermedad Inflamatoria Intestinal:",
    "opciones": [
      "Tratamiento inicial de primera línea en todo paciente que debuta con colitis ulcerosa leve.",
      "Paciente con colitis ulcerosa con fístulas perianales complejas (propias de Crohn).",
      "Paciente con síndrome de intestino irritable refractario.",
      "Paciente con colitis ulcerosa leve que responde a 5-ASA.",
      "Paciente con Enfermedad de Crohn fistulizante o refractario que no responde a corticoides e inmunosupresores convencionales."
    ],
    "correcta": 4,
    "explicacion": "La Enfermedad de Crohn fistulizante/perianal compleja y los brotes moderados-graves refractarios a esteroides/inmunomoduladores son indicaciones clásicas de terapia biológica con anticuerpos monoclonales anti-TNF (Infliximab, Adalimumab)."
  },
  {
    "id": "moodle_eii_30",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 30] Con relación a las alteraciones morfológicas e histológicas de la Enfermedad Inflamatoria Intestinal, es CORRECTO:",
    "opciones": [
      "En ambas enfermedades (Colitis Ulcerosa y Enfermedad de Crohn) se observa distorsión crónica de la arquitectura de la mucosa (atrofia y ramificación de criptas).",
      "Los abscesos crípticos son exclusivos y patognomónicos solo de la colitis ulcerosa.",
      "El infiltrado inflamatorio transmural se observa de rutina en ambas enfermedades.",
      "La presencia de granulomas no caseificantes se observa en el 100% de las biopsias de enfermedad de Crohn.",
      "Los pseudopólipos inflamatorios se consideran lesiones displásicas premalignas verdaderas."
    ],
    "correcta": 0,
    "explicacion": "El sello histológico de cronicidad común tanto a Colitis Ulcerosa como a Enfermedad de Crohn es la distorsión de la arquitectura glandular/criptas y el infiltrado linfoplasmocitario basal. Los granulomas en Crohn son muy específicos pero solo aparecen en ~30-50% de las biopsias endoscópicas."
  },
  {
    "id": "moodle_eii_17",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 17] En un paciente de 28 años con una Colitis Ulcerosa intensamente activa (brote grave) que no responde a 5-7 días de corticoesteroides por vía endovenosa y que no presenta signos de peritonismo ni megacolon tóxico perforado, ¿cuál de las siguientes aseveraciones es cierta?",
    "opciones": [
      "La Azatioprina por vía oral induce remisión rápida en 48 horas y evita la colectomía.",
      "La colostomía de descompresión aislada es el tratamiento definitivo.",
      "La Ciclosporina intravenosa (o Infliximab de rescate) puede inducir una remisión y evitar la colectomía de urgencia.",
      "La colectomía inmediata al día 2 sin terapia de rescate es la única opción.",
      "Se debe continuar durante 21 días más con dosis crecientes de corticoides EV."
    ],
    "correcta": 2,
    "explicacion": "En el brote grave de Colitis Ulcerosa corticorresistente (sin respuesta al 3º-5º día de metilprednisolona EV), si no hay complicación quirúrgica inmediata, está indicada la terapia médica de rescate (segunda línea) con Infliximab o Ciclosporina EV; las tiopurinas (azatioprina) demoran 2-3 meses en actuar por lo que no sirven para rescatar un brote agudo."
  },
  {
    "id": "moodle_eii_20",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 20] Mujer de 26 años consulta por cuadro de diarrea con sangre (10 veces al día), pujo, tenesmo, dolor abdominal, baja de peso y compromiso del estado general desde hace 5 meses. ¿Cuál es el diagnóstico más acertado?",
    "opciones": [
      "Diverticulitis aguda.",
      "Síndrome de Intestino Irritable predominio diarrea.",
      "Enfermedad celíaca.",
      "Diverticulosis colónica.",
      "Colitis Ulcerosa."
    ],
    "correcta": 4,
    "explicacion": "Un cuadro crónico (> 4 semanas) en adulto joven caracterizado por diarrea sanguinolenta frecuente (disentería/rectorragia), urgencia rectal y baja de peso es la presentación clásica de la Colitis Ulcerosa."
  },
  {
    "id": "moodle_eii_21",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 21] De las siguientes alternativas, ¿cuál es el factor de riesgo individual más importante para desarrollar una Enfermedad Inflamatoria Intestinal?",
    "opciones": [
      "Antecedentes familiares de Enfermedad Inflamatoria Intestinal (familiar de primer grado).",
      "Tabaquismo.",
      "Apendicectomía.",
      "Uso de antiinflamatorios no esteroidales.",
      "Uso de anticonceptivos orales."
    ],
    "correcta": 0,
    "explicacion": "El factor de riesgo independiente más potente para desarrollar EII es tener un familiar de primer grado afectado."
  },
  {
    "id": "moodle_eii_22",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 22] ¿En qué fase son esenciales los corticoides sistémicos en el manejo de la Colitis Ulcerosa?",
    "opciones": [
      "Para mantener la remisión histológica a largo plazo.",
      "Para mantener la remisión clínica por años.",
      "Para mantener la remisión de laboratorio.",
      "No tienen ninguna utilidad en EII.",
      "Sólo para inducir remisión en el brote agudo (crisis moderada a severa)."
    ],
    "correcta": 4,
    "explicacion": "Regla fundamental en EII: Los corticoides son excelentes inductores de remisión en el brote agudo (crisis), pero NUNCA deben usarse como terapia de mantención por su falta de eficacia para prevenir recaídas a largo plazo y sus graves efectos adversos."
  },
  {
    "id": "moodle_eii_24",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 24] De las siguientes aseveraciones sobre Enfermedad Inflamatoria Intestinal, señale la CORRECTA:",
    "opciones": [
      "Tanto la Colitis Ulcerosa como la Enfermedad de Crohn afectan por igual a todos los segmentos del tubo digestivo.",
      "El hábito tabáquico es factor protector para Colitis Ulcerosa y factor de riesgo/agravante para Enfermedad de Crohn.",
      "El compromiso del espesor de la pared del tubo digestivo es idéntico en ambas.",
      "Ninguna es correcta.",
      "El compromiso perianal fistulizante es característico de la Colitis Ulcerosa."
    ],
    "correcta": 1,
    "explicacion": "El tabaquismo tiene un efecto dual paradójico en EII: protege contra el desarrollo y brotes de Colitis Ulcerosa (al igual que la apendicectomía precoz), pero duplica el riesgo de desarrollar Enfermedad de Crohn y empeora su curso clínico."
  },
  {
    "id": "moodle_eii_26",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII - Preg 26] Con relación a las Enfermedades Inflamatorias Intestinales, señale lo INCORRECTO:",
    "opciones": [
      "Son enfermedades inflamatorias de curso crónico y recidivante.",
      "Su incidencia y prevalencia han ido aumentando a través del tiempo.",
      "El diagnóstico es exclusivamente clínico (sin necesidad de endoscopía ni biopsia).",
      "La etiopatogenia es multifactorial (genética, microbiota, inmunidad y ambiente).",
      "Los hallazgos histológicos y endoscópicos permiten diferenciarlas."
    ],
    "correcta": 2,
    "explicacion": "Es INCORRECTO que el diagnóstico sea solo clínico: el diagnóstico de EII requiere obligatoriamente la integración de clínica, laboratorio (PCR, calprotectina fecal), colonoscopía con ileoscopía e histología (biopsias escalonadas)."
  },
  {
    "id": "prueba2_2021_10",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 10] Es considerado un factor protector frente al desarrollo de Colitis Ulcerosa, EXCEPTO:",
    "opciones": [
      "Lactancia materna",
      "Anticonceptivos orales",
      "Apendicectomía (realizada en la infancia/juventud por apendicitis verdadera)",
      "Tabaquismo"
    ],
    "correcta": 1,
    "explicacion": "La lactancia materna, la apendicectomía antes de los 20 años y el tabaquismo activo se asocian a menor riesgo de Colitis Ulcerosa, mientras que el uso de anticonceptivos orales (y AINEs) se asocia a un leve aumento del riesgo de EII."
  },
  {
    "id": "prueba2_2021_11",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 11 / Integral 2025] Respecto a la Colitis Ulcerosa, la enfermedad se caracteriza anatomopatológicamente por:",
    "opciones": [
      "Afectar de forma aislada el íleon proximal y yeyuno",
      "Afectar siempre la zona perianal con fístulas complejas",
      "Comprometer en forma transmural todo el tubo digestivo",
      "Afectar de forma continua la mucosa y submucosa superficial del colon (iniciando en el recto)"
    ],
    "correcta": 3,
    "explicacion": "La Colitis Ulcerosa es una enfermedad inflamatoria limitada a la mucosa y submucosa superficial del colon, con compromiso continuo ascendente desde el recto."
  },
  {
    "id": "prueba2_2021_13",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 13] Habitualmente, si un paciente se hospitaliza por un brote agudo de Colitis Ulcerosa, se debería descartar como factor desencadenante o sobreinfección en el ingreso, EXCEPTO:",
    "opciones": [
      "Infecciones bacterianas enteroinvasoras como Campylobacter, Salmonella o Shigella",
      "Reactivación de Citomegalovirus (CMV en biopsia de mucosa colónica)",
      "Cáncer de colon como causa del brote agudo",
      "Toxina de Clostridioides difficile en deposiciones"
    ],
    "correcta": 2,
    "explicacion": "Ante todo brote agudo grave de EII se debe solicitar estudio microbiológico de deposiciones (coprocultivo/panel molecular y toxina/GDH de C. difficile) y rectosigmoidoscopía flexible con biopsias para descartar colitis por Citomegalovirus (CMV)."
  },
  {
    "id": "prueba2_2021_14",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 14] Ingresa a urgencias un varón de 23 años que ha bajado 3 kg en 2 meses debido a diarrea crónica. En 2 ocasiones ha sido intervenido por abscesos perianales. Consulta nuevamente por dolor en zona perianal con fluctuación a las 6 horas y rectorragia de hasta 8 veces por día, asociado a fiebre de 38 °C. ¿Qué conducta tomaría?",
    "opciones": [
      "Solo dar analgésicos ambulatorios",
      "Realizar fistulotomía amplia seccionando todo el esfínter anal de urgencia",
      "Tomar radiografía simple de abdomen",
      "Tratar con antibióticos (ciprofloxacino + metronidazol), solicitar RM de pelvis y pedir evaluación quirúrgica para drenaje del absceso y colocación de sedales (setons) laxos no cortantes"
    ],
    "correcta": 3,
    "explicacion": "En la enfermedad perianal supurada de la Enfermedad de Crohn (absceso + fístula perianal compleja), antes de iniciar terapia biológica anti-TNF es obligatorio controlar la sepsis perianal mediante antibióticos (ciprofloxacino + metronidazol), caracterizar con RM de pelvis/eco endoanal y realizar drenaje quirúrgico con instalación de sedales (setons) laxos para evitar recidiva del absceso y preservar el esfínter."
  },
  {
    "id": "prueba2_2021_16",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 16] Mujer de 23 años ingresó con colitis ulcerosa grave y se realizó inducción con corticoides EV en altas dosis, con excelente respuesta clínica. Se desea programar la terapia de mantención con tiopurinas; la alternativa correcta sería:",
    "opciones": [
      "Mantener corticoides en altas dosis de largo plazo de forma indefinida",
      "Se debería medir niveles/actividad de la enzima TPMT (Tiopurina metiltransferasa) para iniciar inmunomoduladores como Azatioprina o 6-Mercaptopurina de mantención",
      "Suspender todo tratamiento al alta",
      "Dejar solo loperamida de mantención"
    ],
    "correcta": 1,
    "explicacion": "Tras lograr remisión de un brote grave con corticoides, se debe transicionar a terapia de mantención libre de esteroides con inmunomoduladores (tiopurinas: azatioprina o 6-mercaptopurina) o biológicos. Antes de iniciar tiopurinas se recomienda medir la actividad de la enzima TPMT para prevenir mielotoxicidad severa."
  },
  {
    "id": "prueba2_2021_32",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 32] ¿Cuál de las siguientes enfermedades debe buscar dirigidamente (con colonoscopía completa + biopsias) al diagnosticar una Colangitis Esclerosante Primaria (CEP)?",
    "opciones": [
      "Enfermedad celíaca",
      "Diverticulosis",
      "Colitis Ulcerosa (Enfermedad Inflamatoria Intestinal)",
      "Úlcera péptica"
    ],
    "correcta": 2,
    "explicacion": "Hasta un 70-80% de los pacientes con Colangitis Esclerosante Primaria (CEP) tienen Enfermedad Inflamatoria Intestinal concomitante (predominantemente Colitis Ulcerosa), por lo que todo paciente recién diagnosticado de CEP debe realizarse una colonoscopía diagnóstica aunque no tenga diarrea."
  },
  {
    "id": "prueba2_2021_12",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 12] En un paciente con Colitis Ulcerosa que presenta alteración colestásica del perfil hepático, se debe sospechar y estudiar Colangitis Esclerosante Primaria (CEP) con colangiorresonancia, respecto a lo cual es cierto que:",
    "opciones": [
      "Hasta el 80% de todos los pacientes con Colitis Ulcerosa tienen CEP (en realidad solo ~5% de las CU tienen CEP, aunque el 70-80% de las CEP tienen CU).",
      "No aumenta el riesgo de neoplasias.",
      "El riesgo de presentar CEP en pacientes con Colitis Ulcerosa (y el riesgo de cáncer colorrectal/colangiocarcinoma cuando coexisten) es mucho mayor que en la población general.",
      "Si está presente la CEP, la colitis suele ser clínicamente más leve (pancolitis quiescente con predominio derecho y respeto rectal relativo)."
    ],
    "correcta": 2,
    "explicacion": "La CEP está fuertemente asociada a la Colitis Ulcerosa (el 70-80% de los pacientes con CEP padecen EII, principalmente CU). Su coexistencia incrementa drásticamente el riesgo de colangiocarcinoma y de displasia/cáncer colorrectal (obligando a colonoscopía anual desde el diagnóstico de CEP)."
  },
  {
    "id": "prueba2_2021_15",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 15] En un paciente en que usted sospecha un brote moderado-grave de Enfermedad de Crohn luminal activa (descartada infección no drenada) y desea iniciar terapia de INDUCCIÓN de remisión rápida, ¿cuál de los siguientes fármacos es útil para inducción?",
    "opciones": [
      "Mesalazina oral en monoterapia",
      "Azatioprina en monoterapia",
      "6-Mercaptopurina en monoterapia",
      "Prednisona oral o Metilprednisolona EV (o terapia biológica Anti-TNF)"
    ],
    "correcta": 3,
    "explicacion": "Para inducir remisión en un brote moderado-severo de Crohn se utilizan corticoides sistémicos (prednisona VO, budesonida ileal en brotes ileocecales leves-moderados o metilprednisolona EV) o terapia biológica (Infliximab/Adalimumab). Las tiopurinas (azatioprina/6-MP) son lentas y solo sirven para mantención."
  },
  {
    "id": "pauta2025_24_cu",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 24] La Colitis Ulcerosa se caracteriza por presentar compromiso:",
    "opciones": [
      "Transmural desde boca a ano",
      "Afección exclusiva de la mucosa (y submucosa superficial) del colon de forma continua desde el recto",
      "Fístulas entero-cutáneas en el 50% de los casos",
      "El mayor porcentaje de afección aislada es a nivel de ciego respetando el recto"
    ],
    "correcta": 1,
    "explicacion": "En la Colitis Ulcerosa la inflamación se limita a la capa mucosa colónica de manera continua y simétrica comenzando desde el recto hacia proximal."
  },
  {
    "id": "pauta2025_25_eii",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 25] Ud. solicita colonoscopía por sospecha de Enfermedad Inflamatoria Intestinal y en el informe mencionan lesiones atípicas en íleon distal (con exploración de hasta 10 cm desde la válvula ileocecal). ¿Qué estudio de imagen no invasivo libre de radiación solicitará de primera línea para evaluar la extensión y compromiso transmural del intestino delgado (sospecha de Enfermedad de Crohn)?",
    "opciones": [
      "Enteroscopía de doble balón de entrada en todos los pacientes",
      "Cápsula endoscópica sin descartar antes estenosis (riesgo de retención) o Enterorresonancia",
      "Enterorresonancia (Entero-RM) (o Cápsula endoscópica según pauta propuesta)",
      "Radiografía simple de abdomen"
    ],
    "correcta": 2,
    "explicacion": "La Enterorresonancia (Entero-RM) es el estudio imagenológico de elección para evaluar compromiso de intestino delgado, actividad transmural, estenosis y fístulas en sospecha de Enfermedad de Crohn (nota: en el solucionario de DeepSeek de ese doc marcaron cápsula endoscópica, pero en clase de Gastro se enseña Entero-RM primero para descartar estenosis antes de usar cápsula)."
  },
  {
    "id": "cap2021_19",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 19] Mujer de 30 años con historia de hemorragia digestiva baja (sangre mezclada con las deposiciones / hematoquezia) y antecedentes familiares de Enfermedad Inflamatoria Intestinal. ¿Cuál es el examen diagnóstico de elección?",
    "opciones": [
      "Cápsula endoscópica",
      "AngioTC de abdomen",
      "Colonoscopía total (con ileoscopía distal y toma de biopsias)",
      "Endoscopía digestiva alta",
      "Enteroscopía"
    ],
    "correcta": 2,
    "explicacion": "En todo paciente con hematoquezia / rectorragia crónica y sospecha de Enfermedad Inflamatoria Intestinal, el estudio diagnóstico de primera elección es la Ileocolonoscopía con biopsias escalonadas."
  },
  {
    "id": "cap2021_24",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 24] ¿Qué factor es universalmente protector frente al desarrollo de ambas Enfermedades Inflamatorias Intestinales (tanto Enfermedad de Crohn como Colitis Ulcerosa)?",
    "opciones": [
      "Antecedentes familiares de EII",
      "Lactancia materna",
      "Uso frecuente de antibióticos en la infancia",
      "Tabaquismo (es factor de riesgo para Crohn)",
      "Dieta occidental ultraprocesada"
    ],
    "correcta": 1,
    "explicacion": "La lactancia materna es un factor protector demostrado tanto para Colitis Ulcerosa como para Enfermedad de Crohn (a diferencia del tabaco que protege en CU pero empeora el Crohn)."
  },
  {
    "id": "cap2021_25",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle Gastro 2021 - Preg 25] Respecto a la Colitis Ulcerosa, la enfermedad se caracteriza topográfica e histológicamente por:",
    "opciones": [
      "Comprometer exclusivamente recto y colon de forma continua (afectando mucosa y submucosa)",
      "Afectar íleon proximal y yeyuno",
      "Afectar siempre la zona perianal con fístulas",
      "Ninguna es correcta"
    ],
    "correcta": 0,
    "explicacion": "La Colitis Ulcerosa compromete exclusivamente el recto y el colon de manera continua y superficial (mucosa y submucosa)."
  },
  {
    "id": "navor_eii_1",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Digestivo Integral] Corresponde a una diferencia clásica entre Enfermedad de Crohn y Colitis Ulcerosa:",
    "opciones": [
      "Enfermedad de Crohn compromete siempre de forma continua el hemicolon",
      "Colitis ulcerosa compromete el intestino en forma de parches",
      "Enfermedad de Crohn es la que produce más pseudopólipos",
      "Colitis ulcerosa afecta sólo la mucosa (y submucosa superficial) del segmento afectado"
    ],
    "correcta": 3,
    "explicacion": "La Colitis Ulcerosa se limita a la mucosa y submucosa superficial de forma continua desde el recto, mientras que la Enfermedad de Crohn presenta inflamación transmural y parcheada."
  },
  {
    "id": "navor_eii_42",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo 2024 - Preg 42] Mujer de 65 años sin antecedentes de importancia que presenta diarrea crónica acuosa; se realiza estudio colonoscópico donde se describe mucosa colónica macroscópicamente normal y se toman biopsias escalonadas de colon. ¿Cuál es la importancia principal del estudio histopatológico en esta paciente?",
    "opciones": [
      "Descartar adenocarcinoma oculto.",
      "Descartar colitis microscópica (colágena o linfocítica).",
      "Descartar enfermedad diverticular.",
      "Descartar presencia de pólipos ocultos."
    ],
    "correcta": 1,
    "explicacion": "En todo paciente con diarrea crónica acuosa cuya colonoscopía muestra mucosa macroscópicamente normal, es obligatorio tomar biopsias escalonadas de colon derecho e izquierdo para diagnosticar o descartar Colitis Microscópica (colitis colágena o linfocítica)."
  },
  {
    "id": "navor_eii_44_seg",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo 2024 - Preg 44] ¿Cuál es el segmento del tubo digestivo más frecuentemente afectado por la Enfermedad de Crohn?",
    "opciones": [
      "Esófago.",
      "Duodeno.",
      "Recto aislado.",
      "Íleon terminal y ciego (región ileocecal)."
    ],
    "correcta": 3,
    "explicacion": "Aunque la Enfermedad de Crohn puede afectar desde la boca hasta el ano, el compromiso ileocecal (íleon terminal y ciego/colon derecho) es la localización más frecuente (~40-50% de los casos)."
  },
  {
    "id": "navor_eii_40_mant",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Integral Digestivo 2021/2024] En un paciente con Enfermedad de Crohn en quien se desea iniciar tratamiento inmunomodulador oral de MANTENCIÓN (ahorrador de esteroides), ¿cuál de las siguientes drogas se utiliza?",
    "opciones": [
      "Azatioprina (o 6-mercaptopurina / metotrexato)",
      "Prednisona o metilprednisolona (solo sirven para inducción, nunca mantención)",
      "Tofacitinib",
      "Mesalazina oral (5-ASA tiene eficacia mínima/nula en mantención de Crohn, siendo útil solo en Colitis Ulcerosa)"
    ],
    "correcta": 0,
    "explicacion": "En la Enfermedad de Crohn, la mantención se realiza con tiopurinas (Azatioprina / 6-MP), metotrexato o terapia biológica (Infliximab, Adalimumab, Ustekinumab, Vedolizumab). A diferencia de la Colitis Ulcerosa, los 5-ASA (mesalazina) no son efectivos para mantener remisión en Crohn."
  },
  {
    "id": "navor_eii_78",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba Digestivo 2021 - Preg 78] Paciente masculino de 64 años con episodios de diarrea crónica y dolor abdominal. En el estudio radiológico se constatan fístulas entero-entéricas. En la biopsia se encuentra infiltrado inflamatorio linfoplasmocitario que compromete todo el espesor de la pared intestinal (transmural), a nivel del íleon terminal y colon transverso. Con estos antecedentes su hipótesis diagnóstica sería:",
    "opciones": [
      "Enterocolitis bacteriana aguda.",
      "Colitis microscópica.",
      "Enfermedad de Crohn.",
      "Colitis ulcerosa.",
      "Enfermedad de Whipple."
    ],
    "correcta": 2,
    "explicacion": "La presencia de compromiso discontinuo (íleon terminal y colon transverso), inflamación transmural en la histología y desarrollo de fístulas entero-entéricas confirma el diagnóstico de Enfermedad de Crohn."
  },
  {
    "id": "navor_eii_54_emb",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Primera Integral Digestivo 2024 - Preg 54] ¿Cuál de los siguientes fármacos utilizados en Enfermedad Inflamatoria Intestinal es altamente teratogénico y está ESTRICTAMENTE CONTRAINDICADO durante el embarazo (y debe suspenderse al menos 3-6 meses antes de la concepción)?",
    "opciones": [
      "Metotrexato",
      "Infliximab",
      "Adalimumab",
      "Azatioprina"
    ],
    "correcta": 0,
    "explicacion": "El Metotrexato es un antagonista del ácido fólico altamente teratogénico y abortivo (Categoría X), por lo que está absolutamente contraindicado en el embarazo. Los 5-ASA, tiopurinas (azatioprina) y biológicos anti-TNF (infliximab, adalimumab) son seguros y se mantienen durante el embarazo para evitar brotes."
  },
  {
    "id": "navor_eii_55_tpmt",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Primera Integral Digestivo 2024 - Preg 55] La medición de la actividad de la enzima Tiopurina Metiltransferasa (TPMT) se solicita obligatoriamente antes de comenzar tratamiento con:",
    "opciones": [
      "Ciclosporina",
      "Azatioprina (o 6-Mercaptopurina)",
      "Mesalazina",
      "Sulfasalazina"
    ],
    "correcta": 1,
    "explicacion": "La enzima TPMT metaboliza las tiopurinas (Azatioprina y 6-Mercaptopurina); un déficit homocigoto de TPMT expone al paciente a mielosupresión/aplasia medular grave por acumulación de 6-tioguanina (6-TGN)."
  },
  {
    "id": "navor_eii_4_litiasis",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Segunda Integral Digestivo 2024 - Preg 4] Dentro de los factores de riesgo para desarrollar cálculos biliares (colelitiasis) se encuentra la afección o resección del íleon terminal por Enfermedad de Crohn. Esto es debido a que:",
    "opciones": [
      "Genera predisposición directa a infección bacteriana ascendente",
      "Altera la reabsorción enterohepática de sales biliares en el íleon terminal (sobresaturando la bilis de colesterol y favoreciendo también litiasis pigmentaria)",
      "Disminuye el aporte de fosfolípidos a nivel gástrico",
      "Aumenta la síntesis hepática de albúmina"
    ],
    "correcta": 1,
    "explicacion": "El íleon terminal es el sitio específico de absorción activa de las sales biliares para la circulación enterohepática. En la Enfermedad de Crohn ileal o tras resección ileal, se pierden sales biliares al colon, alterando la solubilización micelar en la bilis y provocando colelitiasis (además de hiperoxaluria entérica con nefrolitiasis por oxalato de calcio)."
  },
  {
    "id": "navor_eii_44_hist",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Segunda Integral Digestivo 2024 - Preg 44] ¿Cuál de los siguientes hallazgos histopatológicos es característico de la Enfermedad de Crohn?",
    "opciones": [
      "Inflamación crónica transmural (y granulomas no caseificantes).",
      "Engrosamiento de la banda colágena subepitelial (> 10 µm, propio de colitis colágena).",
      "Presencia exclusiva de microabscesos crípticos superficiales.",
      "Compromiso inflamatorio difuso exclusivamente mucoso desde el recto."
    ],
    "correcta": 0,
    "explicacion": "El compromiso inflamatorio transmural (desde mucosa hasta serosa) y los granulomas sarcoidales no caseificantes distinguen histológicamente a la Enfermedad de Crohn."
  },
  {
    "id": "navor_eii_47_backwash",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Segunda Integral Digestivo 2024 - Preg 47] ¿Con cuál de las siguientes entidades se asocia la llamada 'Ileítis por reflujo' (backwash ileitis)?",
    "opciones": [
      "Colitis colagenosa.",
      "Colitis por radiación.",
      "Colitis ulcerosa (con pancolitis extensa que inflama los últimos centímetros del íleon distal por incompetencia de la válvula ileocecal).",
      "Colitis isquémica."
    ],
    "correcta": 2,
    "explicacion": "Aunque la Colitis Ulcerosa afecta solo el colon, hasta un 10-20% de los pacientes con pancolitis ulcerosa extensa pueden presentar inflamación mucosa leve y continua en los últimos centímetros del íleon terminal denominada 'ileítis por reflujo' (backwash ileitis)."
  },
  {
    "id": "p2rev_eii_vac",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Moodle EII] ¿Cuál de las siguientes vacunas NO puede administrarse (está contraindicada) en un paciente con EII que ya se encuentra bajo inmunosupresión o en el mes previo a iniciar terapia biológica?",
    "opciones": [
      "Vacuna Influenza inactivada",
      "Vacuna Hepatitis A",
      "Vacuna Hepatitis B recombinante",
      "Vacuna Virus Papiloma Humano",
      "Vacuna contra Fiebre Amarilla (o Tres Vírica / Varicela, por ser vacunas de virus vivos atenuados)"
    ],
    "correcta": 4,
    "explicacion": "Las vacunas de microorganismos vivos atenuados (Fiebre Amarilla, Tres Vírica SRP, Varicela, BCG) están contraindicadas durante la terapia inmunosupresora o biológica y no deben administrarse dentro de las 4 semanas previas al inicio del biológico."
  },
  {
    "id": "onedrive_ex_p64",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 64] Las enfermedades inflamatorias intestinales producen déficits nutricionales por:",
    "opciones": [
      "Disminución de la superficie donde se realiza la absorción de nutrientes",
      "Disminución del apetito",
      "Sangramiento",
      "Dietas restrictivas por dolor e intolerancia alimentaria",
      "Todas son correctas"
    ],
    "correcta": 4,
    "explicacion": "La desnutrición en la EII es multifactorial: menor ingesta por anorexia y dietas restrictivas, malabsorción por inflamación o resección intestinal, hipercatabolismo y pérdidas sanguíneas/proteicas."
  },
  {
    "id": "integ21_024",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q24] ¿Qué factor es protector en enfermedades inflamatorias intestinales?",
    "opciones": [
      "Antecedentes familiares de enfermedad inflamatoria",
      "Lactancia materna",
      "Uso de antibióticos",
      "Tabaquismo",
      "Apendicectomía"
    ],
    "correcta": 1,
    "explicacion": "La lactancia materna ha demostrado efecto protector tanto para enfermedad de Crohn como para colitis ulcerosa (EII en general). En cambio, tabaquismo y apendicectomía solo se asocian a menor riesgo en colitis ulcerosa (siendo el tabaco factor de riesgo en Crohn), y los antibióticos e historia familiar aumentan el riesgo."
  },
  {
    "id": "integ21_027",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba Integral - Q27] Si un paciente se diagnosticó con colitis ulcerosa, se debe solicitar colangiorresonancia pues:",
    "opciones": [
      "Para descartar colangiocarcinoma.",
      "El riesgo de presentar CEP es mucho mayor que la población general.",
      "Hasta 80% de los pacientes puede tener CEP.",
      "Si está presente la colitis ulcerosa es más grave.",
      "Existe alto riesgo de que presenten colangiocarcinoma."
    ],
    "correcta": 1,
    "explicacion": "La colitis ulcerosa se asocia fuertemente a colangitis esclerosante primaria (CEP), con un riesgo muy superior al de la población general (aunque solo ~2–8% de los pacientes con CU la desarrolla; el 70–80% corresponde al porcentaje inverso: pacientes con CEP que tienen EII, y la CU asociada suele ser clínicamente más leve)."
  },
  {
    "id": "pauta2025_q23",
    "temaId": 10,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P23] Ud. decide ingresar paciente por crisis severa de colitis ulcerosa 25 años desde servicio de urgencias al servicio de medicina. Cuál de los siguientes medicamentos sería correcto para tratar este cuadro:",
    "opciones": [
      "Metotrexato",
      "Azatioprina",
      "Metilprednisolona",
      "6 Mercaptopurina"
    ],
    "correcta": 2,
    "explicacion": "Los corticoides endovenosos (metilprednisolona 60 mg/día o hidrocortisona) son la terapia de primera línea en la crisis severa hospitalizada de colitis ulcerosa; las tiopurinas y el metotrexato son de acción lenta y no inducen remisión aguda."
  },
  {
    "id": "q17",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "¿Cuál de las siguientes características clínicas, endoscópicas o histológicas es propia de la Enfermedad de Crohn a diferencia de la Colitis Ulcerosa?",
    "opciones": [
      "Asociación predominante con anticuerpos p-ANCA y colangitis esclerosante primaria en el 90% de los casos.",
      "Curación definitiva de la enfermedad mediante proctocolectomía total.",
      "Compromiso transmural, discontinuo (parcheado), con respeto frecuente del recto, presencia de granulomas no caseificantes y desarrollo de fístulas o estenosis.",
      "Compromiso exclusivo de mucosa y submucosa, continuo desde el recto hacia proximal."
    ],
    "correcta": 2,
    "explicacion": "La Enfermedad de Crohn puede afectar cualquier segmento desde la boca al ano (predominio íleo-cecal), con lesiones saltatorias ('empedrado'), inflamación transmural (que explica fístulas, abscesos y estenosis) y granulomas no caseificantes en la biopsia."
  },
  {
    "id": "p2rev_eii_1",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] Un paciente hospitalizado por una crisis grave de Colitis Ulcerosa recibe corticoides EV (Metilprednisolona 60 mg/día o Hidrocortisona 100 mg c/6-8 h). Al 3er día persiste con > 8 deposiciones con sangre y PCR > 45 mg/L (criterios de Oxford / Lindgren de mal pronóstico). ¿Cuál es la consideración terapéutica crítica?",
    "opciones": [
      "Mantener corticoides EV solos por 21 días.",
      "El tratamiento con corticoides EV en un brote grave no debe prolongarse más allá de 7 a 10 días sin respuesta; la falta de respuesta al 3er-5to día define corticorrefractariedad y obliga a iniciar terapia de rescate (Infliximab o Ciclosporina EV) o evaluar colectomía.",
      "Administrar Ketoprofeno EV en altas dosis.",
      "Suspender la heparina profiláctica porque tiene rectorragia."
    ],
    "correcta": 1,
    "explicacion": "La respuesta al corticoide EV en el brote grave de CU se evalúa objetivamente al 3er día (criterios de Oxford/Ho/Lindgren); si no responde entre el día 3 y 5-7, debe iniciarse rescate médico (Infliximab o Ciclosporina) o quirúrgico, sin prolongar esteroides EV inefectivos más allá de 7-10 días."
  },
  {
    "id": "p2rev_eii_2",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] En el monitoreo farmacológico de un paciente en mantención con Azatioprina (o 6-MP), se miden sus metabolitos intraeritrocitarios, encontrando niveles muy elevados de 6-Metilmercaptopurina (6-MMP > 5700 pmol) y niveles bajos del metabolito activo 6-Tioguanina (6-TGN). ¿Con qué toxicidad específica se asocia el exceso de 6-MMP?",
    "opciones": [
      "Nefrotoxicidad aguda.",
      "Hepatotoxicidad (además de falta de eficacia clínica por niveles subterapéuticos de 6-TGN).",
      "Cardiotoxicidad.",
      "Fibrosis pulmonar."
    ],
    "correcta": 1,
    "explicacion": "Las tiopurinas se metabolizan hacia 6-TGN (metabolito terapéutico activo pero que en exceso produce mielosupresión) y hacia 6-MMP (vía enzima TPMT, cuyo exceso > 5700 pmol se asocia a Hepatotoxicidad)."
  },
  {
    "id": "p2rev_eii_3",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] En un paciente hospitalizado por crisis grave de Colitis Ulcerosa, la rectosigmoidoscopía informa un Score Endoscópico de Mayo de 3 puntos y un puntaje UCEIS de 7 puntos. ¿Qué implicancia tiene este hallazgo?",
    "opciones": [
      "Indica remisión mucosa completa.",
      "Traduce enfermedad endoscópicamente severa (úlceras profundas excavadas y sangrado espontáneo), asociándose a alto riesgo de fracaso a corticoides, necesidad de terapia de rescate y riesgo de colectomía.",
      "Descarta Colitis Ulcerosa.",
      "Permite el alta inmediata con mesalazina oral."
    ],
    "correcta": 1,
    "explicacion": "Un subscore endoscópico de Mayo de 3 (sangrado espontáneo y ulceraciones) o un score UCEIS ≥ 7 reflejan daño mucoso severo con alta probabilidad de corticorrefractariedad y necesidad de rescate con biológicos o colectomía."
  },
  {
    "id": "p2rev_eii_4",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] Un varón de 45 años ingresa por una crisis grave de Colitis Ulcerosa con rectorragia activa y dolor abdominal. ¿Cuál de las siguientes indicaciones médicas está ABSOLUTAMENTE CONTRAINDICADA en su manejo?",
    "opciones": [
      "Iniciar tromboprofilaxis con Heparina de Bajo Peso Molecular (HBPM).",
      "Solicitar toxina de C. difficile en deposiciones.",
      "Administrar AINEs (ej. Ketoprofeno o Ketorolaco EV) para el manejo del dolor.",
      "Hidratación parenteral y corrección de hipokalemia/hipomagnesemia."
    ],
    "correcta": 2,
    "explicacion": "Los AINEs están estrictamente contraindicados en la EII porque inhiben las prostaglandinas citoprotectoras de la mucosa intestinal, desencadenando y agravando los brotes y el sangrado (también deben evitarse anticolinérgicos, antidiarreicos como loperamida y opioides en dosis altas por riesgo de desencadenar Megacolon Tóxico). En cambio, la HBPM profiláctica es OBLIGATORIA aunque tenga rectorragia."
  },
  {
    "id": "p2rev_eii_5",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] En el seguimiento ambulatorio de un paciente con Colitis Ulcerosa clínicamente asintomático (en aparente remisión), una elevación marcada de la Calprotectina Fecal (ej. de 50 a 450 µg/g) tiene como principal utilidad:",
    "opciones": [
      "Diagnosticar cáncer gástrico.",
      "Detectar inflamación mucosa subclínica (neutrofílica) y predecir una recaída/reagudización clínica en las próximas semanas o meses.",
      "Evaluar la función pancreática exocrina.",
      "Medir la absorción de vitamina B12."
    ],
    "correcta": 1,
    "explicacion": "La Calprotectina Fecal es una proteína citosólica de los neutrófilos cuya concentración en heces se correlaciona directamente con la inflamación mucosa intestinal; permite diferenciar EII de SII (< 50-100 µg/g tiene alto VPN) y en pacientes con EII predice recaídas antes de que aparezcan los síntomas."
  },
  {
    "id": "p2rev_eii_6",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] Un paciente con Colitis Ulcerosa moderada-grave inicia tratamiento oral con Tofacitinib (inhibidor de quinasas JAK). ¿Con qué eventos adversos específicos de seguridad se ha asociado esta familia de pequeñas moléculas?",
    "opciones": [
      "Reactivación de Herpes Zóster y mayor riesgo de eventos tromboembólicos venosos/cardiovasculares mayores en pacientes con factores de riesgo.",
      "Hipoglicemia severa.",
      "Cálculos de ácido úrico.",
      "Ginecomastia."
    ],
    "correcta": 0,
    "explicacion": "Los inhibidores de JAK (como Tofacitinib) se asocian específicamente a un incremento del riesgo de reactivación del virus Varicela-Zóster (Herpes Zóster) y, en mayores de 50 años con factores de riesgo CV, a mayor riesgo de eventos tromboembólicos y MACE."
  },
  {
    "id": "p2rev_eii_7",
    "temaId": 10,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase EII] ¿Cuál es la diferencia fundamental respecto al rol curativo de la cirugía entre la Colitis Ulcerosa y la Enfermedad de Crohn?",
    "opciones": [
      "En la Enfermedad de Crohn la resección ileocecal cura definitivamente la enfermedad en el 100% de los casos.",
      "En la Colitis Ulcerosa la proctocolectomía total es curativa de la enfermedad colónica, mientras que en la Enfermedad de Crohn la cirugía NO es curativa (debe ser lo más conservadora posible por el alto riesgo de recurrencia post-quirúrgica en la anastomosis e intestino remanente).",
      "Ambas se curan con apendicectomía.",
      "En ninguna se puede operar."
    ],
    "correcta": 1,
    "explicacion": "Dado que la Colitis Ulcerosa se limita exclusivamente al colon y recto, la proctocolectomía restauradora con reservorio ileoanal es curativa. En cambio, en la Enfermedad de Crohn la cirugía solo trata complicaciones (estenosis fibróticas, perforaciones, abscesos) conservando la mayor longitud intestinal posible, ya que la enfermedad suele recurrir proximal a la anastomosis."
  },
  {
    "id": "q20",
    "temaId": 11,
    "origen": "Oficial / Pauta",
    "pregunta": "¿Cuáles son las tres entidades patológicas que conforman el espectro del Síndrome Aórtico Agudo?",
    "opciones": [
      "Infarto agudo al miocardio con supradesnivel ST, pericarditis aguda y tromboembolismo pulmonar.",
      "Estenosis aórtica severa, insuficiencia aórtica crónica y válvula aórtica bicúspide.",
      "Disección aórtica clásica, hematoma intramural aórtico (HIM) y úlcera aórtica penetrante (UAP).",
      "Aneurisma de aorta abdominal infrarrenal asintomático, coartación aórtica y arteritis de Takayasu."
    ],
    "correcta": 2,
    "explicacion": "El Síndrome Aórtico Agudo agrupa la disección aórtica clásica (desgarro intimal con falso lumen), el hematoma intramural (ruptura de vasa vasorum en la túnica media sin desgarro intimal evidente) y la úlcera aterosclerótica penetrante (placa ulcerada que penetra la lámina elástica interna hacia la media)."
  },
  {
    "id": "prueba2_2021_5",
    "temaId": 11,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 5] Respecto a los Síndromes Aórticos Agudos (SAA), marque la alternativa CORRECTA:",
    "opciones": [
      "El hematoma intramural es el tipo de SAA más frecuente (80%).",
      "La disección aórtica clásica es exclusiva de pacientes con aterosclerosis coronaria.",
      "La úlcera aterosclerótica penetrante puede progresar a hematoma intramural, pseudoaneurisma, disección o evolucionar hasta una ruptura aórtica.",
      "El hematoma intramural se define por un flap intimal con amplio desgarro de entrada y falso lumen permeable."
    ],
    "correcta": 2,
    "explicacion": "El SAA más frecuente es la disección aórtica clásica (~80%), seguida del hematoma intramural (~15%, hemorragia de vasa vasorum en la media sin desgarro intimal) y la úlcera aterosclerótica penetrante (~5%), la cual erosiona la lámina elástica interna pudiendo llevar a ruptura aórtica transmural."
  },
  {
    "id": "prueba2_2021_6",
    "temaId": 11,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 6] Ingresa a urgencias paciente de 47 años, con antecedentes de HTA de larga data, por cuadro de dolor torácico intenso irradiado a zona interescapular de 3 horas de evolución. Signos vitales: PA 220/110 mmHg, FC 101 lpm, SpO2 99%. Al examen físico destacan pulsos asimétricos en extremidades superiores. ECG de ingreso es normal. ¿Cómo seguiría su proceso diagnóstico?",
    "opciones": [
      "Ante sospecha de TEP, solicitar Dímero D.",
      "Ante sospecha de síndrome coronario agudo, administrar doble antiagregación y heparina.",
      "Ante sospecha de neumotórax, solicitar radiografía de tórax.",
      "Ante sospecha de Síndrome Aórtico Agudo, solicitar AngioTAC de tórax-abdomen (Aorta total) de urgencia."
    ],
    "correcta": 3,
    "explicacion": "Dolor torácico súbito irradiado al dorso interescapular + crisis hipertensiva + asimetría de pulsos periféricos es la presentación clásica de Disección Aórtica / Síndrome Aórtico Agudo. El examen de elección (gold standard en urgencias) es el AngioTAC de aorta."
  },
  {
    "id": "prueba2_2021_7",
    "temaId": 11,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 7] Respecto al manejo de los Síndromes Aórticos Agudos (SAA), elija la opción más correcta:",
    "opciones": [
      "Todos los SAA Stanford B no complicados requieren cirugía abierta de emergencia.",
      "El manejo médico inicial en todo SAA consta fundamentalmente del control estricto del dolor, de la frecuencia cardíaca (FC < 60 lpm) y de la presión arterial (PAS 100-120 mmHg).",
      "Todos los SAA deben manejarse sin fármacos antihipertensivos.",
      "La base del tratamiento es la anticoagulación con heparinas parenterales."
    ],
    "correcta": 1,
    "explicacion": "En todo SAA (tanto A como B), la terapia médica inicial busca reducir la fuerza de eyección ventricular (dP/dt) y la tensión sobre la pared aórtica mediante analgesia opioide, betabloqueadores EV (labetalol, esmolol) para FC < 60 lpm y luego vasodilatadores si persiste PAS > 120 mmHg."
  },
  {
    "id": "examen2022_4_saa",
    "temaId": 11,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 4] Un paciente de 60 años presenta dolor torácico de 30 minutos de evolución, muy intenso, irradiado a la espalda. Al examen físico presenta PA 220/130 mmHg, FC 100x' y disminución de los pulsos pedios con normalidad de los pulsos radiales. ¿Cuál de los siguientes fármacos debe administrarse en primer lugar?",
    "opciones": [
      "Propranolol vía oral",
      "Noradrenalina",
      "Ácido acetilsalicílico",
      "Labetalol endovenoso"
    ],
    "correcta": 3,
    "explicacion": "Ante una disección aórtica aguda con emergencia hipertensiva (PA 220/130 y déficit de pulso distal), el fármaco de primera línea es el Labetalol endovenoso (bloqueador alfa y beta adrenérgico que controla simultáneamente el inotropismo/frecuencia cardíaca y la resistencia vascular)."
  },
  {
    "id": "q19",
    "temaId": 11,
    "origen": "Generada de Clase",
    "pregunta": "Hombre de 64 años hipertenso mal controlado consulta por dolor torácico anterior desgarrante de inicio súbito irradiado al dorso interescapular. PA 190/110 mmHg en brazo derecho y 145/85 mmHg en brazo izquierdo. AngioTC de tórax confirma disección aórtica con flap intimal en aorta ascendente y arco aórtico. ¿Cuál es la clasificación y manejo inmediato?",
    "opciones": [
      "Stanford B; manejo exclusivamente médico en sala general sin cirugía.",
      "Stanford A (DeBakey I); iniciar control estricto de frecuencia cardíaca y presión arterial (betabloqueador EV como labetalol/esmolol) y cirugía cardiotorácica de emergencia.",
      "Administrar doble antiagregación plaquetaria y anticoagulación plena con heparina.",
      "Iniciar nitroprusiato de sodio en monoterapia antes de bloquear la frecuencia cardíaca."
    ],
    "correcta": 1,
    "explicacion": "Todo compromiso de la aorta ascendente corresponde a Stanford A, que constituye una emergencia quirúrgica. El manejo médico inmediato (terapia anti-impulso) busca bajar la FC < 60 lpm y PAS 100-120 mmHg usando betabloqueadores EV primero (nunca vasodilatadores solos por taquicardia refleja que aumenta el estrés de pared dP/dt)."
  },
  {
    "id": "q22",
    "temaId": 12,
    "origen": "Oficial / Pauta",
    "pregunta": "Paciente con TEP confirmado por AngioTC se encuentra con PA 118/75 mmHg, FC 112 lpm, PESI simplificado ≥ 1 punto, dilatación del ventrículo derecho en el ecocardiograma (relación VD/VI > 1) y troponina I elevada. ¿Cómo se estratifica su riesgo según guías ESC y cuál es el tratamiento inicial?",
    "opciones": [
      "TEP de alto riesgo (masivo); indicar trombólisis sistémica inmediata de rutina.",
      "TEP de bajo riesgo; alta precoz a domicilio con rivaroxabán.",
      "Indicar filtro de vena cava inferior como tratamiento único sin anticoagulación.",
      "TEP de riesgo intermedio-alto (submasivo); hospitalizar en unidad monitorizada, iniciar anticoagulación parenteral y vigilar estrechamente signos de descompensación hemodinámica para trombólisis de rescate."
    ],
    "correcta": 3,
    "explicacion": "La presencia simultánea de disfunción de VD en imágenes (Eco/AngioTC) y biomarcadores de injuria miocárdica elevados (Troponina/BNP) en un paciente normotenso define el TEP de riesgo intermedio-alto. Se maneja con anticoagulación y monitorización estricta, reservando la reperfusión (trombólisis) si aparece inestabilidad hemodinámica."
  },
  {
    "id": "prueba2_2021_2",
    "temaId": 12,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 2] Hombre de 65 años, con antecedente de viaje prolongado reciente en avión, consulta por disnea súbita, mareos y taquipnea 30 rpm. Ingresa con PA 75/36, FC 115 lpm y SpO2 87%. Tras 500 cc de SF sube PA a 95/65 y el AngioTAC de tórax confirma trombos en múltiples ramas de ambos pulmones. Al regreso del TAC, el paciente se compromete de conciencia y su PA cae a 64/36 mmHg (shock obstructivo). ¿Cuál es su conducta a continuación?",
    "opciones": [
      "Indicar suero fisiológico en bolos de 20 cc/kg masivos hasta lograr PAS > 90 mmHg",
      "Trombólisis sistémica de emergencia con Alteplase (rTPA)",
      "Iniciar solo Enoxaparina subcutánea a 1 mg/kg c/12 hrs",
      "Solicitar evaluación para ventilación mecánica como única medida"
    ],
    "correcta": 1,
    "explicacion": "Es un TEP de Alto Riesgo (Masivo), definido por la presencia de inestabilidad hemodinámica (hipotensión persistente PAS < 90 mmHg o shock obstructivo). El tratamiento de primera línea para salvar la vida es la reperfusión inmediata mediante Trombólisis Sistémica (Alteplase EV) + soporte vasopresor (noradrenalina), evitando sobrecargar de volumen al ventrículo derecho claudicante."
  },
  {
    "id": "prueba2_2021_3",
    "temaId": 12,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 3] Respecto al diagnóstico de Tromboembolismo Pulmonar (TEP), ¿cuál de las siguientes alternativas es CORRECTA?",
    "opciones": [
      "El hallazgo electrocardiográfico más frecuente es el patrón S1Q3T3.",
      "El cintigrama V/Q es superior al AngioTAC para el diagnóstico de TEP.",
      "Hallazgos radiológicos como el signo de Westermark o la joroba de Hampton son muy frecuentes (> 80%).",
      "NT-proBNP y Troponina T tienen más valor como marcadores pronósticos (estratificación de riesgo de disfunción/injuria de VD) que diagnósticos."
    ],
    "correcta": 3,
    "explicacion": "El BNP/NT-proBNP y las Troponinas no sirven para confirmar ni descartar el diagnóstico de TEP, sino que son fundamentales para estratificar el pronóstico (diferenciar riesgo intermedio-alto, intermedio-bajo y bajo). El hallazgo más frecuente en el ECG es la taquicardia sinusal."
  },
  {
    "id": "prueba2_2021_4",
    "temaId": 12,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 4] Respecto al tratamiento del TEP, marque la alternativa CORRECTA:",
    "opciones": [
      "La base de un tratamiento eficaz en todo paciente con TEP son los antiagregantes plaquetarios como Clopidogrel o Ticagrelor.",
      "Las heparinas de bajo peso molecular (HBPM) o fondaparinux (y los DOACs) son el tratamiento anticoagulante inicial de elección en la mayoría de los pacientes hemodinámicamente estables gracias a su menor riesgo de sangrado y a que no requieren monitorización de TTPK.",
      "La heparina no fraccionada en infusión continua es de elección en todos los pacientes con TEP de bajo riesgo.",
      "La trombólisis con Alteplase se reserva solo a pacientes que no pueden tomar anticoagulantes orales."
    ],
    "correcta": 1,
    "explicacion": "En pacientes con TEP sin inestabilidad hemodinámica (bajo e intermedio riesgo), se prefiere iniciar anticoagulación con HBPM (enoxaparina) o directamente DOACs (apixabán, rivaroxabán) por sobre la HNF, reservando la HNF para shock/trombólisis, insuficiencia renal severa (VFG < 30 mL/min) o obesidad mórbida extrema."
  },
  {
    "id": "q21",
    "temaId": 12,
    "origen": "Generada de Clase",
    "pregunta": "Paciente de 45 años acude a urgencias por disnea súbita y dolor pleurítico sin antecedentes quirúrgicos ni cáncer. PA 125/80 mmHg, FC 88 lpm, SatO2 96%. Su puntaje de Wells para TEP es de 2 puntos (probabilidad clínica baja/intermedia). ¿Cuál es la conducta diagnóstica más adecuada?",
    "opciones": [
      "Descartar TEP únicamente con una radiografía de tórax normal.",
      "Solicitar Dímero D (idealmente ajustado por edad en > 50 años); si es negativo, se descarta TEP sin necesidad de AngioTC.",
      "Solicitar AngioTC de arterias pulmonares directamente sin medir Dímero D.",
      "Iniciar trombólisis sistémica con alteplasa de inmediato."
    ],
    "correcta": 1,
    "explicacion": "En pacientes con probabilidad clínica baja o intermedia (o TEP 'improbable' en Wells simplificado), el Dímero D tiene un alto Valor Predictivo Negativo: si es negativo, excluye TEP de forma segura evitando radiación y contraste."
  },
  {
    "id": "q24",
    "temaId": 13,
    "origen": "Oficial / Pauta",
    "pregunta": "Paciente de 76 años en tratamiento con acenocumarol por válvula mecánica ingresa con hemorragia intracerebral aguda e INR de 4,2. ¿Cuál es la estrategia de reversión urgente de primera línea?",
    "opciones": [
      "Administrar Idarucizumab 5 g endovenoso.",
      "Administrar Sulfato de Protamina endovenoso en bolo.",
      "Administrar únicamente Vitamina K oral y controlar INR en 48 horas.",
      "Suspender acenocumarol y administrar Concentrado de Complejo Protrombínico de 4 factores (CCP) EV + Vitamina K1 (fitomenadiona) 10 mg EV lenta."
    ],
    "correcta": 3,
    "explicacion": "En sangrado mayor o intracraneal por AVK, el Concentrado de Complejo Protrombínico (CCP) revierte el INR en < 15-30 minutos (superior y más rápido que el plasma fresco congelado), y debe acompañarse siempre de Vitamina K EV para sostener la síntesis hepática de factores II, VII, IX y X."
  },
  {
    "id": "examen2022_16_doac",
    "temaId": 13,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 16] Consulta una adulta mayor de 73 años sin antecedentes mórbidos por disnea de rápida instalación con desaturación leve. Se realiza AngioTC de tórax donde se demuestran trombos en arterias pulmonares. Superada la etapa inicial de monitoreo con heparina, se decide con la familia el uso de anticoagulantes orales directos (DOAC / DACO). ¿Cuál es la opción correcta respecto a la conducta a seguir?",
    "opciones": [
      "Inicia HBPM y realiza traslape por 5 días con monitoreo de INR cada 2 días.",
      "Inicia infusión de HNF y controla niveles de factor Xa diariamente de por vida.",
      "Mantiene tratamiento con anticoagulante oral directo (DOAC) sin necesidad de monitoreo rutinario de coagulación por el tiempo definido (mínimo 3-6 meses) y suspende la heparina al iniciar el DOAC.",
      "Ninguna opción es correcta."
    ],
    "correcta": 2,
    "explicacion": "Los DOACs (rivaroxabán, apixabán, dabigatrán, edoxabán) tienen farmacocinética predecible, no requieren monitoreo rutinario de INR ni TTPK, y al realizar el switch desde HBPM/HNF no requieren días de superposición como la warfarina/acenocumarol."
  },
  {
    "id": "examen2022_17_doac",
    "temaId": 13,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 17] Respecto a los anticoagulantes orales en el tratamiento del TEP, elija la alternativa CORRECTA:",
    "opciones": [
      "Los antagonistas de la vitamina K son de primera elección por su menor riesgo de sangrado intracraneal y se monitorizan con TTPK.",
      "Los anticoagulantes orales directos como el Rivaroxabán (o Apixabán) tienen la ventaja de no necesitar anticoagulación puente inicial con heparinas parenterales y pueden indicarse desde el primer día en un TEP de bajo riesgo de manejo ambulatorio.",
      "Los DOACs requieren mantener un INR entre 2,0 y 3,0 durante 6 meses.",
      "La Warfarina y el Acenocumarol se revierten específicamente con Sulfato de Protamina."
    ],
    "correcta": 1,
    "explicacion": "Rivaroxabán (15 mg c/12 h por 21 días, luego 20 mg/día) y Apixabán (10 mg c/12 h por 7 días, luego 5 mg c/12 h) están aprobados como monoterapia oral desde el día 1 ('single-drug approach') sin requerir heparina parenteral previa, a diferencia de Dabigatrán y Edoxabán que sí requieren 5 días previos de heparina."
  },
  {
    "id": "q23",
    "temaId": 13,
    "origen": "Generada de Clase",
    "pregunta": "¿En cuál de los siguientes escenarios clínicos está CONTRAINDICADO el uso de anticoagulantes orales directos (DOACs: apixabán, rivaroxabán, dabigatrán) y se debe utilizar obligatoriamente antagonistas de la vitamina K (acenocumarol/warfarina)?",
    "opciones": [
      "Fibrilación auricular no valvular en paciente hipertenso con CHA2DS2-VASc de 3 puntos.",
      "Tromboembolismo pulmonar de bajo riesgo en paciente con VFG de 65 mL/min.",
      "Fibrilación auricular en paciente con estenosis mitral reumática moderada-severa, portador de prótesis valvular mecánica o síndrome antifosfolípido (SAF) triple positivo.",
      "Trombosis venosa profunda proximal idiopática de extremidad inferior."
    ],
    "correcta": 2,
    "explicacion": "Los DOACs están contraindicados en portadores de válvulas cardíacas mecánicas, estenosis mitral moderada a severa y en el Síndrome Antifosfolípido trombótico de alto riesgo (triple positivo), donde los AVK siguen siendo el estándar por mayor eficacia y seguridad demostrada."
  },
  {
    "id": "p2rev_taqui_acod",
    "temaId": 13,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Anticoagulantes / FA] Se decide anticoagular a un paciente adulto mayor con Fibrilación Auricular no valvular. Dentro de los Anticoagulantes Orales Directos (DOACs / ACODs), ¿cuál destaca en los estudios comparativos y en la clase por presentar el perfil con menor riesgo de sangrado mayor y gastrointestinal?",
    "opciones": [
      "Warfarina.",
      "Rivaroxabán en dosis de 30 mg.",
      "Apixabán (inhibidor directo del Factor Xa, estudio ARISTOTLE).",
      "Dabigatrán 150 mg c/12 h (asociado a mayor sangrado digestivo y dispepsia)."
    ],
    "correcta": 2,
    "explicacion": "Entre los DOACs, el Apixabán (5 mg cada 12 h, o 2,5 mg c/12 h si cumple ≥ 2 criterios de ajuste: edad ≥ 80 años, peso ≤ 60 kg o creatinina ≥ 1,5 mg/dL) ha demostrado superioridad frente a warfarina tanto en reducción de ACV/embolia sistémica como en menor tasa de sangrado mayor, intracraneal y gastrointestinal."
  },
  {
    "id": "q26",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "¿En cuál de las siguientes situaciones clínicas la Hemoglobina Glicosilada (HbA1c) NO es un método confiable para el diagnóstico de Diabetes Mellitus, debiendo utilizarse criterios basados exclusivamente en glicemia plasmática?",
    "opciones": [
      "Adultos mayores de 65 años con sobrepeso.",
      "Pacientes con hipertensión arterial esencial en tratamiento con IECA.",
      "Condiciones con recambio eritrocitario alterado como anemias hemolíticas, embarazo (2º y 3º trimestre), transfusiones recientes o enfermedad renal crónica avanzada en hemodiálisis.",
      "Pacientes con dislipidemia mixta e hígado graso metabólico."
    ],
    "correcta": 2,
    "explicacion": "Cualquier condición que acorte o prolongue la vida media del glóbulo rojo (hemólisis, sangrado agudo, transfusiones, uso de eritropoyetina, embarazo) falsea los niveles de HbA1c, por lo que el diagnóstico debe realizarse con glicemia plasmática venosa."
  },
  {
    "id": "pauta_17",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "17) En relación con la Metformina, señale la alternativa correcta:",
    "opciones": [
      "Es un fármaco que a nivel mundial actualmente tiene baja relevancia en los esquemas de tratamiento de la DM2, dado la aparición de nuevos fármacos con mejor eficacia en el control de la hiperglicemia.",
      "Dentro de las estrategias que se describen para mejorar su tolerancia digestiva se encuentra asociarlo a horarios de alimentación (con comidas), titulación escalonada a la dosis objetivo y uso de formulaciones de liberación prolongada.",
      "Es un fármaco en el cual su exposición prolongada en el tiempo se ha asociado al desarrollo de insuficiencia hepática y renal.",
      "Es necesario suspender su uso ante el inicio de insulinoterapia, dado alto riesgo de hipoglicemias."
    ],
    "correcta": 1,
    "explicacion": "Los efectos adversos más frecuentes de la metformina son gastrointestinales (náuseas, meteorismo, diarrea); se minimizan tomándola junto con las comidas, titulando la dosis gradualmente y prefiriendo formulaciones XR (liberación prolongada)."
  },
  {
    "id": "pauta_18",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "18) De acuerdo a la siguiente indicación de tratamiento farmacológico, describa la alternativa que la describa correctamente:\n'Vildagliptina/metformina (50/850) 1 comprimido cada 12 hrs, Insulina NPH 14 unidades pm + Insulina Cristalina 4 unidades fijas antes de almuerzo'",
    "opciones": [
      "Terapia oral asociada de i-SGLT2 con metformina, con insulinoterapia basal bolo.",
      "Terapia oral asociada de análogo de GLP-1 con metformina, más insulinoterapia basal plus.",
      "Terapia oral asociada de i-DPP4 con metformina, más insulinoterapia basal.",
      "Terapia oral asociada de i-DPP4 y metformina, más insulinoterapia basal plus."
    ],
    "correcta": 3,
    "explicacion": "Vildagliptina es un inhibidor de DPP-4 (asociado a metformina), y el esquema de una insulina basal (NPH nocturna) más 1 bolo prandial de insulina rápida (cristalina) antes de la comida principal corresponde a un esquema 'Basal Plus'."
  },
  {
    "id": "pauta_19",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "19) De acuerdo al siguiente caso clínico elija la mejor alternativa de inicio de insulinoterapia (según Guía de Insulinización en pacientes con DM2 de MINSAL):\nPaciente de 55 años, portador de DM2 de 8 años de evolución, usuario de Metformina 1000 mg y glibenclamida 5 mg 1 cada 8 hrs. Tiene HbA1c de 9.8% hace 4 meses, y de 9.5% en el control actual. Creatinina 0.7 mg/dL, glicemia de ayuno en 205 mg/dL. Peso 90 kg, IMC 28 kg/m². Asintomático, sin baja de peso ni polidipsia, solo nicturia.",
    "opciones": [
      "Inicio insulinoterapia basal diurna, Insulina NPH 27 unidades al día.",
      "Insulinoterapia basal am y pm, Insulina NPH 12 unidades am y 6 unidades pm a las 22:00 hrs.",
      "Insulina basal nocturna, Insulina Lantus 12 unidades a las 23:00 hrs.",
      "Insulina basal nocturna, Insulina NPH 18 unidades a las 23:00 hrs."
    ],
    "correcta": 3,
    "explicacion": "Ante fracaso de terapia oral dual con HbA1c > 9% pero paciente estable sin catabolismo severo, la guía MINSAL indica iniciar insulina NPH nocturna (bedtime, 22:00-23:00 h) a dosis inicial de 0,2 UI/kg/día: 90 kg × 0,2 = 18 unidades de NPH a las 23:00 hrs (suspendiendo sulfonilurea o ajustando según pauta)."
  },
  {
    "id": "pauta_20",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "20) De los siguientes casos y resultados de laboratorio, escoja aquel que, de acuerdo a los criterios diagnósticos de Diabetes Mellitus propuestos por la ADA, NO corresponde a un caso de Diabetes Mellitus:",
    "opciones": [
      "Paciente de 50 años, glicemia capilar al azar de 230 mg/dL. Se repite exámenes ayuno: glicemia 120, HbA1c 6.2%, PTGO 185 mg/dL a las 2 hrs.",
      "Paciente 35 años, glicemia de ayuno en 130 mg/dL, HbA1c 6.7%, PTGO 190 mg/dL a las 2 hrs.",
      "Paciente 25 años, glicemia de ayuno en 105 mg/dL, HbA1c 6.7%, PTGO 205 mg/dL a las 2 hrs.",
      "Paciente 30 años, síntomas de pérdida de peso, poliuria y polidipsia. Glicemia de ayuno en 190 mg/dL, HbA1c 8.0%. No se realizó PTGO."
    ],
    "correcta": 0,
    "explicacion": "La glicemia capilar (hemoglucotest) NO es válida para diagnosticar DM. Al repetir en sangre venosa, el paciente A tiene glicemia de ayuno 120 (< 126), HbA1c 6,2% (< 6,5%) y PTGO 2h 185 (< 200), por lo que corresponde a Prediabetes (GAA + IGO), no a Diabetes Mellitus."
  },
  {
    "id": "pauta_21",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "21) De las siguientes situaciones clínicas de pacientes con Diabetes Mellitus, escoja aquel que le parece más probable que se trate de una diabetes distinta a DM2 (secundaria):",
    "opciones": [
      "Paciente 45 años, hombre. Familiar directo con prediabetes. Sobrepeso IMC 28, responde a medidas no farmacológicas y dosis bajas de Metformina.",
      "Paciente de 24 años, portador de obesidad nivel 2 (IMC 39), historia de insulinorresistencia desde los 18 años con uso de Metformina.",
      "Paciente de 75 años, previamente hipertenso en control en CESFAM, buena adherencia terapéutica. Último control hace 6 meses con exámenes normales (glicemia de ayuno 91 mg/dL). En control actual, refiere baja de peso hace 1 mes, poliuria, polidipsia y dolor abdominal. Exámenes destaca glicemia de ayunos 320 mg/dL.",
      "Adulto mayor de 80 años, normopeso, acude con exámenes ambulatorios con glicemia de ayuno en 130 mg/dL, HbA1c 6.7%."
    ],
    "correcta": 2,
    "explicacion": "El debut abrupto de diabetes severa (glicemia 320 mg/dL habiendo tenido 91 mg/dL hace 6 meses) en un adulto mayor acompañado de baja de peso rápida y dolor abdominal obliga a sospechar diabetes pancreatogénica (Tipo 3c) secundaria a Adenocarcinoma de Páncreas."
  },
  {
    "id": "moodle_dm_16",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "Recibe en la consulta a paciente de 62 años, masculino, con antecedentes de DM2 e HTA en tratamiento con losartán 50 mg c/12 hrs y metformina 850 mg c/8 hrs. Acude con exámenes de control donde destaca HbA1c 9,2%. Mantiene proteinuria moderada. ¿Cuál sería la opción más correcta en cuanto al ajuste de su terapia antidiabética?",
    "opciones": [
      "Disminuir la dosis de metformina al 50% y agregar glipizida.",
      "Suspender metformina y reemplazar por saxagliptina.",
      "Mantener metformina en dosis actual y agregar glibenclamida.",
      "Mantener metformina en dosis actual e iniciar insulina."
    ],
    "correcta": 3,
    "explicacion": "Con metformina en dosis máxima (2550 mg/día) y HbA1c > 9% (9,2%), la indicación de mayor eficacia para lograr la meta glicémica es mantener la metformina (si la VFG lo permite) e iniciar insulinoterapia basal."
  },
  {
    "id": "moodle_dm_8",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "8. ¿Cuál menciona los elementos más relevantes en el control glicémico del tratamiento de la diabetes?",
    "opciones": [
      "IMC, hemoglobina glicosilada, número de hipoglicemias.",
      "Glicemia de ayuno, índice HOMA, número de hipoglicemias.",
      "Hemoglobina glicosilada, índice de variabilidad glicémica, número de hipoglicemias.",
      "Perfil lipídico, glicemia de ayuno, hemoglobina glicosilada."
    ],
    "correcta": 2,
    "explicacion": "Según pauta oficial: La trilogía del control glicémico moderno evalúa la exposición crónica (HbA1c), la estabilidad de las curvas (índice de variabilidad glicémica / tiempo en rango) y la seguridad (número de hipoglicemias)."
  },
  {
    "id": "moodle_dm_12",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "12. En las ventajas que poseen las insulinas modernas ultralentas (análogas) por sobre la insulina tradicional humana NPH, señale aquella alternativa que NO corresponde:",
    "opciones": [
      "Mejor adherencia dado formato de administración más amigable (lápiz).",
      "Menor riesgo de hipoglicemias (especialmente nocturnas) a igual reducción de HbA1c.",
      "Mayor estabilidad plasmática, con peaks menos marcados.",
      "Mejor accesibilidad en cuanto a costo."
    ],
    "correcta": 3,
    "explicacion": "Los análogos de insulina basal (glargina U100/U300, degludec, detemir) tienen un costo significativamente mayor que la insulina NPH humana, por lo que 'mejor accesibilidad en cuanto a costo' NO corresponde a una ventaja."
  },
  {
    "id": "moodle_dm_33",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "33. Señale los pilares del control integral de un paciente diabético:",
    "opciones": [
      "Peso, control lipídico, glicemia ayunos, presión arterial.",
      "IMC, control glicémico, control lipídico, control de presión arterial.",
      "Presión arterial, IMC, uricemia, HbA1c.",
      "Control glicémico, IMC, proteinuria negativa, control lipídico."
    ],
    "correcta": 1,
    "explicacion": "Según pauta oficial de Moodle: Los 4 pilares de control metabólico y cardiovascular en DM2 son IMC (peso), control glicémico, control lipídico y control de la presión arterial."
  },
  {
    "id": "prueba2_2021_58",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 58 / Examen 2022] En relación al control de la glicemia intrahospitalaria, ¿qué rango de glicemia objetivo es recomendable para la mayoría de los pacientes hospitalizados (tanto críticos como no críticos)?",
    "opciones": [
      "80 - 110 mg/dL",
      "140 - 180 mg/dL",
      "Bajo 100 mg/dL",
      "200 - 250 mg/dL"
    ],
    "correcta": 1,
    "explicacion": "Basado en el estudio NICE-SUGAR y guías ADA, la meta glicémica estándar segura y eficaz para la mayoría de los pacientes hospitalizados (en UCI y sala general) es mantener la glicemia entre 140 y 180 mg/dL, ya que metas intensivas (80-110 mg/dL) aumentan la mortalidad por hipoglicemias."
  },
  {
    "id": "internado_6_ri",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 6] En relación al diagnóstico de la Resistencia a la Insulina en la práctica clínica, según las normas chilenas (MINSAL), es CORRECTO:",
    "opciones": [
      "La curva de insulinemia post-carga es indispensable en todos los pacientes",
      "El diagnóstico es eminentemente clínico: basta con el examen físico ante la presencia de obesidad abdominal, acrocordones y acantosis nigricans",
      "Se debe confirmar obligatoriamente con clamp euglicémico hiperinsulinémico",
      "Los exámenes de insulinemia no sufren ninguna variación por la secreción pulsátil de insulina",
      "Se debe solicitar una ecografía pancreática"
    ],
    "correcta": 1,
    "explicacion": "Según los consensos chilenos (SOCHED / MINSAL), el diagnóstico de insulinorresistencia es eminentemente CLÍNICO (perímetro de cintura aumentado, acantosis nigricans, acrocordones, dislipidemia aterogénica TG altos/HDL bajo); no se recomienda pedir curva de insulina ni HOMA de rutina por su alta variabilidad biológica."
  },
  {
    "id": "internado_7_cv",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 7] De los siguientes fármacos antidiabéticos, ¿cuáles han demostrado robustamente en ensayos clínicos cardiovasculares disminuir eventos cardiovasculares mayores (MACE) y/o mortalidad cardiovascular en pacientes con DM2 y alto riesgo CV?",
    "opciones": [
      "Inhibidores de SGLT2 (empagliflozina, dapagliflozina, canagliflozina)",
      "Agonistas del receptor de GLP-1 (liraglutida, semaglutida, dulaglutida)",
      "Sulfonilureas (glibenclamida)",
      "Sólo a y b (iSGLT2 y aGLP-1)",
      "Inhibidores de DPP-4 (sitagliptina, linagliptina)"
    ],
    "correcta": 3,
    "explicacion": "Los dos grupos farmacológicos con beneficio comprobado en reducción de eventos cardiovasculares mayores (y nefroprotección/hospitalización por IC) son los inhibidores de SGLT2 y los agonistas del receptor de GLP-1."
  },
  {
    "id": "examen2022_26_glp1",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 26] ¿Cuál de estos fármacos antidiabéticos elegiría por tener el MAYOR efecto en reducción del peso corporal?",
    "opciones": [
      "Metformina",
      "Inhibidores de SGLT-2",
      "Análogos de GLP-1 (ej. semaglutida, liraglutida)",
      "Sulfonilureas"
    ],
    "correcta": 2,
    "explicacion": "Los agonistas del receptor de GLP-1 (y agonistas duales GIP/GLP-1) son los agentes con mayor potencia para inducir baja de peso (reduciendo el vaciamiento gástrico y aumentando la saciedad hipotalámica), superando la baja de peso moderada (~2-3 kg) de los inhibidores SGLT2."
  },
  {
    "id": "examen2022_27_su",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 27] ¿Cuál de estos hipoglicemiantes DEBE suspenderse al iniciar terapia con insulina por riesgo de hipoglicemia?",
    "opciones": [
      "Metformina",
      "Inhibidores de SGLT-2",
      "Análogos GLP-1",
      "Sulfonilureas"
    ],
    "correcta": 3,
    "explicacion": "Las sulfonilureas deben suspenderse al iniciar insulinoterapia."
  },
  {
    "id": "rec1_24_clasif_ada",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 24] Las 4 grandes categorías clínicas de Diabetes definidas por la clasificación oficial de la Asociación Americana de Diabetes (ADA) corresponden a:",
    "opciones": [
      "Diabetes tipo 1, Diabetes tipo 2, Diabetes LADA, Diabetes MODY",
      "Diabetes LADA, Diabetes tipo 2, Diabetes gestacional, Diabetes criptogénicas",
      "Diabetes tipo 1, Diabetes tipo 2, Tipos específicos de diabetes debido a otras causas (MODY, páncreas exocrino, fármacos/endocrinopatías), Diabetes Mellitus Gestacional",
      "Diabetes tipo 1, Diabetes tipo 2, Diabetes 'ketosis prone', Diabetes gestacional"
    ],
    "correcta": 2,
    "explicacion": "La ADA clasifica la Diabetes en 4 categorías: 1) DM tipo 1 (destrucción autoinmune de célula beta), 2) DM tipo 2 (pérdida progresiva de secreción sobre base de insulinorresistencia), 3) Tipos específicos de diabetes por otras causas (defectos monogénicos MODY/neonatal, enfermedades del páncreas exocrino como pancreatitis/fibrosis quística, inducida por fármacos/glucocorticoides) y 4) Diabetes Mellitus Gestacional."
  },
  {
    "id": "prueba2_2021_59",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 59] Son características adecuadas de un buen esquema de insulina basal-bolo en un paciente hospitalizado con ingesta oral, EXCEPTO:",
    "opciones": [
      "Distribución de insulina basal (lenta) y prandial (rápida) en 50% y 50% según la dosis diaria total (DDT) de insulina",
      "De la insulina NPH basal, distribuir 2/3 en dosis AM y 1/3 en dosis PM",
      "De la insulina NPH basal, distribuir obligatoriamente 1/2 en dosis AM y 1/2 en dosis PM (o usar solo escalas móviles reactivas sin basal)",
      "De la dosis de insulina rápida prandial, dividir en 3 dosis equivalentes antes de desayuno, almuerzo y cena"
    ],
    "correcta": 2,
    "explicacion": "Al usar insulina NPH como basal en dos dosis diarias, la proporción fisiológica habitual es 2/3 antes del desayuno (AM) y 1/3 en la noche (PM), no 50%/50% (lo cual aumentaría el riesgo de hipoglicemia nocturna)."
  },
  {
    "id": "prueba2_2021_60",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 60] En relación a la hiperglicemia intrahospitalaria:",
    "opciones": [
      "Es un evento de alta frecuencia en pacientes hospitalizados",
      "Se asocia a peores resultados clínicos intrahospitalarios (infecciones, estadía, mortalidad)",
      "Aumenta los costos en salud",
      "Todas las anteriores"
    ],
    "correcta": 3,
    "explicacion": "La hiperglicemia intrahospitalaria (> 140 mg/dL) es muy frecuente y se asocia independientemente a mayor morbimortalidad, infecciones nosocomiales, peor cicatrización y mayores costos hospitalarios."
  },
  {
    "id": "prueba2_2021_63",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 63] En relación con el tratamiento con fármacos hipoglicemiantes/antidiabéticos en DM2, son características fundamentales a considerar para su elección:",
    "opciones": [
      "Comorbilidades cardiorrenales (ASCVD, IC, ERC) y preferencias del paciente",
      "Costos y acceso",
      "Efecto sobre el peso corporal y riesgo de hipoglicemia",
      "Todas las anteriores"
    ],
    "correcta": 3,
    "explicacion": "El algoritmo centrado en la persona de la ADA considera comorbilidades (enfermedad aterosclerótica, insuficiencia cardíaca, ERC), riesgo de hipoglicemia, impacto en el peso, costos y preferencias del paciente."
  },
  {
    "id": "internado_5_dm",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 5] En relación a las diferencias entre la Diabetes Mellitus tipo 1 y tipo 2, son correctas, EXCEPTO:",
    "opciones": [
      "La diabetes tipo 1 tiene menor concordancia en gemelos idénticos / agregación familiar directa que la diabetes tipo 2",
      "La diabetes tipo 2 no es de patogenia autoinmune",
      "Los IMC altos son característicos de la diabetes tipo 2, pero no excluyen una diabetes tipo 1",
      "La diabetes tipo 1 es exclusiva solo de niños y gente joven (nunca puede debutar en adultos)",
      "La inestabilidad y variabilidad glicémica es mucho mayor en la diabetes tipo 1 por ausencia de reserva de péptido C"
    ],
    "correcta": 3,
    "explicacion": "Es FALSO que la DM1 sea exclusiva de niños/jóvenes: aunque tiene su peak en la infancia y adolescencia, la DM1 autoinmune (incluida la forma LADA de progresión lenta) puede debutar a cualquier edad de la vida adulta."
  },
  {
    "id": "internado_21_su",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 21] Hombre de 54 años con DM2 diagnosticada hace 1 año en tratamiento con metformina, presenta glucosa 186 mg/dL y HbA1c 7,6%. Se le agrega un segundo fármaco antidiabético oral. Al control a las 4 semanas sus glicemias han mejorado, pero ha aumentado 4 kg de peso. Dentro de las opciones que producen aumento de peso marcado (junto a las glitazonas de acción más lenta y las sulfonilureas), ¿cuál explica este efecto adverso?",
    "opciones": [
      "Empagliflozina (inhibidor de SGLT2: baja de peso)",
      "Liraglutida (agonista de GLP-1: baja de peso)",
      "Rosiglitazona / Pioglitazona (tiazolidinedionas: inicio de acción tardío en semanas, retención hídrica y aumento de peso de 3-4 kg) o Gliburida (sulfonilurea: aumento de peso e hipoglicemias)",
      "Sitagliptina (inhibidor de DPP-4: neutro en el peso)"
    ],
    "correcta": 2,
    "explicacion": "Tanto las Tiazolidinedionas (rosiglitazona/pioglitazona, que se caracterizan específicamente por un inicio de acción tardío de 4-12 semanas al actuar sobre el receptor nuclear PPAR-gamma y causan retención hídrica/ganancia de tejido adiposo subcutáneo) como las Sulfonilureas (gliburida/glibenclamida) producen ganancia de peso, mientras que iSGLT2 y aGLP-1 bajan de peso e iDPP-4 son neutros."
  },
  {
    "id": "internado_30_insulina_su",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 30 / Examen 2022 - Preg 27] ¿Cuál de los siguientes grupos de hipoglicemiantes orales DEBE suspenderse al iniciar insulinoterapia (especialmente esquemas con bolos o basal-plus/basal-bolo) por el alto riesgo sinérgico de hipoglicemias graves?",
    "opciones": [
      "Inhibidores de DPP-4",
      "Inhibidores de SGLT2",
      "Análogos de GLP-1",
      "Sulfonilureas (ej. glibenclamida)",
      "Biguanidas (Metformina)"
    ],
    "correcta": 3,
    "explicacion": "Las Sulfonilureas (secretagogos de insulina independientes de glucosa como la glibenclamida) deben suspenderse al insulinizar al paciente debido a que multiplican el riesgo de hipoglicemia severa y ganancia de peso. La metformina, iSGLT2 y aGLP-1 se mantienen."
  },
  {
    "id": "internado_45_criterios_dm",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 45] Respecto a los criterios de laboratorio establecidos internacionalmente (ADA) para el diagnóstico de Diabetes Mellitus, podemos afirmar que:\nI. Los puntos de corte para DM incluyen glicemia de ayuno ≥ 126 mg/dL y glicemia 2 hrs post-carga ≥ 200 mg/dL (nota: HbA1c diagnóstica de DM es ≥ 6,5%, mientras que 5,7-6,4% es prediabetes).\nII. En pacientes asintomáticos se requieren 2 pruebas alteradas (o la misma prueba alterada repetida en 2 muestras distintas).\nIII. El diagnóstico siempre debe corroborarse obligatoriamente con una PTGO en todos los pacientes.\nIV. En el caso de glicemia al azar ≥ 200 mg/dL asociada a síntomas clásicos (poliuria, polidipsia, baja de peso), esta prueba es diagnóstica por sí sola sin requerir confirmación.",
    "opciones": [
      "I, II y III",
      "I, II y IV (o II y IV)",
      "Sólo III",
      "I, II, III y IV"
    ],
    "correcta": 1,
    "explicacion": "El enunciado III es falso (no siempre se requiere PTGO; de hecho, está contraindicada si ya tiene glicemias en rango diabético). Una glicemia al azar ≥ 200 mg/dL con síntomas clásicos (IV) confirma el diagnóstico en un solo paso, mientras que en asintomáticos se requiere confirmación con una segunda determinación (II)."
  },
  {
    "id": "pauta2025_37_rcv",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 37] Con respecto al Riesgo Cardiovascular (RCV) en pacientes con Diabetes Mellitus y basado en el conocimiento actual, podemos afirmar que:",
    "opciones": [
      "Todos los pacientes portadores de DM presentan exactamente el mismo RCV homogéneo",
      "El RCV en pacientes con DM se comporta de forma heterogénea (variando entre riesgo moderado, alto y muy alto según edad, duración de la DM, daño de órgano blanco y factores concomitantes)",
      "Las pacientes con antecedente aislado de Diabetes Gestacional tienen mayor RCV que un paciente con DM2 e IAM previo",
      "La diabetes disminuye el riesgo cardiovascular"
    ],
    "correcta": 1,
    "explicacion": "El riesgo cardiovascular en la diabetes es heterogéneo y se estratifica según la presencia de enfermedad cardiovascular aterosclerótica establecida, daño de órgano blanco (albuminuria, ERC, retinopatía), duración de la diabetes y otros factores de riesgo."
  },
  {
    "id": "pauta2025_38_rcv",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 38] En cuanto al Riesgo Cardiovascular (RCV), es cierto afirmar que:\nI. El tener un evento cardiovascular aterosclerótico mayor previo (IAM, ACV isquémico, EAP) determina por sí solo un RCV Muy Alto (prevención secundaria).\nII. La estimación del RCV tiene solo un fin estadístico y no influye en las metas de LDL ni en la elección de fármacos.\nIII. Los pacientes con DM2 compensados tienen el mismo RCV basal que una persona sin diabetes.",
    "opciones": [
      "Sólo I",
      "Sólo II",
      "I y III",
      "II y III"
    ],
    "correcta": 0,
    "explicacion": "Sólo I es correcta: cualquier evento cardiovascular aterosclerótico previo clasifica automáticamente al paciente en Riesgo Cardiovascular Muy Alto, definiendo metas estrictas de colesterol LDL (< 55 o < 70 mg/dL) y uso de iSGLT2/aGLP-1."
  },
  {
    "id": "pauta2025_39_ascvd",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 39] En cuanto a la herramienta ASCVD Risk Calculator (AHA/ACC), podemos afirmar que:",
    "opciones": [
      "Incluye variables detalladas como años exactos de evolución de la DM y albuminuria",
      "Es la herramienta de estimación de RCV a 10 años sugerida por la guía ADA para estratificar pacientes en prevención primaria",
      "Considera un comportamiento idéntico en todas las etnias sin distinción",
      "Fue diseñada exclusivamente en población chilena"
    ],
    "correcta": 1,
    "explicacion": "La calculadora ASCVD Risk Estimator Plus (de la ACC/AHA) es la herramienta recomendada por los Standards of Care de la ADA para calcular el riesgo de eventos cardiovasculares ateroscleróticos a 10 años en pacientes de 40-75 años sin enfermedad CV establecida."
  },
  {
    "id": "uv2021_p1_q62",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - P62] Son criterios diagnósticos de la diabetes (validados):",
    "opciones": [
      "Glicemia de ayuna > 100 mg/dl",
      "Hemoglobina glicosilada > 6,5%",
      "Test tolerancia glucosa oral, valor a las 2 horas > 140 mg/dl",
      "Glicemia al azar > 200 mg/dl + síntomas"
    ],
    "correcta": 3,
    "explicacion": "En Chile (Guía MINSAL DM2), los criterios diagnósticos validados son glicemia de ayuno ≥ 126 mg/dL (en 2 ocasiones), PTGO a las 2 h ≥ 200 mg/dL, o glicemia al azar ≥ 200 mg/dL + síntomas clásicos. La HbA1c ≥ 6,5% (criterio ADA) requiere estandarización NGSP/DCCT y tradicionalmente no se consideró validada de rutina en la red MINSAL (motivo de la aclaración \"(validados)\")."
  },
  {
    "id": "yuju22_008",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q9] Del control glicémico intrahospitalario, señale la alternativa correcta.",
    "opciones": [
      "Es de mucha utilidad el uso de hipoglicemiantes orales",
      "Para la mayoría de los pacientes médicos y quirúrgicos, de unidades críticas y de sala, se debe trazar como meta una glicemia capilar de 140 – 180 mg/dl",
      "Los corticoides no tienen un gran efecto sobre las glicemias vespertinas",
      "No es necesario medir la glicemia capilar antes de cada comida para titular esquema de insulina",
      "La insulina está contraindicada desde Enfermedad Renal Crónica etapa 3"
    ],
    "correcta": 1,
    "explicacion": "Según guías ADA, el objetivo glicémico estándar intrahospitalario para la mayoría de pacientes críticos y no críticos es 140–180 mg/dL, evitando hipoglicemia; el manejo de elección es con insulina y los corticoides elevan característicamente las glicemias postprandiales/vespertinas."
  },
  {
    "id": "preg2_q7_42",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P7] De los hipoglicemiantes orales, ¿cuál o cuáles disminuyen el riesgo cardiovascular de un paciente con diabetes mellitus tipo 2?",
    "opciones": [
      "Inhibidores de SGLT2",
      "Agonistas de GLP-1",
      "Metformina",
      "Sólo A y B",
      "Todas las anteriores"
    ],
    "correcta": 3,
    "explicacion": "Los iSGLT2 y agonistas del receptor GLP-1 han demostrado reducción significativa de eventos cardiovasculares mayores (MACE) en grandes ensayos clínicos cardiovasculares (CVOTs)."
  },
  {
    "id": "preg2_q74_43",
    "temaId": 15,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P74] Un paciente egresado por pancreatitis aguda desde el hospital puede quedar con insuficiencia pancreática endocrina catalogado como DM hasta en un:",
    "opciones": [
      "20%",
      "30%",
      "40%",
      "50%"
    ],
    "correcta": 2,
    "explicacion": "Hasta un 30–40% de los pacientes que sufren pancreatitis aguda desarrollan diabetes o prediabetes post-pancreatitis en el seguimiento."
  },
  {
    "id": "q25",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "Hombre de 48 años asintomático con IMC 31 kg/m² acude a control preventivo. Trae una glicemia en ayunas de 118 mg/dL, una prueba de tolerancia a la glucosa oral (PTGO 75 g) a las 2 horas de 168 mg/dL y una HbA1c de 6,1%. ¿Cuál es el diagnóstico?",
    "opciones": [
      "Prediabetes: presenta simultáneamente Glicemia de Ayuno Alterada (GAA: 100-125 mg/dL) e Intolerancia a la Glucosa (IGO: 140-199 mg/dL).",
      "Diabetes tipo LADA.",
      "Normoglicemia; no requiere cambios en el estilo de vida.",
      "Diabetes Mellitus tipo 2 confirmada por tener dos exámenes alterados."
    ],
    "correcta": 0,
    "explicacion": "Los criterios de Diabetes son: Glicemia ayuno ≥ 126 mg/dL, PTGO 2h ≥ 200 mg/dL, HbA1c ≥ 6,5% (requiriendo confirmación en asintomáticos) o glicemia al azar ≥ 200 mg/dL con síntomas clásicos. Valores de ayuno entre 100-125 mg/dL definen GAA, PTGO 2h entre 140-199 mg/dL definen IGO, y HbA1c 5,7-6,4% definen prediabetes."
  },
  {
    "id": "p2rev_dm_1",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase DM2 Riesgo CV] Según la Estrategia de Salud Cardiovascular Chilena (MINSAL) aplicada en Atención Primaria (APS), ¿cómo se clasifica el riesgo cardiovascular de un paciente al momento de diagnosticarse Diabetes Mellitus tipo 2?",
    "opciones": [
      "Se le aplica la tabla de Framingham chilena y si da < 5% queda en Bajo Riesgo.",
      "La presencia de Diabetes Mellitus constituye por sí sola un criterio automático e independiente de ALTO RIESGO Cardiovascular en APS (sin aplicar tablas de puntaje de Framingham), definiendo metas estrictas de PA y colesterol LDL (< 70 mg/dL).",
      "Riesgo moderado sin necesidad de estatinas.",
      "Solo tiene riesgo si fuma."
    ],
    "correcta": 1,
    "explicacion": "En el Programa de Salud Cardiovascular del MINSAL en Chile, los 5 criterios clínicos que clasifican automáticamente al paciente en ALTO RIESGO CV (sin usar tablas) son: 1) ECV aterosclerótica previa, 2) Diabetes Mellitus, 3) ERC etapa ≥ 3b o RAC ≥ 30 mg/g, 4) HTA refractaria, y 5) Dislipidemia severa con LDL ≥ 190 mg/dL."
  },
  {
    "id": "p2rev_dm_2",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Complicaciones Crónicas DM] Respecto al momento de inicio del tamizaje (screening) de Retinopatía Diabética mediante fondo de ojo en DM tipo 1 versus DM tipo 2, la norma establece:",
    "opciones": [
      "En ambas se espera 10 años desde el diagnóstico.",
      "En la DM tipo 2 se debe realizar al momento del diagnóstico (porque suele llevar años de hiperglicemia asintomática previa), mientras que en la DM tipo 1 se inicia a los 5 años desde el diagnóstico.",
      "En la DM tipo 1 al diagnóstico y en la DM tipo 2 a los 5 años.",
      "Solo se solicita si el paciente pierde la visión."
    ],
    "correcta": 1,
    "explicacion": "Regla clásica de tamizaje microvascular: En DM2 el fondo de ojo y el RAC urinario se solicitan AL MOMENTO DEL DIAGNÓSTICO; en cambio, en DM1 (donde el inicio de la hiperglicemia es conocido y abrupto) se inician a los 5 años del diagnóstico."
  },
  {
    "id": "p2rev_dm_3",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Complicaciones Crónicas DM] En un paciente con Diabetes Mellitus tipo 2 que desarrolla proteinuria en rango nefrótico o deterioro rápido de la función renal, ¿qué hallazgo clínico obliga a dudar de una Nefropatía Diabética clásica y plantear biopsia renal por sospecha de glomerulopatía no diabética?",
    "opciones": [
      "Tener HbA1c de 9,5%.",
      "La ausencia de Retinopatía Diabética en el fondo de ojo (especialmente en DM1 o DM2 de corta duración < 5 años), o la presencia de sedimento urinario nefrítico activo (hematuria dismórfica/cilindros hemáticos) o caída abrupta del VFG.",
      "Tener hipertensión arterial concomitante.",
      "Tener más de 15 años de evolución de la diabetes."
    ],
    "correcta": 1,
    "explicacion": "La nefropatía diabética evoluciona paralelamente a la microangiopatía retinal. La aparición de síndrome nefrótico sin retinopatía diabética, con menos de 5 años de enfermedad, con hematuria glomerular dismórfica o deterioro agudo inexplicado del VFG son banderas rojas que indican biopsia renal para descartar otra glomerulopatía primaria o secundaria."
  },
  {
    "id": "p2rev_dm_4",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Complicaciones Crónicas DM] Un paciente de 78 años con DM2 de larga data, múltiples comorbilidades, antecedentes de hipoglicemias severas y Enfermedad Renal Crónica etapa 4 (VFG 22 mL/min/1,73 m²). ¿Cuál es su meta individualizada de HbA1c y qué fármaco oral está formalmente contraindicado con esa VFG?",
    "opciones": [
      "Meta HbA1c < 6,0% y usar glibenclamida.",
      "Meta flexibilizada de HbA1c < 8,0% (evitando hipoglicemias); la Metformina está contraindicada con VFG < 30 mL/min/1,73 m² por riesgo de acidosis láctica.",
      "Meta HbA1c < 6,5% y mantener metformina 2.550 mg/día.",
      "Suspender la insulina que está contraindicada en ERC."
    ],
    "correcta": 1,
    "explicacion": "En adultos mayores frágiles, con ERC avanzada (etapas 4-5) o alto riesgo de hipoglicemia, la meta de HbA1c se flexibiliza a < 8,0%. La Metformina debe reducirse a un máximo de 1.000 mg/día si la VFG está entre 30 y 45 mL/min, y está absolutamente CONTRAINDICADA si la VFG es < 30 mL/min."
  },
  {
    "id": "p2rev_dm_5",
    "temaId": 15,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Complicaciones Crónicas DM] ¿Cuál es la complicación microvascular crónica más frecuente de la Diabetes Mellitus y cuál es la herramienta clínica estándar en APS para evaluar la pérdida de sensibilidad protectora en los pies?",
    "opciones": [
      "Retinopatía proliferativa; tonometría ocular.",
      "Neuropatía Diabética (polineuropatía distal simétrica); evaluada en APS con el Monofilamento de Semmes-Weinstein de 10 gramos (y diapasón de 128 Hz).",
      "Amiloidosis renal; biopsia.",
      "Gastroparesia; endoscopía."
    ],
    "correcta": 1,
    "explicacion": "La Neuropatía Diabética (polineuropatía sensitivo-motora distal simétrica en 'calcetín') es la complicación crónica más prevalente de la DM, y su pesquisa anual con el Monofilamento de 10 g es fundamental para prevenir la ulceración del pie diabético."
  },
  {
    "id": "q28",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "Adulto mayor de 78 años con DM2 es traído por sopor profundo y deshidratación severa tras cuadro infeccioso urinario. Laboratorio: Glicemia 820 mg/dL, Na+ medido 146 mEq/L, pH 7,34, HCO3 21 mEq/L, cetonemia 0,4 mmol/L y osmolaridad plasmática efectiva calculada de 338 mOsm/kg. ¿Cuál es el diagnóstico y pilar principal del tratamiento?",
    "opciones": [
      "Acidosis láctica tipo B por metformina aislada.",
      "Cetoacidosis euglicémica asociada a inhibidores SGLT2.",
      "Síndrome Hiperglicémico Hiperosmolar (SHH); el pilar primordial es la reposición agresiva pero controlada de volumen (déficit estimado de 8-10 litros) junto a insulina EV en dosis bajas.",
      "Cetoacidosis diabética severa; requiere bicarbonato endovenoso."
    ],
    "correcta": 2,
    "explicacion": "El SHH se caracteriza por glicemia > 600 mg/dL, osmolaridad efectiva > 320 mOsm/kg, compromiso de conciencia frecuente y ausencia de acidosis/cetosis significativa (pH > 7,30 y HCO3 > 18 mEq/L) gracias a una reserva residual de insulina que frena la lipólisis pero no la hiperglicemia."
  },
  {
    "id": "moodle_cad_19",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "19. Caso clínico: Mujer de 45 años, de unos 60 kg. Paciente DM tipo 1 desde hace 15 años. Es traída por su marido, comprometida de conciencia, luego de haber suspendido su tratamiento hace 3 días. Exámenes: Na 110, K 5,4, Cl 74, HCO3 5, pH 7,01, PO2 115, PCO2 22, glicemia 555, Scr 1,5, BUN 45. ¿Cuál es su déficit de Na (considere llegar a 116 el primer día)?",
    "opciones": [
      "200 mEq",
      "180 mEq",
      "205 mEq",
      "160 mEq"
    ],
    "correcta": 1,
    "explicacion": "Fórmula de déficit de Sodio = Agua Corporal Total (0,5 × 60 kg en mujer = 30 L) × (Na deseado 116 - Na actual 110 = 6 mEq/L) = 30 × 6 = 180 mEq."
  },
  {
    "id": "moodle_cad_50",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "50. Caso clínico: Mujer de 45 años, de 60 kg, DM tipo 1. Exámenes: Na 105, K 5,4, Cl 74, HCO3 5, pH 7,01, glicemia 555, Scr 1,5, BUN 45. ¿Cuántos gramos de NaCl en total debo pasar en 1 día para poder reponer un déficit de Na de 200 mEq?",
    "opciones": [
      "8 g",
      "14 g",
      "10 g",
      "12 g"
    ],
    "correcta": 3,
    "explicacion": "1 gramo de NaCl aporta aproximadamente 17 mEq de Na+. Por lo tanto, para reponer 200 mEq de Na+: 200 / 17 = 11,76 gramos ≈ 12 gramos de NaCl."
  },
  {
    "id": "moodle_cad_37",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "37. Caso clínico: Mujer de 45 años, 60 kg, DM tipo 1 hace 15 años, comprometida de conciencia tras suspender insulina hace 3 días. Exámenes: Na 110, K 5,4, Cl 74, HCO3 5, pH 7,01, PO2 115, PCO2 22, glicemia 555, Scr 1,5, BUN 45. ¿Cuál es la osmolaridad efectiva del paciente (considerando el cálculo docente con Na corregido por hiperglicemia)?",
    "opciones": [
      "295 mOsm/L",
      "277 mOsm/L",
      "305 mOsm/L",
      "289 mOsm/L"
    ],
    "correcta": 1,
    "explicacion": "Na corregido = 110 + 1,6 × ((555 - 100)/100) = 110 + 7,28 = 117,3 mEq/L. Osmolaridad efectiva = 2 × (117,3 + 5,4) + (555/18) = 245,4 + 30,8 = 276,2 ≈ 277 mOsm/L (marcada como correcta 1,00/1,00 en Moodle)."
  },
  {
    "id": "moodle_hipoglicemia_42",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "42. Paciente de 80 años, sexo femenino con antecedentes de HTA, ACxFA en TACO y DM2 no IR. Es llevada por su hijo al S.U. por compromiso de conciencia cualitativo iniciado hace 30 minutos. En domicilio le realizan glicemia capilar que arroja 45 mg/dL, por lo cual el hijo administra 200 cc de bebida azucarada con recuperación de conciencia al llegar al S.U. La paciente es usuaria de metformina/glibenclamida 500/5 mg cada 12 hrs. Su conducta es:",
    "opciones": [
      "Normalizar glicemia y control ambulatorio.",
      "Hospitalizar y plantear cambio de esquema de tratamiento.",
      "Infusión de SG 30% (500 cc), indicar consumo de azúcar por 3 días y alta.",
      "Observar en S.U. durante 6 hrs y control ambulatorio para cambio de esquema."
    ],
    "correcta": 1,
    "explicacion": "Toda hipoglicemia sintomática secundaria a sulfonilureas de vida media larga (glibenclamida), especialmente en adultos mayores (80 años), tiene alto riesgo de recurrencia prolongada (hasta 24-48 h), por lo que es indicación absoluta de hospitalización con infusión de solución glucosada y suspensión definitiva de la glibenclamida."
  },
  {
    "id": "internado_2_cad",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 2] Un adecuado tratamiento de la Cetoacidosis Diabética (CAD) debe incluir como pilares:",
    "opciones": [
      "Corrección de la volemia con cristaloides",
      "Evaluación y reposición oportuna de potasio",
      "Administración de insulina cristalina EV",
      "Control seriado de glicemia capilar (HGT), electrolitos y gases venosos",
      "Todas las anteriores"
    ],
    "correcta": 4,
    "explicacion": "El manejo protocolizado de la CAD se basa en: 1) Volemización con SF 0,9%, 2) Corrección de K+ (asegurando K ≥ 3,3 mEq/L antes de insulina), 3) Insulina regular EV en infusión continua, 4) Monitoreo horario de HGT y cada 2-4 h de ELP/GSV, y 5) Búsqueda y tratamiento del factor precipitante."
  },
  {
    "id": "internado_4_cad",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 4] La fisiopatología de la Cetoacidosis Diabética se caracteriza por todo lo siguiente, EXCEPTO:",
    "opciones": [
      "Producción hepática acelerada de cuerpos cetónicos (acetoacetato y beta-hidroxibutirato)",
      "Acidosis metabólica con Anion Gap aumentado",
      "Déficit absoluto (o severo) de insulina",
      "Disminución de las hormonas de contrarregulación",
      "Disminución de la cantidad total corporal de Potasio (déficit corporal total de 3-5 mEq/kg pese a kalemia inicial normal o alta)"
    ],
    "correcta": 3,
    "explicacion": "Es FALSO que disminuyan las hormonas contrarreguladoras: en la CAD existe un déficit de insulina sumado a un AUMENTO marcado de las hormonas de contrarregulación (glucagón, catecolaminas, cortisol y hormona del crecimiento), lo que activa la lipasa sensible a hormonas, lipólisis y cetogénesis."
  },
  {
    "id": "internado_17_shh",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 yuju - Preg 17] Mujer de 77 años es llevada a urgencias por confusión progresiva desde hace 7 días, náuseas y fatiga. Tiene Alzheimer y DM2 en tratamiento con metformina y sitagliptina, pero olvida tomar sus medicamentos. Está letárgica y con mucosas muy secas. Orina: glucosuria (++), cetonuria negativa y beta-hidroxibutirato sérico negativo. ¿Cuál de los siguientes perfiles de laboratorio es más probable encontrar?",
    "opciones": [
      "Glucosa 400 mg/dL; Osmolalidad 305 mOsm/kg; Sodio 132 mEq/L; Bicarbonato 10 mEq/L",
      "Glucosa 650 mg/dL; Osmolalidad 330 mOsm/kg; Sodio 148 mEq/L; Bicarbonato 25 mEq/L",
      "Glucosa 400 mg/dL; Osmolalidad 272 mOsm/kg; Sodio 132 mEq/L; Bicarbonato 28 mEq/L",
      "Glucosa 150 mg/dL; Osmolalidad 285 mOsm/kg; Sodio 150 mEq/L; Bicarbonato 22 mEq/L"
    ],
    "correcta": 1,
    "explicacion": "Cuadro clásico de Síndrome Hiperglicémico Hiperosmolar (SHH) en adulto mayor con DM2: Glicemia > 600 mg/dL (650 mg/dL), hiperosmolaridad efectiva > 320 mOsm/kg (330 mOsm/kg), hipernatremia por diuresis osmótica y pérdida de agua libre, y ausencia de cetoacidosis (HCO3 normal > 18 mEq/L: 25 mEq/L)."
  },
  {
    "id": "pauta2025_35_cad",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 35] En relación con la Cetoacidosis Diabética (CAD), es cierto que:\nI. Es una complicación exclusiva de la DM2 y nunca ocurre en DM1.\nII. Se caracteriza por la presencia de hiperglicemia (o euglicemia en usuarios de iSGLT2), cetonemia y distintos grados de acidosis metabólica con Anion Gap elevado.\nIII. Su etiopatogenia está explicada por un déficit absoluto (o severo) de insulina junto a exceso de hormonas contrarreguladoras.\nIV. En cuanto a su manejo, el primer paso antes de reponer volumen o medir el potasio sérico es administrar un bolo de insulina EV.",
    "opciones": [
      "II y III",
      "II, III y IV",
      "III y IV",
      "I, II y III"
    ],
    "correcta": 0,
    "explicacion": "Son correctas II y III. El enunciado IV es falso y peligroso: el primer paso terapéutico en CAD es siempre la reanimación con volumen (SF 0,9%) y NUNCA se debe administrar insulina antes de conocer el potasio sérico (si K+ < 3,3 mEq/L se difiere la insulina hasta reponer K+)."
  },
  {
    "id": "pauta2025_36_shh",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 36] En cuanto al Síndrome Hiperglicémico Hiperosmolar (SHH), es FALSO que:",
    "opciones": [
      "Se presenta habitualmente con valores de glicemia y osmolaridad plasmática mayores que en la CAD",
      "Es una forma de debut habitual en niños y adolescentes previamente sanos con DM1",
      "Requiere un estricto manejo de reposición de volumen dado un severo déficit de agua corporal asociado (~9 litros)",
      "Puede existir superposición clínica/bioquímica con una CAD (estado mixto)"
    ],
    "correcta": 1,
    "explicacion": "Es FALSO que sea el debut habitual en jóvenes sanos: el SHH ocurre característicamente en adultos mayores con DM2 (conocida o no diagnosticada) y menor acceso al agua, desencadenado por infecciones (neumonía, ITU), eventos cardiovasculares o fármacos."
  },
  {
    "id": "prueba2_2021_61",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 61] Son síntomas clínicos de hipoglicemia:",
    "opciones": [
      "Palpitaciones, temblor, sudoración (síntomas autonómicos adrenérgicos/colinérgicos)",
      "Cefalea, confusión, compromiso de conciencia, convulsiones (síntomas neuroglucopénicos)",
      "Parestesias, ansiedad, hambre",
      "Todas las anteriores"
    ],
    "correcta": 3,
    "explicacion": "La hipoglicemia produce síntomas neurogénicos/autonómicos (con umbral ~55-60 mg/dL: temblor, palpitaciones, ansiedad, diaforesis, parestesias, hambre) y síntomas neuroglucopénicos (< 50 mg/dL: cefalea, alteración conductual, sopor, convulsiones, coma)."
  },
  {
    "id": "pauta2025_34_hipo",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 34] Con respecto a la hipoglicemia en pacientes con Diabetes Mellitus, podemos afirmar que:",
    "opciones": [
      "Corresponde a una complicación aguda frecuente y limitante en el manejo farmacológico de la DM (especialmente con insulina y sulfonilureas)",
      "Debe realizarse una pesquisa activa de esta complicación en cada control durante el seguimiento del paciente",
      "Estrategias de prevención adecuadas incluyen educación, modificaciones del esquema farmacológico e individualizar la meta de HbA1c según el riesgo y fragilidad del paciente",
      "Todas las anteriores son correctas"
    ],
    "correcta": 3,
    "explicacion": "Todas las afirmaciones son correctas y constituyen pilares del manejo seguro de la diabetes."
  },
  {
    "id": "cuestionario_34_hipofosfatemia",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Cuestionario MI - Preg 34] Un paciente con Cetoacidosis Diabética severa está siendo tratado con infusión de insulina e hidratación. Durante la terapia desarrolla debilidad muscular progresiva y parálisis respiratoria diafragmática que requiere intubación y ventilación mecánica. ¿Cuál es la alteración electrolítica intracelular/plasmática inducida por la insulina que explica esta complicación?",
    "opciones": [
      "Una reacción anafiláctica contra la insulina",
      "Alcalosis metabólica",
      "Hipofosfatemia severa (< 1,0 mg/dL)",
      "Toxicidad directa por glucosa",
      "Hipercalcemia"
    ],
    "correcta": 2,
    "explicacion": "Al igual que con el potasio, en la CAD existe depleción corporal total de fosfato por diuresis osmótica. Al administrar insulina, el fosfato ingresa rápidamente a las células para la fosforilación de glucosa, pudiendo desencadenar Hipofosfatemia severa (< 1,0 mg/dL), la cual agota el ATP y el 2,3-DPG produciendo insuficiencia respiratoria por debilidad diafragmática, rabdomiólisis, hemólisis y disfunción miocárdica."
  },
  {
    "id": "onedrive_ex_p23",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 23] Dentro de las causas extraperitoneales de abdomen agudo se encuentran patologías de origen endocrino, como por ejemplo:",
    "opciones": [
      "Insuficiencia renal",
      "Hemocromatosis",
      "Cetoacidosis diabética",
      "Hipotiroidismo",
      "Crisis de porfiria"
    ],
    "correcta": 2,
    "explicacion": "La cetoacidosis diabética (CAD) es una causa endocrina clásica de pseudoabdomen agudo (dolor abdominal intenso, náuseas y vómitos que resuelven al corregir la cetoacidosis)."
  },
  {
    "id": "moodle422_q24_hipoglic_cirr",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P24] Un hombre de 57 años de edad con historia de alcoholismo de larga duración recibe tratamiento con dosis fijas de insulina para su diabetes. En las últimas semanas desarrolla repentinamente episodios repetidos de hipoglucemia. ¿Cuál es la explicación más probable de las hipoglucemias frecuentes de este paciente?",
    "opciones": [
      "Pancreatitis",
      "Dejar de tomar",
      "Psicosis de Wernicke-Korsakoff",
      "Cirrosis",
      "Gastroparesia"
    ],
    "correcta": 3,
    "explicacion": "La progresión a cirrosis hepática reduce drásticamente las reservas de glucógeno, la gluconeogénesis y la depuración hepática de insulina, precipitando hipoglicemias frecuentes con dosis fijas de insulina. (Clave corregida clínicamente)."
  },
  {
    "id": "moodle422_q33_hipoglic_su",
    "temaId": 16,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P33] ¿Cuál de las siguientes es causa de hipoglicemia hiperinsulinémica?",
    "opciones": [
      "Síndrome de Addison",
      "Alcoholismo crónico",
      "Deficiencia de L-carnitina",
      "Carcinoma de células claras de riñón",
      "Sobredosis de clorpropamida"
    ],
    "correcta": 4,
    "explicacion": "La clorpropamida es una sulfonilúrea de vida media muy prolongada que estimula secreción endógena de insulina (hipoglicemia hiperinsulinémica con péptido C elevado)."
  },
  {
    "id": "q27",
    "temaId": 16,
    "origen": "Generada de Clase",
    "pregunta": "Paciente ingresa por Cetoacidosis Diabética (CAD) con glicemia 480 mg/dL, pH venoso 7,15, HCO3 10 mEq/L, cetonemia 4,8 mmol/L, Na+ 132 mEq/L y K+ plasmático de 2,9 mEq/L. ¿Cuál es la secuencia terapéutica correcta en la primera hora?",
    "opciones": [
      "Administrar solución glucosada al 5% desde el ingreso como único fluido.",
      "Iniciar reanimación con cristaloides EV y reposición de potasio (KCl), DIFIRIENDO el inicio de la bomba de insulina hasta que el K+ sérico sea ≥ 3,3 mEq/L.",
      "Administrar insulina cristalina EV y restringir el aporte de potasio hasta que la glicemia baje de 200 mg/dL.",
      "Iniciar bolo e infusión continua de insulina cristalina de inmediato junto con bicarbonato de sodio EV."
    ],
    "correcta": 1,
    "explicacion": "En CAD/SHH, si el potasio inicial es < 3,3 mEq/L, está estrictamente contraindicado iniciar insulina antes de reponer potasio, ya que la insulina introduce K+ a la célula pudiendo desencadenar arritmias ventriculares letales o paro cardíaco. El bicarbonato solo se plantea con pH < 6,9."
  },
  {
    "id": "q30",
    "temaId": 17,
    "origen": "Oficial / Pauta",
    "pregunta": "Antes de catalogar una trombocitopenia aislada como Trombocitopenia Inmune (PTI), ¿qué artefacto de laboratorio debe descartarse SIEMPRE mediante la revisión del frotis de sangre periférica o toma de muestra en tubo con citrato?",
    "opciones": [
      "Pseudotrombocitopenia inducida por acúmulos plaquetarios dependientes de anticuerpos en presencia de EDTA.",
      "Hiperkalemia pseudotrombocitopénica por leucocitosis extrema.",
      "Hemólisis in vitro de la muestra.",
      "Crioaglutininas eritrocitarias."
    ],
    "correcta": 0,
    "explicacion": "La pseudotrombocitopenia por EDTA ocurre en ~0,1% de la población por autoanticuerpos que aglutinan las plaquetas in vitro al quelarse el calcio con EDTA; el contador automatizado no las reconoce como plaquetas individuales. El frotis muestra grandes acúmulos plaquetarios y se corrige tomando hemograma en tubo con citrato."
  },
  {
    "id": "internado_54_pti",
    "temaId": 17,
    "origen": "Oficial / Pauta",
    "pregunta": "[Cuestionario MI - Preg 54] Un joven de 18 años se presenta con lesiones petequiales en la mucosa oral y extremidades por primera vez. No tiene síntomas sistémicos previos, examen físico sin visceromegalias y no toma medicamentos. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Granulomatosis con poliangeítis",
      "Alergia alimentaria",
      "Alcoholismo",
      "Púrpura trombocitopénica trombótica",
      "Trombocitopenia inmune primaria (Púrpura trombocitopénica idiopática - PTI)"
    ],
    "correcta": 4,
    "explicacion": "La aparición aguda de síndrome purpúrico mucocutáneo (petequias, púrpura húmedo en mucosa oral) en un paciente joven sano sin fiebre, sin compromiso neurológico/renal ni esplenomegalia orienta a Trombocitopenia Inmune (PTI)."
  },
  {
    "id": "q29",
    "temaId": 17,
    "origen": "Generada de Clase",
    "pregunta": "Mujer de 32 años consulta por aparición de petequias en extremidades inferiores y gingivorragia leve. Hemograma: Hb 13,1 g/dL, leucocitos 6.800/mm³ con fórmula normal, plaquetas 14.000/mm³. Frotis sanguíneo muestra escasas plaquetas de tamaño aumentado (megaplaquetas), sin esquistocitos ni blastos, y descarta pseudotrombocitopenia por EDTA. ¿Cuál es el manejo de primera línea?",
    "opciones": [
      "Realizar biopsia de médula ósea obligatoria antes de iniciar cualquier tratamiento.",
      "Iniciar corticoides sistémicos (ej. pulsos de dexametasona 40 mg/día por 4 días o prednisona 1 mg/kg/día) y solicitar serologías para VIH, VHC y VHB.",
      "Transfundir 2 pools de plaquetas de forma profiláctica aunque no tenga sangrado grave.",
      "Esplenectomía laparoscópica de urgencia como primera línea."
    ],
    "correcta": 1,
    "explicacion": "En PTI primaria recién diagnosticada con plaquetas < 20.000-30.000/mm³ o sangrado mucocutáneo, el tratamiento de primera línea son los corticoides (dexametasona en pulsos o prednisona). La transfusión de plaquetas e IVIG se reservan para hemorragias graves/amenazantes para la vida."
  },
  {
    "id": "pauta_11",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "11) Paciente de 23 años, masculino sin mórbidos, que presenta cuadro de hematemesis, melena, petequias y cefalea intensa. Exámenes de laboratorio destaca Hb 5.4, Plaquetas 45.000, leucos 3200, Blastos 40%, promielocitos 30%, TP 23, TTPA 45, fibrinógeno de 78. ¿Cuál sería la conducta más adecuada?",
    "opciones": [
      "Realizar estudio de médula ósea e iniciar quimioterapia posterior al resultado",
      "Iniciar tratamiento con bolos de metilprednisolona y plasmaféresis",
      "Iniciar ácido transretinoico (ATRA) por la sospecha diagnóstica",
      "Iniciar quimioterapia por sospecha de leucemia linfoide aguda"
    ],
    "correcta": 2,
    "explicacion": "Cuadro clásico de Leucemia Promielocítica Aguda (LPA / M3) complicada con Coagulación Intravascular Diseminada (CID: hipofibrinogenemia, TP y TTPA prolongados, sangrado grave). Ante la sola sospecha morfológica se debe iniciar ATRA (ácido todo-transretinoico) de emergencia antes de esperar confirmación genética t(15;17)."
  },
  {
    "id": "pauta_12",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "12) Sobre la leucemia linfática aguda (LLA), es correcto decir que:",
    "opciones": [
      "Siempre se asocia a leucocitosis.",
      "Es más frecuente que la leucemia mieloide aguda en adultos.",
      "El diagnóstico requiere estudio de médula ósea.",
      "Siempre se debe estudiar la presencia de virus Epstein-Barr."
    ],
    "correcta": 2,
    "explicacion": "El diagnóstico definitivo de LLA requiere aspirado/biopsia de médula ósea (mielograma, citometría de flujo y citogenética) demostrando ≥ 20% de linfoblastos. En adultos la LMA es más frecuente que la LLA, y puede presentarse con leucocitos normales o leucopenia."
  },
  {
    "id": "pauta_13",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "13) Paciente de 75 años, sexo femenino, derivada desde atención primaria por hallazgo en exámenes de laboratorio en control adulto mayor. La paciente refiere estar asintomática. Al examen físico destaca esplenomegalia palpable indolora. Laboratorio destaca linfocitosis de 10.000, sin anemia ni trombopenia. Frotis solo destaca presencia de múltiples linfocitos de aspecto maduro. Al respecto, ¿cuál aseveración es FALSA?",
    "opciones": [
      "El diagnóstico más probable es una leucemia linfática aguda.",
      "Si no tiene complicaciones, se puede observar.",
      "Se debe realizar estudio de citometría de sangre periférica.",
      "Se debe derivar al especialista para su evaluación sin urgencia médica."
    ],
    "correcta": 0,
    "explicacion": "Es FALSO que sea una LLA: una adulta mayor asintomática con linfocitosis absoluta persistente de aspecto maduro y esplenomegalia indolora corresponde a una Leucemia Linfocítica Crónica (LLC). Se confirma con citometría de flujo en sangre periférica y en etapas iniciales asintomáticas el manejo es observación (watch and wait)."
  },
  {
    "id": "pauta_16",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "16) Paciente femenino de 65 años con antecedente de HTA y DM controladas, consulta por cuadro de 3 meses de evolución de fatiga y compromiso del estado general. Laboratorio destaca: hemoglobina 8 g/dL, Leucocitos 3200, plaquetas 8500, en el frotis blastos 5%. ¿Cuál sería el estudio más adecuado en este caso?",
    "opciones": [
      "Niveles de vitamina B12",
      "Perfil de hierro",
      "Biopsia de médula ósea",
      "Test de Coombs"
    ],
    "correcta": 2,
    "explicacion": "La presencia de pancitopenia asociada a blastos circulantes en sangre periférica (5%) en un adulto mayor obliga a realizar estudio de médula ósea (mielograma y biopsia de médula ósea) para diagnosticar síndrome mielodisplásico de alto riesgo o leucemia aguda."
  },
  {
    "id": "moodle_hem_43",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "43. Paciente de 67 años DM2 e HTA con controles irregulares y sin tratamiento médico, consulta por cuadro de 3 semanas de baja de peso, fiebre y equimosis generalizadas. Al examen físico destaca palidez generalizada y bazo palpable. En CESFAM, ¿cuál sería la conducta más adecuada?",
    "opciones": [
      "Iniciar tratamiento con insulina e hidratación por sospecha de cetoacidosis",
      "Iniciar tratamiento con amoxicilina por sospecha de neumonía y controlar en 3 días",
      "Derivar a Urgencia de hospital más cercano",
      "Solicitar hemograma ambulatorio por sospecha de leucemia"
    ],
    "correcta": 2,
    "explicacion": "La tríada clínica de insuficiencia medular aguda (anemia/palidez, trombocitopenia/equimosis generalizadas, fiebre/neutropenia) asociada a esplenomegalia y síntomas B configura sospecha de Leucemia Aguda con riesgo vital hemorrágico/infeccioso, requiriendo derivación inmediata a Servicio de Urgencia hospitalario."
  },
  {
    "id": "moodle_hem_44",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "44. El mismo paciente anterior (67 años con baja de peso, fiebre, equimosis y esplenomegalia), en exámenes de laboratorio se informa: Hto 18%, Hb 6 g/dL, leucocitos 11.000, Frotis con blastos 22%, plaquetas 5.000, VHS 90, PCR 234, LDH 2500, Creatinina 1,8. ¿Cuál sería el diagnóstico más probable?",
    "opciones": [
      "Reacción leucemoide",
      "Leucemia Mieloide Aguda",
      "Mielodisplasia",
      "Mieloma múltiple"
    ],
    "correcta": 1,
    "explicacion": "La presencia de ≥ 20% de blastos en sangre periférica o médula ósea establece el diagnóstico de Leucemia Aguda (siendo la Leucemia Mieloide Aguda la más frecuente a los 67 años)."
  },
  {
    "id": "moodle_hem_45",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "45. Paciente de 78 años femenino con antecedente de HTA en tratamiento con 100 mg losartán al día, es derivada a consulta de medicina interna desde CESFAM por exámenes alterados: Hto 38%, Hb 13,4, Plaquetas 186.000, Leucocitos 56.000 (5% de neutrófilos, 90% linfocitos), VHS 10, creatinina 0,9. ¿Cuál es el diagnóstico más probable y la conducta adecuada?",
    "opciones": [
      "Reacción leucemoide; derivar a urgencia",
      "Leucemia linfoide crónica; derivar a Hematología",
      "Leucemia linfoide aguda; derivar a urgencia",
      "Linfoma No Hodgkin; solicitar biopsia ganglionar urgente"
    ],
    "correcta": 1,
    "explicacion": "Leucocitosis marcada a expensas de linfocitosis absoluta (> 5.000/mm³) sin anemia ni trombocitopenia en un adulto mayor asintomático es característica de Leucemia Linfocítica Crónica (LLC); se deriva a policlínico de Hematología para citometría de flujo."
  },
  {
    "id": "moodle_hem_46",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "46. Paciente de 18 años sexo masculino sin mórbidos, derivado por cuadro de gingivorragia severa asociado a baja de peso de 3 semanas, decaimiento, fatigabilidad y malestar general. Biopsia de médula ósea resulta compatible con leucemia promielocítica. ¿Cuál sería la complicación más temida en este caso?",
    "opciones": [
      "Hemorragia (por CID e hiperfibrinólisis)",
      "Infección por Gram positivos",
      "Infección por Gram negativos",
      "Síndrome de hiperviscosidad"
    ],
    "correcta": 0,
    "explicacion": "La Leucemia Promielocítica Aguda (M3) libera anexina II y factor tisular desde los gránulos de los promielocitos, desencadenando CID e hiperfibrinólisis primaria con hemorragia grave (especialmente intracraneal y pulmonar), que es la principal causa de muerte precoz."
  },
  {
    "id": "examen2022_7_leucemoide",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 7] Paciente de 85 años, masculino, tabaquismo, que trabajaba en el campo previamente. Inicia con dolor óseo principalmente en muslo derecho, asociado a compromiso del estado general y fiebre hasta 39° desde hace 2 semanas. Exámenes: se observa Hb 10,1 g/dL, plaquetas 134.000, glóbulos blancos 46.000, neutrófilos 40.000 con desviación a la izquierda y granulaciones tóxicas. ¿Cuál sería la conducta más apropiada?",
    "opciones": [
      "Realizar biopsia de médula por probable mielodisplasia",
      "Estudiar probable foco infeccioso óseo e iniciar antibióticos",
      "Solicitar citometría de sangre periférica por probable leucemia crónica dado el aumento de neutrófilos",
      "Iniciar tratamiento corticoidal como preinducción y una vez catalogada la leucemia, quimioterapia"
    ],
    "correcta": 1,
    "explicacion": "La leucocitosis marcada (< 50.000) a expensas de neutrófilos con desviación izquierda y granulaciones tóxicas en un paciente con fiebre alta y dolor óseo localizado orienta a una reacción leucemoide secundaria a infección grave (ej. osteomielitis), y no a una leucemia mieloide crónica (donde hay basofilia/eosinofilia y ausencia de granulaciones tóxicas)."
  },
  {
    "id": "examen2022_8_leucemia_aguda",
    "temaId": 18,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 8] Paciente masculino de 35 años, sin mórbidos, que presenta cuadro de epistaxis masiva asociado a compromiso hemodinámico, por lo que se hospitaliza el sábado a las 4 am. Exámenes destacan Hb 8,9 g/dL, Hto 28%, plaquetas 23.000, glóbulos blancos 1.000, blastos 10% en sangre periférica, INR 2,1, TTPK 40 s. ¿Cuál sería la conducta más adecuada?",
    "opciones": [
      "Dada la sospecha, se debe iniciar tratamiento de soporte (hemoderivados/estabilización) y esperar evaluación urgente por especialista hematólogo",
      "No se trataría de una leucemia por tener < 20% blastos en sangre periférica, por lo que requiere estudio de médula ósea diferido",
      "Iniciar tratamiento únicamente con ácido tranexámico una vez estabilizado el paciente",
      "El paciente probablemente se estabilizará de forma definitiva una vez transfundido de plaquetas"
    ],
    "correcta": 0,
    "explicacion": "Presenta pancitopenia severa, blastos en sangre periférica y coagulopatía grave (INR 2,1, TTPK 40 s), altamente sospechoso de Leucemia Aguda (en particular Leucemia Promielocítica Aguda con CID). En urgencia nocturna se debe hospitalizar, dar soporte hemodinámico/transfusional intensivo (plaquetas, crioprecipitado/PFC, GR) y activar evaluación inmediata por hematología (sin usar ácido tranexámico en CID activa por riesgo trombótico)."
  },
  {
    "id": "p2rev_hem_1",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Un paciente de 55 años es diagnosticado con Leucemia Mieloide Aguda (LMA). Desde el punto de vista molecular y fisiopatológico, la característica crucial que confiere 'inmortalidad' a la célula leucémica permitiendo su acumulación clonal es:",
    "opciones": [
      "Estimular activamente los mecanismos de diferenciación terminal.",
      "Conferir resistencia a los mecanismos de apoptosis (muerte celular programada) junto con bloqueo de la diferenciación.",
      "Inhibir la telomerasa celular.",
      "Aumentar la fagocitosis esplénica."
    ],
    "correcta": 1,
    "explicacion": "En la patogenia de la leucemia aguda, las mutaciones clonales bloquean la maduración/diferenciación hematopoyética y confieren resistencia a la apoptosis, volviendo inmortales a los blastos que invaden la médula ósea."
  },
  {
    "id": "p2rev_hem_2",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Usted atiende en APS a dos pacientes con sospecha de neoplasia hematológica: Paciente A (72 años, asintomático, leucocitosis de 55.000 a expensas de linfocitos maduros, sin anemia ni trombocitopenia) y Paciente B (45 años, inicio reciente de fiebre, fatiga, palidez y gingivorragia). ¿Cuál es la conducta de derivación más apropiada?",
    "opciones": [
      "Ambos deben ser derivados a urgencia en < 24 horas por riesgo de crisis blástica.",
      "El Paciente A (sospecha de LLC) puede derivarse a policlínico de especialidad (hasta 60 días), mientras que el Paciente B (sospecha de Leucemia Aguda con falla medular) requiere derivación inmediata a Urgencia hospitalaria.",
      "El Paciente A requiere urgencia inmediata y el Paciente B manejo ambulatorio.",
      "Ambos se manejan en APS sin derivación."
    ],
    "correcta": 1,
    "explicacion": "La sospecha de Leucemia Aguda (falla medular aguda: anemia, trombocitopenia/sangrado y fiebre/neutropenia) es una emergencia médica que debe derivarse de inmediato a Urgencias. En cambio, una Leucemia Linfocítica Crónica asintomática sin citopenias se deriva por vía ambulatoria a Hematología."
  },
  {
    "id": "p2rev_hem_3",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Un paciente de 60 años con Leucemia Mieloide Aguda monocítica (M5) presenta un recuento de glóbulos blancos de 150.000/mm³. Manifiesta disnea progresiva, hipoxemia, visión borrosa y sopor. ¿Cuál es la emergencia oncológica que requiere citorreducción inmediata y qué signo de infiltración extramedular al examen físico es clásico de este subtipo?",
    "opciones": [
      "Síndrome de Lisis Tumoral e infiltración parotídea.",
      "Coagulación Intravascular Diseminada aislada.",
      "Crisis basofílica por histamina.",
      "Leucostasia (hiperleucocitosis sintomática con hiperviscosidad microvascular pulmonar y cerebral), asociada clásicamente a hiperplasia gingival por infiltración."
    ],
    "correcta": 3,
    "explicacion": "En la LMA (especialmente variantes mielomonocítica M4 y monocítica M5, que infiltran encías produciendo hiperplasia gingival y piel), recuentos de blastos > 100.000/mm³ provocan Leucostasia pulmonar y en SNC, constituyendo una emergencia médica que se maneja con hidratación, hidroxiurea/quimioterapia de inducción y leucoféresis."
  },
  {
    "id": "p2rev_hem_4",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] En el frotis de sangre periférica o mielograma de una leucemia aguda, la observación de Bastones de Auer dentro del citoplasma de los blastos es:",
    "opciones": [
      "Indicador de proliferación linfoblástica T.",
      "Inclusiones citoplasmáticas azurófilas (fusión de gránulos lisosomales con mieloperoxidasa) patognomónicas de linaje Mieloide (LMA / LPA).",
      "Artefacto por EDTA.",
      "Patognomónico de Linfoma de Hodgkin."
    ],
    "correcta": 1,
    "explicacion": "Los Bastones de Auer son inclusiones cristalinas citoplasmáticas en forma de aguja compuestas por mieloperoxidasa condensada; su presencia confirma de inmediato estirpe Mieloide (siendo especialmente abundantes en haces o 'faggot cells' en la Leucemia Promielocítica Aguda M3)."
  },
  {
    "id": "p2rev_hem_5",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Una paciente de 30 años con Leucemia Promielocítica Aguda (LPA) inicia tratamiento con Ácido Todo-Transretinoico (ATRA). Al 5° día desarrolla fiebre, ganancia de peso, edema periférico, hipotensión, derrame pleural e infiltrados pulmonares con distrés respiratorio. ¿Cuál es esta complicación específica y cómo se trata?",
    "opciones": [
      "CID refractaria; tratar solo con heparina.",
      "Síndrome de Diferenciación (ex síndrome por ATRA); iniciar Dexametasona 10 mg c/12 h EV de inmediato.",
      "Toxicidad cardíaca irreversible por antraciclinas.",
      "Leucoencefalopatía multifocal progresiva."
    ],
    "correcta": 1,
    "explicacion": "El tratamiento con ATRA (y trióxido de arsénico) induce la maduración masiva de promielocitos liberando citoquinas y moléculas de adhesión endotelial, provocando el Síndrome de Diferenciación (fiebre, infiltrados pulmonares, hipoxemia, derrame pleural/pericárdico, hipotensión y falla renal). Se trata precozmente con Dexametasona 10 mg cada 12 horas EV."
  },
  {
    "id": "p2rev_hem_6",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Un paciente con Leucemia Mieloide Crónica (LMC BCR-ABL+) bajo tratamiento con un inhibidor de tirosina quinasa (ITK) de segunda generación es hospitalizado por disnea y derrame pleural exudativo linfocitario. ¿Cuál ITK se asocia característicamente al desarrollo de derrame pleural (e hipertensión pulmonar)?",
    "opciones": [
      "Imatinib.",
      "Nilotinib (se asocia principalmente a eventos arteriales oclusivos/cardiovasculares, hiperglicemia y pancreatitis).",
      "Dasatinib.",
      "Hidroxiurea."
    ],
    "correcta": 2,
    "explicacion": "Dentro de los efectos adversos clásicos de los ITK en LMC: el Dasatinib se asocia a derrame pleural (hasta en 20-30% de los pacientes) e hipertensión arterial pulmonar; el Nilotinib se asocia a eventos cardiovasculares isquémicos, prolongación del QT e hiperglicemia; y el Imatinib a edema periorbitario y calambres."
  },
  {
    "id": "p2rev_hem_7",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] Una mujer de 78 años con Leucemia Linfocítica Crónica (LLC) que se mantenía en observación consulta por crecimiento ganglionar cervical rápido y asimétrico, fiebre alta, sudoración nocturna profusa, baja de peso y ascenso brusco de la LDH. Esta evolución sugiere:",
    "opciones": [
      "Anemia hemolítica autoinmune aislada.",
      "Transformación de Richter (viraje clonal de la LLC a un Linfoma Difuso de Células Grandes B agresivo).",
      "Deficiencia de hierro.",
      "Remisión espontánea."
    ],
    "correcta": 1,
    "explicacion": "El Síndrome o Transformación de Richter ocurre en 2-10% de los pacientes con LLC y consiste en la transformación histológica hacia un linfoma agresivo de alto grado (generalmente Linfoma Difuso de Células Grandes B), manifestándose por crecimiento ganglionar explosivo, síntomas B marcados y elevación brusca de la LDH."
  },
  {
    "id": "p2rev_hem_8",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Leucemias] ¿Cuál es el criterio hematológico que define a la Fase Crónica de la Leucemia Mieloide Crónica (LMC), etapa en la que debuta el ~85% de los pacientes?",
    "opciones": [
      "Más de 20% de blastos en sangre o médula ósea (define Fase Blástica).",
      "Entre 10% y 19% de blastos o basofilia ≥ 20% (define Fase Acelerada).",
      "Menos del 10% de blastos en sangre periférica y médula ósea (con leucocitosis neutrofílica, mielemia completa, basofilia y esplenomegalia).",
      "Aplasia medular severa."
    ],
    "correcta": 2,
    "explicacion": "La LMC se divide en 3 fases: Fase Crónica (< 10% de blastos, donde se diagnostica el 85% de los casos), Fase Acelerada (10-19% de blastos o basófilos ≥ 20%) y Crisis Blástica (≥ 20% de blastos, comportándose como una leucemia aguda: 80% mieloide y 20% linfoide)."
  },
  {
    "id": "clase_t18_01",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Un hombre de 76 años, frágil, con cardiopatía hipertensiva, ERC etapa 3b y dependencia funcional parcial (ECOG 2), consulta por astenia y equimosis de 3 semanas. Laboratorio: Hb 7,2 g/dL, plaquetas 28.000/µL, leucocitos 14.500/µL y 34% de blastos mieloides MPO (+) en el mielograma, descartándose t(15;17). Por su fragilidad no es candidato a quimioterapia intensiva de inducción. Según lo revisado en clase, ¿cuál es el tratamiento antileucémico de elección?",
    "opciones": [
      "Azacitidina en combinación con venetoclax en ciclos repetidos de administración habitualmente prolongada.",
      "Consolidación directa con dosis altas de citarabina en dos a tres ciclos sucesivos en régimen hospitalario.",
      "Ácido transretinoico (ATRA) combinado con trióxido de arsénico (ATO) para inducir diferenciación blástica.",
      "Clorambucilo oral en monoterapia o vigilancia clínica expectante hasta que los leucocitos superen los 100.000/µL."
    ],
    "correcta": 0,
    "explicacion": "En la LMA de pacientes frágiles no candidatos a quimioterapia intensiva de inducción, el esquema descrito en clase es azacitidina más venetoclax en ciclos repetidos habitualmente prolongados. Las dosis altas de citarabina (2-3 ciclos) corresponden a la fase de consolidación tras una respuesta adecuada a la inducción intensiva en pacientes sin fragilidad importante; ATRA + ATO es propio de la leucemia promielocítica aguda con t(15;17); y clorambucilo o vigilancia expectante corresponden a escenarios de LLC, no de una leucemia aguda."
  },
  {
    "id": "clase_t18_02",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Una mujer de 45 años consulta por 3 semanas de fatigabilidad, engrosamiento eritematoso y sangrado de las encías, y una masa firme indolora en el muslo derecho que no respondió a antibióticos. Laboratorio: Hb 6,8 g/dL, plaquetas 32.000/µL y leucocitos 19.000/µL. El mielograma informa 15% de blastos mieloides, pero la biopsia de la masa del muslo confirma un sarcoma mieloide (cloroma). Respecto al diagnóstico y las manifestaciones de este cuadro, ¿cuál afirmación es correcta?",
    "opciones": [
      "El hallazgo de menos de 20% de blastos en médula ósea descarta de manera categórica una LMA y obliga a clasificarlo como síndrome mielodisplásico con exceso de blastos.",
      "La hiperplasia gingival es una manifestación característica de las leucemias linfoblásticas agudas de precursores B y descarta diferenciación monocítica.",
      "El sarcoma mieloide constituye una excepción reconocida al umbral general de 20% de blastos medulares para diagnosticar LMA, y la hiperplasia gingival es típica de las variantes M4 y M5.",
      "Un recuento leucocitario elevado de 19.000/µL descarta un déficit inmunitario significativo y hace innecesaria la sospecha de infección concomitante si aparece fiebre."
    ],
    "correcta": 2,
    "explicacion": "Aunque el umbral general de diagnóstico de leucemia aguda es ≥20% de blastos en médula ósea, existen excepciones como determinadas alteraciones genéticas definitorias y la presencia de un sarcoma mieloide (cloroma, masa extramedular de blastos mieloides). Además, la hiperplasia gingival por infiltración blástica es característica de las variantes mielomonocítica y monocítica (M4-M5). En la LMA, una cifra elevada de leucocitos NO descarta inmunodeficiencia porque los blastos no cumplen función defensiva normal."
  },
  {
    "id": "clase_t18_03",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Un varón de 24 años acude a urgencias por 4 días de fiebre, compromiso del estado general, equimosis extensas y melena. Exámenes: Hb 6,8 g/dL, plaquetas 18.000/µL, leucocitos 14.500/µL con 22% de blastos y 48% de promielocitos con núcleos bilobulados ('en mancuerna'), TP 52%, INR 1,5, TTPA 42 s y fibrinógeno 90 mg/dL. Ante la alta sospecha de leucemia promielocítica aguda (LPA) con CID, ¿cuál es la conducta inicial prioritaria?",
    "opciones": [
      "Esperar la confirmación molecular de la t(15;17) / PML::RARA por FISH o PCR antes de iniciar cualquier fármaco específico, limitándose por ahora al soporte transfusional.",
      "Iniciar de inmediato ácido transretinoico (ATRA) 45 mg/m²/día dividido en dos tomas vía oral sin esperar confirmación genética, contactar a UCI por alto riesgo (GB >10.000/µL) y dar soporte hemostático.",
      "Administrar quimioterapia intensiva con dosis altas de citarabina en bolo único y reservar el ATRA para la consolidación una vez resuelta la hipofibrinogenemia.",
      "Indicar hidroxiurea vía oral para reducir la leucocitosis y derivar a policlínico de hematología en un plazo máximo de 60 días según la garantía ministerial GES."
    ],
    "correcta": 1,
    "explicacion": "La LPA (M3, t(15;17) PML::RARA) es una emergencia médica extrema con 10-20% de mortalidad precoz por CID y sangrados profundos (viscerales, digestivos y encefálicos). Todo médico no especialista debe iniciar ATRA 45 mg/m²/día dividido en 2 tomas vía oral ante la alta sospecha SIN esperar confirmación por FISH o PCR, contactar a UCI —más aún si los leucocitos superan 10.000/µL, lo que define alto riesgo— y manejar la coagulopatía con soporte de plaquetas y crioprecipitado."
  },
  {
    "id": "clase_t18_04",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Un hombre de 34 años debuta con síndrome anémico, adenopatías cervicales, masa mediastínica y cefalea. El mielograma muestra 68% de blastos linfoides con inmunofenotipo CD19 (+), CD79a (+), CD22 (+), TdT (+) y MPO (-). El estudio genético confirma positividad para el gen de fusión BCR-ABL (cromosoma Filadelfia positivo). Se iniciará quimioterapia combinada con corticoides, vincristina, antraciclinas y ciclofosfamida. ¿Qué medida es imprescindible en su manejo?",
    "opciones": [
      "Clasificarlo como linfoma linfoblástico por la presencia de masa mediastínica y omitir el estudio de LCR salvo que desarrolle papiledema.",
      "Indicar profilaxis antifúngica con azoles en dosis altas junto con vincristina desde el inicio para reducir el riesgo de candidiasis durante la inducción.",
      "Tratar exclusivamente con imatinib oral en monoterapia sin quimioterapia citotóxica ni profilaxis del SNC, replicando el manejo de la LMC en fase crónica.",
      "Incorporar un inhibidor de tirosin kinasa al esquema de quimioterapia, incluir obligatoriamente profilaxis del SNC y evitar el uso concomitante de azoles con vincristina."
    ],
    "correcta": 3,
    "explicacion": "Con >20% de blastos linfoides en médula ósea el diagnóstico es LLA (linfoma linfoblástico corresponde a <20% de blastos medulares con adenopatías). La LLA-B expresa CD19, CD79a, CD22 y TdT con MPO negativo. En todo paciente con LLA debe incluirse SIEMPRE profilaxis del SNC; si es Ph (+) o Ph-like deben agregarse inhibidores de tirosin kinasa (ITK) a la quimioterapia; y dentro de las medidas generales se indica específicamente evitar azoles junto con vincristina (por interacción que potencia toxicidad), además de profilaxis con aciclovir y TMP-SMX."
  },
  {
    "id": "clase_t18_05",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Un hombre de 71 años asintomático aporta dos hemogramas separados por 4 meses con leucocitos de 18.400/µL (linfocitos absolutos 14.350/µL, de aspecto maduro con cromatina condensada y células 'en mancha'), Hb 13,6 g/dL y plaquetas 210.000/µL. No tiene adenopatías ni hepatoesplenomegalia. La citometría de flujo en sangre periférica confirma una expansión clonal de linfocitos B compatible con leucemia linfática crónica (LLC). ¿Cuál es la afirmación correcta?",
    "opciones": [
      "El diagnóstico de LLC queda confirmado sin necesidad de estudio de médula ósea y, al corresponder a un estadio precoz asintomático (Rai 0 / Binet A), la conducta habitual tras evaluación hematológica es la vigilancia clínica sin tratamiento inmediato.",
      "Es indispensable realizar un mielograma y biopsia de médula ósea que demuestren >20% de blastos clonales antes de confirmar el diagnóstico de LLC.",
      "Por presentar menos de 20.000 linfocitos/µL sin adenopatías ni citopenias, el cuadro corresponde a una linfocitosis B monoclonal y no cumple aún criterios de LLC.",
      "Debe iniciarse tratamiento inmediato con un inhibidor de BTK o venetoclax desde atención primaria para evitar la progresión a estadio Binet C y prevenir infecciones."
    ],
    "correcta": 0,
    "explicacion": "La LLC se diagnostica con un recuento de linfocitos clonales >5.000/µL mantenido por >3 meses confirmado por citometría de flujo en sangre periférica; rara vez requiere estudio de médula ósea porque las células están disponibles en sangre periférica. La linfocitosis B monoclonal corresponde a recuentos clonales <5.000/µL sin adenopatías ni citopenias (y con adenopatías biopsiadas compatibles se denomina linfoma linfocítico de células pequeñas). En LLC solo se trata la enfermedad activa o de alto riesgo, manteniéndose los estadios precoces asintomáticos (Rai 0 / Binet A) en vigilancia clínica."
  },
  {
    "id": "clase_t18_06",
    "temaId": 18,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 18 - Leucemias] Una mujer de 56 años consulta por saciedad precoz y molestia en hipocondrio izquierdo de 4 meses de evolución. Al examen físico se palpa esplenomegalia a 6 cm bajo el reborde costal. Hemograma: Hb 11,4 g/dL, plaquetas 540.000/µL y leucocitos 112.000/µL; el frotis exhibe todas las etapas de maduración mieloide con predominio de mielocitos, 2% de blastos, eosinofilia y basofilia absoluta. ¿Cuál es la estrategia correcta de confirmación, manejo inicial y seguimiento?",
    "opciones": [
      "Descartar LMC por la presencia de basofilia y trombocitosis, e iniciar antibióticos empíricos por probable reacción leucemoide secundaria a absceso esplénico.",
      "Iniciar de inmediato quimioterapia intensiva de inducción y trasplante alogénico, dado que la esplenomegalia sintomática y los leucocitos >100.000/µL definen una crisis blástica.",
      "Confirmar el cromosoma Filadelfia t(9;22) o gen BCR-ABL1 (cariograma, FISH o PCR), pudiendo usar hidroxiurea para citorreducción inicial; tras confirmar, tratar con un ITK y controlar la enfermedad mediante PCR cuantitativa de BCR-ABL.",
      "Indicar imatinib de por vida sin necesidad de confirmación citogenética ni molecular, y monitorizar la respuesta únicamente con recuento mensual de leucocitos y esplenomegalia."
    ],
    "correcta": 2,
    "explicacion": "El cuadro es clásico de LMC (esplenomegalia en 80-90%, leucocitosis promedio ~100.000/µL, todas las etapas de maduración granulocítica con pico de mielocitos, basofilia absoluta en 100%, eosinofilia en 90% y plaquetas normales o elevadas). Se debe confirmar la t(9;22) / gen de fusión BCR-ABL1 (presente en 99%) por cariograma, FISH o PCR; mientras se esperan los estudios puede usarse hidroxiurea para disminuir los leucocitos. El tratamiento de elección son los ITK (1ª o 2ª generación), el seguimiento se realiza con PCR cuantitativa de BCR-ABL y, cumpliendo ciertos criterios, hoy incluso puede plantearse suspender el fármaco tras 2 años. La crisis blástica requiere >20% de blastos."
  },
  {
    "id": "uv2021_p2_q61",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P61] Con respecto al linfoma No Hodgkin, ¿cuál de estas aseveraciones es correcta?",
    "opciones": [
      "Siempre se trata de neoplasia de mal pronostico",
      "Siempre se debe solicitar VIH durante el estudio",
      "Se deben tratar todas al ser diagnosticadas",
      "Siempre van acompañadas de alteraciones en el hemograma"
    ],
    "correcta": 1,
    "explicacion": "Todo paciente con linfoma no Hodgkin requiere serología de VIH (además de VHB y VHC) durante su estudio inicial. No todos tienen mal pronóstico, no todos requieren tratamiento inmediato (los indolentes asintomáticos pueden observarse) y el hemograma puede ser normal."
  },
  {
    "id": "uv2021_p2_q62",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P62] Paciente de 75 años con antecedentes de HTA, DM2 y ACV en tratamiento y control. Comienza con cuadro de 3 meses de baja de peso asociado a sudoración nocturna y aumento de volumen inguinal derecho. ¿Cuál de las siguientes alternativas con respecto al estudio es la correcta?",
    "opciones": [
      "Dado que es adulto mayor no requiere solicitar VIH ni virus hepatitis",
      "Es ideal siempre realizar un estudio sin contraste en adultos mayores dado el riesgo de falla renal",
      "Clínicamente se comporta como linfoma indolente, por lo que se puede observar",
      "Se requiere una biopsia de la lesión para el diagnostico"
    ],
    "correcta": 3,
    "explicacion": "El diagnóstico y subtipificación de un linfoma exigen confirmación histológica mediante biopsia (idealmente excisional del ganglio). Siempre se solicitan VIH y hepatitis virales sin importar la edad, y no puede asumirse ni observarse como linfoma indolente sin biopsia (menos aún con síntomas B)."
  },
  {
    "id": "uv2021_p2_q63",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P63] Paciente de 18 años sin mórbidos consulta por aumento de volumen cervical y axilar asociado a baja de peso y sudoración nocturna. Imágenes revelan adenopatías a nivel cervical, axilar y retroperitoneal. Biopsia de la lesión compatible con linfoma de Hodgkin variante esclerosis nodular. ¿Cuál de las siguientes alternativas es la correcta?",
    "opciones": [
      "Se debe repetir la biopsia dado que los linfomas de Hodgkin no presentan síntomas B",
      "Se trata de una patología de mal pronostico",
      "Una vez confirmado el diagnostico debe ser derivado a especialista para inicio de quimioterapia",
      "Se trataría de una enfermedad en etapas iniciales"
    ],
    "correcta": 2,
    "explicacion": "El linfoma de Hodgkin clásico variante esclerosis nodular tiene buen pronóstico (altas tasas de curación), sí presenta síntomas B, y aquí corresponde a etapa avanzada (Estadio IIIB: compromiso ganglionar a ambos lados del diafragma + síntomas B), debiendo derivarse a hematología para quimioterapia (ej. ABVD)."
  },
  {
    "id": "uv2021_p2_q64",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P64] Con respecto a los linfomas indolentes, cual alternativa es falsa",
    "opciones": [
      "no tienen síntomas B",
      "Son incurables",
      "Tienen evolución lenta",
      "en algunos casos se pueden solo observar"
    ],
    "correcta": 0,
    "explicacion": "Es falso que los linfomas indolentes no tengan síntomas B: sí pueden presentarlos (y su aparición constituye criterio de inicio de tratamiento). Clásicamente son de evolución lenta, considerados incurables en etapas avanzadas y candidatos a observación (watch and wait) si están asintomáticos con baja carga tumoral."
  },
  {
    "id": "pauta2025_q41",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P41] Paciente de 75 años, sexo femenino, consulta por cuadro de 2 meses de aumento de volumen cervical, niega baja de peso, fiebre u otro síntoma. Al examen físico se palpan múltiples adenopatías cervicales de consistencia pétrea, adheridas a planos profundos. Laboratorio sin alteraciones. Tac muestra conglomerado de adenopatías cervicales, la mayor de 3 cm a nivel del músculo esternocleidomastoideo derecho. ¿Cuál sería la conducta más adecuada?",
    "opciones": [
      "Solicitar biopsia del ganglio de mayor tamaño",
      "Solicita punción de aguja fina de ganglio cervical",
      "Solicitar Pet CT para evaluar actividad de las adenopatías",
      "Solicitar exámenes complementarios para evaluar etiología y posteriormente controlar"
    ],
    "correcta": 0,
    "explicacion": "En adulto mayor con adenopatías >2 cm, pétreas y adheridas de evolución subaguda, la alta sospecha de linfoma o neoplasia requiere biopsia excisional del ganglio de mayor tamaño (la PAAF es insuficiente para evaluar arquitectura ganglionar)."
  },
  {
    "id": "pauta2025_q42",
    "temaId": 19,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P42] En un paciente portador de VIH que se diagnostica con un linfoma difuso de células grandes B, es correcto afirmar:",
    "opciones": [
      "Estos pacientes siempre tienen un mal pronóstico",
      "Se debe mantener un control estricto del recuento de cd4",
      "La quimioterapia se debe asociar a terapia antituberculosis",
      "La principal complicación de estos pacientes es el síndrome hemofagocítico"
    ],
    "correcta": 1,
    "explicacion": "En pacientes VIH con LDCGB el pronóstico actual con inmunoquimioterapia + TARV es cercano al de población general; el monitoreo de CD4 es fundamental para definir profilaxis de infecciones oportunistas y riesgos infecciosos durante la terapia."
  },
  {
    "id": "p2rev_linf_1",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Linfomas] Paciente de 45 años consulta por una adenopatía cervical indolora de 2 cm que notó hace 8 semanas, de consistencia firme/gomosa y adherida a planos profundos. ¿Cuál es el método diagnóstico de elección y qué conducta está contraindicada antes de obtener la muestra?",
    "opciones": [
      "Punción con aguja fina (PAAF) e iniciar prednisona empírica antes de biopsiar.",
      "Biopsia excisional completa del ganglio linfático (para evaluar la arquitectura ganglionar completa e inmunohistoquímica), estando contraindicado usar corticoides previos y siendo insuficiente la PAAF.",
      "Solo ecografía cervical y alta.",
      "Antibióticos por 3 meses."
    ],
    "correcta": 1,
    "explicacion": "El estándar de oro para el diagnóstico de linfoma es la Biopsia Excisional del ganglio completo (la PAAF no permite ver la arquitectura folicular vs difusa). Jamás se deben administrar corticoides antes de la biopsia (salvo emergencia vital con compromiso de vía aérea) porque su efecto linfocitolítico altera la histología y oculta el diagnóstico."
  },
  {
    "id": "p2rev_linf_4",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Linfomas] Paciente de 60 años con dispepsia se realiza EDA con biopsias gástricas que confirman un Linfoma de la Zona Marginal Extranodal tipo MALT gástrico localizado (Etapa I) con test de ureasa e histología positivos para Helicobacter pylori. ¿Cuál es el tratamiento inicial de primera línea?",
    "opciones": [
      "Quimioterapia intensiva R-CHOP de entrada.",
      "Terapia antibiótica de erradicación de Helicobacter pylori exclusivamente, con control endoscópico estricto (logrando remisión completa del linfoma en > 75% de los casos).",
      "Gastrectomía total radical.",
      "Radioterapia corporal total."
    ],
    "correcta": 1,
    "explicacion": "El Linfoma MALT gástrico depende inicialmente de la estimulación antigénica crónica por Helicobacter pylori; la sola erradicación antibiótica de H. pylori induce la regresión histológica completa del linfoma en la mayoría de los casos localizados."
  },
  {
    "id": "p2rev_linf_6",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Linfomas] Un paciente con Linfoma de Burkitt (altamente proliferativo, Ki-67 ~100%) inicia quimioterapia y a las 24 horas desarrolla oliguria e injuria renal aguda por Síndrome de Lisis Tumoral (SLT). ¿Cuáles son las alteraciones hidroelectrolíticas y metabólicas clásicas del SLT?",
    "opciones": [
      "Hipokalemia, hipofosfatemia, hipercalcemia e hipouricemia.",
      "Hiperkalemia, Hiperfosfatemia, Hiperuricemia e Hipocalcemia secundaria (por precipitación de fosfato de calcio).",
      "Hipernatremia y alcalosis metabólica.",
      "Solo elevación de bilirrubina."
    ],
    "correcta": 1,
    "explicacion": "La destrucción masiva de células tumorales libera el contenido intracelular al plasma produciendo: Hiperuricemia (por catabolismo de ácidos nucleicos que precipita en túbulos renales), Hiperkalemia (riesgo de arritmias letales), Hiperfosfatemia e Hipocalcemia secundaria (por quelación con el fósforo). Se previene/trata con hiperhidratación EV y alopurinol o rasburicasa."
  },
  {
    "id": "p2rev_linf_7",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Linfomas] Histopatológicamente, el Linfoma de Hodgkin (LH) clásico se distingue por:",
    "opciones": [
      "Una proliferación monomorfa donde el 99% del ganglio son linfoblastos T.",
      "La presencia de células gigantes binucleadas de Reed-Sternberg ('en ojo de búho', CD15+ y CD30+) que representan una minoría celular (0,1-10%) inmersas en un abundante infiltrado inflamatorio reactivo.",
      "Células plasmáticas productoras de IgM monoclonal.",
      "Ausencia total de compromiso ganglionar."
    ],
    "correcta": 1,
    "explicacion": "La célula neoplásica patognomónica del Linfoma de Hodgkin clásico es la célula de Reed-Sternberg (de origen B centrogerminal, CD15+ y CD30+), la cual representa solo el 0,1 a 10% de la masa tumoral, estando rodeada por un microambiente rico en linfocitos reactivos, eosinófilos, histiocitos y fibrosis."
  },
  {
    "id": "clase_t19_01",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Un hombre de 63 años inmunocompetente consulta por 3 semanas de cambios conductuales, cefalea progresiva y hemiparesia izquierda, sin fiebre, baja de peso ni sudoración nocturna. La RM cerebral revela una lesión expansiva periventricular captante de contraste altamente sugerente de linfoma primario del SNC, sin evidencia de enfermedad sistémica. Respecto a este cuadro y su diagnóstico, ¿cuál afirmación es correcta?",
    "opciones": [
      "La ausencia de síntomas B prácticamente excluye el diagnóstico de linfoma primario del SNC, ya que se presentan en más del 80% de los casos al debut.",
      "Alrededor del 95% corresponde a linfoma difuso de células grandes B y debe evitarse el uso de corticoides previo a la biopsia, porque destruyen linfocitos y generan una alta tasa de falsos negativos.",
      "Es recomendable iniciar dexametasona en dosis altas durante una semana antes de la biopsia estereotáxica para disminuir el edema perilesional y aumentar el rendimiento histológico.",
      "El diagnóstico de certeza puede establecerse mediante punción con aguja fina de un ganglio cervical no aumentado de tamaño o por elevación aislada de la LDH sérica."
    ],
    "correcta": 1,
    "explicacion": "El linfoma primario del SNC corresponde en un 95% a linfoma difuso de células grandes B (LDCGB), debuta con síntomas focales, cambios de personalidad o hipertensión intracraneal y presenta síntomas B infrecuentemente. El diagnóstico exige biopsia de la lesión y una regla fundamental en todos los linfomas es evitar corticoides previos a la biopsia, pues inducen lisis linfocitaria, alteran la histología y producen una alta tasa de falsos negativos."
  },
  {
    "id": "clase_t19_02",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Una mujer de 58 años con diagnóstico reciente de linfoma agresivo refiere fiebre vespertina persistente, sudoración nocturna profusa y pérdida de 8 kg en los últimos 3 meses. El PET-CT muestra adenopatías hipermetabólicas cervicales bilaterales, una masa mediastínica cuyo diámetro supera un tercio del diámetro torácico transverso y adenopatías retroperitoneales paraaórticas, sin compromiso de médula ósea ni otros órganos extraganglionares. ¿Cuál es la etapificación correcta?",
    "opciones": [
      "Etapa II-B no Bulky, por tratarse de compromiso exclusivamente ganglionar sin afectación extranodal.",
      "Etapa IV-B Bulky, ya que la presencia de adenopatías retroperitoneales paraaórticas clasifica automáticamente en estadio IV.",
      "Etapa III-A Bulky, porque el sufijo B solo se asigna cuando coexiste infiltración demostrada de la médula ósea.",
      "Etapa III-B con enfermedad Bulky, correspondiente a estadio avanzado por comprometer grupos ganglionares a ambos lados del diafragma, asociar síntomas B y masa mediastínica >1/3."
    ],
    "correcta": 3,
    "explicacion": "Según la etapificación (Ann Arbor/Lugano) revisada en clase: Etapa I compromete un grupo ganglionar a un lado del diafragma; Etapa II dos o más grupos al mismo lado del diafragma; Etapa III grupos ganglionares en ambos lados del diafragma (etapa avanzada); y Etapa IV compromiso de algún órgano extranodal (como médula ósea). Se añade el sufijo B ante fiebre, baja de peso o sudoración nocturna, y se define masa Bulky cuando supera 1/3 del mediastino o mide >6-10 cm, lo que constituye un marcador de mal pronóstico."
  },
  {
    "id": "clase_t19_03",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Un hombre de 66 años diabético mal controlado (glicemia capilar de ingreso 310 mg/dL) es diagnosticado con linfoma difuso de células grandes B (LDCGB), subtipo no centro germinal, con LDH elevada. Se programa un PET-CT de etapificación y posterior inicio de inmunoquimioterapia con esquema R-CHOP por 6 ciclos. ¿Cuál afirmación es correcta respecto a su estudio pretratamiento y pronóstico?",
    "opciones": [
      "La hiperglicemia es la principal contraindicación del PET-CT (debiendo compensarse previamente), antes de R-CHOP debe solicitarse serología de VIH, VHB/VHC, función hepática/renal y ecocardiograma, y el subtipo no centro germinal con LDH elevada implica mayor agresividad.",
      "El esquema R-CHOP carece de fármacos cardiotóxicos, por lo que el ecocardiograma basal solo es necesario si el paciente tiene antecedente de insuficiencia cardíaca sintomática.",
      "El LDCGB subtipo no centro germinal es el linfoma indolente más frecuente en adultos mayores y la incorporación de rituximab no ha modificado significativamente su sobrevida en etapas avanzadas.",
      "Un hemograma normal al diagnóstico descarta compromiso avanzado del LDCGB y hace innecesario controlar la respuesta terapéutica con PET-CT al finalizar la quimioterapia."
    ],
    "correcta": 0,
    "explicacion": "El LDCGB es el LNH más frecuente, de comportamiento agresivo (el subtipo no centro germinal es más agresivo que el de centro germinal y la LDH elevada empeora el pronóstico). El estudio previo a R-CHOP (rituximab, ciclofosfamida, doxorrubicina, vincristina, prednisona) debe incluir hemograma, función hepática y renal, VIH, hepatitis (VHB/VHC), LDH y ecocardiograma (por cardiotoxicidad de antraciclina). El PET-CT usa glucosa marcada —siendo su principal contraindicación la hiperglicemia— y es fundamental tanto para etapificar como para evaluar la respuesta post-quimioterapia."
  },
  {
    "id": "clase_t19_04",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Una mujer de 69 años presenta adenopatías cervicales y axilares indoloras de crecimiento lento durante 2 años, sin síntomas B ni citopenias. La biopsia excisional informa linfoma folicular grado 1-2 con sobreexpresión de BCL2, y la etapificación evidencia compromiso de médula ósea. Respecto a esta neoplasia y su enfoque terapéutico, ¿cuál aseveración es correcta?",
    "opciones": [
      "El compromiso de médula ósea es excepcional (<5%) en el linfoma folicular e indica transformación inmediata hacia un linfoma muy agresivo que requiere manejo de urgencia.",
      "Todos los grados del linfoma folicular (1, 2, 3A y 3B) se comportan de manera indolente y deben manejarse exclusivamente con vigilancia expectante hasta la aparición de insuficiencia medular.",
      "Es el segundo LNH más frecuente en occidente, suele presentar compromiso medular (~80%) con pocos síntomas B iniciales, tiene buen pronóstico pero no es curable, y en grados 1-2 asintomáticos puede observarse —a diferencia del grado 3B, que se maneja como LDCGB.",
      "La sobreexpresión de BCL2 identifica un linfoma de células B post-centro germinal de la zona marginal altamente curable mediante erradicación de *Helicobacter pylori*."
    ],
    "correcta": 2,
    "explicacion": "El linfoma folicular es el segundo LNH más frecuente en adultos en occidente, derivado de linfocitos B del centro germinal con sobreexpresión de BCL2. Presenta compromiso de médula ósea en ~80% de los casos y solo ~20% tiene síntomas B al inicio. Los grados 1, 2 y 3A se comportan como indolentes (buen pronóstico, sobrevida en años, pero no curables), tratándose generalmente solo a pacientes muy sintomáticos o con alto riesgo de progresión; en cambio, el grado 3B se comporta y se maneja como LDCGB."
  },
  {
    "id": "clase_t19_05",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Una mujer de 26 años consulta por prurito generalizado de un año de evolución, sudoración nocturna reciente y una adenopatía supraclavicular indolora de consistencia gomosa que duele al beber alcohol. El PET-CT revela compromiso cervical y una masa mediastínica que ocupa el 40% del diámetro torácico, sin compromiso infradiafragmático. La VHS es de 48 mm/h y la biopsia confirma linfoma de Hodgkin clásico variedad esclerosis nodular (etapa II-B). ¿Cómo clasifica su riesgo y cuál es el manejo estándar?",
    "opciones": [
      "Etapa II-B de riesgo favorable por tener menos de 50 años y VHS inferior a 50 mm/h, siendo la radioterapia aislada el tratamiento de elección.",
      "Etapa II-B de riesgo no favorable (por masa mediastínica >1/3 y VHS >30 mm/h en presencia de síntomas B), estando indicado tratamiento con 4 a 6 ciclos de ABVD con o sin radioterapia.",
      "Etapa II-B de riesgo no favorable, cuyo tratamiento de primera línea es R-CHOP por 6 ciclos debido a la intensa expresión de CD20 en el linfoma de Hodgkin clásico.",
      "El subtipo esclerosis nodular es la variante menos frecuente del linfoma de Hodgkin clásico y ocurre casi exclusivamente en pacientes con VIH avanzado, requiriendo terapia antirretroviral previa."
    ],
    "correcta": 1,
    "explicacion": "La variedad esclerosis nodular es el subtipo más frecuente del linfoma de Hodgkin clásico (70%), típico de adultos jóvenes con compromiso mediastínico/supradiafragmático (en VIH predomina celularidad mixta). En etapa precoz (I-II) son criterios de riesgo NO favorable: edad >50 años, VHS >50 sin síntomas B o >30 con síntomas B, masa mediastínica grande (>1/3) o >4 sitios comprometidos. Esta paciente cumple dos criterios no favorables (masa >1/3 y VHS 48 con síntomas B), por lo que corresponde tratar con 4-6 ciclos de ABVD con o sin radioterapia (el LH clásico es CD15+/CD30+, no se trata con R-CHOP)."
  },
  {
    "id": "clase_t19_06",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Un hombre de 44 años consulta por una adenopatía axilar única de 3 cm, indolora y de crecimiento muy lento en 18 meses, sin síntomas B ni alteraciones de laboratorio. El PET-CT confirma enfermedad localizada sin masa mediastínica (etapa IA no bulky, <10 cm). La biopsia muestra células grandes multilobuladas tipo 'popcorn' (células LP) positivas para CD19 y CD20, negativas para CD15 y CD30, con VEB negativo. ¿Cuál es el diagnóstico y la conducta terapéutica apropiada?",
    "opciones": [
      "Linfoma de Hodgkin clásico rico en linfocitos; requiere 6 ciclos de ABVD por su alta tasa de recaída precoz y fuerte asociación a VEB.",
      "Linfoma de Hodgkin clásico con depleción linfocitaria; presenta el peor pronóstico entre los linfomas de Hodgkin y requiere trasplante autólogo de entrada.",
      "Linfoma del manto en presentación clásica; requiere quimioterapia intensiva inmediata con profilaxis del SNC por alto riesgo de transformación blastoide.",
      "Linfoma de Hodgkin nodular de predominio linfocitario (LHNPL), de excelente pronóstico y rara asociación a VEB, cuyo manejo indicado en etapa IA no bulky es radioterapia localizada."
    ],
    "correcta": 3,
    "explicacion": "El linfoma de Hodgkin nodular de predominio linfocitario (LHNPL) representa ~5-10% de los LH, predomina en hombres (75%) con peak entre 40-50 años, cursa con adenopatías crónicas de crecimiento lento, rara vez presenta síntomas B o asociación con VEB, y se caracteriza por células LP ('popcorn') CD19+ y CD20+ (a diferencia del LH clásico CD15+/CD30+). Tiene excelente pronóstico (sobrevida promedio a 4 años de 96%, falleciendo habitualmente por tumores secundarios); en etapa IA no bulky (<10 cm) el tratamiento es radioterapia, reservando seguimiento, RT, rituximab o R-CHOP para etapas mayores o sintomáticas."
  },
  {
    "id": "clase_t19_07",
    "temaId": 19,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 19 - Linfomas] Un hombre de 67 años con antecedente de 5 años de placas eritematosas descamativas muy pruriginosas en el tronco —inicialmente tratadas como psoriasis tras dos biopsias cutáneas inespecíficas— consulta ahora por eritrodermia generalizada y adenopatías palpables. En el frotis de sangre periférica se identifican abundantes linfocitos atípicos con núcleo convolucionado de aspecto cerebroide. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Síndrome de Sézary, correspondiente a la manifestación leucémica más agresiva de un linfoma cutáneo de células T maduras (micosis fungoide).",
      "Leucemia/linfoma T del adulto asociado a HTLV-1 en fase crónica, cuya característica definitoria son las lesiones descamativas de años con biopsias inespecíficas.",
      "Linfoma de células NK/T extranodal de tipo nasal diseminado, que debuta clásicamente con eritrodermia generalizada respetando las vías aéreas superiores.",
      "Linfoma linfocítico de células pequeñas con leucemia cutis facial, caracterizado por linfocitos pequeños con cromatina condensada y células en mancha."
    ],
    "correcta": 0,
    "explicacion": "La micosis fungoide es un linfoma cutáneo de células T maduras que suele debutar con una fase premicótica de placas descamativas pruriginosas (66% prurito, habitualmente en tronco, raro en palmas) simulando psoriasis y con biopsias inicialmente inespecíficas. El síndrome de Sézary corresponde a su manifestación leucémica (forma más agresiva), caracterizada clínicamente por eritrodermia generalizada y la presencia de linfocitos de núcleo con aspecto cerebroide en sangre periférica."
  },
  {
    "id": "moodle_hem_51",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "51. Paciente de 68 años femenino con antecedente de asma bronquial usuaria de salbutamol SOS. En exámenes de control de salud se detecta VHS 103 sin otra alteración en hemograma o perfil bioquímico. Se realiza electroforesis de proteínas que destaca peak monoclonal de IgG con presencia de paraproteína. ¿Cuál de las siguientes aseveraciones es INCORRECTA?",
    "opciones": [
      "No requiere de estudio de médula ósea bajo ninguna circunstancia",
      "Tiene riesgo de transformación a mieloma múltiple en el futuro (~1% anual)",
      "El diagnóstico más probable es una Gammapatía Monoclonal de Significado Incierto (MGUS)",
      "El seguimiento debe ser con función renal, hemograma y calcemia"
    ],
    "correcta": 0,
    "explicacion": "Para diferenciar MGUS (< 10% células plasmáticas clonales en MO) de Mieloma Múltiple asintomático/smoldering (10-60%) o sintomático, el estudio diagnóstico incluye evaluación de médula ósea (salvo en MGUS IgG de muy bajo riesgo con componente M < 1,5 g/dL sin CRAB)."
  },
  {
    "id": "moodle_hem_52",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "52. Paciente de 77 años, masculino sin mórbidos, consulta por cuadro de parestesias en extremidades inferiores asociado a debilidad progresiva en los últimos 3 meses. Se solicita TAC de columna lumbar que demuestra fractura en L3 probablemente patológica asociado a múltiples lesiones osteolíticas. ¿Cuál de estos exámenes NO es necesario realizar si se sospecha mieloma múltiple?",
    "opciones": [
      "Electroforesis de proteínas",
      "Biopsia de médula ósea",
      "Densitometría ósea",
      "TAC corporal total de baja dosis (o PET-TC / RM)"
    ],
    "correcta": 2,
    "explicacion": "En el estudio de compromiso óseo por Mieloma Múltiple se utiliza TAC corporal total de baja dosis (skeletal survey), RM o PET-CT para detectar lesiones osteolíticas, no la densitometría ósea de rutina."
  },
  {
    "id": "moodle_hem_53",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "53. En un paciente diagnosticado con Mieloma Múltiple, ¿cuál de las siguientes aseveraciones es FALSA?",
    "opciones": [
      "Pacientes sin compromiso óseo en imágenes pueden no requerir bifosfonatos inicialmente",
      "En caso de Mieloma Múltiple asintomático (smoldering) de riesgo estándar el manejo es observación",
      "Si presentase una falla renal etapa 5 con requerimiento dialítico, el tratamiento de soporte es con diálisis",
      "Todo paciente con mieloma múltiple requiere obligatoriamente el uso de tromboprofilaxis farmacológica permanente independiente de su terapia"
    ],
    "correcta": 3,
    "explicacion": "La tromboprofilaxis en Mieloma Múltiple está indicada específicamente en pacientes que reciben fármacos inmunomoduladores trombogénicos (talidomida, lenalidomida, pomalidomida) asociados a dexametasona según estratificación de riesgo, no de forma indiscriminada en cualquier paciente sin terapia activa."
  },
  {
    "id": "moodle_hem_54",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "54. Paciente de 55 años con antecedentes de tabaquismo ocasional, se solicita exámenes de laboratorio: Hto 28%, Hb 9,2, leucocitos 5400, plaquetas 120.000, VHS 110, Creatinina 1,9, Calcemia 13, Albúmina 2,8. Radiografía de calota muestra lesiones óseas tipo sacabocado. ¿Cuál de esos NO es criterio (CRAB) para diagnosticar mieloma sintomático?",
    "opciones": [
      "Creatinina (Insuficiencia renal)",
      "Albúmina",
      "Radiografía con lesiones osteolíticas",
      "Calcemia (Hipercalcemia)"
    ],
    "correcta": 1,
    "explicacion": "Los criterios CRAB de daño de órgano blanco en Mieloma Múltiple son: Calcemia (> 11 mg/dL), Renal (Creatinina > 2 mg/dL o VFG < 40 mL/min), Anemia (Hb < 10 g/dL) y Bone (lesiones osteolíticas en imágenes). La albúmina sérica se utiliza para la etapificación pronóstica (ISS), pero NO es un criterio diagnóstico CRAB."
  },
  {
    "id": "uv2021_p2_q58",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P58] Paciente de 70 años, sin antecedentes mórbidos. Consulta por dolor lumbar y dorsal de 3 meses de evolución asociado a parestesias en extremidades. Exámenes de laboratorio destaca Hemoglobina 8 g/dl Hto 25% VHS 153 Creatinina 1.9 BUN 83 Calcio 14.6. Radiografías iniciales muestran múltiples lesiones líticas a nivel lumbar Cuál de las siguientes conductas es la más indicada",
    "opciones": [
      "La hipercalcemia y falla renal es indicación de diálisis urgente",
      "Se debe realizar transfusión por la anemia severa",
      "Se debe complementar estudio con aspirado de medula ósea para confirmar el diagnostico",
      "Se debe realizar cintigrama óseo para confirmar lesiones óseas líticas"
    ],
    "correcta": 2,
    "explicacion": "Cuadro clásico CRAB de mieloma múltiple (hipercalcemia 14,6, Cr 1,9, Hb 8, lesiones líticas lumbares); requiere confirmar infiltración ≥ 10% de células plasmáticas clonales mediante aspirado/biopsia de médula ósea. El cintigrama óseo suele ser falsamente negativo en MM (lesiones puramente líticas), la hipercalcemia se trata primero con hidratación/bifosfonatos y Hb 8 estable no exige transfusión de rutina."
  },
  {
    "id": "uv2021_p2_q59",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P59] Paciente de 62 años con antecedente de HTA en tratamiento con amlodipino. Inicia cuadro de 2 semanas de confusión y visión borrosa en forma progresiva asociado a baja de peso y malestar general. Previamente presentaba desde hace 1 mes cuadro de fatigabilidad y disnea. Al examen físico destaca paciente vigil desorientado, piel pálida. Exámenes de laboratorio destacan: hg 7.8 g/dL Hto 23.4% Plaquetas 89000 VHS 143 Creat 1.2 Calcio 10.3 BUN 42, Inmunoglobulinas con IgM muy elevada. Tac sin contraste sin alteraciones encefálicas, múltiples lesiones líticas en costillas y pelvis. Cuál de las siguientes aseveraciones es la correcta",
    "opciones": [
      "Dado el riesgo de sangrado de estos pacientes, se debe descartar una hemorragia subaracnoidea con un Angiotac",
      "La causa más probable es encefalopatía urémica, por lo que se debe realizar diálisis de urgencia",
      "Se debe realizar una punción lumbar dado que probablemente se trate de una meningitis",
      "Es altamente probable un síndrome de hiperviscosidad, por lo que puede requerir una plasmaféresis"
    ],
    "correcta": 3,
    "explicacion": "IgM muy elevada (paraproteína pentamérica de alto peso molecular) junto a compromiso neurológico (confusión) y visual (visión borrosa) con TAC normal y VHS 143 son clásicos de *síndrome de hiperviscosidad, cuyo tratamiento urgente es la plasmaféresis*."
  },
  {
    "id": "uv2021_p2_q60",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P60] Paciente femenino de 55 años hospitalizada por falla renal. Exámenes de laboratorio muestran Hg 7.9 Creat 8.0 Albumina 2.3 calcemia 15 Na 133 K 5.1. Radiografías que muestra lesiones líticas en calota y pelvis. Biopsia de medula ósea que muestra infiltración por células plasmáticas con restricción lambda del 95%. ¿Cuál de las siguientes alteraciones no es criterio diagnóstico de mieloma múltiple sintomático?",
    "opciones": [
      "Falla renal",
      "Hipoalbuminemia",
      "Lesiones líticas en radiografía",
      "Hipercalcemia"
    ],
    "correcta": 1,
    "explicacion": "Los eventos definitorios de mieloma múltiple sintomático son CRAB (hiperCalcemia, falla Renal, Anemia, lesiones óseas líticas) y biomarcadores SLiM. La *hipoalbuminemia* se utiliza en la estratificación pronóstica ISS (junto a β2-microglobulina), no como criterio diagnóstico."
  },
  {
    "id": "yuju22_026",
    "temaId": 20,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q47] Paciente de 55 años sexo femenino, consulta por cuadro de dolor lumbar desde hace 3 meses asociado a decaimiento y baja de peso. Exámenes de laboratorio destaca hg 8.5 rouleaux intenso vhs 120 resto hemograma normal, creatinina 1.8 calcio 14.5. Tc de cuerpo entero revela múltiples lesiones líticas a nivel de columna y pelvis. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Gammapatía de significado incierto",
      "Gammapatía de significado renal",
      "Mieloma múltiple",
      "Amiloidosis de cadenas livianas",
      "Linfoma de Hodgkin"
    ],
    "correcta": 2,
    "explicacion": "Presentación clásica con los cuatro criterios CRAB: hipercalcemia (Ca 14,5), compromiso renal (Cr 1,8), anemia (Hb 8,5 con fenómeno de rouleaux y VHS 120) y múltiples lesiones óseas líticas en TC."
  },
  {
    "id": "p2rev_gama_1",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Gammapatías] Paciente de 58 años con diagnóstico reciente de Mieloma Múltiple presenta creatinina sérica de 2,8 mg/dL y proteinuria compuesta predominantemente por cadenas livianas libres monoclonales (proteína de Bence-Jones). ¿Cuál es el mecanismo fisiopatológico principal del 'Riñón de Mieloma' (nefropatía por cilindros)?",
    "opciones": [
      "Glomerulonefritis proliferativa extracapilar por ANCA.",
      "Acumulación y precipitación intratubular distal de cilindros densos (casts) formados por la unión de cadenas livianas libres filtradas con la proteína de Tamm-Horsfall (uromodulina), provocando obstrucción e inflamación tubulointersticial.",
      "Estenosis bilateral de arterias renales.",
      "Infección urinaria por gérmenes desdobladores de urea."
    ],
    "correcta": 1,
    "explicacion": "La causa más frecuente de falla renal en el Mieloma Múltiple es la Nefropatía por Cilindros (Myeloma Cast Nephropathy): las cadenas livianas libres (kappa o lambda) filtradas saturan la endocitosis del túbulo proximal y llegan al túbulo distal, donde se unen a la uromodulina (Tamm-Horsfall) formando cilindros obstructivos."
  },
  {
    "id": "p2rev_gama_2",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Gammapatías] Un paciente de 60 años asintomático sin daño CRAB tiene 15% de células plasmáticas clonales en médula ósea. Según los criterios actualizados del International Myeloma Working Group (SLiM-CRAB), ¿cuál de los siguientes biomarcadores de malignidad ('SLiM') por sí solo lo clasifica inmediatamente como Mieloma Múltiple activo con indicación de tratamiento?",
    "opciones": [
      "Creatinina de 1,1 mg/dL.",
      "Componente M sérico de 1,5 g/dL.",
      "Razón de cadenas livianas libres séricas involucrada/no involucrada (Free Light Chain ratio) ≥ 100 (o infiltración clonal en médula ósea ≥ 60% o > 1 lesión focal > 5 mm en RM).",
      "Hemoglobina de 12,5 g/dL."
    ],
    "correcta": 2,
    "explicacion": "Los 3 biomarcadores de malignidad SLiM que definen Mieloma Múltiple activo aun sin síntomas CRAB son: Sixty (≥ 60% células plasmáticas clonales en MO), Light chains (ratio de cadenas livianas libres involucrada/no involucrada ≥ 100) y MRI (> 1 lesión focal > 5 mm en resonancia magnética)."
  },
  {
    "id": "p2rev_gama_3",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Gammapatías] En el estudio de laboratorio de una gammapatía monoclonal, ¿cuál es el rol fundamental de la Inmunofijación (sérica y urinaria) en comparación con la Electroforesis de Proteínas (EFP) convencional?",
    "opciones": [
      "Mide exclusivamente la albúmina sérica.",
      "Confirmar la naturaleza monoclonal del peak y tipificar exactamente el isotipo de cadena pesada (IgG, IgA, IgM) y cadena liviana (kappa o lambda), teniendo además mayor sensibilidad cuando el componente M es pequeño.",
      "Reemplazar al hemograma.",
      "Evaluar la función hepática."
    ],
    "correcta": 1,
    "explicacion": "La Electroforesis de Proteínas (EFP) detecta y cuantifica el peak monoclonal (habitualmente en la región gamma o beta), mientras que la Inmunofijación utiliza antisueros específicos para confirmar la monoclonalidad e identificar el isotipo exacto (ej. IgG kappa)."
  },
  {
    "id": "p2rev_gama_4",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Gammapatías] Paciente con discrasia de células plasmáticas se presenta con síndrome nefrótico masivo (albuminuria glomerular > 6 g/día), miocardiopatía restrictiva con paredes ventriculares engrosadas y bajo voltaje en el ECG, macroglosia, hepatomegalia y neuropatía autonómica. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "MGUS IgM.",
      "Amiloidosis Primaria de Cadenas Livianas (Amiloidosis AL, confirmada con tinción Rojo Congo con birrefringencia verde manzana a la luz polarizada).",
      "Leucemia mieloide crónica.",
      "Púrpura trombocitopénica inmune."
    ],
    "correcta": 1,
    "explicacion": "A diferencia del riñón de mieloma (que es tubular por cadenas livianas y no da albuminuria masiva en dipstick), la Amiloidosis AL deposita fibrillas amiloides en el glomérulo causando Síndrome Nefrótico severo (con riñones grandes), además de miocardiopatía restrictiva, macroglosia, púrpura periorbitaria ('ojos de mapache') y polineuropatía."
  },
  {
    "id": "p2rev_gama_5",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Revisión Clase Gammapatías] A diferencia del Mieloma Múltiple clásico que produce lesiones óseas puramente osteolíticas (por activación de osteoclastos vía RANKL e inhibición de osteoblastos vía DKK1), un paciente que se presenta con Polineuropatía periférica motora-sensitiva, Organomegalia, Endocrinopatía, Gammapatía Monoclonal (lambda) y cambios Cutáneos (Síndrome POEMS) se caracteriza radiológicamente por presentar lesiones óseas:",
    "opciones": [
      "Osteoescleróticas (presentes en > 95% de los casos de síndrome POEMS).",
      "Exclusivamente articulares.",
      "Sin alteración ósea.",
      "Necrosis avascular de cadera aislada."
    ],
    "correcta": 0,
    "explicacion": "El Síndrome POEMS (también llamado mieloma osteoesclerótico, mediado por sobreproducción de VEGF y cadenas livianas lambda) se caracteriza en el 95-97% de los casos por lesiones óseas osteoescleróticas o mixtas."
  },
  {
    "id": "clase_t20_01",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Una mujer de 68 años asintomática presenta en exámenes de rutina un gap proteico levemente elevado. La electroforesis e inmunofijación sérica demuestran una proteína monoclonal IgG kappa de 1,1 g/dL, con relación de cadenas livianas libres kappa/lambda de 1,15 (normal). Hemograma, calcio, función renal e imágenes óseas son normales, y el estudio medular muestra 4% de células plasmáticas clonales. ¿Cuál es el diagnóstico, riesgo de progresión y seguimiento correcto?",
    "opciones": [
      "Mieloma múltiple smoldering; riesgo de progresión de 10% anual los primeros 5 años; requiere control hematológico cada 3 meses y bifosfonatos profilácticos.",
      "MGUS de alto riesgo por corresponder al isotipo IgG; riesgo de progresión de 5% anual; se recomienda iniciar esquema VRd en dosis reducidas.",
      "MGUS de bajo riesgo (proteína M <1,5 g/dL, isotipo IgG y relación de cadenas livianas normal); riesgo de progresión de ~1% anual hacia MM; no requiere tratamiento y, si sigue estable a los 6 meses, se controla cada 2 a 3 años.",
      "MGUS IgG con riesgo preferente de evolución hacia macroglobulinemia de Waldenström; no requiere controles adicionales una vez confirmada la ausencia de anemia."
    ],
    "correcta": 2,
    "explicacion": "La MGUS es una condición premaligna asintomática definida por proteína M <3 g/dL, <10% de células plasmáticas clonales en médula ósea y ausencia de daño orgánico. Su riesgo de progresión es de ~1% anual (las no-IgM como IgG/IgA progresan principalmente a MM; las IgM a Waldenström, AL o linfoma). No requiere tratamiento. La MGUS de bajo riesgo (proteína M <1,5 g/dL, isotipo IgG y relación de cadenas livianas normal [0,25-1,65]) se controla a los 6 meses y, si permanece estable, cada 2 a 3 años (las de riesgo intermedio/alto requieren seguimiento anual)."
  },
  {
    "id": "clase_t20_02",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Un hombre de 63 años asintomático es estudiado por hiperproteinemia incidental. Presenta una proteína M IgA lambda de 3,5 g/dL, razón de cadenas livianas comprometida/no comprometida de 14 y 26% de células plasmáticas clonales en médula ósea. Su hemoglobina es 13,0 g/dL, calcio 9,5 mg/dL, creatinina 0,9 mg/dL (VFG 84 mL/min) y tanto la TAC de baja dosis como la RM de cuerpo entero descartan lesiones líticas o focales. ¿Cuál es el diagnóstico y su perfil de progresión?",
    "opciones": [
      "Gammapatía monoclonal de significado incierto (MGUS) de riesgo intermedio, con un riesgo constante de progresión de 1% anual durante toda la evolución.",
      "Mieloma múltiple smoldering (latente), cuyo riesgo de progresión a MM sintomático es de 10% anual los primeros 5 años, 3% anual los siguientes 5 años y 1% anual desde los 10 años (promedio 4,8 años), requiriendo seguimiento estrecho.",
      "Mieloma múltiple sintomático activo por superar 3 g/dL de proteína M y 10% de plasmocitos medulares, con indicación inmediata de quimioterapia sistémica.",
      "Gammapatía monoclonal de significado renal (GMSR), requiriendo biopsia renal obligatoria e inicio inmediato de inhibidores de proteasoma junto a nefrología."
    ],
    "correcta": 1,
    "explicacion": "El mieloma múltiple smoldering (latente/asintomático) se define por 10-60% de células plasmáticas clonales en médula ósea y/o proteína M >3 g/dL en AUSENCIA de daño orgánico (CRAB) y de marcadores de malignidad (>60% MO, razón CLL ≥100, lesiones focales en RM). Su característica clínica clave es un riesgo de progresión mucho mayor que la MGUS: 10% anual durante los primeros 5 años, luego 3% anual durante los siguientes 5 años y finalmente 1% anual a partir de los 10 años, transformándose en promedio a los 4,8 años."
  },
  {
    "id": "clase_t20_03",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Un varón de 70 años consulta por dolor lumbar progresivo de 5 meses que aumenta con el movimiento y cede en la noche, con una radiografía lumbar previa informada como normal. Ingresa con Hb 9,2 g/dL (con fenómeno de rouleaux), VHS 88 mm/h, creatinina 2,4 mg/dL (VFG 29 mL/min), calcio total 11,6 mg/dL, proteína M IgG kappa de 3,8 g/dL y 38% de células plasmáticas clonales en médula ósea. Respecto a los criterios CRAB y el estudio óseo hospitalario, ¿cuál afirmación es correcta?",
    "opciones": [
      "Solo cumple criterio de anemia y el examen hospitalario de elección para detectar lesiones óseas en el mieloma es la densitometría ósea de columna y cadera.",
      "La creatinina de 2,4 mg/dL no alcanza el umbral CRAB renal (que exige >3,0 mg/dL) y debe solicitarse una TAC de cuerpo entero con contraste yodado endovenoso.",
      "La radiografía lumbar normal descarta de forma confiable el compromiso óseo en mieloma múltiple, por lo que no se justifica solicitar estudios imagenológicos adicionales.",
      "Cumple criterios CRAB de hipercalcemia (>11 mg/dL), falla renal (Cr >2 mg/dL o VFG <40) y anemia (Hb <10 g/dL); en el hospital se prefiere una TAC de cuerpo entero de baja dosis sin contraste (o RM/PET-CT), descartándose la densitometría por el predominio osteolítico sin respuesta osteoblástica."
    ],
    "correcta": 3,
    "explicacion": "Los criterios CRAB exactos revisados en clase son: Hipercalcemia >11 mg/dL, Falla renal con VFG <40 mL/min o creatinina >2 mg/dL, Anemia con Hb <10 g/dL, y 1 o más lesiones líticas >5 mm en Rx, TAC o PET-CT. La radiografía puede ser normal en etapas iniciales; a nivel hospitalario se recomienda TAC de cuerpo entero de baja dosis SIN contraste (alta sensibilidad y evita nefrotoxicidad en pacientes con falla renal) o RM/PET-CT. La densitometría ósea NO es útil para detectar lesiones focales ni etapificar MM porque existe activación osteoclástica con supresión osteoblástica."
  },
  {
    "id": "clase_t20_04",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Un hombre de 46 años es diagnosticado con mieloma múltiple sintomático IgG lambda. Se efectúa biopsia y aspirado de médula ósea, citometría de flujo y estudio genético por FISH para estratificación pronóstica según R-ISS. Respecto a la evaluación diagnóstica y los factores pronósticos enseñados en clase, ¿cuál aseveración es correcta?",
    "opciones": [
      "Las células plasmáticas expresan característicamente CD38 y CD138 con restricción de cadena liviana, el FISH permite detectar alteraciones de alto riesgo como t(4;14), t(14;16) y del(17p) (compromiso de TP53), y el debut antes de los 50 años se asocia paradójicamente a enfermedad más agresiva.",
      "La citometría de flujo en sangre periférica reemplaza al estudio de médula ósea para cuantificar la carga tumoral de células plasmáticas en todos los casos de mieloma.",
      "El cariotipo convencional detecta mayor porcentaje de anomalías genéticas que el FISH en mieloma múltiple, y la presencia de t(11;14) contraindica el uso de venetoclax en recaída.",
      "La edad menor de 50 años garantiza un mieloma de bajo riesgo con mejor sobrevida que en mayores de 60 años, haciendo innecesario solicitar albúmina, LDH y beta-2 microglobulina."
    ],
    "correcta": 0,
    "explicacion": "El estudio de médula ósea es obligatorio en TODOS los pacientes con sospecha de MM; la citometría de flujo confirma clonalidad (restricción kappa o lambda y marcadores CD38/CD138), pero no es el método de elección para cuantificar el compromiso medular. El FISH tiene mucha mayor sensibilidad que el cariotipo convencional y permite identificar alteraciones de alto riesgo del R-ISS: t(4;14), t(14;16) y del(17p) (pérdida de TP53), además de t(11;14) que abre opción a venetoclax en recaída. Paradójicamente, quienes debutan antes de los 50 años suelen presentar alteraciones de mayor riesgo y un MM más agresivo."
  },
  {
    "id": "clase_t20_05",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Un hombre de 73 años con antecedente de gammapatía monoclonal IgM en observación consulta en urgencias por 5 días de cefalea intensa, visión borrosa bilateral, somnolencia, parestesias distales y dos episodios de epistaxis abundante. El fondo de ojo muestra hemorragias retinianas y el laboratorio evidencia Hb 9,8 g/dL, proteínas totales 11,8 g/dL y albúmina 3,2 g/dL. ¿Cuál es la complicación aguda y la intervención urgente prioritaria?",
    "opciones": [
      "Síndrome de lisis tumoral espontáneo secundario a mieloma múltiple IgM; requiere hiperhidratación, alopurinol y hemodiálisis inmediata.",
      "Compresión medular aguda por plasmocitoma solitario; requiere radioterapia localizada de urgencia como único tratamiento definitivo.",
      "Síndrome de hiperviscosidad secundario a macroglobulinemia de Waldenström (paraproteína IgM), que constituye una emergencia médica con indicación de plasmaféresis urgente.",
      "Anemia sintomática severa en gammapatía monoclonal de significado renal; requiere transfusión inmediata de 3 unidades de glóbulos rojos para revertir la isquemia retiniana."
    ],
    "correcta": 2,
    "explicacion": "La macroglobulinemia de Waldenström es un linfoma indolente caracterizado por paraproteína monoclonal IgM (el MM IgM es sumamente infrecuente, ~0,5%). El exceso de IgM puede desencadenar un síndrome de hiperviscosidad (cefalea, visión borrosa, hemorragia retiniana, somnolencia, parestesias, epistaxis, riesgo de ACV o SCA), el cual es una urgencia médica que requiere PLASMAFÉRESIS urgente (transfundir glóbulos rojos empeoraría la hiperviscosidad). El tratamiento sistémico de la enfermedad se reserva generalmente para casos sintomáticos."
  },
  {
    "id": "clase_t20_06",
    "temaId": 20,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 20 - Mieloma Múltiple y Gammapatías] Una mujer de 67 años con mieloma múltiple sintomático, obesidad, antecedente de trombosis venosa profunda previa y falla renal severa (VFG 18 mL/min) iniciará terapia sistémica con un esquema basado en bortezomib, un inmunomodulador (lenalidomida ajustada o talidomida) y dexametasona. No presenta lesiones líticas evidentes en la TAC inicial. Respecto a la prevención de complicaciones, ¿cuál conducta es correcta?",
    "opciones": [
      "Se puede omitir la terapia antirresortiva ósea por no tener lesiones líticas visibles y basta con aspirina 100 mg/día como tromboprofilaxis en cualquier paciente que reciba inmunomoduladores.",
      "Debe recibir terapia antirresortiva ósea de todas formas —prefiriéndose denosumab por la falla renal severa en lugar de bifosfonatos—, tromboprofilaxis anticoagulante (TACO o HBPM ajustada) por tener >1 factor de riesgo trombótico con inmunomodulador, y profilaxis antiinfecciosa (como aciclovir) por el alto riesgo en los primeros 2 meses.",
      "Debe administrarse ácido zoledrónico en dosis estándar cada 4 semanas pese a la falla renal severa para acelerar la recuperación renal, sin necesidad de profilaxis antiviral.",
      "Dado que tiene falla renal severa y ausencia de lesiones líticas, debe tratarse inicialmente con rituximab en monoterapia y diferir la terapia antimieloma hasta normalizar la creatinina."
    ],
    "correcta": 1,
    "explicacion": "En el MM sintomático: 1) TODOS los pacientes deben recibir terapia ósea antirresortiva aunque no tengan lesiones líticas evidentes —habitualmente bifosfonatos (pamidronato o zoledronato), prefiriéndose el anticuerpo monoclonal denosumab en pacientes con falla renal severa—; 2) quienes reciben lenalidomida o talidomida requieren tromboprofilaxis: con 0-1 factor de riesgo basta AAS, pero con >1 factor de riesgo se indica anticoagulación (HBPM o TACO); y 3) las infecciones (neumococo, gram negativos, herpes zóster) son especialmente peligrosas en los primeros 2 meses de terapia, falla renal y recaída, indicándose profilaxis con aciclovir, vacunas y cobertura para P. jirovecii. (Rituximab se usa en clones IgM, como GMSR IgM)."
  },
  {
    "id": "pauta_35",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "35. En relación a un escenario en el cual se diagnostica una infección del tracto urinario alto, con síntomas y orina completa compatible. En el urocultivo se aísla una K. pneumoniae BLEE (+), que además es resistente a Ertapenem. ¿Cuál sería el mecanismo de resistencia más probable relacionado a Ertapenem?",
    "opciones": [
      "Sobre expresión de Bombas de eflujo",
      "Producción de Betalactamasas de espectro extendido (BLEE)",
      "Pérdida o alteración de Porinas",
      "Producción de carbapenemasas"
    ],
    "correcta": 2,
    "explicacion": "Según pauta oficial: En enterobacterales productores de BLEE (o AmpC), la resistencia selectiva a ertapenem (manteniendo muchas veces sensibilidad a imipenem/meropenem) suele deberse a la combinación de la BLEE con pérdida o alteración de porinas de membrana externa (ej. OmpK35/OmpK36)."
  },
  {
    "id": "pauta_36",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "36. Desde el punto de vista del control de infecciones, los elementos móviles cumplen un rol muy relevante en la diseminación de resistencia, de las siguientes son ejemplos de resistencia a través de elementos móviles:",
    "opciones": [
      "Complejo Acinetobacter baumannii resistente a la ampicilina",
      "E. coli resistente a vancomicina",
      "K. pneumoniae productor de carbapenemasas tipo KPC",
      "Todas las anteriores"
    ],
    "correcta": 2,
    "explicacion": "K. pneumoniae productora de KPC disemina su gen (blaKPC) a través de transposones (Tn4401) contenidos en plásmidos conjugativos (elementos genéticos móviles). Las opciones A y B corresponden a resistencias intrínsecas/naturales."
  },
  {
    "id": "pauta_37",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "37. De los siguientes agentes, ¿cuáles son potenciales productores de betalactamasas tipo AmpC inducibles?",
    "opciones": [
      "Enterobacter cloacae",
      "Klebsiella aerogenes",
      "Citrobacter freundii",
      "Todas las anteriores."
    ],
    "correcta": 3,
    "explicacion": "El grupo HECKYes / SPACE (Enterobacter cloacae, Klebsiella aerogenes [ex Enterobacter aerogenes], Citrobacter freundii, Serratia marcescens, Morganella morganii, Providencia) posee betalactamasas cromosómicas tipo AmpC inducibles."
  },
  {
    "id": "pauta_38",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "38. De los siguientes agentes antibacterianos, ¿cuál o cuáles son inestables a las betalactamasas de tipo AmpC inducibles?",
    "opciones": [
      "Ceftriaxona",
      "Cefazolina",
      "Ampicilina",
      "Todas las anteriores."
    ],
    "correcta": 3,
    "explicacion": "Las betalactamasas AmpC hidrolizan penicilinas (ampicilina), cefalosporinas de 1ª (cefazolina), 2ª y 3ª generación (ceftriaxona/cefotaxima/ceftazidima) y aztreonam. Cefepime y los carbapenémicos son estables frente a AmpC."
  },
  {
    "id": "pauta_34",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "34. El concepto de Enterobacterales resistentes a carbapenémicos (ERC) incluye un grupo de agentes con mecanismos de resistencia variable. ¿Cuál de las siguientes alternativas se incluye dentro de esta definición?",
    "opciones": [
      "K. pneumoniae productor de carbapenemasa tipo KPC",
      "E. coli resistente a Ertapenem",
      "K. pneumoniae productor de carbapenemasa tipo VIM",
      "Todas las anteriores."
    ],
    "correcta": 3,
    "explicacion": "La definición de Enterobacterales Resistentes a Carbapenémicos (ERC/CRE) incluye tanto a productores de carbapenemasas (serina-carbapenemasas como KPC o metalo-betalactamasas como VIM/NDM) como a cepas resistentes fenotípicamente a cualquier carbapenémico (incluido ertapenem por BLEE/AmpC + cierre de porinas)."
  },
  {
    "id": "rec1_42",
    "temaId": 21,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - Preg 42] De los siguientes agentes antibacterianos, ¿cuál es INESTABLE (hidrolizado) frente a las betalactamasas de tipo AmpC inducibles?",
    "opciones": [
      "Ceftriaxona",
      "Amikacina",
      "Meropenem",
      "Todas las anteriores"
    ],
    "correcta": 0,
    "explicacion": "Las cefalosporinas de 3ª generación como la Ceftriaxona y Ceftazidima son lábiles (inestables) frente a betalactamasas AmpC; su uso en bacterias del grupo SPACE/HECKYes puede seleccionar mutantes desreprimidos llevando a fracaso terapéutico. Meropenem y Amikacina son estables."
  },
  {
    "id": "clase_t21_01",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] En un paciente hospitalizado con neumonía intrahospitalaria y sospecha de bacilos Gram negativos no fermentadores (*Pseudomonas aeruginosa*), se indica inicialmente ertapenem más vancomicina para 'ampliar cobertura'. De acuerdo con los mecanismos de resistencia intrínseca revisados en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "La vancomicina ejerce efecto sinérgico sobre bacilos Gram negativos al atravesar sus porinas externas, mientras que ertapenem es el carbapenémico con mayor potencia antipseudomónica.",
      "La resistencia de *Pseudomonas aeruginosa* a ertapenem y ceftriaxona es siempre adquirida por plásmidos, por lo que ambos fármacos son válidos en pacientes sin antibióticos previos.",
      "Ceftriaxona y ceftazidima comparten la misma actividad antipseudomónica por pertenecer ambas a las cefalosporinas de tercera generación.",
      "Todos los bacilos Gram negativos son intrínsecamente resistentes a vancomicina porque su gran tamaño molecular le impide atravesar la membrana externa hacia el espacio periplásmico, y *P. aeruginosa* es intrínsecamente resistente a ceftriaxona y a ertapenem (único carbapenémico sin acción antipseudomónica)."
    ],
    "correcta": 3,
    "explicacion": "La resistencia intrínseca (natural, cromosómica y vertical) es constitutiva de cada especie o género. Todos los bacilos Gram negativos son intrínsecamente resistentes a vancomicina porque su gran tamaño molecular le impide cruzar la membrana externa para acceder al espacio periplásmico. Asimismo, *Pseudomonas aeruginosa* es intrínsecamente resistente a las cefalosporinas de 3ª generación clásicas como ceftriaxona (requiriendo cefalosporinas antipseudomónicas como ceftazidima) y al ertapenem, que es el único carbapenémico sin actividad antipseudomónica."
  },
  {
    "id": "clase_t21_02",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Durante la investigación de un brote intrahospitalario de *Klebsiella pneumoniae* multirresistente en una unidad sometida a alta exposición antibiótica continua, se identifica una cepa que porta agrupados y bajo el control de un mismo promotor genes de BLEE, enzimas acetilantes de aminoglucósidos y otros determinantes de resistencia. ¿Qué elemento del genoma móvil explica específicamente la formación de estos *clusters* de *cassettes* genéticos y cuál es el papel de la presión selectiva?",
    "opciones": [
      "Un integrón (integrasa, promotor y sitio de integración para *cassettes* de genes que forma *clusters* de resistencia), cuya selección y perpetuación poblacional exige una presión selectiva antimicrobiana persistente en el tiempo.",
      "Una mutación puntual cromosómica aislada de transmisión estrictamente vertical, la cual confiere ventaja evolutiva estable incluso en ausencia de exposición antibiótica.",
      "Un bacteriófago lítico de acción exclusivamente intracromosómica que se perpetúa únicamente bajo presiones selectivas transitorias y breves.",
      "Un plásmido dependiente del cromosoma huésped incapaz de replicación autónoma, presente en menos del 1% del genoma de *E. coli* y *K. pneumoniae*."
    ],
    "correcta": 0,
    "explicacion": "El genoma accesorio móvil comprende ≥10% del genoma de *E. coli* y *K. pneumoniae* e incluye: 1) plásmidos (DNA circular de replicación autónoma que se transfieren libremente entre bacterias), 2) transposones (movilizan genes entre plásmidos y cromosoma) y 3) integrones (contienen integrasa, promotor y sitio de integración para *cassettes* de genes, formando *clusters* de resistencia bajo el control de un mismo promotor). Las mutaciones puntuales son infrecuentes (1:10⁸) y no dan ventaja sin presión selectiva; una presión transitoria permite reconstituir la flora previa, mientras que una presión selectiva persistente (como en hospitales) consolida poblaciones multirresistentes."
  },
  {
    "id": "clase_t21_03",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] En el urocultivo de un paciente hospitalizado se aísla *Klebsiella pneumoniae* resistente a ceftriaxona, piperacilina/tazobactam, ciprofloxacino, cotrimoxazol y gentamicina (CIM ≥16 µg/mL), pero sensible a amikacina (CIM 16 µg/mL) y a carbapenémicos (ertapenem, imipenem y meropenem). Respecto al patrón discordante entre gentamicina y amikacina y los mecanismos inferidos de este antibiograma, ¿cuál interpretación es correcta?",
    "opciones": [
      "Es un error técnico del laboratorio, ya que la resistencia a gentamicina implica necesariamente resistencia cruzada completa a amikacina dentro de la misma familia farmacológica.",
      "Se explica por la hidrólisis enzimática directa del anillo químico de gentamicina por las mismas BLEE que hidrolizan ceftriaxona, respetando a amikacina.",
      "Es un perfil habitual mediado por enzimas modificantes de aminoglucósidos (acetilación, adenilación o fosforilación, sin hidrólisis), donde amikacina conserva sensibilidad por tener mayor barrera genética; además se infiere BLEE, bombas de flujo y mutación de ADN girasa, sin alteración de porinas frente a carbapenémicos.",
      "Obedece principalmente a una mutación puntual única en la subunidad ribosomal 50S para gentamicina asociada a la producción de una carbapenemasa clase B de baja expresión."
    ],
    "correcta": 2,
    "explicacion": "El mecanismo principal de resistencia a aminoglucósidos (en frecuencia y actividad) son las enzimas modificantes de aminoglucósidos (EMA), que NO producen hidrólisis sino N-acetilación, O-adenilación u O-fosforilación. Como se analizó en el Caso 2 de clase, es muy frecuente observar resistencia a gentamicina con sensibilidad a amikacina, ya que la amikacina posee mayor barrera genética y requiere acumular más mutaciones en las EMA para perder susceptibilidad (el patrón inverso es muy raro). Además, la resistencia a ciprofloxacino orienta a mutación de ADN girasa, las cefalosporinas a BLEE + bombas de flujo, y la sensibilidad a carbapenémicos descarta mutación relevante de porinas o carbapenemasas."
  },
  {
    "id": "clase_t21_04",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Una paciente hospitalizada por pielonefritis aguda presenta urocultivo positivo para *Escherichia coli* informada como 'potencial productora de BLEE', resistente a ampicilina, cefazolina, ceftriaxona, ciprofloxacino y cotrimoxazol. En relación con la clasificación de Ambler y las características de las BLEE enseñadas en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "Las BLEE pertenecen a la clase B de Ambler (metalo-betalactamasas) y suelen mantener alta sensibilidad a aztreonam, constituyendo este el betalactámico de elección.",
      "La BLEE más diseminada es CTX-M (serino-betalactamasa), confiere resistencia a penicilinas, cefalosporinas de 1ª a 3ª generación y aztreonam —manteniendo alta sensibilidad a carbapenémicos— y suele alojarse en plásmidos que además codifican corresistencia a quinolonas, aminoglucósidos y cotrimoxazol.",
      "El informe de 'potencial productor de BLEE' se emite únicamente cuando el laboratorio confirma la enzima por PCR y descarta corresistencia plasmídica a otros antibióticos.",
      "Las enzimas TEM-1, TEM-2 y SHV-1 corresponden a las principales BLEE responsables de hidrolizar cefalosporinas de tercera generación y carbapenémicos en *E. coli*."
    ],
    "correcta": 1,
    "explicacion": "En la clasificación de Ambler, las clases A, C y D son serino-betalactamasas y la clase B corresponde a metalo-betalactamasas. Las BLEE (siendo CTX-M la más frecuente, sobre todo en *E. coli*, *K. pneumoniae*, *K. oxytoca* y *P. mirabilis*) confieren resistencia a penicilinas, cefalosporinas de 1ª, 2ª y 3ª generación y aztreonam, pero son altamente sensibles a carbapenémicos. Suelen portarse en plásmidos que co-transmiten resistencia a quinolonas, aminoglucósidos y TMP-SMX. Como la mayoría de los laboratorios no tamiza directamente BLEE, se asume que cualquier cepa con CIM >2 es potencial productora de BLEE. TEM-1, TEM-2 y SHV-1 son clásicamente betalactamasas de espectro reducido."
  },
  {
    "id": "clase_t21_05",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Un hombre de 62 años hospitalizado por una colección intraabdominal profunda y bacteriemia tiene hemocultivos positivos para *Enterobacter cloacae*. El antibiograma informa sensibilidad a ceftriaxona, cefepime, ertapenem y meropenem, y resistencia a ampicilina y cefazolina. El residente propone tratarlo con ceftriaxona por figurar sensible y tener menor espectro. ¿Cuál es la conducta correcta y su fundamento?",
    "opciones": [
      "Mantener ceftriaxona en dosis habituales, dado que la sensibilidad in vitro en el antibiograma descarta la presencia de betalactamasas inducibles capaces de generar fracaso terapéutico.",
      "Cambiar a amoxicilina/ácido clavulánico, ya que el ácido clavulánico inhibe potentemente las betalactamasas cromosómicas clase C de Ambler en *Enterobacter*.",
      "Asociar cefoxitina a ceftriaxona, pues las cefamicinas reprimen la expresión basal del gen cromosómico AmpC en bacterias del grupo SPACE/HECKY.",
      "Evitar ceftriaxona pese a figurar sensible, porque *E. cloacae* codifica una betalactamasa AmpC (Ambler clase C) cromosómica inducible cuya desrepresión intratratamiento provoca fracaso clínico; debe optarse por un carbapenémico (ertapenem o meropenem) en cuadros graves/colecciones no resueltas o cefepime en pacientes estables y resueltos."
    ],
    "correcta": 3,
    "explicacion": "Las bacterias del grupo SPACE/SPICE y HECKY (*Hafnia alvei*, *Enterobacter cloacae*, *Citrobacter freundii*, *Klebsiella aerogenes*, *Yersinia enterocolitica*) codifican betalactamasas tipo AmpC (Ambler clase C), cromosómicas e inducibles. En ausencia de betalactámicos su expresión vuelve al basal, por lo que aparecen falsamente sensibles a ceftriaxona en el antibiograma; al exponerlas al fármaco (especialmente en alta carga o colecciones), desreprimen masivamente AmpC y fracasa el tratamiento. Aminopenicilinas, cefalosporinas de 1ª, ácido clavulánico y cefoxitina son inductores fuertes y lábiles. Las alternativas betalactámicas seguras son carbapenémicos (ertapenem/meropenem en casos graves/complicados) o cefepime (pobre inductor/más estable en pacientes estables y resueltos)."
  },
  {
    "id": "clase_t21_06",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] En una UCI en Chile se aísla una Klebsiella pneumoniae productora de carbapenemasa resistente a meropenem, imipenem, cefepime y ceftriaxona. El estudio molecular identifica la carbapenemasa que actualmente predomina en Chile, cuya actividad depende de cationes bivalentes (zinc/calcio) y resulta inhibida in vitro por EDTA. ¿A qué clase y enzima corresponde, y qué limitación presenta aztreonam frente a ella?",
    "opciones": [
      "Es una metalo-betalactamasa clase B de Ambler, específicamente tipo NDM (hoy predominante en Chile por sobre KPC); aunque las MBL por sí solas no hidrolizan aztreonam, la bacteria suele ser resistente a aztreonam por coexistencia de otras betalactamasas.",
      "Es una serino-carbapenemasa clase A de Ambler tipo KPC (complejo clonal ST258), la cual requiere cationes bivalentes como cofactor y conserva sensibilidad clínica habitual a cefepime.",
      "Es una carbapenemasa clase D de Ambler tipo OXA-48, que es inhibida por EDTA y constituye la metalo-betalactamasa predominante en Pseudomonas aeruginosa por sobre VIM.",
      "Es una betalactamasa AmpC inducible clase C de Ambler que, al estar codificada en el cromosoma, no representa riesgo de brote ni requiere aislamiento hospitalario."
    ],
    "correcta": 0,
    "explicacion": "Las carbapenemasas se dividen en serino-enzimas (Clase A: KPC, más en enterobacterias, clon ST258; Clase D: tipo OXA como OXA-48) y metalo-betalactamasas o MBL (Clase B: VIM, IMP, NDM), que requieren cationes bivalentes (Zn++/Ca++) como cofactor y son inhibidas por EDTA. Aunque inicialmente predominó KPC en Chile (desde 2012), hoy predomina NDM (y VIM es la MBL más frecuente en Pseudomonas). Las MBL son resistentes a cefalosporinas de 3ª y 4ª generación pero intrínsecamente sensibles a aztreonam; sin embargo, en la clínica suelen resistir a aztreonam porque coexisten otros mecanismos como BLEE."
  },
  {
    "id": "clase_t21_07",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Un paciente hospitalizado con infección urinaria complicada presenta un aislamiento de Klebsiella pneumoniae resistente a ertapenem y meropenem, pero el estudio fenotípico (Carba NP) y molecular para carbapenemasas resulta negativo. Según la epidemiología chilena y los mecanismos de resistencia revisados en clase, ¿cuál es el mecanismo más probable y cómo participan las bombas de flujo en Gram negativos?",
    "opciones": [
      "Las carbapenemasas explican más del 95% de la resistencia a carbapenémicos en Chile, por lo que debe asumirse un error de laboratorio y descartar mecanismos de permeabilidad.",
      "El mecanismo más frecuente es la modificación de la proteína fijadora de penicilina hacia PBP2a, la cual impide la unión de carbapenémicos en enterobacterias.",
      "La alteración o pérdida de porinas de la membrana externa es el mecanismo predominante de resistencia a carbapenémicos en enterobacterias en Chile (por sobre las carbapenemasas), y suele potenciarse con bombas de flujo —habitualmente codificadas en transposones y compuestas por tres proteínas en Gram negativos— que expulsan activamente el antibiótico.",
      "Se debe principalmente a la metilación del ARN ribosomal 50S, que bloquea la entrada pasiva de los carbapenémicos a través de la pared bacteriana."
    ],
    "correcta": 2,
    "explicacion": "Un concepto enfáticamente destacado en clase (marcado como pregunta de prueba) es que en Chile y a nivel global el mecanismo PREDOMINANTE de resistencia a carbapenémicos en enterobacterias es la alteración o pérdida de porinas de la membrana externa (impermeabilidad), incluso por sobre las carbapenemasas enzimáticas puras. Las bombas de flujo (expulsión activa, habitualmente codificadas en transposones; integradas por 3 proteínas en Gram negativos y una ATPasa transmembrana en Gram positivos) suelen actuar asociadas a otros mecanismos para potenciar la exclusión del fármaco."
  },
  {
    "id": "clase_t21_08",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Un paciente presenta un absceso hepático piógeno de 7 cm por Escherichia coli sensible in vitro a amikacina y ceftriaxona, sin posibilidad de drenaje inmediato. Se plantea tratarlo con amikacina en monoterapia aprovechando su sensibilidad en el antibiograma. Según los mecanismos de alteración de la permeabilidad destacados en clase, ¿por qué fracasa habitualmente esta estrategia?",
    "opciones": [
      "Porque las proteínas del material purulento hidrolizan directamente el enlace amida de los aminoglucósidos antes de que alcancen la membrana bacteriana.",
      "Porque el pH ácido propio de los abscesos altera el mecanismo de entrada dependiente de energía requerido por los aminoglucósidos para ingresar a la bacteria, reduciendo drásticamente su eficacia.",
      "Porque Escherichia coli posee resistencia intrínseca natural a todos los aminoglucósidos debido a su membrana externa impermeable.",
      "Porque el ambiente anaerobio del absceso induce la expresión inmediata del plásmido vanA, neutralizando la acción de los aminoglucósidos en la pared celular."
    ],
    "correcta": 1,
    "explicacion": "Dentro de las alteraciones de la permeabilidad (punto explícitamente señalado en clase como pregunta de prueba), los aminoglucósidos requieren un mecanismo de entrada dependiente de energía hacia la bacteria. Los abscesos constituyen medios de pH ácido que alteran esta captación dependiente de energía, lo que explica por qué no deben utilizarse aminoglucósidos en colecciones o abscesos ácidos pese a la sensibilidad in vitro."
  },
  {
    "id": "clase_t21_09",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] Un hombre de 69 años sometido a cirugía abdominal compleja, que recibió múltiples esquemas antibióticos durante 3 semanas de hospitalización, desarrolla una bacteriemia por Enterococcus faecium resistente a vancomicina (VRE). Respecto a la epidemiología en Chile y el mecanismo molecular principal de esta resistencia, ¿cuál alternativa es correcta?",
    "opciones": [
      "El VRE es un problema marginal en Chile comparado con VISA y VRSA, y su resistencia se debe a la hidrólisis enzimática de vancomicina por una betalactamasa clase B.",
      "La resistencia en E. faecium obedece a la pérdida de porinas de la membrana externa que impide el paso de moléculas grandes como vancomicina.",
      "Está mediada por la adquisición del gen mecA, que sustituye la PBP tradicional por una PBP2a incapaz de fijar glucopéptidos.",
      "El VRE es actualmente el gran problema de resistencia en Gram positivos en Chile (asociado a presión antibiótica hospitalaria y cirugía), y su mecanismo más frecuente es el plásmido vanA, que reemplaza el extremo terminal D-alanina-D-alanina del precursor de peptidoglicano por D-alanina-D-lactato, impidiendo la unión de vancomicina y teicoplanina."
    ],
    "correcta": 3,
    "explicacion": "En Chile, el gran problema de resistencia en Gram positivos es el Enterococcus faecium resistente a vancomicina (VRE), emergente en contextos intrahospitalarios por alta presión antibiótica y cirugías (en cambio, el impacto de MRSA ha disminuido notablemente en Chile y VISA/VRSA son poco relevantes). Su mecanismo corresponde a modificación del sitio blanco (alteración de precursores de la pared): el plásmido vanA (más frecuente) codifica proteínas que sintetizan D-alanina-D-lactato en lugar de D-alanina-D-alanina al final del precursor de peptidoglicano, bloqueando la unión de vancomicina y teicoplanina."
  },
  {
    "id": "clase_t21_10",
    "temaId": 21,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 21 - Mecanismos de Resistencia] En el estudio de los mecanismos de resistencia por modificación del sitio blanco y dianas ribosomales revisados en clase, ¿cuál de las siguientes correlaciones es completamente correcta?",
    "opciones": [
      "MRSA: gen mecA que codifica la enzima modificada PBP2a; quinolonas: mutación de ADN girasa y topoisomerasa IV; cotrimoxazol: mutación de dihidropteroato sintasa y dihidrofolato reductasa; linezolid y macrólidos: alteración de la subunidad ribosomal 50S.",
      "MRSA: plásmido vanA que produce D-Ala-D-Lactato; quinolonas: hidrólisis por BLEE; cotrimoxazol: pérdida de porinas; linezolid y aminoglucósidos: alteración de la subunidad ribosomal 30S.",
      "MRSA: pérdida de porinas de membrana externa; quinolonas: desmetilación de adenina en ARNr 50S; aminoglucósidos: mutación única en subunidad 30S como mecanismo predominante; tetraciclinas: alteración de dihidrofolato reductasa.",
      "MRSA: betalactamasa inducible cromosómica tipo AmpC; quinolonas: modificación de PBP2a; cotrimoxazol: mutación de ADN girasa; macrólidos y tetraciclinas: inhibición de la subunidad ribosomal 30S."
    ],
    "correcta": 0,
    "explicacion": "Cada correlación del enunciado correcto coincide exactamente con lo expuesto en clase: en MRSA la resistencia a betalactámicos (oxacilina) ocurre por el gen mecA que codifica la PBP2a (modificación de enzima blanco); en quinolonas por mutaciones cromosómicas de ADN girasa y topoisomerasa IV; en sulfonamidas/trimetoprim por mutaciones de dihidropteroato sintasa y dihidrofolato reductasa respectivamente; y en síntesis proteica, la subunidad 50S es diana de macrólidos, lincosamidas, cloranfenicol y oxazolidinonas (linezolid), mientras que la subunidad 30S es diana de aminoglucósidos, tetraciclinas y glicilciclinas (siendo la resistencia ribosomal poco común en aminoglucósidos porque tienen múltiples sitios de unión)."
  },
  {
    "id": "examen2022_18_miocardiopatias",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 18] ¿Cuáles son los 3 grandes síndromes o fenómenos que explican la morbimortalidad en pacientes con miocardiopatías?",
    "opciones": [
      "Fenómenos tromboembólicos, síndrome anginoso y arritmias",
      "Arritmias, insuficiencia cardíaca y síncope cardiogénico",
      "Arritmias, fenómenos tromboembólicos e insuficiencia cardíaca",
      "Insuficiencia cardíaca, síndrome coronario agudo y síndrome hipertensivo"
    ],
    "correcta": 2,
    "explicacion": "La tríada clásica de morbimortalidad en las miocardiopatías (dilatada, hipertrófica, restrictiva) comprende: Insuficiencia cardíaca progresiva, Arritmias (muerte súbita / FA) y Fenómenos tromboembólicos."
  },
  {
    "id": "uv2021_p2_q50",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P50] Con respecto a los eventos fisiopatológicos que pueden evidenciarse en la insuficiencia cardíaca. ¿Cuál de los siguientes NO corresponde?",
    "opciones": [
      "Remodelado del ventrículo izquierdo",
      "Disminución la hipertrofia",
      "Generación de apoptosis",
      "Activación neurohomornal SNS"
    ],
    "correcta": 1,
    "explicacion": "En la insuficiencia cardíaca se produce activación neurohormonal (SNS/SRAA), remodelado ventricular adverso, *aumento* de la hipertrofia miocitaria (no disminución) y apoptosis/fibrosis miocárdica."
  },
  {
    "id": "uv2021_p2_q51",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P51] En un paciente que consulta por disminución de su CF, actualmente NYHA II, con bendopnea y fatiga. ¿Cuáles serían los exámenes que ud. Realizaría de forma dirigida?",
    "opciones": [
      "Electrocardiograma, radiografía de tórax, ProBNP, ecocardiograma transtorácico, exámenes generales de laboratorio",
      "Electrocardiograma, Cateterismo cardíaco, ProBNP, ecocardiograma transtorácico, exámenes generales de laboratorio",
      "Electrocardiograma, radiografía de tórax, biopsia endomicárdica, ecocardiograma transtorácico, exámenes generales de laboratorio",
      "Electrocardiograma, radiografía de tórax, ProBNP, resonancia nuclear cardíaca, exámenes generales de laboratorio"
    ],
    "correcta": 0,
    "explicacion": "El estudio diagnóstico inicial dirigido en sospecha de insuficiencia cardíaca incluye ECG, radiografía de tórax, péptidos natriuréticos (BNP/NT-proBNP), ecocardiograma transtorácico y laboratorio general. Cateterismo, biopsia endomicárdica y RM cardíaca se reservan para indicaciones seleccionadas."
  },
  {
    "id": "uv2021_p2_q75",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P75] Paciente 65 años hipertenso con antecedente de cardiopatía coronaria y ecocardiograma que evidencia fracción de eyección 30% consulta por disnea a mínimo esfuerzo asociado a tos con esputo asalmonado, PA 180/95 mmhg FC 95 x' saturando ambiental 83% afebril. Al examen físico estertores bilaterales con murmullo disminuido en las bases, yugulares ungurgitadas, soplo cardiaco holosistólico irradiado a la axila. EKG ritmo sinusal Q en pared anterior lateral. Cuál es la aseveración correcta:",
    "opciones": [
      "El paciente está cursando un infarto agudo al miocardio por lo que debe recibir una angioplastia primaria",
      "Se solicita BNP (Péptido natriurético) valor 95 Pg lo que confirma edema pulmonar cardiogénico",
      "La causa más probable del edema pulmonar es la insuficiencia mitral",
      "Es necesario medir la Presión de enclavamiento capilar pulmonar para definir diagnóstico"
    ],
    "correcta": 2,
    "explicacion": "Presenta edema pulmonar agudo cardiogénico (esputo asalmonado, estertores bilaterales, hipoxemia, ingurgitación yugular, FEVI 30%) con soplo holosistólico irradiado a la axila característico de insuficiencia mitral (agravada por crisis hipertensiva 180/95). Un BNP de 95 pg/mL (<100) descartaría en vez de confirmar EPA cardiogénico; las ondas Q sugieren infarto previo sin SDST agudo; y no se requiere medir PCP por cateterismo derecho para el diagnóstico."
  },
  {
    "id": "pauta2025_q28",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P28] Paciente cómodo en reposo, pero una actividad física menor a la habitual produce síntomas de insuficiencia cardíaca (IC). ¿Cómo se clasificaría según la Clasificación Funcional de la NYHA?",
    "opciones": [
      "Tipo I.",
      "Tipo II.",
      "Tipo III.",
      "Ninguna de las anteriores ya que pertenece a la clasificación de la ACC/AHA."
    ],
    "correcta": 2,
    "explicacion": "En la clasificación NYHA: I sin limitación, II síntomas con actividad habitual, III cómodo en reposo pero síntomas con actividad menor a la habitual, IV síntomas en reposo."
  },
  {
    "id": "pauta2025_q29",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P29] Paciente acude a CESFAM donde refiere síntomas de insuficiencia cardíaca. ¿Qué elementos se deben buscar al examen físico que aumenten la posibilidad de que tenga IC? i. Cardiomegalia ii. Ruido S3 iii. Hepatomegalia iv. Taquipnea",
    "opciones": [
      "Sólo i y ii.",
      "Sólo i, ii y iv.",
      "Sólo i, iii y iv.",
      "Sólo i, ii y iii."
    ],
    "correcta": 3,
    "explicacion": "El tercer ruido (S3), el desplazamiento del choque de la punta (cardiomegalia) y la hepatomegalia/congestión venosa son signos físicos con alto cociente de probabilidad positivo para IC, mientras que la taquipnea es inespecífica."
  },
  {
    "id": "pauta2025_q30",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P30] Se realiza diagnóstico de Insuficiencia cardíaca con Fracción de eyección Reducida a su paciente ¿Cuál de los siguientes medicamentos debería comenzar a utilizar?",
    "opciones": [
      "Carvedilol.",
      "Amlodipino.",
      "Furosemida.",
      "Sacubitrilo"
    ],
    "correcta": 0,
    "explicacion": "Carvedilol es un betabloqueador pilar de primera línea que reduce mortalidad en ICFEr. Sacubitrilo NO existe ni se administra como monoterapia (requiere ir combinado con valsartán como ARNI), aunque si el reconstructor abrevió \"Sacubitrilo/Valsartán\" habría dos opciones válidas. Furosemida solo alivia congestión y amlodipino no modifica sobrevida."
  },
  {
    "id": "pauta2025_q31",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P31] Ante la presentación de un paciente con sospecha de insuficiencia cardíaca aguda, ¿qué es lo primero que se debe realizar?",
    "opciones": [
      "Descartar que presente insuficiencia respiratoria.",
      "Descartar que presente un shock cardiogénico.",
      "Buscar las causas de su insuficiencia cardíaca aguda.",
      "Ninguno de las anteriores."
    ],
    "correcta": 1,
    "explicacion": "En la fase inmediata de la IC aguda (guías ESC) la primera evaluación crítica es descartar shock cardiogénico (junto con insuficiencia respiratoria grave) para definir soporte circulatorio/ventilatorio inmediato antes de estudiar gatillantes."
  },
  {
    "id": "pauta2025_q32",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P32] Un paciente que se presenta clínicamente como “oligúrico, con confusión mental, sudoroso, reflujo hepatoyugular (+) y estertores pulmonares”, se define como:",
    "opciones": [
      "Caliente húmedo",
      "Caliente seco",
      "Frío seco",
      "Frío húmedo"
    ],
    "correcta": 3,
    "explicacion": "Oliguria, confusión y sudoración indican hipoperfusión (\"frío\"), mientras que reflujo hepatoyugular positivo y crepitaciones indican congestión (\"húmedo\"): perfil Stevenson Frío-Húmedo (peor pronóstico)."
  },
  {
    "id": "pauta2025_q33",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P33] ¿Cuál de las siguientes corresponde a una etiología de IC aguda?",
    "opciones": [
      "Arritmias.",
      "TEP",
      "Emergencia hipertensiva",
      "Todas las anteriores."
    ],
    "correcta": 3,
    "explicacion": "Siguiendo la nemotecnia CHAMPIT de causas precipitantes de IC aguda, todas las mencionadas (arritmias, TEP, emergencia hipertensiva) son etiologías clásicas."
  },
  {
    "id": "moodle422_q46_ic_alcohol",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P46] Efecto cardiovascular más frecuente del alcoholismo crónico:",
    "opciones": [
      "Cardiomiopatía dilatada irreversible",
      "Cardiomiopatía restrictiva",
      "Cardiomiopatía dilatada reversible",
      "Pericarditis constrictiva",
      "Cardiomiopatía hipertrófica obstructiva"
    ],
    "correcta": 2,
    "explicacion": "El abuso crónico de alcohol provoca miocardiopatía dilatada tóxica potencialmente reversible con la abstinencia sostenida y terapia estándar de IC-FEr."
  },
  {
    "id": "preg2_q52_52",
    "temaId": 22,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P52] ¿Cuáles son los fármacos de la insuficiencia cardíaca que han demostrado disminuir la morbilidad?",
    "opciones": [
      "ARAII - Diuréticos - Antagonistas de los receptores de mineralocorticoides - betabloqueadores - Digoxina",
      "Ivabradina - Inhibidor del receptor de angiotensina neprilisina - Antagonistas de los receptores de mineralocorticoides - betabloqueadores",
      "IECA - digoxina - Antagonistas de los receptores de mineralocorticoides - betabloqueadores - dapagliflozina/empagliflozina",
      "IECA - Inhibidor del receptor de angiotensina neprilisina - Antagonistas de los receptores de mineralocorticoides - betabloqueadores - dapagliflozina/empagliflozina"
    ],
    "correcta": 3,
    "explicacion": "Los 4 pilares modificadores de morbimortalidad en ICFEr son IECA/ARNI, betabloqueadores, ARM e iSGLT2 (dapagliflozina/empagliflozina)."
  },
  {
    "id": "clase_t22_01",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Hombre de 66 años, hipertenso y con antecedente de infarto antiguo, consulta por disnea de esfuerzos y ortopnea de 3 meses de evolución. Al examen físico presenta ingurgitación yugular, tercer ruido (R3) y crépitos bibasales. El ecocardiograma Doppler informa una fracción de eyección del ventrículo izquierdo (FEVI) de 49%. Según la actualización de las guías ESC 2026 revisadas en clases, ¿cómo se clasifica correctamente este paciente?",
    "opciones": [
      "Insuficiencia cardíaca con fracción de eyección levemente reducida (IC-FElr), por ubicarse en el rango intermedio entre 41% y 49%.",
      "Insuficiencia cardíaca con fracción de eyección reducida (IC-FEr), ya que el umbral actual es FEVI < 50% al eliminarse la categoría intermedia.",
      "Insuficiencia cardíaca con fracción de eyección preservada (IC-FEp), requiriendo demostrar presiones de llenado elevadas para confirmar el fenotipo.",
      "Pre-insuficiencia cardíaca (Estadio B), pues aún debe demostrarse sobrecarga hemodinámica invasiva mediante cateterismo cardíaco derecho."
    ],
    "correcta": 1,
    "explicacion": "En la actualización ESC 2026 se eliminan las categorías intermedias (en particular la IC-FElr, 41–49%), dejando únicamente dos fenotipos: IC-FEr con FEVI < 50% (por ejemplo, 49% corresponde a IC-FEr) e IC-FEp con FEVI ≥ 50% (50% corresponde a IC-FEp). Además, el paciente cumple criterios clínicos de Framingham con síntomas francos, correspondiendo a Estadio C (IC sintomática)."
  },
  {
    "id": "clase_t22_02",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Mujer de 72 años con obesidad mórbida (IMC 39 kg/m²), fibrilación auricular crónica y enfermedad renal crónica G3b consulta por disnea progresiva y ahogo al agacharse para amarrarse los zapatos (bendopnea). Respecto al valor diagnóstico de los hallazgos clínicos y exámenes iniciales en IC, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Un ECG completamente normal excluye de forma definitiva la insuficiencia cardíaca, evitando la necesidad de solicitar péptidos natriuréticos.",
      "La bendopnea es patognomónica de insuficiencia cardíaca izquierda y nunca se confunde en pacientes con gran volumen abdominal.",
      "El BNP y el NT-proBNP tienen un alto valor predictivo negativo (análogo al dímero D en TEP), pero se elevan con la edad, FA y ERC y disminuyen en la obesidad.",
      "El ecocardiograma Doppler es un requisito indispensable para establecer el diagnóstico clínico inicial de IC antes de iniciar cualquier estudio o manejo."
    ],
    "correcta": 2,
    "explicacion": "BNP y NT-proBNP destacan por su alto valor predictivo negativo (un valor muy bajo hace muy improbable la IC), aunque existen factores confundentes clave: suben con la edad, fibrilación auricular y ERC, y bajan en la obesidad. Un ECG normal reduce la probabilidad pero no excluye IC; la bendopnea orienta fuertemente a IC en delgados pero puede confundirse por compresión diafragmática en gran volumen abdominal; y el ecocardiograma no es indispensable para el diagnóstico clínico inicial sino para afinar etiología, fenotipo y terapia."
  },
  {
    "id": "clase_t22_03",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Un hombre de 62 años con IC-FEr de reciente diagnóstico (FEVI 34%), sin angina ni probabilidad pretest alta de enfermedad coronaria, presenta marcada hipertrofia concéntrica en el ecocardiograma que hace sospechar amiloidosis cardíaca. ¿Qué estrategia de monitorización objetiva y estudio etiológico se ajusta mejor a las recomendaciones de la clase?",
    "opciones": [
      "Monitorizar la respuesta funcional con test de marcha de 6 minutos y peso corporal diario en casa, y estudiar amiloidosis con cadenas livianas, inmunofijación y cintigrafía ósea.",
      "Evaluar la capacidad funcional objetiva mediante un test de esfuerzo convencional e indicar coronariografía universal de rutina solo por presentar FEVI < 35%.",
      "Controlar exclusivamente con NT-proBNP semanal en el sistema público y realizar biopsia endomiocárdica de entrada antes de exámenes no invasivos.",
      "Solicitar resonancia magnética cardíaca como único estudio de amiloidosis y diferir la búsqueda de déficit de hierro hasta que exista anemia severa."
    ],
    "correcta": 0,
    "explicacion": "Las herramientas objetivas para monitorizar la respuesta terapéutica en IC incluyen el test de marcha de 6 minutos (que mide capacidad funcional objetiva, a diferencia del test de esfuerzo orientado a isquemia), peso diario en casa, ecocardiograma de control y NT-proBNP (limitado en uso seriado público por su costo). Para amiloidosis se piden cadenas livianas, inmunofijación y cintigrafía ósea. La coronariografía no es universal solo por FEVI baja, la biopsia solo si cambia conducta, y el déficit de hierro (ferritina y saturación de transferrina) debe buscarse siempre."
  },
  {
    "id": "clase_t22_04",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Hombre de 70 años con IC-FEr en tratamiento crónico ingresa a urgencias tras 48 horas de fiebre y tos productiva, evolucionando con disnea en reposo. Presenta PA 84/52 mmHg, FC 124 lpm, SatO₂ 89% ambiental, extremidades frías, confusión, oliguria, lactato 4,8 mmol/L, ingurgitación yugular y crépitos bilaterales hasta campos medios. ¿Cuál es su perfil hemodinámico de Stevenson y conducta prioritaria?",
    "opciones": [
      "Perfil B (caliente-húmedo); administrar furosemida IV y nitroglicerina IV en sala de observación sin necesidad de monitorización invasiva.",
      "Perfil L (frío-seco); suspender los diuréticos y administrar cargas rápidas de cristaloides para corregir la hipotensión y la oliguria.",
      "Perfil A (caliente-seco); ajustar su terapia médica fundamental oral y derivar a control precoz ambulatorio en Atención Primaria.",
      "Perfil C (frío-húmedo); trasladar a unidad monitorizada/UPC, evaluar shock cardiogénico, buscar y tratar el gatillante infeccioso (CHAMPIT) y considerar soporte vasoactivo."
    ],
    "correcta": 3,
    "explicacion": "La coexistencia de congestión (ingurgitación yugular, crépitos) e hipoperfusión (frialdad distal, oliguria, confusión, hipotensión y lactato elevado) define el Perfil C (frío-húmedo), que exige unidad monitorizada y evaluación de shock cardiogénico. La infección (I en CHAMPIT) descompensa la IC mediante mediadores inflamatorios (PAMPs/DAMPs, citoquinas) que dañan el glicocálix endotelial provocando fuga extravascular y descarga adrenérgica; además, el compromiso cardíaco, renal y neurológico configura falla orgánica múltiple (≥ 3 sistemas)."
  },
  {
    "id": "clase_t22_05",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Mujer de 78 años usuaria crónica de furosemida 40 mg/día vía oral ingresa por edema pulmonar agudo hipertensivo (PA 190/105 mmHg, SatO₂ 84% ambiental, crépitos difusos, bien perfundida). Se decide iniciar ventilación mecánica no invasiva (CPAP) y diurético de asa IV. ¿Qué conducta refleja correctamente las dosis, mecanismos y manejo de resistencia diurética vistos en clase?",
    "opciones": [
      "Administrar 20 mg IV de furosemida como dosis máxima inicial y suspender inmediatamente el diurético si la creatinina sube levemente pese a una descongestión adecuada.",
      "Iniciar al menos 40 mg IV de furosemida (el doble de su dosis oral diaria dada la equivalencia 2:1 VO/IV), considerando bolo inicial seguido de infusión continua, y mantener CPAP porque su presión positiva contrarresta la presión hidrostática capilar desplazando líquido fuera del alvéolo.",
      "Diferir la instalación de CPAP hasta constatar respuesta a furosemida y, en caso de resistencia diurética, sumar acetazolamida IV vigilando el riesgo de alcalosis metabólica.",
      "Escalar directamente a 200 mg IV de furosemida sin evaluar el estado de volemia ni considerar bloqueo secuencial de la nefrona, ya que las tiazidas están contraindicadas."
    ],
    "correcta": 1,
    "explicacion": "En pacientes usuarios de diurético oral se administra al menos el equivalente y a menudo el doble de su dosis oral diaria IV; dado que 40 mg VO equivalen a 20 mg IV (relación 2:1), el doble IV corresponde al menos a 40 mg IV. El bolo inicial seguido de infusión continua logra mejor respuesta diurética en las primeras 24 horas y un alza pequeña de creatinina con buena descongestión no obliga a suspender el diurético. El CPAP no debe retrasarse porque contrarresta directamente la presión hidrostática capilar; ante resistencia diurética (Clase IIa, B1 ESC 2026) se puede sumar acetazolamida IV (riesgo: acidosis metabólica) o hidroclorotiazida oral (riesgo: hipokalemia e hiponatremia)."
  },
  {
    "id": "clase_t22_06",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Un hombre de 64 años evoluciona 18 horas después de un infarto agudo al miocardio anterior extenso con hipotensión (PA 82/50 mmHg), extremidades frías, oliguria, lactato 4,2 mmol/L y congestión pulmonar. Respecto al uso de vasodilatadores e inótropos en la IC descompensada, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Dobutamina y milrinona deben evitarse en el infarto agudo reciente por riesgo de propagar el infarto, reinfarto o arritmias; en hipotensión grave o shock, noradrenalina es el vasopresor de primera elección en UPC.",
      "Dobutamina constituye el tratamiento de primera línea en la congestión pulmonar sin hipoperfusión para potenciar el efecto de la furosemida desde el ingreso.",
      "Nitroglicerina IV es el fármaco de elección en este paciente pese a la hipotensión y también está indicada de rutina en la disfunción aguda del ventrículo derecho.",
      "Milrinona no requiere ajuste por función renal (eGFR) y puede administrarse de forma segura en sala básica sin monitorización hemodinámica continua."
    ],
    "correcta": 0,
    "explicacion": "La dobutamina está contraindicada (y la milrinona debe evitarse, además de ajustarse por eGFR) en el infarto agudo reciente por riesgo de propagar la necrosis, reinfarto o gatillar arritmias. La noradrenalina es el vasoconstrictor de primera elección en shock/hipotensión grave en UPC. La nitroglicerina se reserva para PA conservada o alta (evitar en hipotensión, infarto de VD o uso de inhibidores PDE5) y rige la regla fundamental de no usar inótropos en congestión sin hipoperfusión."
  },
  {
    "id": "clase_t22_07",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Un hombre de 61 años con IC-FEr (FEVI 32%, PA 112/70 mmHg, FC 72 lpm, eGFR 52 mL/min/1,73 m², K⁺ 4,4 mEq/L) en tratamiento con enalapril 10 mg cada 12 horas persiste en NYHA II. Su médico planea cambiar enalapril a sacubitrilo/valsartán (ARNI) y completar los cuatro pilares de la terapia médica fundamental (FMT) con espironolactona y empagliflozina. ¿Qué regla de seguridad es obligatoria?",
    "opciones": [
      "Mantener enalapril simultáneamente con sacubitrilo/valsartán durante 7 días para evitar deterioro hemodinámico, ya que el doble bloqueo del SRAA reduce la mortalidad.",
      "Suspender de inmediato los pilares de la FMT si en el control ambulatorio aparece hipotensión asintomática o un alza pequeña de la creatinina.",
      "Esperar estrictamente 36 horas desde la última dosis de enalapril antes de iniciar sacubitrilo/valsartán, verificar eGFR > 30 y K⁺ < 5,0 para espironolactona y controlar creatinina y potasio en 1–2 semanas.",
      "Titular primero el ARNI hasta 97/103 mg cada 12 horas durante varios meses antes de iniciar el ARM y el iSGLT2, pues existe una secuencia obligatoria de inicio."
    ],
    "correcta": 2,
    "explicacion": "Al cambiar de un IECA a ARNI (sacubitrilo/valsartán) se debe esperar estrictamente 36 horas desde la última dosis del IECA; el doble bloqueo IECA + ARA-II está contraindicado porque aumenta RAM, hiperkalemia y mortalidad. Para iniciar ARM se exige eGFR > 30 y K⁺ < 5,0, controlando creatinina y potasio a las 1–2 semanas tras inicios o ajustes. Los cuatro pilares se inician sin secuencia obligatoria hacia la máxima dosis tolerable y no deben retirarse por hipotensión asintomática ni por un alza pequeña de creatinina."
  },
  {
    "id": "clase_t22_08",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Un hombre de 59 años con IC-FEr (FEVI 38%), hipertensión arterial y cirrosis hepática compensada se encuentra euvolémico y estable (PA 144/86 mmHg, FC 84 lpm, sin uso previo de betabloqueadores) próximo al alta tras una descompensación congestiva. ¿Cuál de las siguientes decisiones de inicio de FMT y manejo pre-alta es la más adecuada?",
    "opciones": [
      "Iniciar bisoprolol 10 mg/día de entrada para alcanzar rápidamente una FC de 55–65 lpm y diferir dapagliflozina hasta 3 meses después del alta por alto riesgo de bradicardia.",
      "Evitar iniciar cualquier betabloqueador u otro pilar de la FMT durante la hospitalización y programar el primer control ambulatorio recién a los 6 meses del egreso.",
      "Indicar empagliflozina titulando progresivamente hasta 25 mg/día como dosis objetivo estándar de IC y asociar propranolol con carvedilol para cubrir la cirrosis.",
      "Iniciar carvedilol desde la dosis mínima (3,125 mg cada 12 h) por su efecto bloqueador alfa beneficioso en HTA y cirrosis, agregar iSGLT2 en dosis fija de 10 mg/día, realizar conciliación farmacológica escrita y asegurar controles frecuentes en las primeras 6 semanas."
    ],
    "correcta": 3,
    "explicacion": "El betabloqueador se inicia solo en pacientes euvolémicos y estables (nunca en shock) partiendo siempre desde la dosis más baja; el carvedilol (inicio 3,125 mg c/12 h, objetivo 25 mg c/12 h) añade efecto alfa-bloqueador vasodilatador que lo hace preferible en hipertensos y en cirrosis hepática (frente al bisoprolol, más cardioselectivo con meta FC 55–65 lpm). Los iSGLT2 se indican en dosis fija de 10 mg/día con mínimas RAM hemodinámicas. Antes del alta se debe optimizar la FMT, realizar conciliación escrita (evitando doble betabloqueo) y asegurar controles frecuentes durante las primeras 6 semanas (Clase I, B2)."
  },
  {
    "id": "clase_t22_09",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Mujer de 69 años con obesidad (IMC 34 kg/m²), HTA y disnea de esfuerzos NYHA II. Su ecocardiograma demuestra FEVI de 54% con disfunción diastólica y presiones de llenado elevadas; NT-proBNP elevado; eGFR 58 mL/min/1,73 m² y K⁺ 4,3 mEq/L. De acuerdo con la actualización ESC 2026 expuesta en clases, ¿cuál es el manejo farmacológico fundamental más apropiado?",
    "opciones": [
      "Iniciar un iSGLT2 (10 mg/día) y un ARM (finerenona como primera elección, o espironolactona si no se dispone de ella), y considerar semaglutida o tirzepatida dado el fenotipo con obesidad y FEVI ≥ 45%.",
      "Iniciar los cuatro pilares de IC-FEr (ARNI, betabloqueador, ARM e iSGLT2), ya que los betabloqueadores y los IECA constituyen terapia fundamental universal en toda IC-FEp.",
      "Limitar el manejo exclusivamente a furosemida oral según síntomas, dado que la evidencia de los ARM sigue restringida exclusivamente a pacientes con FEVI < 40%.",
      "Indicar ivabradina y vericiguat como pilares de primera línea en IC-FEp, evitando los iSGLT2 en ausencia de diabetes mellitus concomitante."
    ],
    "correcta": 0,
    "explicacion": "En la actualización ESC 2026, los pilares fundamentales (FMT) de la IC-FEp (FEVI ≥ 50%) son los iSGLT2 (10 mg/día) y los ARM, siendo la finerenona la primera elección con evidencia en FEVI ≥ 40% (si no está disponible, puede usarse espironolactona). IECA, ARA-II, ARNI y betabloqueadores no constituyen FMT universal en IC-FEp. Además, en el fenotipo con obesidad y FEVI ≥ 45% se debe considerar semaglutida o tirzepatida junto al manejo integral de comorbilidades."
  },
  {
    "id": "clase_t22_10",
    "temaId": 22,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 22 - Insuficiencia Cardíaca] Un paciente de 63 años con IC-FEr no isquémica mantiene terapia médica óptima con los cuatro pilares a dosis máximas tolerables (incluido bisoprolol 10 mg/día) durante 6 meses, pero persiste en NYHA III con FEVI de 30%. Su ECG muestra ritmo sinusal a 74 lpm y bloqueo completo de rama izquierda (BCRI) con QRS de 162 ms. ¿Qué opciones de terapia adicional y dispositivos tienen indicación formal?",
    "opciones": [
      "Solo reforzar diuréticos orales y esperar a que la FEVI disminuya bajo 20% antes de evaluar un desfibrilador automático implantable (DAI).",
      "Considerar ivabradina (ritmo sinusal, FC ≥ 70 lpm y FEVI ≤ 35%) e indicar evaluación para DAI (FEVI ≤ 35% persistente) y terapia de resincronización cardíaca (TRC: FEVI ≤ 35%, ritmo sinusal, BCRI y QRS ≥ 150 ms).",
      "Indicar TRC solo si desarrolla fibrilación auricular con QRS < 130 ms y evitar el DAI porque la etiología es no isquémica.",
      "Suspender bisoprolol para iniciar vericiguat en monoterapia y derivar de inmediato a cuidados paliativos exclusivos sin evaluar dispositivos."
    ],
    "correcta": 1,
    "explicacion": "Ante persistencia de síntomas en IC-FEr pese a TMO, la ivabradina está indicada en ritmo sinusal con FC ≥ 70 lpm y FEVI ≤ 35% (vericiguat en FEVI < 45% con empeoramiento reciente). En cuanto a dispositivos, el DAI se indica ante FEVI ≤ 35% persistente pese a TMO, y la TRC está indicada con FEVI ≤ 35%, ritmo sinusal, BCRI y QRS ≥ 150 ms. Ante signos de IC avanzada se aplican los criterios I NEED HELP para derivación precoz (LVAD, trasplante o paliativos)."
  },
  {
    "id": "uv2021_p2_q54",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P54] ¿Cuál es el tratamiento médico estándar en un paciente con cardiopatía coronaria estable y frecuencia cardiaca de 80 lpm?",
    "opciones": [
      "Betabloqueadores",
      "Bloqueadores de canales de calcio",
      "Ivabradina",
      "Ranolazina"
    ],
    "correcta": 0,
    "explicacion": "Los betabloqueadores son la terapia antianginosa de primera línea en cardiopatía coronaria estable, especialmente cuando la FC en reposo es elevada (80 lpm), disminuyendo la demanda miocárdica de oxígeno. Ivabradina y ranolazina son de segunda línea."
  },
  {
    "id": "uv2021_p2_q55",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P55] Mujer de 47 años. Consulta por dolor torácico opresivo irradiado a mandíbula en reposo EVA 10/10 asociado a nauseas. Usted solicita un electrocardiograma (figura 1). ¿Cuál es su primera reacción e indicación como médico a cargo? (Incluye Figura 1: ECG de 12 derivaciones con marcado supradesnivel del ST de V1 a V6 e infradesnivel especular en II, III y aVF, compatible con IAMCEST anterior extenso)",
    "opciones": [
      "Monitorización, vías venosas permeables, oxigeno si saturación menor de 90%, opioides para el dolor, tenecteplase según peso más dalteparina, aspirina 300 mg vo",
      "Monitorización, vías venosas permeables, oxigeno si saturación menor de 90%, opioides para el dolor, tenecteplase según peso más enoxaparina, clopidogrel 300 mg vo, aspirina 300 mg vo",
      "Monitorización, vías venosas permeables, oxigeno si saturación menor de 90%, opioides para el dolor, dalteparina, clopidogrel 300 mg vo, aspirina 300 mg vo",
      "Monitorización, vías venosas permeables, oxigeno si saturación menor de 90%, opioides para el dolor, tenecteplase según peso más enoxaparina"
    ],
    "correcta": 1,
    "explicacion": "IAMCEST anterior extenso en ECG (SDST V1–V6). El manejo completo con fibrinólisis incluye monitorización, accesos venosos, O2 solo si SpO2 < 90%, analgesia con opioides, reperfusión con tenecteplase según peso, anticoagulación coadyuvante con enoxaparina y doble antiagregación plaquetaria con aspirina 300 mg + clopidogrel 300 mg VO."
  },
  {
    "id": "uv2021_p2_q56",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P56] ¿Cuál de las siguientes alternativas no es indicación de estudio invasivo antes de 2 horas (idealmente) en un paciente con síndrome coronario sin elevación del ST?",
    "opciones": [
      "Inestabilidad hemodinámica",
      "Shock cardiogénico",
      "Dolor refractario a tratamiento médico",
      "Grace score 90"
    ],
    "correcta": 3,
    "explicacion": "En SCASEST, inestabilidad hemodinámica, shock cardiogénico y angina refractaria son criterios de muy alto riesgo con indicación de coronariografía inmediata (< 2 h). Un GRACE score de 90 representa bajo riesgo (alto riesgo para estrategia invasiva < 24 h es GRACE > 140)."
  },
  {
    "id": "moodle23_015",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P36 (41)] Mujer de 65 años diabética e hipertensa que durante la diálisis presenta dolor retroesternal opresivo de alta intensidad, asociado a síntomas vegetativos. Al control [de signos vitales:] PA 120/70 (PA 150/85 prediálisis) FC 95 latidos por minuto. SatO2 98por ciento ambiental sin apremio respiratorio. ¿Cuál es la conducta más apropiada?",
    "opciones": [
      "Manejar la hipotensión con volumen y cambio de posición",
      "Manejar la hipotensión y solicitar EKG",
      "Solicitar EKG y completar la diálisis con los parámetros seteados al inicio del procedimiento",
      "Manejar la hipotensión y administrar Nitroglicerina sublingual"
    ],
    "correcta": 1,
    "explicacion": "Una caída de ≥ 20–30 mmHg en la PAS intradiálisis con angina típica y síntomas vegetativos exige detener/reducir ultrafiltración, manejar la hipotensión intradiálisis y solicitar ECG inmediato para descartar SCA (la nitroglicerina está contraindicada en hipotensión)."
  },
  {
    "id": "pauta2025_q45",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P45] ¿Qué tipo de complicaciones son más habituales en las primeras horas de un infarto agudo al miocardio, y por lo tanto, son las más importantes de pesquisar y prevenir de manera precoz?",
    "opciones": [
      "Valvulopatías",
      "Arritmias ventriculares",
      "Arritmias supraventriculares",
      "Crisis hipertensiva"
    ],
    "correcta": 1,
    "explicacion": "Las arritmias ventriculares malignas (TV/FV) son la principal causa de muerte súbita en las primeras horas de evolución del IAM, justificando monitorización continua y desfibrilador inmediato."
  },
  {
    "id": "pauta2025_q46",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P46] Consulta en servicio de urgencia un hombre de 65 años, con antecedente de hipertensión arterial de 20 años de evolución y con tabaquismo activo con IPA de 30. Su motivo de consulta es dolor en epigastrio asociado a náuseas, diaforesis y palpitaciones. Ante sospecha de síndrome coronario agudo se administra carga de aspirina, atorvastatina y clopidogrel. Ud le toma un electrocardiograma el cual no presenta alteraciones en el segmento ST. ¿Cuál es su conducta siguiente?",
    "opciones": [
      "Le doy tratamiento sintomático por una probable gastroenteritis aguda y se da de alta",
      "Se toma un segundo electrocardiograma y solicito enzimas cardíacas (troponinas) para descarte más acucioso de síndrome coronario agudo y con ello tomar decisión terapéutica.",
      "Por alta probabilidad de síndrome coronario agudo en curso inicio manejo como infarto agudo al miocardio sin supradesnivel del ST con aspirina, atorvastatina y anticoagulación con heparina de bajo peso molecular.",
      "Se solicita ecocardiograma de urgencia para determinar si hay alteraciones de la motilidad del miocardio que orienten a síndrome coronario agudo y así iniciar tratamiento dirigido."
    ],
    "correcta": 1,
    "explicacion": "Un primer ECG normal no descarta SCA; debe realizarse ECG seriado y curva de troponinas de alta sensibilidad para confirmar o descartar IAMSEST antes de definir anticoagulación/estratificación invasiva o alta."
  },
  {
    "id": "pauta2025_q47",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P47] De los fármacos conversados en clase, qué familia no representa un beneficio cardiovascular en contexto de síndrome coronario agudo.",
    "opciones": [
      "Estatinas",
      "Antiagregantes plaquetarios",
      "Antagonistas de calcio",
      "IECA/ARA II"
    ],
    "correcta": 2,
    "explicacion": "Los bloqueadores de canales de calcio no reducen mortalidad en SCA (solo tienen rol sintomático antianginoso en casos seleccionados), a diferencia de antiagregantes, estatinas de alta intensidad e IECA/ARA-II."
  },
  {
    "id": "moodle422_q48_eac",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P48] ¿Cuál de los siguientes enunciados es correcto acerca de la enfermedad arterial coronaria?",
    "opciones": [
      "El ibuprofeno puede ser utilizado como profiláctico contra la enfermedad arterial coronaria",
      "El consumo de alcohol aumenta el riesgo de enfermedad arterial coronaria",
      "El humo del cigarro por sí mismo no aumenta el riesgo de enfermedad arterial coronaria",
      "La incidencia de enfermedad arterial coronaria aumenta con la edad en las mujeres",
      "La incidencia de enfermedad arterial coronaria disminuye con la edad en los hombres"
    ],
    "correcta": 3,
    "explicacion": "La incidencia de enfermedad coronaria aumenta significativamente con la edad en mujeres, especialmente tras la menopausia; los AINEs y el tabaco aumentan el riesgo coronario."
  },
  {
    "id": "moodle422_q51_pericarditis",
    "temaId": 23,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P51] Un hombre de 45 años de edad se presenta a urgencias con dolor precordial, el cual no es reproducible a la palpación y se alivia al sentarse inclinado hacia el frente. El paciente también tiene fiebre de bajo grado y su frecuencia cardíaca es de 100 por minuto. Un electrocardiograma mostró elevación difusa del segmento ST-T en todas las derivaciones. El diagnóstico más probable en este paciente es:",
    "opciones": [
      "Pericarditis viral",
      "Angina inestable",
      "Costocondritis",
      "Infarto al miocardio",
      "Tamponamiento cardíaco"
    ],
    "correcta": 0,
    "explicacion": "Dolor pleurítico que alivia al inclinarse hacia adelante, fiebre baja y supradesnivel difuso cóncavo del ST sin territorio coronario único son clásicos de pericarditis aguda viral (principal diagnóstico diferencial de IAMCEST)."
  },
  {
    "id": "clase_t23_01",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un hombre de 68 años con historia de angina estable (dolor retroesternal al caminar 4 cuadras) consulta en urgencias porque en la última semana presenta el mismo dolor al caminar media cuadra y anoche lo despertó en reposo, asociado a náuseas y diaforesis. El ECG no muestra supradesnivel del ST y las dos primeras troponinas ultrasensibles son negativas. ¿Cuál es la interpretación clínica y fisiopatológica correcta?",
    "opciones": [
      "Las troponinas negativas descartan síndrome coronario agudo, por lo que corresponde a una angina estable crónica de manejo ambulatorio diferido.",
      "La presencia de náuseas y diaforesis descarta origen isquémico y obliga a estudiar primero patología digestiva antes de monitorizar el ritmo.",
      "Corresponde a una angina inestable dentro del espectro del SCA, que traduce progresión abrupta de una placa con riesgo inminente de oclusión completa; las náuseas y diaforesis se explican por irritación del nervio vago.",
      "Se trata de un infarto secundario por desequilibrio aporte-demanda sin placa vulnerable, cuyo tratamiento central es la fibrinólisis inmediata."
    ],
    "correcta": 2,
    "explicacion": "La angina inestable es parte del SCA pese a cursar con troponinas negativas: un dolor coronario nuevo o un cambio en el patrón habitual (menor esfuerzo, mayor intensidad/duración o reposo) traduce progresión abrupta de la placa con riesgo inminente de oclusión completa e infarto, siendo un error grave dejar al paciente en espera como «angina estable». Las náuseas, vómitos y diaforesis (incluso sin dolor) se producen por irritación del nervio vago debido a la estrecha relación anatómica entre corazón, diafragma y nervios mediastínicos."
  },
  {
    "id": "clase_t23_02",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Tres pacientes consultan en urgencias por dolor torácico opresivo típico de 45 minutos: Paciente A (mujer de 54 años) con elevación del punto J de 1,6 mm en V2–V3; Paciente B (hombre de 36 años) con elevación del punto J de 2,2 mm en V2–V3; y Paciente C (hombre de 68 años) con bloqueo completo de rama izquierda (BCRI). Según los criterios electrocardiográficos de IAMCEST revisados en clases, ¿qué afirmación es correcta?",
    "opciones": [
      "Tanto la Paciente A como el Paciente B cumplen criterios de IAMCEST, ya que el punto de corte en V2–V3 es universalmente ≥ 1,5 mm para ambos sexos.",
      "En todos los pacientes debe aguardarse el resultado de la troponina ultrasensible antes de activar la reperfusión para confirmar necrosis miocárdica.",
      "En el Paciente C, el BCRI corresponde a un hallazgo benigno en más del 80% de los pacientes sanos y no altera la interpretación del segmento ST.",
      "La Paciente A cumple criterio de IAMCEST (≥ 1,5 mm en V2–V3 en mujeres), el Paciente B no alcanza el umbral de hombres < 40 años (≥ 2,5 mm en V2–V3) y en el Paciente C deben aplicarse los criterios de Sgarbossa."
    ],
    "correcta": 3,
    "explicacion": "Los criterios de elevación del punto J en ≥ 2 derivaciones contiguas para IAMCEST son: ≥ 1 mm fuera de V2–V3; ≥ 2 mm en V2–V3 en hombres ≥ 40 años; ≥ 2,5 mm en V2–V3 en hombres < 40 años; y ≥ 1,5 mm en V2–V3 en mujeres. En el IAMCEST nunca se debe esperar la troponina para activar la reperfusión. El BCRI refleja cardiopatía estructural en cerca del 80% de los casos (a diferencia del BCRD, benigno en ≥ 80%) y deforma QRS/ST, requiriendo los criterios de Sgarbossa ante sospecha de infarto."
  },
  {
    "id": "clase_t23_03",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un hombre de 62 años consulta por dolor precordial opresivo de 1 hora, diaforesis, PA 88/54 mmHg, ingurgitación yugular y pulmones limpios. El ECG de 12 derivaciones muestra supradesnivel del ST en DII, DIII y aVF junto con infradesnivel del ST de 2 mm en V1–V3. ¿Qué derivaciones complementarias deben solicitarse de inmediato y qué fármaco está estrictamente contraindicado?",
    "opciones": [
      "Solicitar derivaciones derechas (V3R–V4R) por sospecha de infarto de ventrículo derecho y posteriores (V7–V9) por la imagen en espejo en V1–V3; la nitroglicerina está estrictamente contraindicada porque reduce la precarga del VD infartado y precipita hipotensión grave y muerte.",
      "Solicitar únicamente derivaciones V7–V9 y administrar nitroglicerina IV en infusión continua para disminuir la ingurgitación yugular y mejorar el llenado diastólico derecho.",
      "Realizar primero un ecocardiograma reglado antes de activar la reperfusión e iniciar betabloqueador endovenoso precoz para reducir la frecuencia cardíaca.",
      "No solicitar derivaciones adicionales porque el infradesnivel en V1–V3 clasifica el cuadro como IAMSEST y descarta compromiso oclusivo de la pared posterior."
    ],
    "correcta": 0,
    "explicacion": "Ante un infarto inferior con signos de falla derecha/hipotensión se deben obtener derivaciones derechas (V3R–V4R) para identificar infarto de ventrículo derecho (VD), y ante infradesnivel del ST en V1–V3 (imagen en espejo) se agregan derivaciones posteriores (V7–V9). En el infarto de VD está estrictamente contraindicada la nitroglicerina: la vasodilatación sistémica reduce drásticamente el retorno venoso/precarga del cual depende el VD infartado, cayendo el volumen eyectivo con hipotensión grave, IC aguda y muerte."
  },
  {
    "id": "clase_t23_04",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un paciente hospitalizado hace 4 días por un IAMSEST en manejo médico presenta de forma súbita un nuevo episodio de dolor torácico opresivo intenso. Respecto al uso e interpretación de biomarcadores miocárdicos (troponina ultrasensible y CK-MB) en el SCA, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Una elevación aislada y estable de troponina en un paciente con ERC en diálisis basta por sí sola para diagnosticar un infarto agudo al miocardio.",
      "La CK-MB no debe solicitarse de rutina si se dispone de troponina, pero su única utilidad excepcional es sospechar un reinfarto precoz dentro de la primera semana por su vida media más corta que la troponina.",
      "Una troponina ultrasensible inicial normal tomada precozmente tras el inicio del dolor descarta el diagnóstico de infarto sin necesidad de curva seriada 0/1 h o 0/2 h.",
      "Los valores de corte y deltas de los algoritmos de troponina ultrasensible son intercambiables con la troponina T estándar, que se eleva al cabo de 15 minutos."
    ],
    "correcta": 1,
    "explicacion": "La troponina ultrasensible es el biomarcador de elección (algoritmos 0/1 h o 0/2 h específicos del ensayo local; el IAM requiere ascenso o descenso sobre el percentil 99 más evidencia de isquemia). La elevación sin infarto puede verse en contusión miocárdica, desfibrilación/cardioversión, ERC en diálisis e IC descompensada, y la troponina estándar demora 2–3 horas en elevarse. La CK-MB no se pide de rutina, siendo su única utilidad excepcional sospechar un reinfarto precoz dentro de la primera semana (ya que la troponina permanece elevada en torno a una semana)."
  },
  {
    "id": "clase_t23_05",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Hombre de 58 años, fumador, consulta en un hospital sin hemodinamia por dolor opresivo 9/10 de 90 minutos de evolución, PA 145/90 mmHg, FC 105 lpm y SatO₂ 96% ambiental. El ECG realizado a los 6 minutos muestra supradesnivel del ST de 3 mm en V1–V4. No tiene contraindicaciones hemorrágicas y el traslado al centro con hemodinamia más cercano toma 180 minutos. ¿Cuál es la estrategia de reperfusión indicada?",
    "opciones": [
      "Trasladar directamente para angioplastia primaria (ICP primaria) sin fibrinólisis, ya que la ventana aceptada de traslado es de hasta 240 minutos.",
      "Esperar el resultado de una segunda troponina a las 2 horas antes de decidir la terapia de reperfusión para confirmar necrosis transmural.",
      "Administrar fibrinólisis inmediata (tenecteplasa o alteplasa) por llevar < 12 horas de evolución y superar el límite de 120 minutos para ICP primaria, seguida de traslado en estrategia farmacoinvasiva.",
      "Manejar con anticoagulación y doble antiagregación por 48 horas sin reperfusión inmediata, reservando la coronariografía solo si el GRACE supera 140."
    ],
    "correcta": 2,
    "explicacion": "La angioplastia primaria es el estándar de oro si puede realizarse en ≤ 90 minutos en un centro con hemodinamia o en ≤ 120 minutos desde el diagnóstico/primer contacto médico si requiere traslado. Cuando la ICP primaria no es oportuna dentro de esos 120 minutos (aquí el traslado demora 180 min), el paciente lleva < 12 horas de evolución y no tiene contraindicaciones, se indica fibrinólisis inmediata (tenecteplasa o alteplasa) más traslado dentro de una estrategia farmacoinvasiva organizada."
  },
  {
    "id": "clase_t23_06",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un paciente con IAMCEST recibe fibrinólisis con tenecteplasa en un hospital sin hemodinamia y es reevaluado a los 75 minutos. Respecto a los criterios de éxito o fracaso de la reperfusión y la conducta posterior, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Si el supradesnivel del ST desciende ≥ 50% y cede el dolor, la fibrinólisis exitosa reemplaza definitivamente a la coronariografía durante la hospitalización.",
      "La aparición de extrasístoles ventriculares en la primera hora post-fibrinólisis indica fracaso de reperfusión y obliga a repetir la dosis de fibrinolítico.",
      "Si el supradesnivel del ST disminuye un 60% pero el paciente persiste con dolor anginoso intenso, prima el criterio electrocardiográfico y se difiere la angiografía hasta las 24 horas.",
      "Si la resolución del ST es < 50% o persiste dolor intenso, inestabilidad hemodinámica o arritmias ventriculares persistentes, hay fracaso de reperfusión y se exige angioplastia de rescate inmediata; si es exitosa, se realiza coronariografía entre las 2 y 24 horas."
    ],
    "correcta": 3,
    "explicacion": "La reperfusión se evalúa a los 60–90 minutos post-fibrinólisis. Los criterios de éxito son resolución del ST ≥ 50%, alivio del dolor y arritmias de reperfusión (extrasístoles en la 1ª hora), debiendo realizarse igualmente coronariografía entre las 2 y 24 horas porque la placa sigue abierta y puede reocluirse. Si la resolución del ST es < 50%, hay dolor persistente (la clínica manda aunque baje el ST), inestabilidad hemodinámica o arritmias ventriculares persistentes/recurrentes, se configura fracaso y exige angioplastia de rescate inmediata."
  },
  {
    "id": "clase_t23_07",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Mujer de 77 años (peso 54 kg) con antecedente de ACV isquémico hace 2 años y usuaria crónica de omeprazol consulta por un IAMSEST de alto riesgo con plan de coronariografía precoz (< 24 h). En relación con la terapia antiagregante (AAS e inhibidores P2Y12), ¿qué afirmación es correcta?",
    "opciones": [
      "Prasugrel (60 mg de carga) es el inhibidor P2Y12 preferido en esta paciente por su potencia y porque el antecedente de ACV isquémico no representa contraindicación.",
      "Se indica AAS en dosis de carga de 150–300 mg masticada, prasugrel está contraindicado por antecedente de ACV (además de cautela en ≥ 75 años y < 60 kg), omeprazol inhibe el efecto de clopidogrel, y las guías recomiendan no preadministrar P2Y12 de rutina en IAMSEST antes de conocer la anatomía coronaria si va a ICP precoz.",
      "Ticagrelor (180 mg de carga) carece de efectos adversos respiratorios o de conducción y es el único antiagregante que sustituye por completo al AAS.",
      "La carga de AAS debe indicarse con recubrimiento entérico sin masticar y la doble antiagregación se mantiene por un máximo estricto de 30 días tras un SCA."
    ],
    "correcta": 1,
    "explicacion": "El AAS (inhibidor irreversible de COX-1) se administra en carga de 150–300 mg VO preferentemente masticada (mantención 75–100 mg/día; DAPT habitual 6–12 meses, frecuentemente 12 meses). Prasugrel (60 mg carga / 10 mg/día) está contraindicado en antecedente de ACV o AIT y exige cautela en ≥ 75 años o < 60 kg. Ticagrelor (180 mg / 90 mg c/12 h) puede causar disnea o bradicardia. Los IBP —especialmente omeprazol— inhiben el efecto de clopidogrel. En IAMSEST con estrategia invasiva precoz, las guías recomiendan no pretratar de rutina con P2Y12 antes de conocer la anatomía coronaria."
  },
  {
    "id": "clase_t23_08",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un hombre de 60 años con IAMSEST ingresa hemodinámicamente estable (PA 132/78 mmHg, FC 82 lpm, SatO₂ 95% ambiental, LDL basal 148 mg/dL) y se inicia anticoagulación con fondaparinux previo a su angiografía. Respecto a la anticoagulación y medidas coadyuvantes iniciales en el SCA, ¿qué conducta es correcta?",
    "opciones": [
      "No administrar oxígeno suplementario (solo si SatO₂ < 90%, ya que la hiperoxemia aumenta el estrés oxidativo y genera vasoconstricción coronaria refleja), iniciar estatina de alta intensidad precoz (meta LDL < 55 mg/dL y reducción ≥ 50%) y añadir HNF durante la ICP si recibió fondaparinux por riesgo de trombosis del catéter.",
      "Administrar oxígeno por naricera a todo SCA aunque sature 95% ambiental y mantener fondaparinux como único anticoagulante durante la angioplastia para minimizar hemorragias.",
      "Suspender la antiagregación mientras reciba anticoagulación y administrar betabloqueadores IV en el primer minuto del ingreso a todos los pacientes con SCA.",
      "Indicar estatina de intensidad moderada recién al alta si persiste LDL > 100 mg/dL y evitar opiáceos ante dolor persistente manejándolo solo con dosis adicionales de AAS."
    ],
    "correcta": 0,
    "explicacion": "El oxígeno suplementario solo se indica ante hipoxemia (SatO₂ < 90%), insuficiencia respiratoria o shock, pues la hiperoxemia induce estrés oxidativo y vasoconstricción coronaria refleja. La anticoagulación complementa y no reemplaza a la antiagregación; si se utilizó fondaparinux, debe añadirse HNF durante la ICP por riesgo de trombosis del catéter. Se indica estatina de alta intensidad precoz (atorvastatina 40–80 mg o rosuvastatina 20–40 mg; meta LDL < 55 mg/dL y reducción ≥ 50%), morfina si persiste el dolor, y betabloqueadores orales precoces (< 24 h) solo en pacientes estables y nunca en shock ni en el primer minuto antes de reperfundir."
  },
  {
    "id": "clase_t23_09",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Un hombre de 47 años consulta por dolor torácico opresivo de inicio reciente. Su ECG no muestra elevación del ST, dos troponinas seriadas son negativas y su puntaje GRACE calculado es de 70 puntos. Sin embargo, durante la observación persiste con dolor anginoso recurrente y refractario incluso al ir al baño. ¿Cuál es la estratificación de riesgo y conducta invasiva indicada?",
    "opciones": [
      "Bajo riesgo por GRACE ≤ 108 (mortalidad intrahospitalaria < 1%) y troponinas negativas; corresponde hospitalización en sala convencional o manejo ambulatorio.",
      "Iniciar fibrinólisis inmediata con alteplasa, ya que el dolor refractario sin supradesnivel del ST se maneja igual que un IAMCEST.",
      "Diferir la coronariografía de forma electiva tras el alta, pues la estrategia invasiva inmediata exige obligatoriamente un puntaje GRACE > 140.",
      "Clasificarlo como muy alto riesgo por dolor isquémico recurrente/refractario e indicar estrategia invasiva inmediata independiente del puntaje GRACE, dado que este score no contempla la persistencia del dolor."
    ],
    "correcta": 3,
    "explicacion": "En IAMSEST y angina inestable no se indica fibrinólisis. Los criterios de muy alto riesgo (shock/inestabilidad hemodinámica, dolor recurrente o refractario, arritmia mortal o paro, complicación mecánica, IC aguda por isquemia persistente o ECG recurrente muy sugestivo) exigen estrategia invasiva inmediata independiente del puntaje GRACE. Una limitación clave del score GRACE (cortes: ≤ 108 bajo, 109–140 intermedio, > 140 alto riesgo con estrategia precoz < 24 h) es que no incluye la persistencia del dolor, por lo que la clínica siempre manda."
  },
  {
    "id": "clase_t23_10",
    "temaId": 23,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 23 - Síndrome Coronario Agudo] Respecto a la clasificación de Killip-Kimball, la vigilancia de complicaciones post-infarto y el enfrentamiento de un ECG de chequeo con aparentes ondas Q en un paciente ambulatorio asintomático sin historia coronaria, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Killip II corresponde a edema pulmonar agudo y Killip III a shock cardiogénico; si un IAMCEST está asintomático tras la angioplastia puede pasar directo a sala básica sin monitorización.",
      "Las complicaciones mecánicas (rotura de músculo papilar o perforación ventricular) predominan en la primera hora, mientras que las arritmias ventriculares malignas ocurren recién entre los días 5 y 7.",
      "Killip III corresponde a edema pulmonar agudo y Killip IV a shock cardiogénico; todo IAMCEST requiere vigilancia en UCC/UCI al menos 24–48 h (complicaciones eléctricas tempranas y mecánicas tardías a los 3–7 días), y ante ondas Q incidentales asintomáticas se debe pedir ecocardiograma antes de rotular un infarto previo.",
      "Ante ondas Q incidentales en un ECG de chequeo asintomático se debe confirmar de inmediato un infarto antiguo e indicar prevención secundaria indefinida sin necesidad de ecocardiograma."
    ],
    "correcta": 2,
    "explicacion": "En Killip-Kimball: I es sin IC, II es congestión leve (crépitos basales, IY o R3), III es edema pulmonar agudo y IV es shock cardiogénico. Todo IAMCEST (y los IAMSEST/AI de alto riesgo o complicados) debe vigilarse en UCC/UCI al menos 24–48 horas por riesgo de complicaciones eléctricas tempranas (FV/TV, bloqueos AV), vigilando también complicaciones mecánicas tardías a los 3–7 días (rotura de músculo papilar, perforación ventricular, IC o shock). Ante ondas Q en un ECG de chequeo asintomático sin historia previa, la conducta salomónica es solicitar un ecocardiograma: si la contractilidad segmentaria es completamente normal, el paciente nunca tuvo un infarto."
  },
  {
    "id": "examen2022_19_bav_completo",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 19] Paciente de 82 años, con antecedentes de HTA, es traído por SAMU a la urgencia por al menos 3 episodios sincopales presenciados por su familia en su hogar. Ingresa con PA 85/50 mmHg, FC 34 lpm, Sat 92% con naricera 2 L/min, T° 36,6 °C. Al examen físico se encuentra somnoliento, con crépitos en ambas bases pulmonares y mal perfundido hacia distal. El ECG muestra bloqueo AV completo (disociación AV con ritmo de escape ventricular ancho). ¿Cuál sería la conducta más apropiada en este paciente?",
    "opciones": [
      "Administrar Atropina 0,5 mg EV como única medida",
      "Realizar Cardioversión Eléctrica Sincronizada lo más precozmente posible",
      "Administrar Atropina 1 mg EV e instalar lo más precozmente posible un Marcapasos Externo Transitorio",
      "Administrar Amiodarona 300 mg en 250 cc de Suero Fisiológico en 15 minutos EV"
    ],
    "correcta": 2,
    "explicacion": "Presenta una bradiarritmia sintomática inestable (hipotensión, compromiso de conciencia, congestión pulmonar y mala perfusión por BAV de 3° grado). Según ACLS, se administra Atropina 1 mg EV (aunque en BAV infrahisiano suele tener baja respuesta) y se instala de inmediato un Marcapasos Transcutáneo/Externo Transitorio (o infusión de dopamina/adrenalina como puente al marcapasos transvenoso)."
  },
  {
    "id": "uv2021_p1_q43",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - P43] Paciente de 35 años, sin antecedentes mórbidos de importancia, consulta en Servicio de Urgencia en donde usted se encuentra de turno por cuadro de palpitaciones de 30 minutos de evolución. En sus signos vitales destaca una PA 134/74, FC 215 lpm, Sat 96% con FiO2 21%, T 36.7. Al examen físico sin hallazgos relevantes. Su electrocardiograma se muestra a continuación. ¿Qué tratamiento realizaría usted inicialmente a este paciente? (Incluye imagen de tira de ritmo DII a 25 mm/s que muestra taquicardia regular de QRS angosto a ~215 lpm sin ondas P visibles, compatible con TPSV)",
    "opciones": [
      "Administrar Amiodarona 300 mg en 250 cc de Suero Fisiológico en 15 minutos EV.",
      "Administrar Lanatósido C (Cedilanid) 0.4 mg EV hasta lograr una Frecuencia Cardíaca menor a 110 lpm.",
      "Administrar Adenosina 6 mg EV en bolo.",
      "Realizar Cardioversión Eléctrica Sincronizada"
    ],
    "correcta": 2,
    "explicacion": "Taquicardia paroxística supraventricular (taquicardia regular de complejo QRS angosto a 215 lpm) hemodinámicamente estable (PA 134/74). Entre las opciones, el tratamiento farmacológico inicial de elección es adenosina 6 mg EV en bolo rápido (seguido de 12 mg si no revierte)."
  },
  {
    "id": "uv2021_p1_q44",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - P44] Paciente de 75 años, con antecedente de HTA, DM2IR, Enfermedad Arterial Oclusiva Periférica y un IAM el 2018 con Angioplastía. Es traído por SAMU al Servicio de Urgencia en donde usted está de turno, ya que mientras el paciente estaba caminando por la calle se \"desplomó\". Ingresa con PA 75/40 mmHg, FC 230 lpm, Sat 88% con FiO2 50%, T 36.7. Al examen físico soporoso, cardiopulmonar con presencia de crépitos bibasales, extremidades frías a distal con llene capilar de 4 segundos. Se toma un electrocardiograma que se muestra a continuación ¿Qué tratamiento realizaría a este paciente en base a los antecedentes y exámenes expuestos? (Incluye imagen de tira de ritmo ECG con taquicardia regular de complejo QRS ancho a ~230 lpm, compatible con TV monomorfa)",
    "opciones": [
      "Administrar Amiodarona 300 mg en 250 cc de Suero Fisiológico en 15 minutos EV.",
      "Administrar Adenosina 6 mg EV en bolo. Si no responde, se debe administrar Adenosina 12 mg EV en bolo.",
      "Se debe administrar Aspirina, Clopidogrel, Enoxaparina, Atorvastatina y trombolizar precozmente con Tenecteplase a este paciente ya que está sufriendo un nuevo IAM.",
      "Cardioversión Eléctrica Sincronizada."
    ],
    "correcta": 3,
    "explicacion": "Taquicardia ventricular monomorfa (QRS ancho regular en paciente con antecedente de IAM) con signos evidentes de inestabilidad hemodinámica (hipotensión 75/40, sopor, crépitos bibasales e hipoperfusión periférica): indicación inmediata de cardioversión eléctrica sincronizada según ACLS."
  },
  {
    "id": "yuju22_001",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q1] Hombre de 75 años es llevado a urgencias por mareos y palpitaciones desde hace una hora. Su pulso es de 185/min y la presión arterial es de 100/52 mm Hg. Un ECG muestra una taquicardia regular de complejo angosto sin ondas P. Se administra un fármaco que activa los canales de potasio cardíacos y provoca un bloqueo auriculoventricular transitorio. ¿Cuál de los siguientes efectos adversos es más probable que ocurra?",
    "opciones": [
      "Dolor de cabeza intenso",
      "Sedación",
      "Dolor de pecho",
      "Tos seca",
      "Visión amarilla"
    ],
    "correcta": 2,
    "explicacion": "El cuadro corresponde a una TPSV tratada con adenosina (activa canales de K+ cardíacos e induce bloqueo AV transitorio); sus efectos adversos agudos clásicos son opresión/dolor torácico, disnea, rubor facial y sensación de muerte inminente."
  },
  {
    "id": "yuju22_027",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q49] Una paciente joven, presenta un electrocardiograma con complejo QRS ancho, asociado a un acortamiento del segmento PR y presencia de una onda delta. Esta paciente tendrá alto riesgo de:",
    "opciones": [
      "Muerte súbita",
      "Fibrilación auricular",
      "Infarto cardíaco",
      "Bloqueo A-V de tercer grado",
      "Taquicardia paroxística supraventricular"
    ],
    "correcta": 4,
    "explicacion": "El patrón electrocardiográfico de preexcitación ventricular (PR corto, QRS ancho y onda delta, Wolff-Parkinson-White) predispone característicamente a episodios recurrentes de taquicardia paroxística supraventricular (TPSV por reentrada AV)."
  },
  {
    "id": "moodle422_q50_bav3",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P50] Un ECG no presenta correspondencia entre la actividad auricular y la ventricular. El diagnóstico más probable es:",
    "opciones": [
      "Bloqueo AV de primer grado, Mobitz tipo I",
      "Bloqueo AV de segundo grado, Mobitz tipo II",
      "Bloqueo AV de primer grado",
      "Bloqueo AV de tercer grado",
      "Bloqueo AV de cuarto grado"
    ],
    "correcta": 3,
    "explicacion": "La ausencia completa de conducción AV produce disociación auriculoventricular (ondas P y complejos QRS independientes), definición del bloqueo AV completo (3er grado)."
  },
  {
    "id": "preg2_q45_55",
    "temaId": 24,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P45] Paciente de 30 años, COVID-19 positivo hace 6 días. Ingresa con PA 100/70, FC 126 lpm, FR 35 rpm, sat 80% ambiental. EKG (Ritmo Sinusal con ondas T negativas en cara inferior y lateral). ¿Qué tratamiento realizaría a este paciente?",
    "opciones": [
      "Adenosina 6 mg EV en bolo. Si no responde, Adenosina 12 mg EV en bolo.",
      "Administrar Lanatósido C (Cedilanid) 0.4 mg EV hasta lograr una Frecuencia Cardíaca menor a 110 lpm.",
      "Se debe realizar manejo de la patología médica aguda, en este caso de la Neumonía Multifocal COVID-19.",
      "Realizar Cardioversión Eléctrica sincronizada, ya que el paciente se encuentra con signos de inestabilidad hemodinámica."
    ],
    "correcta": 2,
    "explicacion": "Una taquicardia sinusal reactiva a hipoxemia grave y neumonía nunca se trata con cardioversión ni antiarrítmicos; debe corregirse la causa subyacente (oxigenoterapia y manejo de la neumonía COVID-19)."
  },
  {
    "id": "clase_t24_01",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un hombre de 67 años con antecedente de cardiopatía coronaria consulta en urgencias por palpitaciones de 1 hora. Está consciente, con PA 124/76 mmHg, sin dolor torácico ni signos de hipoperfusión. El ECG de 12 derivaciones muestra una taquicardia regular a 168 lpm con complejos QRS de 156 ms (QRS ancho). ¿Cuál es la conducta inicial más segura?",
    "opciones": [
      "Considerarla y manejarla como taquicardia ventricular (TV) hasta demostrar lo contrario, evaluar procainamida o amiodarona (o cardioversión según tolerancia) y evitar estrictamente verapamilo IV por riesgo de hipotensión grave y deterioro hemodinámico.",
      "Administrar verapamilo IV como prueba diagnóstico-terapéutica de primera línea para diferenciar una TSV con aberrancia de una taquicardia ventricular.",
      "Administrar adenosina IV de rutina, ya que una taquicardia regular con QRS > 120 ms y estabilidad hemodinámica siempre corresponde a origen supraventricular.",
      "Diferir el tratamiento antiarrítmico y solicitar un Holter de ritmo ambulatorio porque la normotensión descarta una taquicardia ventricular."
    ],
    "correcta": 0,
    "explicacion": "Regla de seguridad fundamental: toda taquicardia regular de QRS ancho (> 120 ms) debe considerarse TV hasta demostrar lo contrario, priorizando su manejo como TV (procainamida o amiodarona en casos seleccionados, o cardioversión según tolerancia). El verapamilo IV está estrictamente contraindicado en taquicardias regulares de QRS ancho de mecanismo desconocido por riesgo de hipotensión grave y colapso hemodinámico; tampoco debe usarse adenosina de rutina en complejos anchos."
  },
  {
    "id": "clase_t24_02",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un paciente de 61 años ingresa a reanimación con una taquicardia regular de QRS ancho a 185 lpm, pulso carotídeo presente, pero con PA 74/42 mmHg, compromiso de conciencia y extremidades frías. Respecto al manejo eléctrico de las taquiarritmias graves, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Debe completarse el estudio de electrolitos y precisar el mecanismo electrofisiológico exacto antes de entregar cualquier descarga eléctrica.",
      "Corresponde aplicar desfibrilación no sincronizada de entrada, reservando la cardioversión sincronizada solo para la TV polimórfica sostenida y la FV.",
      "En caso de evolucionar a FV o TV sin pulso, la adrenalina y los antiarrítmicos tienen prioridad absoluta por sobre la desfibrilación precoz y la RCP.",
      "Por presentar pulso e inestabilidad hemodinámica, corresponde cardioversión eléctrica sincronizada inmediata para descargar sobre el complejo QRS y evitar la onda T (período vulnerable) con riesgo de inducir FV; la desfibrilación no sincronizada se indica en FV, TV polimórfica sostenida, TV sin pulso o ausencia de QRS identificables."
    ],
    "correcta": 3,
    "explicacion": "Ante inestabilidad hemodinámica, el tratamiento eléctrico tiene prioridad absoluta sobre los fármacos y no debe retrasarse por exámenes. En taquicardia con pulso e inestabilidad se realiza cardioversión eléctrica sincronizada para liberar la descarga sobre el QRS evitando la onda T (período vulnerable de repolarización ventricular que puede desencadenar FV). No se debe sincronizar (desfibrilación no sincronizada) en FV, TV polimórfica sostenida, TV sin pulso o cuando no pueden identificarse complejos QRS; en PCR desfibrilable, la desfibrilación precoz y la RCP de alta calidad son lo más importante."
  },
  {
    "id": "clase_t24_03",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Una mujer de 32 años, sin cardiopatía conocida ni broncoespasmo, consulta por palpitaciones de inicio súbito. Está hemodinámicamente estable (PA 118/74 mmHg, sin dolor torácico ni disnea). El ECG de 12 derivaciones muestra una taquicardia regular a 190 lpm con complejos QRS estrechos (90 ms) sin ondas delta. ¿Cuál es la conducta inicial recomendada?",
    "opciones": [
      "Realizar cardioversión eléctrica sincronizada inmediata sin intentar maniobras vagales, ya que una FC de 190 lpm constituye por sí sola inestabilidad hemodinámica.",
      "Clasificarla como taquicardia supraventricular regular (TPSV), realizar maniobras vagales y, si no revierte, administrar adenosina IV advirtiendo opresión torácica, disnea o rubor transitorios (teniendo precaución en pacientes con broncoespasmo grave).",
      "Tratar como fibrilación auricular iniciando anticoagulación inmediata y control de frecuencia, dado que toda taquicardia de QRS estrecho corresponde a FA.",
      "Administrar sulfato de magnesio IV como fármaco de primera línea en TPSV regular y diferir el ECG de 12 derivaciones hasta después de revertir el ritmo."
    ],
    "correcta": 1,
    "explicacion": "Una taquicardia de QRS estrecho (≤ 120 ms) es siempre de origen supraventricular y se evalúa primero según su repercusión hemodinámica (no solo por la frecuencia). En una TPSV de QRS estrecho regular estable, la secuencia inicial es maniobras vagales → adenosina IV (advirtiendo al paciente opresión torácica, disnea o rubor transitorios y teniendo precaución ante broncoespasmo grave) → bloqueadores nodales seleccionados. En cambio, el QRS estrecho irregular orienta a buscar FA (control de frecuencia o ritmo y evaluación de anticoagulación)."
  },
  {
    "id": "clase_t24_04",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un hombre de 24 años con antecedente de síndrome de Wolff-Parkinson-White (ondas delta en ECG previos) consulta estable por palpitaciones rápidas. El ECG muestra una taquicardia irregular a 200–230 lpm con complejos QRS anchos de morfología cambiante, compatible con fibrilación auricular (FA) preexcitada. ¿Qué fármacos están estrictamente prohibidos y por qué mecanismo fisiopatológico?",
    "opciones": [
      "Solo están contraindicados verapamilo y digoxina por prolongar el intervalo QT; adenosina y amiodarona IV son seguras para frenar la conducción accesoria.",
      "Únicamente la adenosina está prohibida por inducir asistolia sinusal; betabloqueadores y diltiazem constituyen el tratamiento de elección en urgencias.",
      "Están prohibidos los seis bloqueadores nodales/frenadores del nodo AV —adenosina, betabloqueadores, verapamilo, diltiazem, digoxina y amiodarona IV— porque al bloquear el nodo AV derivan toda la actividad auricular desordenada sin freno por la vía accesoria, precipitando fibrilación ventricular (FV).",
      "Están contraindicados los antiarrítmicos clase Ia como procainamida porque bloquean la vía accesoria y aumentan la conducción rápida a través del nodo AV."
    ],
    "correcta": 2,
    "explicacion": "Toda taquicardia irregular de QRS ancho obliga a descartar FA preexcitada y TV polimórfica. En la FA preexcitada están estrictamente prohibidos seis fármacos: adenosina, betabloqueadores, verapamilo, diltiazem, digoxina y amiodarona IV. Al bloquear la conducción a través del nodo AV, toda la actividad eléctrica auricular caótica desciende sin freno por la vía accesoria despolarizando los ventrículos a frecuencias extremas y precipitando FV."
  },
  {
    "id": "clase_t24_05",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Una paciente de 58 años con prolongación adquirida del intervalo QT desarrolla episodios de Torsades de pointes mientras está monitorizada; su magnesemia sérica reciente es de 2,1 mg/dL (normal). ¿Cuál es el manejo farmacológico específico de esta arritmia y qué otro síndrome de muerte súbita revisado en clase predispone a FV especialmente durante fiebre o reposo?",
    "opciones": [
      "Administrar sulfato de magnesio IV incluso con magnesemia normal, ya que estabiliza la membrana del cardiomiocito y suprime las postdespolarizaciones precoces; el síndrome de Brugada predispone a FV especialmente durante fiebre o reposo.",
      "Evitar el sulfato de magnesio al ser normal la magnesemia sérica y administrar adenosina IV; la taquicardia ventricular catecolaminérgica ocurre exclusivamente durante el sueño.",
      "Administrar amiodarona IV como fármaco de elección en Torsades de pointes para acortar el intervalo QT; el síndrome de Brugada solo provoca bradicardia sinusal benigna.",
      "Aplicar siempre cardioversión eléctrica sincronizada de baja energía si la Torsades de pointes se vuelve sostenida, evitando la desfibrilación no sincronizada."
    ],
    "correcta": 0,
    "explicacion": "En Torsades de pointes (TV polimórfica asociada a QT largo con riesgo de degenerar a FV) está indicado administrar sulfato de magnesio IV incluso si la magnesemia es normal, porque estabiliza la membrana del cardiomiocito y suprime las postdespolarizaciones precoces desencadenantes (y si es sostenida/inestable requiere desfibrilación no sincronizada). Entre las arritmias con riesgo de muerte súbita, el síndrome de Brugada se asocia clásicamente a FV durante episodios de fiebre o reposo."
  },
  {
    "id": "clase_t24_06",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Se evalúan tres pacientes: (1) Mujer de 38 años con cólico renal y ritmo sinusal a 48 lpm asintomática; (2) Hombre de 71 años con síncopes inexplicados cada 5 meses y ECG + Holter de 48 h normales; y (3) Mujer de 68 años con intolerancia al ejercicio que en ergometría máxima solo alcanza el 68% de su FC máxima esperada. Según la clase de bradiarritmias, ¿qué valoración es correcta?",
    "opciones": [
      "La paciente 1 requiere hospitalización por bradicardia < 50 lpm; el paciente 2 tiene descartada una disfunción sinusal por ECG normal; y la paciente 3 tiene cronotropismo normal.",
      "La paciente 1 tiene bradicardia fisiológica sin patología; el paciente 2 con síntomas muy infrecuentes/síncope inexplicado tiene indicación de Holter implantable (loop recorder, hasta 3 años); y la paciente 3 cumple criterio de incompetencia cronotrópica (< 80% de FC máxima esperada) como forma de disfunción del nodo sinusal.",
      "En el paciente 2 basta indicar un Apple Watch porque identifica con precisión el ritmo eléctrico de los bloqueos AV, y una pausa sinusal aislada de 3 segundos asintomática obliga siempre a implantar marcapasos.",
      "En el paciente 2 corresponde repetir mensualmente Holter de 24 horas y en la paciente 3 la incompetencia cronotrópica se define recién cuando la FC en esfuerzo es < 50% de la esperada."
    ],
    "correcta": 1,
    "explicacion": "Una FC < 60 lpm (e incluso < 50 lpm en jóvenes sanos, deportistas o sueño) no equivale automáticamente a enfermedad. Para síntomas diarios/frecuentes se pide Holter de 24–48 h; para semanales/mensuales un grabador externo (1–4 semanas); y para síntomas muy infrecuentes o síncope inexplicado un Holter implantable (loop recorder, registro hasta 3 años). La incompetencia cronotrópica (< 80% de la FC máxima esperada en esfuerzo máximo) es una de las seis presentaciones de la DNS; un ECG normal no descarta DNS y una pausa de 3 s sin correlación clínica no indica automáticamente marcapasos."
  },
  {
    "id": "clase_t24_07",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un adulto mayor de 76 años consulta por síncopes y debilidad súbita; su ECG muestra ondas P regulares a 82 lpm y complejos QRS anchos regulares a 30 lpm con disociación AV completa. En el box vecino, otro paciente presenta un bloqueo AV 2:1. ¿Cuál de las siguientes afirmaciones es correcta respecto a la clasificación, ritmos de escape y localización del bloqueo?",
    "opciones": [
      "El primer paciente cursa con un BAV de 2° grado Mobitz I con ritmo de escape nodal estable (QRS ancho, 40–60 lpm) y bajo riesgo de progresar a asistolia.",
      "El BAV de 2° grado Mobitz II se identifica por alargamiento progresivo del intervalo PR hasta bloquear una onda P y corresponde a lesión nodal benigna.",
      "En el BAV 2:1, si la conducción empeora o se bloquea más con atropina o ejercicio se confirma un origen nodal suprahisiano de bajo riesgo.",
      "El primer paciente tiene un BAV de 3° grado (completo) con escape infranodal/ventricular (QRS ancho, 20–40 lpm, inestable y con alto riesgo de asistolia); en el BAV 2:1, la mejoría con atropina o ejercicio sugiere origen nodal mientras que el empeoramiento indica origen infranodal de alto riesgo."
    ],
    "correcta": 3,
    "explicacion": "El BAV de 3° grado (completo) presenta disociación AV total con frecuencia auricular (P) > frecuencia ventricular (QRS) y alto riesgo de asistolia y muerte súbita. El escape nodal (unión AV) tiene QRS estrecho y FC 40–60 lpm (relativamente estable), mientras que el escape infranodal (ventricular) tiene QRS ancho y FC 20–40 lpm (inestable y propenso a parada cardíaca). En Mobitz II el PR es constante con P súbitamente bloqueadas (lesión infranodal). En el reto diagnóstico del BAV 2:1, mejorar con atropina/ejercicio orienta a origen nodal y empeorar o bloquearse más indica nivel infranodal de alto riesgo."
  },
  {
    "id": "clase_t24_08",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un hombre de 69 años ingresa por un infarto agudo al miocardio anterior complicado con BAV completo, ritmo de escape ventricular ancho a 28 lpm, PA 78/46 mmHg y confusión. Respecto al tratamiento farmacológico agudo de la bradicardia inestable y su manejo puente, ¿cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "Repetir atropina IV hasta alcanzar 6 mg totales, ya que el bloqueo vagal resuelve de forma predecible la enfermedad infranodal del sistema His-Purkinje.",
      "Iniciar isoproterenol IV (1–10 µg/min) como terapia puente de primera elección pese al infarto agudo, postergando el marcapasos temporal hasta las 24 horas.",
      "La atropina IV (1 mg cada 3–5 min, máximo 3 mg) suele ser ineficaz en bloqueos infranodales con QRS ancho y el isoproterenol IV está contraindicado en el IAM agudo porque puede empeorar el infarto, debiendo avanzar sin demora a estimulación con marcapasos temporal (parches transcutáneos / sonda transvenosa).",
      "Administrar dopamina IV como cronótropo de primera línea por su efecto altamente predecible y evitar investigar causas reversibles como hiperkalemia o hipotiroidismo."
    ],
    "correcta": 2,
    "explicacion": "La atropina IV (1 mg cada 3–5 min, dosis máxima total 3 mg) es primera línea en bradicardias sintomáticas nodales/supraventriculares, pero falla de forma predecible en bloqueos infranodales (Mobitz II o BAV 3° con QRS ancho), por lo que no debe perderse tiempo repitiendo dosis. Aunque el isoproterenol IV (1–10 µg/min) es fármaco de elección puente en BAV completo infranodal, tiene contraindicación crítica en el IAM agudo porque empeora el infarto, debiendo pasar directamente a estimulación con marcapasos temporal (parches transcutáneos / sonda transvenosa). La dopamina está en desuso por su respuesta poco predecible."
  },
  {
    "id": "clase_t24_09",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Tras descartar causas reversibles (fármacos cronótropos negativos, hiperkalemia, hipotiroidismo, isquemia o infecciones como Lyme en jóvenes), ¿cuál de las siguientes afirmaciones sobre indicaciones de marcapasos definitivo y destino hospitalario es correcta?",
    "opciones": [
      "En la disfunción del nodo sinusal manda el síntoma (sin indicación si es asintomática; modo preferido DDDR para preservar sincronía AV), mientras que en los BAV manda el nivel anatómico (Mobitz II asintomático es indicación Clase IIa, BAV 1° y Mobitz I suprahisiano asintomáticos son Clase III, y jamás debe dejarse un BAV completo en sala convencional).",
      "Un paciente con BAV completo con escape estable que lleva días sintomático en su casa puede observarse en planta convencional sin monitorización continua hasta el implante.",
      "El BAV de 1.er grado asintomático y el Mobitz I nocturno asintomático constituyen indicaciones Clase I de marcapasos definitivo para prevenir muerte súbita.",
      "El bloqueo bifascicular acompañado de síncope inexplicado e intervalo HV ≥ 100 ms en el estudio electrofisiológico no tiene indicación de marcapasos permanente."
    ],
    "correcta": 0,
    "explicacion": "Dos reglas cardinales: en DNS manda el síntoma (si es asintomática no requiere marcapasos; si requiere, el modo preferido es DDDR —o AAIR con conducción AV intacta— para preservar sincronía AV y reducir FA e IC); en BAV manda el nivel anatómico (el bloqueo infranodal se trata aun asintomático: Mobitz II asintomático es Clase IIa; BAV 1° y Mobitz I suprahisiano asintomáticos son Clase III; el bloqueo bifascicular con síncope inexplicado y HV ≥ 100 ms sí tiene indicación). Jamás se debe dejar un BAV completo en sala convencional aunque lleve días así en casa, por riesgo súbito de asistolia."
  },
  {
    "id": "clase_t24_10",
    "temaId": 24,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 24 - Taquiarritmias y Bradiarritmias] Un hombre de 74 años a quien se implantó un marcapasos definitivo bicameral hace 3 semanas por BAV completo consulta por presíncope tras elevar bruscamente el brazo izquierdo por sobre el hombro. El ECG muestra espigas regulares de marcapasos a 65 lpm que NO van seguidas de complejos QRS, con un ritmo de escape ventricular a 34 lpm. ¿Qué patrón de disfunción presenta y qué conceptos clave aplican?",
    "opciones": [
      "Falla de sensado por agotamiento esperable de la batería (duración habitual 2 años); colocar un imán apaga tanto un marcapasos como un desfibrilador (DAI).",
      "Falla de captura probablemente por desplazamiento del electrodo dentro del período vulnerable (primeros 1,5–2 meses post-implante); requiere monitorización, radiografía de tórax, preparación de estimulación temporal e interrogación con programador, recordando que el imán lleva el marcapasos a 80–90 lpm pero en un DAI desactiva las descargas.",
      "Sobresensado por interferencia electromagnética; la visualización de espigas en el ECG asegura captura mecánica efectiva sin necesidad de correlacionar con el pulso real.",
      "Falla de estimulación por fractura tardía del electrodo; se debe aplicar inmediatamente un imán sobre el pecho aun sin conocer si el dispositivo es un marcapasos o un DAI."
    ],
    "correcta": 1,
    "explicacion": "Espigas sin complejos QRS traducen falla de captura (por electrodo desplazado/fracturado, umbral alto, fibrosis, hiperkalemia o batería agotada), recordando que las espigas solo demuestran generación del impulso y siempre deben correlacionarse con el pulso real. El período vulnerable de desplazamiento del electrodo son los primeros 1,5–2 meses post-implante (prohibido elevar el brazo izquierdo sobre el hombro), mientras que la batería dura 8–12 años (promedio 10 años). El diagnóstico definitivo es la interrogación con programador (+ Rx tórax). El imán lleva un marcapasos a 80–90 lpm, pero en un DAI desactiva las descargas, por lo que nunca debe aplicarse sin conocer el dispositivo exacto."
  },
  {
    "id": "moodle_inf_48",
    "temaId": 25,
    "origen": "Oficial / Pauta",
    "pregunta": "48. Paciente 45 años en tratamiento con quimioterapia, último ciclo hace un mes. Ingresa a urgencia por cuadro febril e intenso dolor en zona perianal. Lo examina y encuentra piel con zonas necróticas. Laboratorio destaca leucocitos 2000, 50% PMN. El manejo más apropiado sería:",
    "opciones": [
      "Hospitalizar. Iniciar esquema antibiótico con imipenem y vancomicina en dosis plenas",
      "Hospitalizar. ATB empírico ceftazidima + amikacina",
      "Hospitalizar y aislar. Inicio tratamiento antibiótico y antifúngico",
      "Hospitalizar. Realizar interconsulta a cirugía y Unidad de Paciente Crítico (además de reanimación y ATB amplio espectro)"
    ],
    "correcta": 3,
    "explicacion": "Presenta una infección necrotizante de partes blandas perineal (Gangrena de Fournier) en un paciente inmunocomprometido. La piedra angular que define la sobrevida es el desbridamiento quirúrgico de urgencia (interconsulta inmediata a Cirugía) y manejo en UCI junto con cobertura antibiótica de amplio espectro."
  },
  {
    "id": "uv2021_p2_q44",
    "temaId": 25,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P44] Respecto a neutropenia febril, ¿cuál de las siguientes aseveraciones es falsa?",
    "opciones": [
      "El tratamiento empírico se basa en un betalactámico con acción antipseudomonas",
      "Se debe cubrir SARM con vancomicina o linezolid en todos los pacientes",
      "Se debe pensar en cobertura antifúngica al 5to-7mo día de no respuesta clínica",
      "Debe iniciarse la terapia antibiótica dentro de la primera hora desde el ingreso"
    ],
    "correcta": 1,
    "explicacion": "La cobertura empírica anti-SAMR (vancomicina/linezolid) NO se indica en todos los pacientes con neutropenia febril, sino solo ante criterios específicos (shock/inestabilidad, sospecha de infección de catéter, piel/partes blandas, neumonía, mucositis grave o colonización previa por SAMR)."
  },
  {
    "id": "moodle23_008",
    "temaId": 25,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P4] ¿Cuáles microrganismos afectan con mayor frecuencia a los pacientes con neutropenia febril de alto [riesgo]?:",
    "opciones": [
      "Cocáceas gram positivas y enterobacteriaceas",
      "Pseudomona aeruginosa sp",
      "Complejo mycobacterium tuberculosis",
      "Aspergillus spp"
    ],
    "correcta": 0,
    "explicacion": "En pacientes con neutropenia febril de alto riesgo, los agentes microbiológicamente documentados con mayor frecuencia son las cocáceas Gram positivas (SCN, S. aureus, Streptococcus grupo viridans) y los bacilos Gram negativos entéricos (Enterobacterales como E. coli y Klebsiella); P. aeruginosa es menos frecuente aunque siempre requiere cobertura empírica por su alta letalidad."
  },
  {
    "id": "clase_t25_01",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Una mujer de 59 años con linfoma en quimioterapia recibida hace 13 días consulta en urgencias por decaimiento súbito, disnea, PA 82/48 mmHg, FC 124 lpm y temperatura axilar de 36,3°C. Su hemograma actual muestra un RAN de 680/mm³ (el día previo era de 1.600/mm³). De acuerdo con las definiciones y criterios revisados en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "No cumple criterios de neutropenia febril porque está afebril y su RAN aún supera 500/mm³, debiendo diferirse el inicio de antibióticos hasta constatar fiebre ≥38,5°C o RAN ≤500/mm³.",
      "Debe diagnosticarse y tratarse de inmediato como neutropenia febril de alto riesgo, ya que un descenso previsto desde 1.000/mm³ hacia ≤500/mm³ en 24-48 horas cumple criterio de neutropenia y el shock séptico puede presentarse sin fiebre.",
      "Cumple definición de neutropenia profunda (RAN ≤100/mm³) y prolongada (≥7 días), pero la ausencia de fiebre permite observarla sin antibióticos mientras se esperan los cultivos.",
      "El diagnóstico de neutropenia febril requiere estrictamente dos registros axilares ≥38,5°C separados por cuatro horas junto con un RAN inferior a 100/mm³."
    ],
    "correcta": 1,
    "explicacion": "La neutropenia se define como RAN ≤500/mm³ o descenso previsto desde 1.000/mm³ a ≤500/mm³ en 24-48 horas (profunda si ≤100/mm³; prolongada si ≤500/mm³ por ≥7 días). Aunque la fiebre se define como T° axilar ≥38,5°C o dos registros ≥38°C separados por una hora, en clase se enfatiza que el shock séptico puede presentarse SIN fiebre: ante un paciente post-quimioterapia en malas condiciones, hipotenso o con clínica respiratoria/GI, debe manejarse de inmediato como neutropenia febril de alto riesgo."
  },
  {
    "id": "clase_t25_02",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un hombre de 52 años con leucemia mieloide aguda cursa su día 14 post-quimioterapia de inducción y presenta fiebre de 38,8°C, dolor abdominal intenso en fosa ilíaca derecha, diarrea profusa y RAN de 80/mm³. Respecto a la cronología, patogenia, etiología esperada y evaluación de este cuadro, ¿cuál aseveración es correcta?",
    "opciones": [
      "El cuadro ocurre fuera de la ventana habitual de nadir (que acontece entre los días 2 y 5 post-quimioterapia) y las infecciones virales representan la causa más frecuente.",
      "La incidencia de neutropenia febril es mayor en tumores sólidos (hasta 80%) que en neoplasias hematológicas (10-50%), predominando los hongos como causa inicial desde las primeras horas.",
      "El dolor abdominal con diarrea en un paciente neutropénico descarta un origen gastrointestinal por translocación y se clasifica como complicación de bajo riesgo si no hay fiebre >39°C.",
      "Se encuentra en el período clásico de nadir post-quimioterapia (días 12-16, dentro de la ventana 7-21), la patogenia involucra mielosupresión y lesión mucosa con translocación de microbiota endógena —predominando bacilos Gram negativos como E. coli, Klebsiella y P. aeruginosa— y la clínica obliga a sospechar enterocolitis neutropénica (tiflitis) como criterio de alto riesgo, estudiándola rápidamente con ecografía o TC abdominal."
    ],
    "correcta": 3,
    "explicacion": "La neutropenia febril ocurre en 10-50% de tumores sólidos y hasta 80% de neoplasias hematológicas, habitualmente entre los días 7-21 post-quimioterapia con nadir en los días 12-16. Se produce por mielosupresión sumada a lesión de barreras mucosas y cutáneas, permitiendo la translocación de microbiota endógena hacia la sangre. Lo más frecuente son bacterias, mayoritariamente bacilos Gram negativos (E. coli, Klebsiella, P. aeruginosa). El dolor abdominal y diarrea importante son criterios de alto riesgo y orientan a enterocolitis neutropénica (tiflitis), que debe estudiarse con ecografía o TC abdominal (lo que sea más rápido)."
  },
  {
    "id": "clase_t25_03",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Una mujer de 61 años con cáncer de mama en quimioterapia hace 11 días, portadora de catéter venoso central (reservorio), acude a urgencias por fiebre axilar de 38,7°C y escalofríos de 2 horas de evolución. PA 112/68 mmHg, FC 108 lpm, RAN 220/mm³. ¿Cuál es la conducta correcta durante la primera hora de atención en urgencias?",
    "opciones": [
      "Evaluar ABCDE y estabilidad, indagar antecedentes (ciclos de QT, antibióticos recientes, colonizaciones y NF previas), obtener 2 a 3 sets de hemocultivos más muestras desde el CVC antes del antibiótico (y lactato si sospecha sepsis) e iniciar antibioterapia empírica de amplio espectro dentro de los primeros 60 minutos.",
      "Solicitar primero radiografía de tórax, orina completa y urocultivo, esperando estos resultados para decidir si iniciar antibióticos y tomando un solo hemocultivo periférico para evitar contaminación.",
      "Administrar la primera dosis de antibiótico endovenoso y postergar la toma de hemocultivos durante 6 horas, evitando extraer muestras del CVC por riesgo de diseminación hematógena.",
      "Indicar antipiréticos endovenosos, monitorizar 4 horas para descartar shock y, si la temperatura desciende bajo 38°C, diferir los cultivos y el tratamiento antibiótico."
    ],
    "correcta": 0,
    "explicacion": "El manejo en urgencias durante la primera hora se basa en tres pilares: 1) Reconocer y estabilizar (ABCDE, acceso vascular, reanimación si corresponde) junto a historia dirigida (QT, ATB recientes, colonización, NF previas) y examen físico buscando focos; 2) Estudiar sin demorar: lactato si sospecha sepsis y 2-3 sets de hemocultivos (para reducir contaminación e identificar bien el patógeno) incluyendo muestras de CVC si existe, ANTES del antibiótico; y 3) Tratar precozmente: iniciar antibióticos de amplio espectro dentro de los primeros 60 minutos."
  },
  {
    "id": "clase_t25_04",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un hombre de 67 años con antecedente de EPOC, en quimioterapia ambulatoria por cáncer de colon (tumor sólido), consulta en urgencias por fiebre axilar de 38,6°C y RAN de 320/mm³. Presenta síntomas de intensidad moderada, PA 118/74 mmHg (sin hipotensión) y signos de deshidratación que requieren aporte de fluidos parenterales. Al aplicar el índice MASCC enseñado en clase, ¿cuál es su puntaje, clasificación y destino?",
    "opciones": [
      "MASCC de 23 puntos (bajo riesgo por estar normotenso y provenir de manejo ambulatorio); candidato a tratamiento antibiótico oral domiciliario.",
      "MASCC de 21 puntos (bajo riesgo límite); puede egresar con antibióticos orales tras una carga inicial de suero fisiológico en urgencias.",
      "MASCC de 15 puntos (<21, alto riesgo: síntomas moderados 3 + sin hipotensión 5 + tumor sólido 4 + paciente ambulatorio 3, sin sumar puntos por edad ≥60, EPOC ni deshidratación); requiere hospitalización y antibioterapia endovenosa.",
      "El índice MASCC no es aplicable en tumores sólidos, debiendo clasificarse automáticamente como bajo riesgo por ausencia de hipotensión."
    ],
    "correcta": 2,
    "explicacion": "Según la tabla MASCC revisada en clase: síntomas ausentes/leves = 5 (moderados = 3), sin hipotensión = 5, sin EPOC = 4, tumor sólido o sin IFI previa = 4, sin deshidratación = 3, paciente ambulatorio = 3 y edad <60 años = 2. En este paciente: síntomas moderados (3) + sin hipotensión (5) + tumor sólido (4) + ambulatorio (3) + EPOC (0) + deshidratación (0) + edad ≥60 (0) = 15 puntos. Un puntaje MASCC <21 clasifica como neutropenia febril de alto riesgo (NFAR), requiriendo hospitalización y antibióticos IV."
  },
  {
    "id": "clase_t25_05",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Una mujer de 54 años en quimioterapia ambulatoria por cáncer de mama (tumor sólido) consulta por fiebre de 38,5°C y RAN de 380/mm³. Está normotensa (PA 120/76 mmHg), sin deshidratación ni foco pulmonar, pero presenta estado funcional ECOG 2, glicemia de 190 mg/dL sin diabetes previa (hiperglicemia inducida por estrés) y mucositis oral grado 2 (monocitos 340/µL, sin EPOC ni enfermedad cardiovascular). Al aplicar la escala CISNE, ¿cuál es el resultado y su conducta?",
    "opciones": [
      "CISNE de 2 puntos (riesgo intermedio), ya que el ECOG y la hiperglicemia por estrés no forman parte de las variables puntuables de esta escala.",
      "CISNE de 5 puntos (ECOG ≥2: 2 + hiperglicemia inducida por estrés: 2 + mucositis grado ≥2: 1), clasificándola como alto riesgo (≥3) en una escala validada especialmente para tumores sólidos, por lo que no es candidata a manejo ambulatorio.",
      "CISNE de 1 punto (riesgo intermedio), porque la mucositis solo aporta puntaje a partir del grado 3 con intolerancia total a la deglución.",
      "CISNE de 0 puntos (bajo riesgo), dado que la estabilidad hemodinámica y los monocitos >200/µL permiten el manejo oral domiciliario inmediato."
    ],
    "correcta": 1,
    "explicacion": "La escala CISNE está especialmente validada para pacientes clínicamente estables con tumores sólidos y clasifica en bajo riesgo (0), intermedio (1-2) y alto riesgo (≥3). Sus variables son: ECOG ≥2 (2 pts), hiperglicemia inducida por estrés (2 pts), monocitos <200/µL (1 pt), EPOC (1 pt), enfermedad cardiovascular crónica (1 pt) y mucositis grado ≥2 (1 pt). Esta paciente suma 2 + 2 + 1 = 5 puntos (alto riesgo, ≥3), por lo que debe hospitalizarse y recibir manejo de NFAR pese a su estabilidad hemodinámica aparente."
  },
  {
    "id": "clase_t25_06",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un hombre de 47 años con cáncer testicular en quimioterapia ambulatoria consulta por fiebre axilar de 38,5°C y RAN de 410/mm³. Está clínicamente estable, sin complicaciones ni foco grave, con MASCC de 24 y CISNE de 0, buena tolerancia oral y condiciones que permiten seguimiento estrecho. No ha recibido profilaxis previa con quinolonas, pero tiene antecedente de anafilaxia severa a penicilinas y cefalosporinas. ¿Cuál es el esquema oral de elección?",
    "opciones": [
      "Amoxicilina/ácido clavulánico en monoterapia oral por 7 días, evitando quinolonas de primera línea en pacientes de bajo riesgo.",
      "Levofloxacino oral en monoterapia, ya que la cobertura frente a cocáceas Gram positivas o anaerobios no es necesaria en el manejo ambulatorio.",
      "Ciprofloxacino más cefadroxilo vía oral, debido a que las cefalosporinas de primera generación carecen de reactividad cruzada en anafilaxia a penicilinas.",
      "Ciprofloxacino más clindamicina vía oral (alternativa indicada en alergia a betalactámicos frente al esquema estándar de ciprofloxacino más amoxicilina/ácido clavulánico), siempre que no haya recibido profilaxis previa con quinolonas."
    ],
    "correcta": 3,
    "explicacion": "La neutropenia febril de bajo riesgo (NFBR) seleccionada —clínicamente estable, sin complicaciones, MASCC ≥21, tolerancia oral y seguimiento estrecho— puede manejarse ambulatoriamente por vía oral. El esquema oral estándar es ciprofloxacino + amoxicilina/ácido clavulánico; en caso de alergia a betalactámicos, la alternativa enseñada en clase es ciprofloxacino + clindamicina. Una regla fundamental es evitar quinolonas si el paciente recibió profilaxis previa con ellas."
  },
  {
    "id": "clase_t25_07",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Una mujer de 63 años con linfoma difuso de células grandes B presenta su primer episodio de neutropenia febril de alto riesgo (RAN 90/mm³, MASCC 17, T° 38,6°C). Se encuentra hemodinámicamente estable (PA 116/72 mmHg, lactato normal), sin catéter venoso central, sin lesiones cutáneas, sin mucositis grave y sin colonización previa conocida por bacterias multirresistentes (en un centro sin alta prevalencia basal de BLEE). Tras tomar los hemocultivos, ¿cuál es la terapia empírica endovenosa de elección?",
    "opciones": [
      "Monoterapia antipseudomónica endovenosa con cefepime o piperacilina/tazobactam según epidemiología local, evitando el uso rutinario de vancomicina y reservando carbapenémicos para shock o alta prevalencia/antecedente de BLEE.",
      "Meropenem asociado sistemáticamente a vancomicina y caspofungina desde la primera hora en toda neutropenia febril de alto riesgo.",
      "Ceftriaxona en monoterapia endovenosa, ya que la cobertura de Pseudomonas aeruginosa solo se requiere ante inestabilidad hemodinámica.",
      "Ciprofloxacino más amoxicilina/ácido clavulánico vía oral manteniendo observación en urgencias durante 12 horas."
    ],
    "correcta": 0,
    "explicacion": "En la neutropenia febril de alto riesgo (NFAR) clínicamente estable, el tratamiento empírico IV de primera línea según la clase es cefepime o piperacilina/tazobactam, ajustado a la epidemiología local. Los carbapenémicos (meropenem o imipenem) se reservan para pacientes en shock/inestables o contextos de alta prevalencia/antecedente de BLEE o MDR. Asimismo, debe evitarse el uso rutinario de vancomicina o linezolid, reservándolos para casos con sospecha clínica de cocáceas Gram positivas resistentes."
  },
  {
    "id": "clase_t25_08",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un hombre de 58 años con leucemia mieloide aguda hospitalizado hace 18 días, con antecedente reciente de colonización rectal por Klebsiella pneumoniae productora de BLEE y portador de un catéter venoso central con eritema y secreción purulenta en el sitio de inserción, evoluciona con fiebre de 39,1°C, PA 78/46 mmHg que requiere noradrenalina, lactato 4,8 mmol/L y RAN de 40/mm³. Tras tomar hemocultivos periféricos y del CVC, ¿cuál es el esquema empírico inicial más adecuado?",
    "opciones": [
      "Cefepime en monoterapia endovenosa, por cubrir de manera confiable tanto enterobacterias productoras de BLEE como estafilococos resistentes asociados a catéter.",
      "Ertapenem más amikacina, por ser ertapenem el carbapenémico de elección para cubrir Pseudomonas aeruginosa en shock séptico neutropénico.",
      "Carbapenémico antipseudomónico (meropenem o imipenem) asociado a vancomicina (o linezolid), cubriendo enterobacterias BLEE, Pseudomonas y cocáceas Gram positivas resistentes asociadas al CVC.",
      "Piperacilina/tazobactam más fluconazol oral, difiriendo la cobertura anti-Gram positiva hasta contar con antibiograma a las 48 horas."
    ],
    "correcta": 2,
    "explicacion": "En NFAR con shock séptico, inestabilidad hemodinámica o antecedente/alta prevalencia de BLEE/MDR, la terapia de elección es un carbapenémico antipseudomónico (meropenem o imipenem; NO ertapenem, que carece de actividad frente a P. aeruginosa). Además, la presencia de un foco claro de catéter venoso central y shock genera alta sospecha de cocáceas Gram positivas resistentes, por lo que está indicado asociar vancomicina o linezolid desde el inicio."
  },
  {
    "id": "clase_t25_09",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un paciente hospitalizado por neutropenia febril de alto riesgo completa 60 horas de tratamiento empírico con cefepime endovenoso. Los hemocultivos iniciales y la búsqueda de focos son negativos. Se mantiene hemodinámicamente estable, en buenas condiciones generales y sin nuevos síntomas, aunque ha persistido con alzas térmicas aisladas de 38,2°C. Respecto a la reevaluación a las 48-72 horas y la duración de la terapia enseñadas en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "La persistencia de fiebre a las 48-72 horas obliga automáticamente a rotar a meropenem y agregar vancomicina incluso en un paciente clínicamente estable sin nuevos focos.",
      "La fiebre persistente aislada en un paciente estable no obliga por sí sola a ampliar el espectro antibacteriano; debe reevaluarse clínicamente y revisar cultivos, y en casos sin foco ni etiología demostrada que evolucionen estables con ≥72 horas de terapia en NFAR puede incluso valorarse la suspensión precoz según criterios clínicos.",
      "En toda neutropenia febril sin foco ni microorganismo demostrado es obligatorio completar al menos 14 días continuos de antibioterapia endovenosa de amplio espectro.",
      "Ante hemocultivos negativos a las 48 horas se debe suspender de inmediato toda terapia antibiótica aunque persista febril, sin necesidad de búsqueda sistemática de focos."
    ],
    "correcta": 1,
    "explicacion": "En la reevaluación a las 48-72 horas, una regla clave destacada en clase es que 'la fiebre persistente aislada en un paciente estable no obliga a ampliar el espectro antibacteriano'. Si hay deterioro o evolución desfavorable se buscan focos sistemáticamente, se repiten cultivos y se ajusta cobertura; en cambio, si hay evolución favorable con estabilidad hemodinámica y sin foco ni etiología demostrada, la tabla de duración de terapia indica valorar suspensión precoz tras ≥72 horas de tratamiento en NFAR según criterios clínicos (mientras que en infecciones clínica o microbiológicamente documentadas la duración depende del foco, microorganismo y evolución)."
  },
  {
    "id": "clase_t25_10",
    "temaId": 25,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 25 - Neutropenia Febril] Un hombre de 49 años en quimioterapia de inducción por leucemia mieloide aguda, con neutropenia profunda (RAN 50/mm³) y prolongada (11 días), persiste febril al 6° día pese a antibioterapia antibacteriana adecuada, agregando tos seca, dolor pleurítico derecho y hemoptisis leve. Respecto al estudio dirigido y la terapia antifúngica de la infección fúngica invasora (IFI) revisados en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "El fluconazol endovenoso en dosis altas es el fármaco de primera línea tanto para la aspergilosis invasora como para la mucormicosis, siendo innecesaria la TC de tórax si la radiografía es normal.",
      "El voriconazol es el tratamiento de elección para la candidemia o candidiasis invasora, mientras que la mucormicosis se trata preferentemente con caspofungina en monoterapia.",
      "El estudio dirigido incluye TC de tórax, galactomanano sérico (y β-D-glucano según disponibilidad) más broncoscopia con LBA si su condición lo permite; terapéuticamente, el manejo empírico en alto riesgo emplea caspofungina o anfotericina B liposomal, la aspergilosis invasora se trata con voriconazol, la mucormicosis con anfotericina B liposomal y la candidemia con una equinocandina (como caspofungina).",
      "Incluso si el paciente se vuelve hemodinámicamente inestable con sospecha de IFI, debe evitarse agregar un antifúngico empírico hasta obtener confirmación histológica pulmonar definitiva."
    ],
    "correcta": 2,
    "explicacion": "La neutropenia profunda y prolongada en LMA con fiebre persistente y síntomas pulmonares (tos, dolor pleurítico, hemoptisis) eleva fuertemente la sospecha de IFI (Aspergillus, Candida, mucorales). El estudio dirigido incluye TC de tórax (y TC de senos paranasales si síntomas rinosinusales), galactomanano sérico, β-D-glucano y broncoscopia con LBA si es factible. Según la tabla de tratamiento de IFI de la clase: empírico en alto riesgo = caspofungina o anfotericina B liposomal (que en pacientes inestables con sospecha de IFI debe agregarse sin demora); aspergilosis invasora = voriconazol; mucormicosis = anfotericina B liposomal; y candidiasis invasora/candidemia = equinocandina (como caspofungina)."
  },
  {
    "id": "pauta_nefro_1",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro/Hemato] 1) Paciente masculino de 28 años con antecedentes de DM tipo 1 / DLP / retinopatía diabética / ICC, con reciente inicio de hemodiálisis hace 3 meses por CVC transitorio, diuresis residual de 1 L/día. Asiste a urgencias por palpitaciones, mareo y parestesias de extremidades superiores de 2 días de evolución. ECG: ritmo sinusal, FC 45x' sin alteración del ST, con ondas T picudas en todas las derivadas, onda P aplanada y QRS sin ensanchamiento. ¿Qué tipo de desequilibrio hidroelectrolítico espera encontrar?",
    "opciones": [
      "Hiperkalemia",
      "Hipokalemia",
      "Hipocalcemia",
      "Hipercalcemia"
    ],
    "correcta": 0,
    "explicacion": "Las ondas T picudas y simétricas, seguidas de aplanamiento de la onda P y bradicardia en un paciente en hemodiálisis son hallazgos electrocardiográficos clásicos de Hiperkalemia."
  },
  {
    "id": "pauta_nefro_2",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Hemato/Nefro] 2) Con respecto al caso clínico anterior, te llegan reportes de exámenes que destacan anemia en hemograma con Hb 8,3, Hto 25,4%, con parámetros infecciosos apagados y defines hospitalizar. En sala llega reporte con ferremia: 9, saturación de transferrina: 12%, Ferritina: 80 ng/mL, vitamina B12: 300 pg/mL y tú decides:",
    "opciones": [
      "Carga de fierro (Venofer) 100 mg iv post hemodiálisis + Neurobionta IM semanal por 4 semanas.",
      "Carga de fierro oral 200 mg vo cada 12 hrs.",
      "Carga de fierro (Venofer) 100 mg iv día.",
      "Carga de fierro (Venofer) 100 mg iv cada 48 hrs + Eritropoyetina."
    ],
    "correcta": 3,
    "explicacion": "En pacientes con ERC en hemodiálisis, se define déficit de hierro cuando la saturación de transferrina es ≤ 20% y la ferritina es ≤ 100-200 ng/mL. Requiere reposición con hierro endovenoso (hierro sacarosa/Venofer) asociado a agentes estimulantes de la eritropoyesis (Eritropoyetina)."
  },
  {
    "id": "pauta_nefro_10",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "10) Hombre de 55 años con antecedentes de diabetes mellitus tipo 2 insulinorrequiriente con última hemoglobina glicosilada hace 3 meses en 10,5%, en control se evidencia relación albuminuria/creatininuria (RAC) 4,2 g/g, orina completa sin glóbulos rojos, albuminemia 4,0 g/dL. Al examen físico edema de tobillos leve bilateral. RAC previo de 3,8 g/g. ¿Qué indicaría en relación a este hallazgo de laboratorio?",
    "opciones": [
      "Solicito tamizaje de neoplasias por edad",
      "Solicito serologías de VHB, VHC y VIH",
      "Derivo a nefrología para biopsia renal",
      "Optimizar control de su diabetes."
    ],
    "correcta": 3,
    "explicacion": "En un paciente con DM2 mal controlada (HbA1c 10,5%), evolución progresiva de macroalbuminuria (de 3,8 a 4,2 g/g) y sedimento urinario inactivo (sin hematuria), el cuadro es compatible con Nefropatía Diabética clásica (no requiere biopsia renal) y la medida prioritaria es optimizar el control glicémico y bloqueo del SRAA/iSGLT2."
  },
  {
    "id": "examen2022_2_erc_dm",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 2] Hombre de 62 años con diagnóstico de diabetes mellitus tipo 2 hace 15 años, última HbA1c de control 8,2% con neuropatía diabética asociada, sin retinopatía. En control del CESFAM se evidencia creatinina plasmática 1,6 mg/dL (basal 0,8 mg/dL hace 3 meses), orina completa: proteínas 100 mg, sedimento: GR 10-12 por campo, GB 0-2 por campo. Relación albuminuria/creatininuria 720 mg/g. ¿Qué indicaría?",
    "opciones": [
      "Optimizar tratamiento de diabetes y mantener control en CESFAM",
      "Derivación a nefrología",
      "Agrega bloqueo del eje y control en 6 meses más en CESFAM",
      "Derivación a urgencias para hospitalizar"
    ],
    "correcta": 1,
    "explicacion": "Presenta múltiples banderas rojas de nefropatía NO diabética (y criterios formales de derivación a nefrología): deterioro rápido de la función renal (creatinina se duplicó en 3 meses), hematuria microscópica (GR 10-12/campo), albuminuria severa (A3: 720 mg/g) y ausencia de retinopatía diabética pese a 15 años de DM2."
  },
  {
    "id": "uv2021_p2_q26",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P26] Acerca de la progresión de la ERC, marque la correcta:",
    "opciones": [
      "La progresión de la ERC se define por un descenso sostenido del FG > 5 ml/min/1,73 m2 al año",
      "La progresión de la ERC se define por cambio categoría (de G1 a G2, de G2 a G3, de G3 a G3b, de G3b a G4 o de G4 a G5) al año",
      "La hiperuricemia contribuye a la progresión de la ERC, por lo que se sugiere tener niveles de ácido úrico < 9 mg/dl",
      "Al bloquear el SRAA, se ha demostrado la estabilización de la progresión de la ERC, pero no su reversión."
    ],
    "correcta": 0,
    "explicacion": "Las guías KDIGO definen progresión rápida de la ERC como un descenso sostenido del filtrado glomerular > 5 mL/min/1,73 m² al año. El cambio de categoría requiere además una caída ≥ 25% del FG basal, y KDIGO no recomienda tratar hiperuricemia asintomática para frenar progresión."
  },
  {
    "id": "uv2021_p2_q27",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P27] Acerca de los fármacos antihipertensivos que se deben ocupar en la ERC, marque la correcta:",
    "opciones": [
      "Los antagonistas de la aldosterona son considerados como antiproteinuricos y uno de los afectos adicionales es reducir el riesgo de hiperkalemia.",
      "Los IECA están indicados cuando hay estenosis renal bilateral",
      "A diferencia de los IECA, los ARA II disminuyen la fibrosis glomerular",
      "Los calcioantagonistas no DHP, disminuyen la presión intraglomerular"
    ],
    "correcta": 3,
    "explicacion": "Los calcioantagonistas no dihidropiridínicos (verapamilo, diltiazem) vasodilatan tanto la arteriola aferente como la eferente, reduciendo la presión intraglomerular y la proteinuria. Los antagonistas de aldosterona aumentan (no reducen) el riesgo de hiperkalemia; los IECA están contraindicados en estenosis arterial renal bilateral; y tanto IECA como ARA II reducen la fibrosis glomerular."
  },
  {
    "id": "yuju22_010",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q12] Paciente hipertenso e insuficiente renal, de 60 años, en tratamiento con enalapril 10 mg cada 12 horas, refiere debilidad. Se encuentra en buenas condiciones generales, con PA: 120/80 y FC: 70x', sin alteraciones en el examen físico. Trae exámenes generales, entre los que destacan K: 5,9 mEq/l y creatinina 1,6 mg/dl, sin alteraciones en los lípidos, hemograma, ni en las pruebas hepáticas. Su electrocardiograma no muestra alteraciones. ¿Cuál es la conducta más adecuada para el manejo de este paciente?",
    "opciones": [
      "Aumentar la dosis del enalapril",
      "Remplazar el enalapril por un diurético tiazídico",
      "Remplazar el enalapril por losartán",
      "Hospitalizar, administrar nitroprusiato endovenoso",
      "Mantener el tratamiento sin cambio"
    ],
    "correcta": 1,
    "explicacion": "Ante hiperkalemia (5,9 mEq/L) secundaria a IECA en paciente con ERC y ECG normal, se debe suspender el enalapril (evitando cambiarlo por ARA-II como losartán, que también retiene potasio); un diurético tiazídico controla la PA y promueve la excreción urinaria de potasio."
  },
  {
    "id": "yuju22_012",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q15] Mujer 47 años, consulta por hematuria y dolor en ambos flancos. Tiene antecedentes de infecciones urinarias recurrentes. También se queja de edema bimaleolar e edema facial. Ella ha expulsado cálculos urinarios dos veces antes. Su madre también tiene antecedentes de cálculos urinarios y se sometió a un trasplante renal. T° 38,0 °C, FC 110/min y PA 150/98 mm Hg. Se sienten masas bilaterales palpables en los flancos. El hemograma está normal. Creatinina sérica es de 2,7 mg/dL. ¿Cuál de los siguientes hallazgos adicionales es más probable que se observe en este paciente?",
    "opciones": [
      "Lesiones óseas osteolíticas.",
      "Quistes hepáticos múltiples",
      "Miocardiopatía dilatada",
      "Aneurisma poplíteo",
      "Reflujo vesicoureteral"
    ],
    "correcta": 1,
    "explicacion": "Masas bilaterales en flancos, hematuria, nefrolitiasis, HTA, ERC (Cr 2,7) y antecedente materno de trasplante renal corresponden a poliquistosis renal autosómica dominante (PQRAD), cuya manifestación extrarrenal más frecuente son los quistes hepáticos múltiples."
  },
  {
    "id": "yuju22_015",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q18] ¿Cuál de las siguientes alteraciones orienta más a una insuficiencia renal crónica y la diferencia de una insuficiencia renal aguda?:",
    "opciones": [
      "Elevación de la PTH",
      "Anemia normocítica, normocrómica",
      "Acidosis metabólica",
      "Ecografía renal con riñones pequeños y con aumento de la refringencia.",
      "Fracción excretada de sodio elevada"
    ],
    "correcta": 3,
    "explicacion": "La presencia de riñones disminuidos de tamaño (< 9 cm), hiperecogénicos (aumento de refringencia) y con pérdida de la diferenciación corticomedular en la ecografía renal es el hallazgo más específico de cronicidad (ERC) frente a una IRA."
  },
  {
    "id": "moodle23_014",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P33 (39)] Paciente diabético ingresa desde urgencia con síndrome urémico, sin encefalopatía, pero con acidosis metabólica severa que no responde a manejo médico. [Al examen: Presión] Arterial 90/60 mmHg, Frecuencia cardiaca 85 latidos por minto, SatO2 98 por ciento ambiental. Frecuencia respiratoria 16 rpm. Evaluado por Ud., residente de in[ternado/medicina interna]. Para evitar síndrome de desequilibrio:",
    "opciones": [
      "Indica diálisis por 2 horas con UF de 4 litros",
      "Indica diálisis por 2 horas con UF isovolumétrica",
      "Indica diálisis por 2 horas con UF de 2 litros",
      "Indica diálisis por 4 horas con UF de 4 litros"
    ],
    "correcta": 1,
    "explicacion": "Para prevenir el síndrome de desequilibrio dialítico en la primera sesión de hemodiálisis en un paciente urémico (y sin congestión pulmonar, con PA límite de 90/60 mmHg), se prescribe una sesión inicial corta (2 horas), con bajo flujo sanguíneo y ultrafiltración isovolumétrica (sin extracción neta agresiva de volumen)."
  },
  {
    "id": "moodle1f6_030",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Puntu - P86 (enunciado \"87.\")] En cuanto a la proteinuria, marque la correcta:",
    "opciones": [
      "No hay correlación entre la proteinuria y el riesgo de morir por eventos cardiovasculares",
      "Es causante de daño renal al activar genes vasoactivos, fibrogénicos e inflamatorios en el parénquima renal.",
      "Para cuantificarla el único examen validado es la proteinuria en 24 hrs",
      "La proteinuria siempre es patológica y requiere estudiarla"
    ],
    "correcta": 1,
    "explicacion": "La proteinuria es nefrotóxica per se al inducir activación tubular de NF-κB y genes vasoactivos, proinflamatorios y fibrogénicos que conducen a fibrosis tubulointersticial. No siempre es patológica (existe proteinuria funcional/transitoria u ortostática), se correlaciona fuertemente con mortalidad CV y puede cuantificarse con IPC/RAC en muestra aislada."
  },
  {
    "id": "moodle1f6_036",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Puntu - P38] ¿Cuál de estos fármacos son antiproteinuricos?. I: Furosemida; II: Carvedilol; III. Espironolactona; IV. Losartan; V. Metformina",
    "opciones": [
      "I,II,III",
      "I,III,IV",
      "III,IV",
      "Todos"
    ],
    "correcta": 2,
    "explicacion": "Tanto los antagonistas de receptores de angiotensina II (losartán) como los antagonistas del receptor de mineralocorticoides (espironolactona) tienen efecto antiproteinúrico demostrado al reducir la presión intraglomerular y la activación del eje RAA; furosemida, carvedilol y metformina no se clasifican como fármacos antiproteinúricos."
  },
  {
    "id": "moodle422_q08_erc_clearance",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P8] ¿Cuál de los siguientes estudios es el más preciso para saber si existe una disminución de la función renal?",
    "opciones": [
      "Nivel de urea en sangre",
      "Aclaramiento de urea",
      "Aclaramiento de creatinina",
      "Urografía venosa",
      "Concentración de creatinina en sangre"
    ],
    "correcta": 2,
    "explicacion": "Entre las opciones, el aclaramiento (clearance) de creatinina estima mucho mejor la tasa de filtración glomerular que la creatinina o urea aisladas."
  },
  {
    "id": "moodle422_q31_hiperk_ecg",
    "temaId": 26,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P31] Un paciente de 43 años con insuficiencia renal crónica terminal se presenta con ondas T picudas en el ECG. Para revertir los cambios electrocardiográficos se debe administrar:",
    "opciones": [
      "Bicarbonato de sodio",
      "Gluconato de calcio",
      "Furosemida",
      "Una resina de intercambio catiónico",
      "Glucosa e insulina"
    ],
    "correcta": 1,
    "explicacion": "Ante hiperkalemia con repercusión electrocardiográfica, el primer fármaco para estabilizar la membrana miocárdica y revertir los cambios en el ECG en minutos es el gluconato de calcio EV."
  },
  {
    "id": "clase_t26_01",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Hombre de 54 años acude asintomático a control con ecografía abdominal que mostró dos quistes renales simples bilaterales. Sus exámenes repetidos con 4 meses de diferencia informan VFG estimada por CKD-EPI de 74 mL/min/1,73 m² y relación albuminuria/creatininuria (RAC) de 12 mg/g, con sedimento urinario normal. Según la definición y clasificación KDIGO revisada en clase, ¿qué conclusión es correcta?",
    "opciones": [
      "Cumple criterios de ERC estadio G2A1 debido a la persistencia por más de 3 meses de alteraciones estructurales en la ecografía renal.",
      "Cumple criterios de ERC estadio G2A1 únicamente por presentar una VFG persistentemente inferior a 90 mL/min/1,73 m².",
      "No cumple criterios de ERC, ya que los quistes renales simples son hallazgos irrelevantes y en estadios G1-G2 se exige albuminuria u otro marcador de daño renal.",
      "No cumple criterios de ERC solo porque requiere confirmación histológica por biopsia renal para catalogar daño estructural en etapas iniciales."
    ],
    "correcta": 2,
    "explicacion": "La ERC requiere >3 meses de VFG <60 mL/min/1,73 m² o de indicadores de lesión renal con implicancia para la salud (ej. riñones poliquísticos o atróficos, albuminuria, alteraciones persistentes del sedimento). Para estadios G1 y G2 es obligatorio contar con albuminuria u otro indicador de daño; los quistes renales simples son hallazgos irrelevantes que no permiten diagnosticar ERC."
  },
  {
    "id": "clase_t26_02",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Respecto al tamizaje y a la estimación de la velocidad de filtración glomerular (VFG) con creatinina y cistatina C según las guías KDIGO revisadas en clase, ¿en cuál de los siguientes pacientes está especialmente indicado utilizar cistatina C?",
    "opciones": [
      "Paciente de 68 años con cirrosis hepática avanzada y sarcopenia severa en estudio por sospecha de enfermedad renal.",
      "Deportista de 25 años sano que consume suplementos de creatina y presenta una elevación leve de creatinina sérica.",
      "Paciente diabético tipo 2 normopeso con VFG por CKD-EPI de 44 mL/min/1,73 m² y RAC persistente de 420 mg/g.",
      "Adulto de 30 años sin comorbilidades ni factores de riesgo que acude a control preventivo anual para tamizaje poblacional."
    ],
    "correcta": 0,
    "explicacion": "Las guías KDIGO recomiendan cistatina C en condiciones donde la creatinina resulta poco exacta: masa muscular extrema (sarcopenia u obesidad), enfermedad hepática o cáncer. En deportistas que consumen creatina, el alza leve de creatinina no obliga a suspender el suplemento ni a pedir cistatina C, bastando interpretarla con criterio clínico; además, el screening KDIGO se dirige a población con factores de riesgo."
  },
  {
    "id": "clase_t26_03",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Mujer de 66 años con nefropatía diabética avanzada (ERC estadio G4A3) en tratamiento crónico con insulina NPH consulta por episodios repetidos de hipoglicemia sintomática pese a mantener sin cambios su alimentación y dosis habituales. ¿Qué alteración fisiopatológica de la ERC explica principalmente este cuadro?",
    "opciones": [
      "Aumento compensatorio de la síntesis renal de glucagón secundario a la hiperfiltración glomerular de nefronas remanentes.",
      "Incremento de la excreción urinaria de glucosa por incapacidad tubular distal de concentrar la orina.",
      "Disminución de la producción renal de eritropoyetina y vitamina D activa con aumento de la sensibilidad hepática a insulina.",
      "Disminución de la excreción y degradación renal de insulina, prolongando su permanencia plasmática y obligando a reducir su dosis exógena."
    ],
    "correcta": 3,
    "explicacion": "En la ERC existen alteraciones hormonales por doble mecanismo: menor producción de eritropoyetina y vitamina D activa, y menor excreción/degradación de hormonas como insulina y glucagón. Por ello, los diabéticos en etapas muy avanzadas requieren menores dosis de insulina exógena para evitar hipoglicemias."
  },
  {
    "id": "clase_t26_04",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Hombre de 61 años con nefropatía diabética (VFG 38 mL/min/1,73 m², RAC 420 mg/g, PA 128/76 mmHg) usuario de losartán inicia un inhibidor SGLT2 (empagliflozina). A las 3 semanas su VFG baja transitoriamente a 31 mL/min/1,73 m² (-18%), estando asintomático y con potasio normal. ¿Cuál es el mecanismo nefroprotector del iSGLT2 y la conducta correcta?",
    "opciones": [
      "Vasodilata la arteriola eferente; debe suspenderse de inmediato ante cualquier caída de la VFG superior al 15%.",
      "Vasoconstriñe la arteriola aferente vía mácula densa; la caída transitoria de la VFG hasta un 30% es esperada y no indica suspender el fármaco.",
      "Vasoconstriñe la arteriola eferente; debe suspenderse el ARA-II para evitar hipotensión intraglomerular severa.",
      "Vasodilata la arteriola aferente; los iSGLT2 deben suspenderse obligatoriamente cuando la VFG cae bajo 35 mL/min/1,73 m²."
    ],
    "correcta": 1,
    "explicacion": "Los iSGLT2 aumentan la llegada de sodio a la mácula densa y provocan vasoconstricción de la arteriola aferente (complementando la vasodilatación eferente de IECA/ARA-II), reduciendo la presión intraglomerular y el consumo tubular de oxígeno. Pueden iniciarse hasta VFG >20 mL/min y mantenerse hasta diálisis; una caída inicial de VFG de hasta 30% no justifica suspenderlos."
  },
  {
    "id": "clase_t26_05",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Paciente de 63 años con DM2 y ERC estadio G4A3 (VFG 24 mL/min/1,73 m², RAC 380 mg/g) en tratamiento con IECA e iSGLT2 presenta colesterol LDL de 84 mg/dL y ácido úrico de 8,5 mg/dL sin historia de gota. Según los algoritmos de nefroprotección y metas en Chile revisados en clase, ¿qué afirmación es correcta?",
    "opciones": [
      "Debe suspenderse el iSGLT2 por tener VFG <30 mL/min/1,73 m² e iniciar alopurinol para frenar la progresión de la ERC.",
      "Su colesterol LDL ya cumple la meta para estadio G4 (<100 mg/dL) y debe indicarse dieta con 1,4 g/kg/día de proteínas.",
      "Debe intensificarse la terapia hipolipemiante hacia LDL <55 mg/dL, puede evaluarse añadir finerenona (RAC >25 mg/g) y no se indica tratar la hiperuricemia asintomática.",
      "La finerenona solo se sugiere en ERC con RAC >1.000 mg/g y debe evitarse asociarla a IECA o iSGLT2 por ausencia de efecto antifibrótico."
    ],
    "correcta": 2,
    "explicacion": "En Chile la meta de LDL en ERC es <70 mg/dL en G3 e idealmente <55 mg/dL en G4-G5 no en diálisis. La finerenona (antagonista no esteroidal del receptor de mineralocorticoides con efecto antifibrótico) se sugiere desde RAC >25 mg/g según disponibilidad; los iSGLT2 se mantienen hasta diálisis (pueden iniciarse con VFG >20 mL/min) y no existe consenso para tratar la hiperuricemia asintomática con el fin de frenar la progresión renal."
  },
  {
    "id": "clase_t26_06",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Hombre de 59 años con ERC estadio G4 presenta fósforo sérico de 6,1 mg/dL, calcio de 8,2 mg/dL y PTH elevada. Respecto a la fisiopatología y al manejo del trastorno mineral óseo de la ERC, ¿qué alternativa es correcta?",
    "opciones": [
      "La retención de fósforo eleva el FGF-23, que inhibe la 1-alfa-hidroxilasa renal reduciendo vitamina D activa y provocando hipocalcemia e hiperparatiroidismo secundario; el manejo inicial incluye restringir fósforo (800-1.000 mg/día) y quelantes de fosfato.",
      "La disminución del FGF-23 estimula la 1-alfa-hidroxilasa renal generando hipercalcemia temprana; los calcimiméticos son la terapia inicial antes de la dieta.",
      "Los quelantes sin calcio como sevelamer y carbonato de lantano son la principal causa de hipercalcemia y calcificaciones vasculares en ERC G4.",
      "La paratiroidectomía es el tratamiento de primera línea apenas se documenta hiperfosfatemia e hiperparatiroidismo secundario en ERC G4."
    ],
    "correcta": 0,
    "explicacion": "En la ERC la menor excreción de fósforo estimula FGF-23, el cual inhibe la 1-alfa-hidroxilasa renal (disminuyendo vitamina D activa) y favorece hipocalcemia e hipersecreción de PTH. El manejo parte con restricción de fósforo dietético (800-1.000 mg/día) y quelantes con calcio (riesgo de hipercalcemia) o sin calcio (sevelamer, carbonato de lantano); si la PTH persiste alta se usan análogos de vit D/calcitriol o calcimiméticos, quedando la paratiroidectomía como última línea refractaria."
  },
  {
    "id": "clase_t26_07",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Mujer de 67 años con ERC estadio G4A2 en manejo conservador consulta por astenia progresiva. Exámenes: hemoglobina 9,1 g/dL normocítica normocrómica, ferritina 110 ng/mL, saturación de transferrina (TSAT) 15% y potasio sérico 5,3 mEq/L. Según la clase, ¿cuál es la conducta terapéutica más adecuada?",
    "opciones": [
      "Transfundir 2 unidades de glóbulos rojos para llevar la hemoglobina rápidamente sobre 11 g/dL y mejorar sus síntomas.",
      "Iniciar agentes estimulantes de la eritropoyesis (AEE) de inmediato sin reponer hierro, apuntando a normalizar la hemoglobina sobre 13 g/dL.",
      "Mantener conducta expectante sin intervención, ya que la anemia de la ERC solo se trata cuando la hemoglobina cae bajo 8 g/dL.",
      "Reponer hierro primero hasta asegurar TSAT >20% y ferritina >200 ng/mL antes de iniciar AEE, con objetivo de Hb entre 10 y 12 g/dL y evitando transfusiones."
    ],
    "correcta": 3,
    "explicacion": "En la anemia de la ERC la meta de hemoglobina es 10-12 g/dL. Los AEE se indican generalmente con Hb <10 g/dL solo tras asegurar depósitos adecuados de hierro (TSAT >20% y ferritina >200 ng/mL), pues sin hierro la eritropoyetina no es efectiva. Además, deben evitarse las transfusiones porque son marcadamente hiperkalémicas."
  },
  {
    "id": "clase_t26_08",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Hombre de 64 años con ERC estadio G4 presenta potasio de 5,6 mEq/L, bicarbonato de 17 mEq/L, edema bimaleolar leve y algunas equimosis cutáneas sin sangrado activo. Respecto al manejo de estas complicaciones según la clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "Debe administrarse crioprecipitado o vasopresina profiláctica por las equimosis, incluso en ausencia de sangrado activo o procedimiento invasivo.",
      "La acidosis metabólica se maneja con bicarbonato de sodio oral vigilando el aporte extra de sodio por el edema, y su corrección ayuda a controlar la hiperkalemia junto con restricción de potasio (40-70 mEq/día) y diuréticos de asa.",
      "La restricción dietética de potasio solo se indica una vez iniciada la hemodiálisis, sin necesidad de modificarla en estadios G3 a G5.",
      "Agregar espironolactona a un IECA es la estrategia de elección para disminuir el edema y reducir simultáneamente el potasio sérico."
    ],
    "correcta": 1,
    "explicacion": "En la ERC G3-G5 la hiperkalemia se maneja con restricción dietética de potasio (40-70 mEq/día o 1.500-2.700 mg/día), diuréticos de asa, resinas de intercambio y corrección de la acidosis metabólica con bicarbonato oral (vigilando la carga de sodio por riesgo de edema). El sangrado urémico no se trata en asintomáticos, solo ante sangrado activo o procedimiento invasivo."
  },
  {
    "id": "clase_t26_09",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] En el manejo ambulatorio de la ERC, respecto a los criterios de derivación al nefrólogo y al rol de la biopsia renal expuestos en clase, ¿qué aseveración es correcta?",
    "opciones": [
      "Debe derivarse en estadios G4-G5, ante albuminuria >300 mg/g persistente, progresión rápida o causa incierta; la biopsia renal no debe omitirse cuando existe duda diagnóstica, especialmente en pacientes jóvenes.",
      "La biopsia renal es obligatoria en todo paciente con nefropatía diabética clásica de larga evolución antes de indicar IECA o iSGLT2.",
      "Solo corresponde derivar a nefrología cuando el paciente alcanza una VFG <10 mL/min/1,73 m² y presenta síntomas urémicos manifiestos.",
      "En pacientes jóvenes con sospecha de glomerulopatía de etiología no aclarada, KDIGO recomienda evitar la biopsia renal por tratarse de un examen invasivo."
    ],
    "correcta": 0,
    "explicacion": "Se recomienda derivar a nefrología en estadios G4-G5, albuminuria >300 mg/g (persistente o grave), causa incierta tras estudio inicial, progresión rápida o refractariedad/complicaciones. Las guías KDIGO enfatizan no omitir la biopsia cuando hay indicación clínica (jóvenes o duda diagnóstica), prescindiendo de ella cuando la etiología es evidente como una nefropatía diabética típica."
  },
  {
    "id": "clase_t26_10",
    "temaId": 26,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 26 - ERC] Paciente de 58 años con ERC estadio G5 (VFG 8 mL/min/1,73 m²) consulta en urgencias por dolor torácico pleurítico que alivia al inclinarse hacia adelante y frote pericárdico audible. Su ECG no muestra supradesnivel difuso del segmento ST. De acuerdo con la clase, ¿cuál es la interpretación y conducta adecuada?",
    "opciones": [
      "La ausencia de elevación difusa del segmento ST descarta pericarditis urémica, por lo que corresponde manejo ambulatorio sintomático.",
      "Aún no cumple criterio de inicio de terapia sustitutiva porque su VFG se mantiene por sobre 6 mL/min/1,73 m².",
      "La pericarditis urémica se resuelve con restricción líquida a 1,5 L/día y bicarbonato oral, reservando diálisis solo si aparece edema pulmonar.",
      "Un ECG sin supradesnivel difuso del ST no descarta pericarditis urémica, y este hallazgo constituye una indicación clínica de inicio de diálisis pese a tener VFG >6 mL/min."
    ],
    "correcta": 3,
    "explicacion": "La clase destaca específicamente que en la pericarditis urémica un ECG sin las elevaciones difusas típicas del segmento ST no descarta el diagnóstico. Las indicaciones de diálisis en ERC son VFG <6 mL/min persistente o criterios clínicos como síntomas urémicos, pericarditis/encefalopatía/neuropatía urémica, hipervolemia (EPA), acidosis o hiperkalemia refractarias."
  },
  {
    "id": "pauta_nefro_3",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro] 3. ¿Cuáles de las siguientes son las características definitorias del síndrome nefrótico?",
    "opciones": [
      "Proteinuria > 3,5 g en 24 horas, edema, hipoalbuminemia, hipertensión arterial.",
      "Hipoalbuminemia, lipiduria, proteinuria, hipercoagulabilidad.",
      "Edema, proteinuria > 3,5 g en 24 horas, hipoalbuminemia.",
      "Infecciones, proteinuria glomerular, anasarca, dislipidemia."
    ],
    "correcta": 2,
    "explicacion": "La tríada clínica y de laboratorio clásica que define al síndrome nefrótico es: Proteinuria en rango nefrótico (> 3,5 g/24 h o IPC > 3-3,5 g/g), Hipoalbuminemia (< 3,0 g/dL) y Edema."
  },
  {
    "id": "pauta_nefro_4",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro/DM2] 4. ¿Cuál es la causa más frecuente de proteinuria en rango nefrótico (y síndrome nefrótico secundario) en adultos?",
    "opciones": [
      "Infección por VIH",
      "Nefropatía membranosa",
      "Hipertensión arterial",
      "Diabetes mellitus."
    ],
    "correcta": 3,
    "explicacion": "A nivel global, la causa más frecuente de síndrome nefrótico en adultos es secundaria a Nefropatía Diabética (Diabetes Mellitus)."
  },
  {
    "id": "pauta_nefro_5",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro] 5. ¿Cuál es el hallazgo cardinal en el análisis microscópico de orina en un síndrome nefrítico?",
    "opciones": [
      "Leucocitos",
      "Células epiteliales",
      "Eritrocitos dismórficos (y cilindros hemáticos)",
      "Cuerpos ovales grasos"
    ],
    "correcta": 2,
    "explicacion": "La hematuria glomerular del síndrome nefrítico se caracteriza en el sedimento urinario por la presencia de eritrocitos dismórficos (> 40-80%), acantocitos (> 5%) y cilindros hemáticos."
  },
  {
    "id": "pauta_nefro_6",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro] 6. Desde el punto de vista fisiopatológico, la gran mayoría de los casos de síndrome nefrítico se producen por:",
    "opciones": [
      "Alteraciones en la hemodinamia capilar",
      "Infección glomerular activa directa",
      "Inflamación glomerular con ruptura de la membrana basal",
      "Defectos congénitos de podocitos"
    ],
    "correcta": 2,
    "explicacion": "El síndrome nefrítico es consecuencia de inflamación glomerular inmunomediada con proliferación endocapilar/extracapilar y disrupción de la membrana basal glomerular, permitiendo el paso de glóbulos rojos al espacio urinario."
  },
  {
    "id": "prueba2_2021_78",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 78] Según la clasificación histológica de la Nefritis Lúpica (ISN/RPS), ¿cuál de las siguientes clases se caracteriza por presentarse como un síndrome nefrótico puro con proteinurias masivas (incluso > 10 g/día) inicialmente sin deterioro severo de la velocidad de filtración glomerular?",
    "opciones": [
      "Nefritis lúpica Clase I (mesangial mínima)",
      "Nefritis lúpica Clase II (proliferativa mesangial)",
      "Nefritis lúpica Clase IV (proliferativa difusa, que debuta como síndrome nefrítico/GNRP)",
      "Nefritis lúpica Clase V (membranosa lúpica)"
    ],
    "correcta": 3,
    "explicacion": "La Nefritis Lúpica Clase V (Membranosa, por depósitos subepiteliales de inmunocomplejos) se manifiesta clínicamente con proteinuria en rango nefrótico severo, mientras que las clases III y IV (proliferativas focal y difusa) se presentan con sedimento nefrítico activo, consumo de complemento y caída del VFG."
  },
  {
    "id": "examen2022_3_nefrotico_dm",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 3] Paciente de 59 años, con antecedente de diabetes mellitus tipo 2 de 5 años de evolución, se presenta a consulta de morbilidad de CESFAM por cuadro de hinchazón de piernas, fatiga y aumento de peso. Refiere que previamente consultó en extrasistema y le realizaron exámenes: triglicéridos 300 mg/dL, colesterol LDL elevado, albúmina 2,9 g/dL, índice proteinuria/creatininuria 4,2 g/g, orina completa con cuerpos ovales grasos. Al revisar antecedentes del paciente encuentra: HbA1c 6,9% sin episodios de hipoglicemia recientes, fondo de ojo sin retinopatía y RAC previo 30 mg/g. ¿Cuál es la conducta más apropiada?",
    "opciones": [
      "Solicitar pruebas de función renal, electrolitos, hemograma y derivar de forma oportuna a nivel secundario (nefrología)",
      "Continuar control de paciente en APS, realizando ajuste de terapia farmacológica para DM2",
      "Iniciar diurético de asa, restricción hídrica y controlar al paciente en 1 mes",
      "Solicitar exámenes inmunológicos, iniciar corticoides y control en 2 semanas"
    ],
    "correcta": 0,
    "explicacion": "Debuta con un Síndrome Nefrótico franco (proteinuria > 3,5 g/g, hipoalbuminemia 2,9 g/dL, edema, hiperlipidemia y cuerpos ovales grasos) en un diabético de corta data (5 años), bien controlado (HbA1c 6,9%) y sin retinopatía diabética, lo que obliga a estudiar nefropatía primaria/no diabética y derivar oportunamente a nefrología tras solicitar laboratorio basal."
  },
  {
    "id": "yuju22_011",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q14] Hombre de 42 años consulta por edema generalizado. De las pruebas iniciales destacaba la presencia de proteinuria superior a 10 gramos/24 horas. ¿Cuál de las siguientes medidas NO está indicada en el tratamiento de este paciente?:",
    "opciones": [
      "Dieta hipoproteica.",
      "Administración de diuréticos de asa.",
      "Restricción de sal en la dieta.",
      "Administración de AINES.",
      "Administración de inhibidores de la enzima conversora de angiotensina."
    ],
    "correcta": 3,
    "explicacion": "En el síndrome nefrótico severo (anasarca + proteinuria > 10 g/24h) están indicados la restricción de sodio, diuréticos de asa e IECA/ARA-II (antiproteinúricos), mientras que los AINEs están contraindicados por riesgo de vasoconstricción aferente, AKI y retención hidrosalina."
  },
  {
    "id": "moodle23_024",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P52 (56)] Un paciente de 50 años es diagnosticado de derrame pleural bilateral. En el análisis del líquido extraído mediante punción torácica se aprecia: concentración normal de glucosa, escasos leucocitos, concentración de LDH normal y bajo contenido en proteínas. Señale, considerando estos datos, cuál de los propuestos será el diagnóstico más probable:",
    "opciones": [
      "Derrames pleurales asociados a artritis reumatoide.",
      "Síndrome nefrótico.",
      "Empiema pleural bilateral.",
      "Tuberculosis pleuropulmonar bilateral."
    ],
    "correcta": 1,
    "explicacion": "El líquido pleural corresponde a un trasudado (proteínas bajas, LDH normal, glucosa normal y escasa celularidad), cuya causa clásica entre las alternativas es el síndrome nefrótico (por hipoalbuminemia/disminución de presión oncótica); AR, empiema y TBC producen exudados."
  },
  {
    "id": "moodle23_025",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P63 (66)] ¿Cuál es la causa primaria más frecuente de síndrome nefrótico idiopático en adultos?",
    "opciones": [
      "Nefropatía membranosa",
      "Nefropatía lúpica",
      "Nefropatía diabética",
      "Glomeruloesclerosis focal y segmentaria"
    ],
    "correcta": 0,
    "explicacion": "Entre las glomerulopatías primarias en adultos, la nefropatía membranosa se enseña clásicamente como la causa más frecuente de síndrome nefrótico primario (mientras que la nefropatía diabética es la causa secundaria/global más frecuente de proteinuria nefrótica)."
  },
  {
    "id": "moodle23_026",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P64 (67)] Paciente masculino de 28 años sin antecedentes, consulta en su centro de atención primaria por encontrarse hace 4 días con odinofagia, sensació[n febril y en las] últimas 48hrs orina descrita como sanguinolenta. Se le solicita exámenes en los que destaca orina completa con hematies 10-20 por campo, con cilin[dros hemáticos. ¿Cuál es el] diagnóstico más probable?",
    "opciones": [
      "Urolitiasis complicada",
      "Nefropatía por IgA",
      "Glomerulonefritis post estreptocócica",
      "Enfermedad de cambios mínimos"
    ],
    "correcta": 1,
    "explicacion": "La hematuria glomerular (con cilindros hemáticos) sinfaringítica —simultánea o a los 1–3 días de iniciada una infección respiratoria alta— es característica de la nefropatía por IgA (enfermedad de Berger), a diferencia de la GN post-estreptocócica que tiene un período de latencia de 1 a 3 semanas."
  },
  {
    "id": "moodle1f6_032",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Puntu - P88 (enunciado \"89.\")] En cuanto a las glomerulopatías, marque la correcta:",
    "opciones": [
      "La nefropatía por IgA, es la glomerulopatía secundaria más frecuente.",
      "Las GN rápidamente progresivas sin tratamiento progresan a enfermedad renal crónica terminal en un período de semanas a unos pocos meses.",
      "La enfermedad por cambios mínimos es más frecuente en los adultos mayores."
    ],
    "correcta": 1,
    "explicacion": "Las glomerulonefritis rápidamente progresivas (con crecientes) deterioran la función renal hacia enfermedad renal crónica terminal en semanas a pocos meses si no reciben tratamiento inmunosupresor precoz. La nefropatía por IgA es la glomerulopatía primaria más frecuente, la membranosa predomina en adultos mayores/mediana edad y los cambios mínimos en niños."
  },
  {
    "id": "moodle1f6_035",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Puntu - P21] Usted evalúa un paciente con antecedente de daño hepático crónico y ascitis. Dentro de los exámenes destaca: kalemia 6,5 mEq/L, creatininemia 2,4 mg/dl, nitrógeno ureico 60 mg/dl, bilirrubina total 4,5 mg/dl, protrombina 40 por ciento, microhematuria 50/campo, proteinuria 500 mg/dl, usted plantea:",
    "opciones": [
      "Insuficiencia renal aguda prerrenal.",
      "Síndrome hepatorrenal.",
      "Insuficiencia renal crónica y daño hepático crónico.",
      "Glomerulopatía en paciente con daño hepático crónico."
    ],
    "correcta": 3,
    "explicacion": "La presencia de sedimento nefrítico activo con microhematuria ≥ 50 eritrocitos/campo y proteinuria masiva (500 mg/dL, muy superior al corte de 500 mg/día) excluye formalmente el síndrome hepatorrenal y la AKI prerrenal según criterios del International Club of Ascites, orientando a una glomerulopatía asociada al DHC (ej. nefropatía por IgA secundaria o GN membranoproliferativa por VHC)."
  },
  {
    "id": "moodle1f6_038",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Puntu - P43] ¿Qué manejo ocuparía en caso de diagnóstico de un síndrome nefrótico, independiente de su causa?",
    "opciones": [
      "Restricción de sodio",
      "Uso de beta bloqueo para disminuir la proteinuria",
      "Control glicémico estricto",
      "Manejo con corticoides"
    ],
    "correcta": 0,
    "explicacion": "La restricción de sodio (< 2 g/día) es una medida general universal del síndrome nefrótico independiente de su etiología para controlar el edema y potenciar la respuesta a diuréticos e IECA/ARA II; los corticoides no aplican a todas las causas (ej. nefropatía diabética o amiloidosis) y los betabloqueadores no son antiproteinúricos."
  },
  {
    "id": "pauta2025_q16",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P16] Es parte de la Teoría del “sobrellenado” para la formación del edema en el síndrome nefrótico:",
    "opciones": [
      "Disminución de la presión oncótica produce una disminución del VEC",
      "Efecto tóxico de la proteinuria provoca retención de sodio y agua",
      "Se produce secundario a una disminución de filtrado glomerular",
      "Siempre se produce asociado a insuficiencia renal aguda"
    ],
    "correcta": 1,
    "explicacion": "La disminución de la presión oncótica y del VEC corresponde a la teoría del subllenado (underfill). La teoría del sobrellenado (overfill) plantea retención renal primaria de sodio y agua en el túbulo colector (activación de ENaC mediada por proteasas/plasmina filtradas en la proteinuria)."
  },
  {
    "id": "pauta2025_q17",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P17] Respecto al anticuerpo anti – PLA2R es correcto afirmar que:",
    "opciones": [
      "Es marcador de nefropatía por cambios mínimos primaria",
      "No tiene valor diagnóstico",
      "No tiene valor pronóstico",
      "Es marcador de nefropatía membranosa primaria"
    ],
    "correcta": 3,
    "explicacion": "Los anticuerpos anti-receptor de fosfolipasa A2 (anti-PLA2R) están presentes en ~70-80% de las nefropatías membranosas primarias y tienen valor diagnóstico, pronóstico y de seguimiento de respuesta terapéutica."
  },
  {
    "id": "pauta2025_q18",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P18] ¿Cuál de los siguientes es un criterio definitorio del síndrome nefrótico?",
    "opciones": [
      "Hematuria macroscópica",
      "Proteinuria > 3,5 g/24 h",
      "Hiperkalemia",
      "Hipocalcemia severa"
    ],
    "correcta": 1,
    "explicacion": "El síndrome nefrótico se define por proteinuria en rango nefrótico (>3,5 g/24 h en adultos), hipoalbuminemia y edema (frecuentemente acompañado de hiperlipidemia y lipiduria)."
  },
  {
    "id": "pauta2025_q19",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P19] ¿Qué hallazgo clínico se observa típicamente en el síndrome nefrítico?",
    "opciones": [
      "Hiperlipidemia marcada",
      "Edema sin proteinuria",
      "Hematuria y oliguria",
      "Trombosis venosa profunda"
    ],
    "correcta": 2,
    "explicacion": "El síndrome nefrítico se caracteriza por hematuria glomerular (eritrocitos dismórficos/cilindros hemáticos), oliguria con caída del FG, hipertensión arterial, edema y proteinuria habitualmente subnefrótica."
  },
  {
    "id": "moodle422_q01_sn_ninos",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P1] La causa idiopática más frecuente de síndrome nefrótico en niños es:",
    "opciones": [
      "Glomerulonefropatía membranoproliferativa",
      "Síndrome de Goodpasture",
      "Enfermedad de cambios mínimos",
      "Esclerosis glomerular focal",
      "Nefropatía membranosa"
    ],
    "correcta": 2,
    "explicacion": "La enfermedad de cambios mínimos representa ~80–90% de los casos de síndrome nefrótico idiopático pediátrico y suele responder a corticoides."
  },
  {
    "id": "moodle422_q14_iga",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P14] Una mujer de 27 años de edad tiene dipstick positivo para sangre en la orina. El dipstick permanece positivo en dos ocasiones entre sus períodos menstruales. La evaluación microscópica del sedimento urinario muestra eritrocitos, algunos de los cuales son dismórficos. La causa más probable de la hematuria de esta paciente es:",
    "opciones": [
      "Traumatismo renal",
      "Tumor renal benigno",
      "Cálculos en el tracto urinario",
      "Tumor renal maligno",
      "Nefropatía por IgA"
    ],
    "correcta": 4,
    "explicacion": "Los eritrocitos dismórficos indican hematuria de origen glomerular; en adultos jóvenes la glomerulopatía primaria más frecuente es la nefropatía por IgA."
  },
  {
    "id": "preg2_q839_19",
    "temaId": 28,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Prueba 2 - P839] En la clasificación de la nefritis lúpica, ¿cuál de las aquí mencionadas puede presentarse con rango de proteinuria tan altos como 10 g/día, sin afectar la función renal?",
    "opciones": [
      "Nefritis lúpica Tipo I",
      "Nefritis lúpica Tipo II",
      "Nefritis lúpica Tipo IV",
      "Nefritis lúpica Tipo V"
    ],
    "correcta": 3,
    "explicacion": "La nefritis lúpica clase V (membranosa) se presenta típicamente como síndrome nefrótico puro con proteinuria masiva y función renal preservada (sin sedimento nefrítico activo)."
  },
  {
    "id": "clase_t28_01",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Mujer de 52 años consulta por edema palpebral matutino progresivo y anasarca, confirmándose proteinuria de 6,4 g/24 h y albúmina sérica de 2,1 g/dL. Respecto a la fisiopatología actualmente aceptada del edema en la mayoría de los adultos con síndrome nefrótico, ¿qué mecanismo predomina según la clase?",
    "opciones": [
      "Hipótesis underfill, donde la hipoalbuminemia reduce el volumen circulante efectivo y activa el eje RAAS en la gran mayoría de los adultos.",
      "Hipótesis overfill, caracterizada por retención primaria de sodio tubular debido a que proteínas filtradas como la plasmina activan los canales ENaC en la nefrona distal.",
      "Hipótesis overfill, causada por obstrucción mecánica de los túbulos colectores por cilindros grasos con supresión secundaria de vasopresina.",
      "Hipótesis underfill, producida exclusivamente por insuficiencia cardíaca de alto débito secundaria a hiperlipidemia severa."
    ],
    "correcta": 1,
    "explicacion": "La clase señala que la hipótesis overfill es la que se utiliza actualmente: existe retención primaria de sodio porque proteínas filtradas (como la plasmina) activan los canales ENaC en la nefrona distal. La hipótesis underfill solo parece operar en un grupo muy pequeño de niños con enfermedad por cambios mínimos."
  },
  {
    "id": "clase_t28_02",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Hombre de 47 años consulta por edema generalizado. Laboratorio: proteinuria de 24 h de 4,8 g, albúmina sérica de 2,3 g/dL, colesterol total de 340 mg/dL y creatinina sérica de 0,9 mg/dL. Sobre los criterios, seguimiento y epidemiología del síndrome nefrótico en adultos según la clase, ¿cuál alternativa es correcta?",
    "opciones": [
      "El diagnóstico de síndrome nefrótico exige deterioro de la función renal y hematuria dismórfica junto con la proteinuria.",
      "Durante el seguimiento conviene alternar indistintamente IPC y proteinuria de 24 h porque a mayor proteinuria se correlacionan con mayor exactitud.",
      "En adultos, la enfermedad por cambios mínimos es la causa primaria más frecuente y suele ser idiopática, sin vínculo con neoplasias.",
      "La proteinuria en rango nefrótico y la hipoalbuminemia son obligatorias; el seguimiento debe hacerse siempre con una sola técnica (IPC o 24 h), y en adultos la principal causa secundaria es diabetes mellitus y entre las primarias predominan nefropatía membranosa y GEFS."
    ],
    "correcta": 3,
    "explicacion": "El síndrome nefrótico exige sí o sí proteinuria en rango nefrótico (≥3,5 g/día) e hipoalbuminemia (la disfunción renal no es parte típica). A mayor proteinuria menos comparables son el IPC y la proteinuria de 24 h, por lo que el seguimiento debe hacerse con un solo método. En adultos DM es la causa secundaria más frecuente, NM y GEFS lideran las primarias, y ECM (10-15%) suele ser secundaria a patologías hematooncológicas como linfomas."
  },
  {
    "id": "clase_t28_03",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Hombre de 56 años sin diabetes ni amiloidosis debuta con síndrome nefrótico (proteinuria 7,2 g/24 h, albúmina 2,2 g/dL, creatinina normal) y presenta anticuerpos anti-PLA2R séricos positivos en títulos elevados. ¿Qué relevancia diagnóstica y terapéutica tiene este hallazgo según la clase?",
    "opciones": [
      "Orienta a glomeruloesclerosis focal y segmentaria genética y exige biopsia renal obligatoria antes de iniciar terapia.",
      "Es un anticuerpo IgM inespecífico presente en menos del 20% de los pacientes con nefropatía membranosa y carece de valor pronóstico.",
      "Es un anticuerpo IgG4 dirigido contra un antígeno podocitario presente en cerca del 70% de las nefropatías membranosas primarias; tiene valor pronóstico y permite omitir la biopsia renal.",
      "Confirma nefropatía membranosa secundaria a carcinoma oculto, escenario donde la biopsia renal sigue siendo imprescindible en todo adulto."
    ],
    "correcta": 2,
    "explicacion": "El anticuerpo anti-PLA2R (IgG4 contra el receptor de fosfolipasa A2 tipo M en los podocitos) está presente en ~70% de las nefropatías membranosas primarias, es diagnóstico y sirve como marcador pronóstico y de respuesta terapéutica. En adultos con síndrome nefrótico se indica biopsia renal a todos excepto diabetes mellitus, amiloidosis confirmada en otros tejidos o anti-PLA2R positivo/sospecha de nefropatía membranosa."
  },
  {
    "id": "clase_t28_04",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Paciente de 58 años con nefropatía membranosa primaria presenta proteinuria de 11,5 g/24 h, albúmina sérica de 1,9 g/dL e IMC de 36 kg/m². Respecto a la hipercoagulabilidad y al tromboembolismo venoso en el síndrome nefrótico, ¿qué afirmación es correcta?",
    "opciones": [
      "El riesgo trombótico es particularmente alto en la nefropatía membranosa por pérdida no selectiva de proteína S y antitrombina III más aumento de factores V y VII; con albúmina <2,0-2,5 g/dL y factores adicionales (proteinuria >10 g o IMC >35 kg/m²) debe considerarse anticoagulación preventiva.",
      "El riesgo de trombosis es mayor en la enfermedad por cambios mínimos que en la nefropatía membranosa porque la pérdida exclusiva de albúmina activa la vía extrínseca.",
      "La hipercoagulabilidad ocurre solo cuando el paciente recibe diuréticos de asa, bastando suspenderlos para eliminar el riesgo de tromboembolismo.",
      "La anticoagulación preventiva se reserva únicamente para pacientes con albúmina sérica <1,0 g/dL que además desarrollen hematuria macroscópica."
    ],
    "correcta": 0,
    "explicacion": "En el síndrome nefrótico la hipercoagulabilidad se produce por pérdida urinaria de anticoagulantes naturales (proteína S y antitrombina III) y aumento de factores procoagulantes V y VII. Es mayor en síndromes menos selectivos como la nefropatía membranosa (menor en ECM). Se considera anticoagulación preventiva cuando la albúmina es <2,0-2,5 g/dL sumada a factores de riesgo como proteinuria >10 g/día o IMC >35 kg/m²."
  },
  {
    "id": "clase_t28_05",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Mujer de 60 años con síndrome nefrótico diabético presenta anasarca severa, PA de 154/92 mmHg y escasa respuesta diurética tras iniciar furosemida 40 mg vía oral cada 12 horas. Según el manejo general revisado en clase, ¿qué conjunto de medidas es el más apropiado?",
    "opciones": [
      "Restringir sodio a <4.000 mg/día, evitar IECA/ARA-II por riesgo de agravar la hipoalbuminemia y buscar bajar 3 a 4 kg de peso por día.",
      "Restringir sodio a <1.500 mg/día por la HTA asociada, usar diuréticos de asa en dosis altas apuntando a bajar 0,5-1 kg/día, considerar la menor biodisponibilidad oral por edema de pared intestinal, y asociar IECA o ARA-II.",
      "Suspender los diuréticos de asa y reemplazarlos por hidroclorotiazida en monoterapia oral junto con dieta hiperproteica de 2 g/kg/día.",
      "Indicar estatinas únicamente si el colesterol total supera 450 mg/dL, dado que la hiperlipidemia del síndrome nefrótico no es aterogénica."
    ],
    "correcta": 1,
    "explicacion": "El manejo general incluye restringir sodio (<2.400 mg/día, o <1.500 mg/día si hay HTA), diuréticos de asa en dosis altas con meta de pérdida de 0,5-1 kg/día (recordando que el edema de pared intestinal reduce la biodisponibilidad oral), IECA/ARA-II para disminuir proteinuria y progresión renal, e hipolipemiantes por el perfil aterogénico (aumento LDL/VLDL/TG y caída de HDL)."
  },
  {
    "id": "clase_t28_06",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Hombre de 28 años consulta por edema facial leve e hipertensión (158/96 mmHg). Niega «orinar sangre», pero al preguntarle dirigidamente por el color refiere orina «color té o Coca-Cola». El sedimento informa 25 eritrocitos por campo. Según la clase, ¿qué hallazgo del sedimento es el más importante y categórico para confirmar hematuria de origen glomerular?",
    "opciones": [
      "Presencia de cilindros grasos y cuerpos ovales grasos en el examen microscópico.",
      "Recuento aislado de ≥3 eritrocitos isomórficos por campo de aumento mayor.",
      "Presencia de acantocitos (eritrocitos con vesículas u «orejitas» por paso a través de la membrana), acompañado eventualmente de cilindros hemáticos y >40% de dismorfia.",
      "Hallazgo de cristales amorfos junto con nitritos positivos y piuria masiva."
    ],
    "correcta": 2,
    "explicacion": "En la anamnesis del síndrome nefrítico debe preguntarse dirigidamente por el color de la orina (té o Coca-Cola), pues los pacientes rara vez lo identifican como sangre. En el sedimento, los acantocitos son el hallazgo más importante y categórico de origen glomerular (si están presentes es sí o sí glomerular), apoyado por cilindros hemáticos, eritrocitos dismórficos >40% y proteinuria."
  },
  {
    "id": "clase_t28_07",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Un niño de 11 años presenta hematuria color Coca-Cola e HTA 10 días tras una faringitis (Caso A). Un adulto de 26 años presenta hematuria macroscópica el mismo día que inicia una faringitis viral (Caso B). Según la clase, ¿qué diagnóstico y manejo corresponde a cada caso?",
    "opciones": [
      "El Caso A orienta a GN postestreptocócica (latencia de 7-10 días tras faringitis o 2-3 semanas tras infección cutánea), manejada con soporte sin antibióticos salvo infección activa; el Caso B orienta a nefropatía por IgA (simultánea a la infección), causa primaria más frecuente en adultos, tratada con IECA/ARA-II y esteroides en casos seleccionados.",
      "El Caso A orienta a nefropatía por IgA por su latencia postinfecciosa de 10 días, mientras que el Caso B corresponde a GN postestreptocócica aguda.",
      "La GN postestreptocócica requiere siempre antibióticos prolongados más pulsos de metilprednisolona para frenar la activación del complemento.",
      "La nefropatía por IgA rara vez afecta a adultos y casi nunca progresa a enfermedad renal crónica en el seguimiento a 10 años."
    ],
    "correcta": 0,
    "explicacion": "La GN postestreptocócica (causa más común en niños) aparece 7-10 días tras faringitis o 2-3 semanas tras infección cutánea y requiere cuidados de apoyo (no antibióticos, salvo infección persistente). La nefropatía por IgA (causa primaria más frecuente en adultos) presenta hematuria simultánea a infecciones, se trata con IECA/ARA-II (esteroides en seleccionados) y hasta 40% evoluciona a ERC en 10 años."
  },
  {
    "id": "clase_t28_08",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] En la evaluación diagnóstica de un paciente con síndrome nefrítico agudo, respecto a la interpretación del complemento sérico y a las indicaciones de biopsia renal según lo enseñado en clase, ¿cuál enunciado es correcto?",
    "opciones": [
      "La hipocomplementemia es el marcador clásico del síndrome de Goodpasture y de la enfermedad por cambios mínimos.",
      "En la glomerulonefritis postestreptocócica típica está indicada la biopsia renal de entrada antes de iniciar soporte.",
      "Las vasculitis ANCA deben biopsiarse sistemáticamente de entrada en todos los casos, incluso con diagnóstico serológico claro.",
      "Las causas clásicas con hipocomplementemia son la GN postinfecciosa, el lupus (nefritis lúpica) y la GN membranoproliferativa; en cuanto a biopsia, suele omitirse en la postinfecciosa típica y se reserva en vasculitis ANCA cuando existen dudas diagnósticas, indicándose en el resto."
    ],
    "correcta": 3,
    "explicacion": "El complemento permite ordenar etiologías: cursan clásicamente con hipocomplementemia la GN postinfecciosa, el lupus y la GN membranoproliferativa. Respecto a biopsia renal en síndrome nefrítico, no suele realizarse en postinfecciosa/postestreptocócica típica, en vasculitis ANCA se indica cuando hay dudas y no siempre de entrada, mientras que en el resto de las causas sí se biopsia."
  },
  {
    "id": "clase_t28_09",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Hombre de 34 años consulta en urgencias por deterioro rápido de la función renal en 3 semanas (creatinina de 0,9 a 4,2 mg/dL), orina oscura con cilindros hemáticos, disnea y hemoptisis. Se sospecha síndrome de Goodpasture como glomerulonefritis rápidamente progresiva (GNRP). ¿Qué hallazgo fisiopatológico/histológico y tratamiento inmediato corresponden?",
    "opciones": [
      "Depósito mesangial de IgA con esclerosis segmentaria; tratamiento inicial ambulatorio con IECA y control de creatinina en un mes.",
      "Anticuerpos anti-MBG dirigidos contra colágeno tipo IV e histología con semilunas en la cápsula de Bowman; es una emergencia que requiere plasmaféresis más corticoides y ciclofosfamida.",
      "Anticuerpos anti-PLA2R con engrosamiento subepitelial; manejo exclusivo con furosemida endovenosa y restricción de sodio.",
      "Activación aislada de canales ENaC sin inflamación glomerular; esperar biopsia diferida en 2 semanas antes de inmunosuprimir."
    ],
    "correcta": 1,
    "explicacion": "La GNRP es la manifestación más severa del síndrome nefrítico (IRA grave en <3 meses) y su hallazgo histológico característico son las semilunas (proliferación epitelial de la cápsula de Bowman). El síndrome de Goodpasture (anticuerpos anti-MBG contra colágeno tipo IV) con compromiso pulmonar (hemoptisis/disnea) es una emergencia que requiere derivación inmediata para plasmaféresis + corticoides + ciclofosfamida."
  },
  {
    "id": "clase_t28_10",
    "temaId": 28,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 28 - Sd. Nefrótico y Nefrítico] Paciente de 62 años ingresa con síndrome nefrítico agudo, PA de 174/102 mmHg, sobrecarga hídrica y creatinina de 2,8 mg/dL, confirmándose una vasculitis ANCA activa. Sobre el manejo general del síndrome nefrítico y el esquema específico de esta patología según la clase, ¿qué afirmación es correcta?",
    "opciones": [
      "A diferencia del síndrome nefrótico, el síndrome nefrítico progresa más lentamente y permite estudio ambulatorio diferido.",
      "Los diuréticos de asa están contraindicados en la hipertensión del síndrome nefrítico porque empeoran la inflamación glomerular.",
      "Debe manejarse como una urgencia; los diuréticos de asa son fundamentales para controlar la hipertensión por sobrecarga de volumen, y la vasculitis ANCA se trata con corticoides en dosis altas más rituximab o ciclofosfamida.",
      "La vasculitis ANCA con compromiso renal se maneja con monoterapia de IECA/ARA-II y antibióticos de amplio espectro."
    ],
    "correcta": 2,
    "explicacion": "La clase enfatiza abordar el síndrome nefrítico como una URGENCIA para evitar daño crónico irreversible. Dado que la principal causa de HTA en estos pacientes es la sobrecarga de volumen, los diuréticos de asa son clave para su control. En el tratamiento específico de la vasculitis ANCA se emplean corticoides en dosis altas asociados a rituximab o ciclofosfamida."
  },
  {
    "id": "pauta_nefro_7",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro] 7) Hombre de 70 años con antecedentes de artrosis en tratamiento con paracetamol, tramadol y celecoxib, operado recientemente por patología prostática, ingresa a urgencia comprometido de conciencia. En exámenes destaca Crea 4,6 mg/dL, BUN 120 mg/dL, K 6,7 mEq/L. ¿Qué buscaría inicialmente al examen físico para iniciar el manejo de la AKI?",
    "opciones": [
      "Hematuria",
      "Globo vesical",
      "Mucosas secas",
      "Taquicardia"
    ],
    "correcta": 1,
    "explicacion": "En un adulto mayor con antecedente de patología/cirugía prostática y uso de opioides (tramadol), lo primero que debe descartarse al examen físico es una causa obstructiva postrrenal buscando globo vesical."
  },
  {
    "id": "pauta_nefro_8",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Nefro] 8) En el caso anterior se solicita orina completa que evidencia densidad 1,012 con sedimento sin alteraciones, relación albuminuria/creatininuria 2,1 mg/g, electrolitos urinarios con Na 32 mEq/L, FeNa 2,4% y NephroCheck (+). ¿De qué etiología es la AKI?",
    "opciones": [
      "Prerrenal",
      "Renal tubulointersticial (Necrosis Tubular Aguda)",
      "Renal glomerular",
      "Postrrenal"
    ],
    "correcta": 1,
    "explicacion": "Una densidad urinaria isostenúrica (~1,010-1,012), Sodio urinario > 20 mEq/L (32 mEq/L), FeNa > 1-2% (2,4%), ausencia de proteinuria/hematuria glomerular y biomarcadores de estrés tubular (NephroCheck: TIMP-2*IGFBP7) positivos confirman una AKI intrínseca de origen tubulointersticial (NTA, asociada al uso de AINEs/celecoxib)."
  },
  {
    "id": "pauta2025_1_aki_cirrosis",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 1] Paciente con historia de consumo importante de alcohol ingresa en contexto de hemorragia digestiva alta de origen variceal con necesidad de ligadura de várices esofágicas. Dentro de sus exámenes durante el primer día de hospitalización destaca una creatinina de 1,8 mg/dL con un basal previo de 0,8 mg/dL. ¿Cómo lo enfrentaría?",
    "opciones": [
      "Lo diagnostico y manejo de entrada como síndrome hepatorrenal con terlipresina sin reponer volumen",
      "Conducta expectante, no tiene una elevación significativa",
      "Lo manejo inicialmente como Injuria Renal Aguda (AKI, probable hipovolemia/necrosis tubular aguda secundaria al shock hemorrágico), corrigiendo volemia/anemia y suspendiendo nefrotóxicos",
      "Solo control ambulatorio"
    ],
    "correcta": 2,
    "explicacion": "El diagnóstico de Síndrome Hepatorrenal (SHR-AKI) exige la ausencia de shock y de pérdidas de volumen. En un paciente que acaba de sangrar por várices esofágicas y sube la creatinina de 0,8 a 1,8 mg/dL (AKI etapa 2), la causa es hipovolemia/isquemia renal por la hemorragia, debiendo manejarse como una AKI hipovolémica/prerrenal."
  },
  {
    "id": "examen2022_1_scr",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 1] Hombre de 52 años con antecedentes de hipertensión arterial, cursa con infarto agudo al miocardio con supradesnivel del ST de pared anterior, tratándose con angioplastía. Al quinto día se evidencia en sus exámenes creatinina de 2,5 mg/dL (basal de 0,9 mg/dL). ¿Qué tipo de síndrome cardiorrenal está cursando?",
    "opciones": [
      "Tipo 1",
      "Tipo 2",
      "Tipo 3",
      "Tipo 4"
    ],
    "correcta": 0,
    "explicacion": "El Síndrome Cardiorrenal Tipo 1 (agudo) corresponde al deterioro agudo de la función cardíaca (ej. IAMCEST o IC aguda descompensada) que desencadena una Injuria Renal Aguda (AKI). Tipo 2: IC crónica → ERC; Tipo 3: AKI → disfunción cardíaca aguda; Tipo 4: ERC → daño cardíaco crónico; Tipo 5: enfermedad sistémica simultánea."
  },
  {
    "id": "examen2022_13_aki_prerrenal",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 13] Mujer de 35 años con antecedentes de colitis ulcerosa llega a urgencias por aumento de deposiciones mayor a su basal, hasta 20 veces al día, la mitad de ellas tipo hematoquezia. Al examen físico: FC 105 lpm, PA 120/70 mmHg, mucosas secas, sin globo vesical. En exámenes se evidencia creatinina 3,5 mg/dL (basal 0,6 mg/dL), BUN 87 mg/dL, Na 133 mEq/L, K 3,1 mEq/L, Cl 110 mEq/L, pH 7,48, HCO3 31 mEq/L. ¿Qué medida indicaría inicialmente para manejar la injuria renal aguda?",
    "opciones": [
      "Diálisis de urgencia",
      "Sonda Foley",
      "Suero Ringer lactato",
      "Suero fisiológico 0,9%"
    ],
    "correcta": 2,
    "explicacion": "Cursa con una AKI prerrenal severa (relación BUN/Crea > 20, mucosas secas, taquicardia por pérdidas digestivas masivas), además de hipokalemia y alcalosis metabólica. En la pauta oficial se marca expansión con cristaloides balanceados (Suero Ringer Lactato, aunque también en la clínica la expansión inicial con cristaloides isotónicos + reposición de K+ es fundamental; nótese que la pauta circuló la alternativa c: Suero Ringer Lactato)."
  },
  {
    "id": "uv2021_p2_q29",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P29] En cuanto a la NTA causada por AINEs, marque la correcta:",
    "opciones": [
      "Se puede ocupar inhibidores selectivos de la cox-2 sin causar daño renal",
      "La PGE2 y PGD2 dilatan el lecho vascular renal, aumentando la perfusión renal",
      "El daño renal causado por los AINEs, es sólo dependiente de las prostaglandinas.",
      "La COX-1 es indecible y controla la reabsorción de Na+"
    ],
    "correcta": 1,
    "explicacion": "Las prostaglandinas renales vasodilatadoras (PGE2, PGI2, PGD2) mantienen la dilatación arteriolar aferente y la perfusión renal; al inhibirlas, los AINEs (incluidos los inhibidores selectivos COX-2) inducen isquemia y AKI/NTA. Además, los AINEs pueden causar NIA y glomerulopatías, y COX-1 es constitutiva (no inducible)."
  },
  {
    "id": "yuju22_013",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q16] Un paciente de 33 años es ingresado por presentar hemorragia digestiva alta, que se acompañó de hipotensión, evolucionando con anuria y elevación de la creatinina hasta 4 mg/dl. Luego de reponer volumen y resolver la hemorragia, mediante tratamiento endoscópico, reinicia diuresis a 3.400cc diarias, sin embargo, persiste con creatininemias elevadas, cercanas a 3,5. El examen de elección para confirmar la sospecha diagnóstica es:",
    "opciones": [
      "Electrolitos plasmáticos",
      "Fracción excretada de sodio",
      "Ecografía abdominal",
      "Orina completa",
      "Biopsia renal"
    ],
    "correcta": 1,
    "explicacion": "Tras hipoperfusión severa por HDA, la evolución hacia poliuria (3.400 cc/día) con persistencia de creatinina elevada sugiere necrosis tubular aguda (NTA) en fase de recuperación poliúrica; la fracción excretada de sodio (FENa > 1–2%) es el examen de elección para diferenciar NTA de azoemia prerrenal sin recurrir a biopsia renal."
  },
  {
    "id": "moodle422_q23_nta",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P23] Un paciente de 65 años fue sometido a cirugía de bypass aorto-coronario. La creatinina sérica antes de la operación fue de 1,0 mg/dl (normal 0,6-1,4 mg/dl). El postoperatorio estuvo complicado por varios episodios de hipotensión severa, los cuales finalmente respondieron a la administración de líquidos intravenosos. A pesar de la corrección de la hipotensión, el flujo urinario en los días siguientes fue de sólo 150 ml diarios. El dato que más favorece el diagnóstico de necrosis tubular aguda en este paciente es:",
    "opciones": [
      "La presencia de cilindros de color marrón sucio (muddy-brown casts) en el sedimento",
      "La oliguria",
      "La edad del paciente",
      "Una concentración urinaria de sodio de menos de 5 mEq/l",
      "La hipotensión severa"
    ],
    "correcta": 0,
    "explicacion": "Los cilindros granulosos pardo-sucios (muddy-brown casts) y células epiteliales tubulares en el sedimento urinario son el hallazgo más específico de necrosis tubular aguda (Na urinario <5 mEq/L sugiere prerrenal)."
  },
  {
    "id": "preg_p1ant_q08_aki",
    "temaId": 29,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba 1 Anteriores - P8] Hombre con antecedentes de artrosis, uso de AINE y patología prostática ingresa con creatinina 4,6 mg/dL, BUN 120 y K 6,7 mEq/L. Su examen de orina muestra densidad 1,012, RAC 2,1, Na urinario 32 mEq/L, FENa 2,4% y Nefrocheck (+). ¿De qué etiología es la AKI?",
    "opciones": [
      "Prerrenal",
      "Renal tubulointersticial",
      "Renal glomerular",
      "Postrrenal"
    ],
    "correcta": 1,
    "explicacion": "Orina isostenúrica (densidad 1.012), Na urinario elevado (>20–30 mEq/L), FENa >2% (2,4%) y Nefrocheck positivo reflejan daño tubular intrínseco propio de AKI renal tubulointersticial (NTA/NIA)."
  },
  {
    "id": "clase_t29_01",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] En una unidad de paciente crítico (UPC), donde cerca del 50% de los pacientes presentan injuria renal aguda (AKI), se revisa la evolución de cuatro pacientes. Según los criterios operacionales KDIGO revisados en clase, ¿cuál de ellos NO cumple criterios diagnósticos de AKI?",
    "opciones": [
      "Paciente cuya creatinina sérica aumentó de 0,9 mg/dL a 1,2 mg/dL en un lapso de 36 horas.",
      "Paciente con creatinina basal de 1,0 mg/dL hace 5 días que hoy presenta creatinina de 1,6 mg/dL con diuresis conservada.",
      "Paciente de 70 kg con diuresis de 25 mL/hora sostenida durante las últimas 7 horas pese a creatinina aún sin variación.",
      "Paciente cuya creatinina aumentó de 0,8 mg/dL a 1,0 mg/dL en 48 horas y mantiene diuresis de 0,8 mL/kg/hora."
    ],
    "correcta": 3,
    "explicacion": "Los criterios KDIGO de AKI son: aumento de creatinina ≥0,3 mg/dL en 48 h, aumento ≥1,5 veces respecto del basal en los 7 días previos, o diuresis <0,5 mL/kg/h por al menos 6 h (en 70 kg equivale a <35 mL/h). Un alza de 0,8 a 1,0 mg/dL (+0,2 mg/dL; 1,25x) con diuresis de 0,8 mL/kg/h no cumple ningún criterio."
  },
  {
    "id": "clase_t29_02",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Mujer de 86 años con desnutrición severa y mínima masa muscular ingresa séptica con creatinina de 3,0 mg/dL tras reanimación intensa con fluidos. Sobre las limitaciones de la creatinina y el rol de otros biomarcadores en AKI según la clase, ¿qué afirmación es correcta?",
    "opciones": [
      "La creatinina subestima el deterioro renal en ancianos desnutridos y tras expansión de volumen, y presenta retraso diagnóstico; la cistatina C es menos afectada por masa muscular y las guías recomiendan combinarla con creatinina para estimar la VFG.",
      "Una creatinina de 3,0 mg/dL traduce exactamente el mismo nivel de filtración glomerular en una anciana sarcopénica que en un adulto joven sano.",
      "Un leve aumento de creatinina al iniciar IECA o iSGLT2 refleja siempre necrosis tubular aguda verdadera y exige suspenderlos.",
      "El biomarcador NGAL reemplaza universalmente a la creatinina en adultos porque identifica con alta precisión cualquier causa de AKI."
    ],
    "correcta": 0,
    "explicacion": "La creatinina se eleva con retraso tras la injuria y puede disminuir falsamente en malnutrición, hepatopatía, embarazo y expansión de volumen, subestimando fallas graves en ancianos con poca masa muscular. En cambio, los bloqueadores RAA e iSGLT2 pueden elevar discretamente la creatinina por efecto protector glomerular. La cistatina C depende menos de la masa muscular (guías recomiendan usar creatinina + cistatina C), mientras que NGAL se usa en contextos específicos como niños para distinguir prerrenal de NTA."
  },
  {
    "id": "clase_t29_03",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Hombre de 72 años consulta por diarrea abundante de 4 días, sequedad de mucosas, ortostatismo y aumento de creatinina de 0,9 a 2,3 mg/dL. Tras descartar obstrucción urinaria en la ecografía, se inicia hidratación. Según el algoritmo diagnóstico de la clase, ¿qué principio guía el enfrentamiento inicial y cuál es el «gold standard» para confirmar AKI prerrenal?",
    "opciones": [
      "Priorizar el estudio de causas intrínsecas mediante biopsia precoz; el gold standard prerrenal es una relación BUN/Cr >15.",
      "Descartar primero oclusión arterial con angiografía; el gold standard prerrenal es un sedimento con cilindros hialinos.",
      "Descartar causas con intervención extrarrenal rápida (postrenal y déficit de volumen circulante efectivo); el gold standard para confirmar retrospectivamente AKI prerrenal es la mejoría clínica y de laboratorio tras el aporte de volumen.",
      "Iniciar furosemida diagnóstica antes de reponer fluidos; el gold standard prerrenal es una diuresis <200 mL en 2 horas."
    ],
    "correcta": 2,
    "explicacion": "En las 5 preguntas y algoritmo de AKI, tras distinguir agudo vs crónico, se busca primero obstrucción postrenal (ecografía) y déficit de volumen circulante efectivo (prerrenal), ya que ambas permiten intervención extrarrenal rápida. La mejoría clínica y de laboratorio tras el aporte de volumen constituye el gold standard retrospectivo para confirmar una AKI prerrenal."
  },
  {
    "id": "clase_t29_04",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Hombre de 42 años sin controles médicos previos ingresa desde su domicilio con creatinina de 9,8 mg/dL y BUN de 105 mg/dL, refiriendo únicamente leve malestar general. Para diferenciar si el cuadro corresponde a una AKI o a una ERC preexistente no conocida, ¿qué examen de imagen se indica primero y qué hallazgos orientan a cronicidad según la clase?",
    "opciones": [
      "PieloTAC sin contraste como primera elección; la PTH elevada es el hallazgo más específico de cronicidad mientras que la anemia carece de utilidad.",
      "Ecografía renal como primer examen de imagen (por sobre PieloTAC/UroTAC); orientan a cronicidad riñones <10 cm, hiperecogénicos, con pérdida de diferenciación corticomedular y menor grosor cortical, además de anemia (descartando causas agudas como SHU), mientras que la PTH no orienta cronicidad.",
      "UroTAC con contraste yodado de inmediato; riñones de 12 cm con corteza conservada confirman ERC de larga data.",
      "Resonancia magnética renal; un valor de BUN >100 mg/dL basta por sí solo para diagnosticar ERC terminal y descartar AKI."
    ],
    "correcta": 1,
    "explicacion": "La ecografía renal debe ser siempre el primer examen de imagen en AKI (por sobre UroTAC/PieloTAC), pues evalúa morfología, signos de cronicidad, obstrucción, volemia y grandes vasos con Doppler. Orientan a ERC: tamaño <10 cm (según estatura), hiperecogenicidad, pérdida de diferenciación corticomedular, menor grosor cortical, contornos irregulares y anemia (salvo causas agudas como SHU). La clase enfatiza explícitamente que la PTH no orienta cronicidad."
  },
  {
    "id": "clase_t29_05",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Paciente de 69 años usuario crónico de furosemida ingresa por AKI (creatinina 2,7 mg/dL, BUN 64 mg/dL) y recibe 1.000 mL de solución salina en urgencias. Respecto al uso de índices bioquímicos para diferenciar AKI prerrenal de intrínseca según la clase, ¿qué aseveración es correcta?",
    "opciones": [
      "La FENa (<1% orienta a prerrenal) pierde validez por el uso de diuréticos y solución salina; como alternativa puede emplearse el cociente BUN orina/plasma (puntos de corte >8 o <3), y recordar que la relación BUN/Cr >20 puede falsearse por corticoides o hemorragia.",
      "Una FENa >2% confirma necrosis tubular aguda con total certeza aun cuando el paciente haya recibido furosemida y solución salina.",
      "La disociación BUN/creatinina >20 nunca se altera por hemorragias ni por uso de corticoides sistémicos.",
      "La FENa es el índice de mayor confiabilidad en pacientes con enfermedad renal crónica previa conocida."
    ],
    "correcta": 0,
    "explicacion": "Para interpretar correctamente una FENa (<1% prerrenal), el paciente no debe haber recibido solución salina ni diuréticos, ni tener ERC previa conocida. Cuando no cumple estos requisitos (por ejemplo, uso de diuréticos), la alternativa es evaluar la fracción excretada de nitrógeno ureico / cociente BUN orina/plasma (puntos de corte >8 o <3). Además, la disociación BUN/Cr >20 puede falsearse por corticoides o hemorragia."
  },
  {
    "id": "clase_t29_06",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Dos pacientes desarrollan AKI intrínseca: el Paciente 1 presenta shock séptico prolongado y su sedimento muestra abundantes cilindros granulosos; el Paciente 2 inició un betalactámico hace 10 días y presenta cilindros leucocitarios con urocultivo negativo. Según la clase, ¿qué interpretación del estudio de orina es correcta?",
    "opciones": [
      "Los cilindros granulosos son un hallazgo fisiológico de deshidratación leve y la eosinofiluria se informa de rutina en toda orina completa.",
      "Los cilindros granulosos confirman glomerulonefritis aguda y los cilindros leucocitarios excluyen nefritis intersticial alérgica.",
      "Una proteinuria de 2 a 3 g/día en contexto de AKI sugiere daño tubular aislado y descarta afectación glomerular.",
      "Los cilindros granulosos orientan de inmediato a necrosis tubular aguda (Paciente 1), mientras que en el Paciente 2 debe sospecharse nefritis intersticial alérgica y solicitar eosinofiluria dirigidamente con tinciones especiales."
    ],
    "correcta": 3,
    "explicacion": "En el sedimento urinario, los cilindros granulosos llevan de inmediato a sospechar necrosis tubular aguda (NTA), mientras que los cilindros hialinos abundantes orientan a prerrenal y los eritrocitarios a origen glomerular (al igual que proteinuria de 2-3 g). Los cilindros leucocitarios sugieren infección o nefritis intersticial; la eosinofiluria orienta a nefritis intersticial alérgica, pero no se informa de rutina y debe solicitarse dirigidamente por requerir tinciones especiales."
  },
  {
    "id": "clase_t29_07",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Mujer de 74 años hipertensa crónica severa hospitalizada por AKI experimenta un nuevo ascenso de creatinina luego de descender bruscamente su PA desde 185/100 a 110/65 mmHg. De acuerdo con los principios del manejo no dialítico de la AKI revisados en clase, ¿cuál es la conducta adecuada?",
    "opciones": [
      "Indicar AINEs en dosis bajas para analgesia y forzar un balance hídrico positivo marcado para expandir la perfusión.",
      "Intensificar los antihipertensivos hasta mantener PA <110/65 mmHg de forma estricta independientemente de la creatinina.",
      "Prohibir fármacos nefrotóxicos como AINEs, ajustar medicamentos de depuración renal, mantener euvolemia evitando tanto hipovolemia como hipervolemia, y manejar la PA de forma más laxa ante deterioro renal con descensos bruscos.",
      "No tratar la acidosis metabólica leve a moderada porque no influye en los síntomas del síndrome urémico."
    ],
    "correcta": 2,
    "explicacion": "El manejo no dialítico exige prohibir nefrotóxicos (como AINEs), ajustar fármacos depurados por vía renal y mantener euvolemia (evitando hipovolemia e hipervolemia). En pacientes severamente hipertensos cuya función renal empeora al bajar intensamente la PA, esta debe manejarse de forma más laxa; además, corregir la acidosis metabólica es clave porque contribuye a síntomas urémicos."
  },
  {
    "id": "clase_t29_08",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Paciente de 65 años hospitalizado con AKI oligúrica sin criterios de diálisis de urgencia se somete a un «test de estrés de furosemida». Según lo expuesto en clase, ¿cómo se interpreta esta prueba y cuál es su base fisiológica?",
    "opciones": [
      "Se administra una dosis alta de furosemida y se mide la diuresis en las siguientes 2 horas: >200 mL es respuesta positiva y predice mejor resolución de la falla renal, dado que la acción de la furosemida depende de la indemnidad tubular.",
      "Se evalúa la diuresis en las siguientes 6 horas: un volumen <200 mL indica respuesta positiva y descarta progresión a diálisis.",
      "Mide directamente la permeabilidad de la membrana basal glomerular y exige una diuresis >500 mL en la primera hora para resultar positiva.",
      "Consiste en administrar furosemida oral por 24 horas y considerar respuesta positiva una caída de la creatinina sérica mayor al 50%."
    ],
    "correcta": 0,
    "explicacion": "En el test de estrés de furosemida se administra una dosis alta de furosemida y se mide el débito urinario en las siguientes 2 horas: >200 mL (cc) es una respuesta positiva y <200 mL es negativa. Una respuesta positiva predice mejor recuperación de la AKI, porque la acción del diurético depende de la indemnidad funcional del túbulo renal."
  },
  {
    "id": "clase_t29_09",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Respecto a las indicaciones de terapia de reemplazo renal (diálisis) de urgencia en un paciente con AKI según lo revisado en clase, ¿en cuál de los siguientes escenarios clínicos NO existe aún indicación de diálisis de urgencia por sí sola?",
    "opciones": [
      "Edema pulmonar agudo por sobrecarga de volumen refractario al tratamiento médico.",
      "Elevación aislada de BUN a 85 mg/dL en un paciente lúcido, sin sobrecarga hídrica, sin acidosis grave ni hiperkalemia y con diuresis conservada.",
      "Intoxicación grave por drogas dializables como litio, salicilatos o alcoholes tóxicos.",
      "BUN de 115 mg/dL acompañado de pericarditis o encefalopatía urémica, o hiperkalemia/acidosis metabólica grave refractarias."
    ],
    "correcta": 1,
    "explicacion": "Las indicaciones clásicas de TRR de urgencia (AEIOU) son: acidosis grave refractaria, alteraciones electrolíticas refractarias (principalmente hiperkalemia), intoxicaciones graves por drogas dializables (alcohol, salicilatos, litio), sobrecarga de volumen refractaria (EPA) y uremia sintomática (en la práctica BUN >100 mg/dL con clínica como encefalopatía, pericarditis o neuropatía urémica). Un BUN aislado de 85 mg/dL sin síntomas ni alteraciones refractarias no indica diálisis urgente."
  },
  {
    "id": "clase_t29_10",
    "temaId": 29,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 29 - AKI] Mujer de 68 años hospitalizada por neumonía grave cursó con AKI que recuperó parcialmente su creatinina previo al alta. Respecto a la diafonía orgánica, complicaciones a largo plazo y seguimiento post-AKI enseñados en clase, ¿qué afirmación es correcta?",
    "opciones": [
      "Al descender la creatinina previo al alta el riesgo renal retorna al basal poblacional y no se requieren controles adicionales.",
      "La diafonía orgánica solo ocurre cuando el paciente tiene una enfermedad autoinmune sistémica como vasculitis ANCA.",
      "Todo paciente hospitalizado con AKI requiere una evaluación formal a los 3 meses (90 días), dado el riesgo a largo plazo de ERC, lesión renal recurrente (25%) y mayor mortalidad cardiovascular.",
      "El seguimiento nefrológico posterior solo se recomienda a los 2 años en pacientes que hayan requerido hemodiálisis aguda."
    ],
    "correcta": 2,
    "explicacion": "La AKI genera diafonía orgánica (por enfermedad sistémica subyacente, mediadores inflamatorios/células inmunes o complicaciones metabólicas) y conlleva riesgo a largo plazo de ERC, dependencia de diálisis, lesión renal recurrente (~25%), proteinuria y mayor mortalidad (CV, cáncer, ACV). Por ello, todo paciente hospitalizado que cursó con AKI debe ser evaluado a los 3 meses (90 días)."
  },
  {
    "id": "uv2021_p2_q43",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P43] El hallazgo de cocáceas gramnegativas al estudio de LCR orienta a meningitis por",
    "opciones": [
      "Listeria monocytogenes",
      "Streptococcus pneumoniae",
      "Staphylococcus aureus",
      "Neisseria meningitidis"
    ],
    "correcta": 3,
    "explicacion": "Neisseria meningitidis corresponde a diplococos (cocáceas) gramnegativos. Listeria es bacilo grampositivo; S. pneumoniae y S. aureus son cocáceas grampositivas."
  },
  {
    "id": "yuju22_023",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Q44] En el tratamiento empírico de una meningitis bacteriana aguda en el adulto en Chile, el añadir vancomicina NO se justificaría ya que",
    "opciones": [
      "Hay baja incidencia de meningitis por S. aureus resistente a meticilina (SARM)",
      "Existe una muy baja resistencia de S. pneumoniae resistente a cefalosporinas de tercera generación en dicha población",
      "Tiene poca penetrancia al LCR",
      "La mayoría de las meningitis son por N. meningitidis",
      "No hay meningitis con presencia de bacterias gram positivo."
    ],
    "correcta": 1,
    "explicacion": "En Chile la vigilancia del ISP muestra una muy baja resistencia de S. pneumoniae meníngeo a cefalosporinas de tercera generación (ceftriaxona/cefotaxima), por lo que las guías nacionales no recomiendan agregar vancomicina empírica rutinariamente en meningitis bacteriana aguda comunitaria del adulto."
  },
  {
    "id": "moodle23_007",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P1] ¿Cuál de estos hallazgos en LCR nos orienta a encefalitis por herpes simplex?",
    "opciones": [
      "LCR sin alteraciones",
      "LCR con glucorraquia < al 50% de la glicemia",
      "LCR con presencia de proteínas aumentadas moderadamente y hematíes",
      "LCR con pleocitosis de predominio PMN y glucosa > 50% de la glicemia"
    ],
    "correcta": 2,
    "explicacion": "La encefalitis herpética produce necrosis hemorrágica temporal, por lo que el LCR suele mostrar pleocitosis linfocítica, hiperproteinorraquia moderada, glucorraquia normal y presencia característica de hematíes (en punción no traumática)."
  },
  {
    "id": "pauta2025_q49",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P49] ¿Cuál es la presentación clásica de la criptococosis en pacientes con VIH?",
    "opciones": [
      "Meningitis aguda fulminante",
      "Infección pulmonar con insuficiencia respiratoria aguda",
      "Meningitis subaguda",
      "Criptococoma"
    ],
    "correcta": 2,
    "explicacion": "La meningitis por Cryptococcus neoformans en VIH avanzado (CD4 <100) se presenta clásicamente de forma subaguda (semanas) con cefalea progresiva, fiebre e hipertensión intracraneana."
  },
  {
    "id": "pauta2025_q50",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P50] En Chile el tratamiento de inducción de la meningitis por Cryptococcus se basa en:",
    "opciones": [
      "Fluconazol + Flucitosina",
      "Sulfadiazina + Pirimetamina",
      "Ceftriaxona + Vancomicina",
      "Anfotericina B liposomal + fluconazol"
    ],
    "correcta": 3,
    "explicacion": "Dada la limitada disponibilidad de flucitosina en Chile, el esquema de inducción utilizado habitualmente es anfotericina B liposomal (o desoxicolato) asociada a fluconazol en dosis altas."
  },
  {
    "id": "rec1_q16",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P16] Usted está de turno como EOF y llega a su servicio de urgencia un paciente de 55 años, con antecedente de hipertensión arterial de difícil control y alcoholismo, por cefalea y fiebre que iniciaron la noche anterior. Refiere que tiene cefalea con cierta regularidad, pero que no había tenido una de estas características y que va en claro aumento. Ingresa con PA: 108/76 FC: 125 SpO₂: 95% T: 37,4. Al examen físico el paciente se observa notoriamente decaído, pero no se objetivan alteraciones al examen neurológico. En la piel se observan múltiples telangiectasias, pero no hay livideces y tiene un llene capilar menor a 2 segundos. La secuencia inicial de estudios que deben realizarse son:",
    "opciones": [
      "Paracentesis → hemocultivos → TC de abdomen y pelvis sin contraste",
      "PCR, hemograma, función renal, electrolitos, nitrógeno ureico, glicemia y según resultados definir conducta",
      "Punción lumbar, hemocultivos y al mismo tiempo exámenes generales",
      "Radiografía de tórax → orina completa + urocultivo y exámenes generales"
    ],
    "correcta": 2,
    "explicacion": "Ante sospecha de meningitis aguda sin signos de alarma para TC previo (examen neurológico normal, sin focalidad, compromiso de conciencia ni convulsiones), debe realizarse punción lumbar inmediata junto a hemocultivos y laboratorio general sin retrasar antibióticos."
  },
  {
    "id": "rec1_q17",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P17] (Caso 4: paciente 55 años con HTA y alcoholismo, sospecha de meningitis bacteriana aguda). Posterior al estudio el manejo más adecuado es:",
    "opciones": [
      "Ceftriaxona 2 gr + Ampicilina 2 gr EV",
      "Solución Ringer lactato a mantención + paracetamol 1 gr EV + hidrocortisona",
      "Amikacina 1 gr EV + albúmina 20% 2 frascos",
      "Observación hasta obtener resultados"
    ],
    "correcta": 0,
    "explicacion": "En pacientes >50 años y/o con alcoholismo debe agregarse ampicilina (2 g c/4 h EV) a ceftriaxona (2 g c/12 h EV) para cubrir Listeria monocytogenes."
  },
  {
    "id": "rec1_q18",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P18] ¿Cuál es el principal factor de riesgo para presentar una meningitis por Cryptococcus en pacientes Chilenos?",
    "opciones": [
      "Uso de terapia biológica",
      "Uso de terapia inmunosupresora para esclerosis múltiple",
      "Infección avanzada por virus de la inmunodeficiencia humana",
      "Antecedente previo de una meningitis bacteriana"
    ],
    "correcta": 2,
    "explicacion": "La infección avanzada por VIH (CD4 <100 cél/mm³) es el principal factor de riesgo para meningitis criptocócica en Chile y a nivel mundial."
  },
  {
    "id": "rec1_q47_toxo",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P47] Paciente sexo masculino, 27 años portador de VIH sin tratamiento y con recuento de CD4 de 32 cél/mm³. Ingresa al hospital por cuadro de 8 días de evolución de fiebre de baja cuantía, cefalea, somnolencia y pérdida de fuerza en extremidad superior e inferior izquierdas. Al examen físico destaca la presencia de pequeñas adenopatías cervicales bilaterales, desorientación temporo-espacial y hemiparesia izquierda disarmónica, mayor en extremidad superior. Se efectúa RM de encéfalo que muestra dos lesiones hemisféricas derechas que se refuerzan con el contraste. El diagnóstico más probable es:",
    "opciones": [
      "Encefalitis por VIH",
      "Meningoencefalitis Herpética",
      "Toxoplasmosis Cerebral",
      "Meningitis por Cryptococcus"
    ],
    "correcta": 2,
    "explicacion": "Paciente VIH severamente inmunosuprimido (CD4 <100) con focalidad neurológica subaguda y lesiones múltiples con realce con contraste: toxoplasmosis cerebral es la causa más frecuente."
  },
  {
    "id": "rec1_q48_snc_vih",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P48] Las patologías del SNC en pacientes portadores de infección por VIH que producen más frecuentemente efecto de masa son:",
    "opciones": [
      "Meningitis por Listeria, Meningitis por Candida spp",
      "Linfoma primario de SNC, Toxoplasmosis cerebral, Leucoencefalopatía multifocal progresiva",
      "Meningoencefalitis por citomegalovirus, Meningoencefalitis por Herpes Simplex",
      "Meningoencefalitis por VIH, Meningitis por Cryptococcus spp."
    ],
    "correcta": 1,
    "explicacion": "Toxoplasmosis cerebral y linfoma primario del SNC son las principales causas de lesiones ocupantes de espacio con efecto de masa en VIH/SIDA (la LMP habitualmente no genera efecto de masa, pero esta es la única alternativa que agrupa ambas entidades)."
  },
  {
    "id": "moodle422_q04_meningo_prof",
    "temaId": 30,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P4] El fármaco de elección para prevenir la infección por meningococo es:",
    "opciones": [
      "Rifampicina",
      "Gentamicina",
      "Ampicilina",
      "Cloramfenicol",
      "Ceftriaxona"
    ],
    "correcta": 0,
    "explicacion": "La rifampicina (2 días VO) es el esquema clásico de quimioprofilaxis en contactos estrechos de meningitis por Neisseria meningitidis (alternativas: ciprofloxacino o ceftriaxona en embarazadas)."
  },
  {
    "id": "clase_t30_01",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un hombre de 42 años sin antecedentes previos es traído a urgencias tras 48 horas de fiebre de 38,8 °C, cefalea y aparición aguda de confusión persistente, conducta desorganizada, afasia de expresión y una crisis convulsiva tónico-clónica generalizada en domicilio. Al examen está hemodinámicamente estable, desorientado y con leve rigidez de nuca. ¿Cuál es la orientación sindromática y la prioridad terapéutica inmediata?",
    "opciones": [
      "Síndrome meníngeo puro probable por Enterovirus; indicar manejo sintomático y diferir antimicrobianos hasta disponer del panel PCR de líquido cefalorraquídeo.",
      "Síndrome meníngeo bacteriano típico; iniciar ceftriaxona y dexametasona exclusivamente, reservando antivirales solo si la PCR de LCR resulta positiva para herpes.",
      "Síndrome encefalítico o meningoencefalítico con alta sospecha de VHS-1; iniciar aciclovir endovenoso empírico precoz sin esperar la PCR, pudiendo cubrir ambos síndromes mientras se aclara el diagnóstico.",
      "Accidente cerebrovascular isquémico febril por el déficit focal afásico; priorizar trombólisis endovenosa y diferir el estudio de infección del sistema nervioso central."
    ],
    "correcta": 2,
    "explicacion": "La disfunción del parénquima cerebral (cambio conductual, confusión persistente, alteración de conciencia, crisis epilépticas, déficit focal o afasia —que incluso puede confundirse con un ACV—) orienta a encefalitis, cuyo principal agente viral esporádico es VHS-1. Ante sospecha de encefalitis se debe iniciar aciclovir IV empírico precoz sin esperar la PCR en LCR, y el tratamiento inicial puede cubrir paralelamente meningitis bacteriana y encefalitis mientras se aclara el diagnóstico."
  },
  {
    "id": "clase_t30_02",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un hombre de 58 años ingresa a urgencias por fiebre de 39,5 °C, cefalea intensa y vómitos de 18 horas de evolución. Al examen presenta Glasgow 8/15, anisocoria con midriasis izquierda y hemiparesia braquiocrural derecha, sin petequias. Tras estabilizar el ABCDE y controlar glucemia, ¿cuál es la secuencia diagnóstica y terapéutica correcta?",
    "opciones": [
      "Diferir la punción lumbar, tomar hemocultivos de inmediato, iniciar antibióticos empíricos más dexametasona en menos de 1 hora y realizar neuroimagen antes de reevaluar la seguridad de la punción lumbar.",
      "Efectuar la punción lumbar de forma inmediata previo a los antibióticos y a cualquier neuroimagen para evitar falsos negativos en la tinción de Gram y en el cultivo del líquido cefalorraquídeo.",
      "Solicitar primero una tomografía cerebral con contraste y esperar el informe radiológico y la punción lumbar antes de administrar la primera dosis de antibióticos empíricos.",
      "Administrar únicamente dexametasona endovenosa, esperar 4 horas para disminuir la hipertensión endocraneana y recién entonces tomar hemocultivos e iniciar antimicrobianos."
    ],
    "correcta": 0,
    "explicacion": "Se debe diferir la punción lumbar y evaluar con neuroimagen previa cuando existe déficit neurológico focal reciente o crisis focales, alteración pupilar, Glasgow ≤9 o descenso progresivo, sospecha de lesión expansiva, shock, vía aérea no protegida, convulsión no controlada o coagulopatía. Sin embargo, nunca se deben retrasar los antibióticos: deben administrarse en ≤1 hora ante sospecha fundada de meningitis bacteriana, y si la PL se difiere, tomar hemocultivos previos salva vidas."
  },
  {
    "id": "clase_t30_03",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un paciente de 39 años con diagnóstico de VIH sin tratamiento consulta por 2 semanas de fiebre, cefalea progresiva y rigidez de nuca. La punción lumbar (con glucemia sanguínea simultánea de 105 mg/dL) muestra 260 células/µL de predominio linfocitario/mixto, glucosa de 24 mg/dL y proteínas de 310 mg/dL. ¿A qué patrón etiológico orienta más característicamente este perfil de LCR?",
    "opciones": [
      "Meningitis viral aguda típica por Enterovirus, la cual se caracteriza por hipoglucorraquia marcada (<40 mg/dL) y proteínas muy elevadas desde el inicio.",
      "Meningitis bacteriana aguda clásica por neumococo, cuyo perfil orientador típico consiste en pleocitosis linfocitaria, glucosa normal o elevada y proteínas normales.",
      "Meningitis fúngica leve por Candida, caracterizada habitualmente por predominio absoluto de polimorfonucleares, hiperglucorraquia y proteínas disminuidas.",
      "Meningitis tuberculosa (subaguda/crónica), caracterizada por pleocitosis linfocitaria o mixta, glucosa baja y proteínas muy elevadas."
    ],
    "correcta": 3,
    "explicacion": "En el análisis orientador del LCR (pidiendo siempre glucemia sanguínea en simultáneo), la meningitis tuberculosa presenta celularidad linfocitaria/mixta, glucosa baja y proteínas muy elevadas en un contexto subagudo/crónico (en VIH también debe pensarse siempre en Cryptococcus, con linfocitos/mixtos, glucosa baja/normal y proteínas elevadas). En contraste, la bacteriana cursa con PMN predominantes, glucosa <40–45 mg/dL y proteínas elevadas, mientras la viral muestra linfocitos (al inicio puede tener PMN), glucosa normal/elevada y proteínas normales o elevadas."
  },
  {
    "id": "clase_t30_04",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Una mujer de 67 años con artritis reumatoide en tratamiento con prednisona y un inhibidor de TNF-α consulta por fiebre, cefalea, ataxia, diplopía y compromiso de pares craneales bajos (cuadro compatible con rombencefalitis), refiriendo ingesta reciente de quesos artesanales no pasteurizados. ¿Cuál es el agente más probable y la conducta antibiótica adecuada?",
    "opciones": [
      "Neisseria meningitidis; iniciar ceftriaxona en dosis altas como monoterapia por 5 días y aislar a la paciente por contacto.",
      "Listeria monocytogenes; incluir ampicilina porque las cefalosporinas no ofrecen cobertura eficaz, y considerar una duración de tratamiento de al menos 21 días si se confirma.",
      "Streptococcus pneumoniae resistente; administrar vancomicina en monoterapia durante 10 a 14 días debido a su inmunosupresión con terapia biológica.",
      "Virus Varicela Zóster diseminado; administrar únicamente aciclovir endovenoso por 7 días y suspender toda cobertura antibacteriana empírica."
    ],
    "correcta": 1,
    "explicacion": "Listeria monocytogenes se transmite principalmente por alimentos (lácteos no pasteurizados, carnes mal procesadas) y puede causar meningoencefalitis o rombencefalitis. Sus factores de riesgo clásicos son edad >60 años, embarazo, neoplasias, trasplantes, inmunosupresión, corticoides, inhibidores de TNF-α, diabetes y enfermedad renal o hepática crónica. Las cefalosporinas no ofrecen cobertura eficaz contra Listeria (se indica ampicilina) y la duración suele requerir ≥21 días."
  },
  {
    "id": "clase_t30_05",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un hombre de 54 años operado hace 10 días de un tumor cerebral con derivación ventricular externa presenta fiebre de 39 °C, compromiso de conciencia y rigidez de nuca. El LCR revela pleocitosis polimorfonuclear, hipoglucorraquia de 26 mg/dL e hiperproteinorraquia. ¿Qué microorganismos deben cubrirse prioritariamente y qué ajuste terapéutico corresponde en este escenario?",
    "opciones": [
      "Staphylococcus aureus y bacilos Gram negativos resistentes; incorporar vancomicina junto con cobertura para bacilos Gram negativos resistentes hasta descartar cepas meticilino-resistentes y BGN.",
      "Exclusivamente Streptococcus pneumoniae y Neisseria meningitidis; iniciar ceftriaxona en monoterapia sin cobertura antiestafilocócica adicional.",
      "Principalmente Enterovirus y virus herpes simple tipo 1; iniciar aciclovir endovenoso y dexametasona sin cobertura antibacteriana.",
      "Mycobacterium tuberculosis y Cryptococcus neoformans; diferir antibióticos bacterianos e iniciar terapia antituberculosa empírica."
    ],
    "correcta": 0,
    "explicacion": "En pacientes con antecedente de neurocirugía, traumatismo craneoencefálico o dispositivos neuroquirúrgicos (como derivaciones), los principales patógenos a considerar además de la flora habitual son Staphylococcus aureus y bacilos Gram negativos. En el contexto postquirúrgico se debe cubrir estafilococo y BGN resistentes, incorporando vancomicina hasta descartar S. aureus meticilino-resistente y BGN."
  },
  {
    "id": "clase_t30_06",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un adulto de 48 años ingresa con clínica típica de meningitis aguda comunitaria y LCR purulento (PMN 92%, glucosa 20 mg/dL, proteínas 250 mg/dL). Respecto al rol y oportunidad de administración de la dexametasona adyuvante, ¿qué afirmación es CORRECTA?",
    "opciones": [
      "Debe administrarse siempre 2 horas después de la primera dosis de ceftriaxona y mantenerse durante 14 días independientemente del patógeno finalmente confirmado.",
      "Si la dexametasona no está disponible inmediatamente en el box de reanimación, se debe retrasar la primera dosis de antibióticos hasta administrarla primero.",
      "Debe administrarse con la primera dosis de antibióticos sin retrasar los antimicrobianos; posee mayor evidencia de efectividad en estreptococo (neumococo) y tuberculosis, y no debe mantenerse si la meningitis es viral.",
      "Está contraindicada en meningitis neumocócica por aumentar la inflamación meníngea y se reserva únicamente para encefalitis virales por HSV-1 o Enterovirus."
    ],
    "correcta": 2,
    "explicacion": "La dexametasona adyuvante ejerce un efecto antiinflamatorio en meninges y cerebro evitando la progresión del daño neurológico. Debe administrarse junto con la primera dosis de antibióticos cuando esté indicada, sin retrasar nunca los antimicrobianos. Su mayor efectividad demostrada es en Streptococcus pneumoniae y tuberculosis; debe reevaluarse según el agente y NO dejarse si la meningitis resulta ser viral."
  },
  {
    "id": "clase_t30_07",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Una universitaria de 20 años consulta en urgencias por fiebre alta, cefalea intensa, fotofobia, rigidez de nuca y aparición rápida de petequias y púrpura en tronco y extremidades. Ante la sospecha fundada de enfermedad meningocócica invasora, ¿qué conjunto de medidas clínicas y de salud pública es el correcto?",
    "opciones": [
      "Aislamiento de contacto únicamente, notificación semanal al CESFAM, ausencia de profilaxis en contactos estrechos y antibióticos por al menos 21 días.",
      "Aislamiento por gotitas, notificación obligatoria a la SEREMI, quimioprofilaxis con ciprofloxacino a los contactos estrechos y tratamiento antibiótico por alrededor de 5 días si la evolución es favorable.",
      "Aislamiento aéreo en sala con presión negativa, quimioprofilaxis con aciclovir oral a los convivientes y tratamiento antibiótico mínimo de 14 días sin importar la respuesta.",
      "Esperar el resultado del cultivo de LCR antes de aislar o notificar, y administrar penicilina benzatina intramuscular a toda la facultad universitaria."
    ],
    "correcta": 1,
    "explicacion": "Las petequias/púrpura en un síndrome meníngeo hacen sospechar Neisseria meningitidis (emergencia potencialmente letal que implica bacteriemia y riesgo de púrpura fulminante/CID). Exige aislamiento por gotitas inmediato, notificación obligatoria a la SEREMI e identificación de contactos estrechos para administrar quimioprofilaxis con ciprofloxacino. En meningitis meningocócica con evolución favorable, la duración del tratamiento suele ser alrededor de 5 días."
  },
  {
    "id": "clase_t30_08",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Una mujer de 34 años con fiebre, alteración conductual y crisis focales recibe aciclovir endovenoso desde el ingreso. Una PCR de VHS-1/2 en LCR obtenida a las 16 horas del inicio de los síntomas resulta negativa, pero la RM cerebral evidencia compromiso hiperintenso en el lóbulo temporal e ínsula derechos. ¿Cuál es la interpretación y conducta adecuada?",
    "opciones": [
      "La PCR negativa descarta con certeza encefalitis herpética, por lo que debe suspenderse el aciclovir inmediatamente y buscar exclusivamente causas psiquiátricas.",
      "El hallazgo temporal e insular en la RM cerebral confirma por sí solo la etiología por VHS-1 y hace innecesaria cualquier reevaluación del LCR.",
      "La tomografía cerebral sin contraste tiene mayor sensibilidad que la RM en encefalitis viral y debe utilizarse para definir la continuidad del aciclovir.",
      "La PCR de VHS tomada precozmente puede ser falsamente negativa y la RM temporal/insular orienta pero no confirma; se debe mantener aciclovir IV y repetir el LCR/PCR si persiste alta sospecha."
    ],
    "correcta": 3,
    "explicacion": "En el diagnóstico de encefalitis, la RM cerebral (más sensible que la TC), la PCR en LCR y el EEG (útil ante crisis o sospecha de estatus no convulsivo) son complementarios. Dos puntos críticos son que la PCR de VHS temprana puede ser falsamente negativa —por lo que debe repetirse el LCR/PCR si persiste alta sospecha clínica sin suspender el antiviral— y que el compromiso temporal/insular en RM orienta a VHS pero no confirma el diagnóstico."
  },
  {
    "id": "clase_t30_09",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] En un adulto de 60 años (70 kg y función renal normal) con encefalitis confirmada por PCR positiva para virus herpes simple tipo 1 (VHS-1) en LCR, ¿cuál es la dosis, oportunidad de inicio y duración mínima recomendada de aciclovir?",
    "opciones": [
      "Aciclovir 10 mg/kg IV cada 8 horas (ajustado a peso y función renal), idealmente iniciado dentro de las primeras 6 horas desde la sospecha, y mantenerlo al menos 14 días.",
      "Aciclovir 5 mg/kg IV cada 12 horas, iniciado únicamente tras recibir la confirmación por PCR en LCR, durante un máximo de 5 a 7 días.",
      "Aciclovir 800 mg vía oral cinco veces al día durante 10 días, asociado obligatoriamente a dexametasona endovenosa durante todo el curso.",
      "Aciclovir 20 mg/kg IV cada 24 horas durante 7 días continuos, sin necesidad de ajustar la posología según peso corporal ni función renal."
    ],
    "correcta": 0,
    "explicacion": "En adultos con sospecha o confirmación de encefalitis por VHS o VZV, la dosis estándar de aciclovir es de 10 mg/kg IV cada 8 horas (con función renal normal, ajustando según peso y función renal). Debe iniciarse tan pronto como sea posible ante la sospecha clínica —idealmente dentro de las primeras 6 horas— y mantenerse al menos 14 días si se confirma VHS o VZV."
  },
  {
    "id": "clase_t30_10",
    "temaId": 30,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 30 - Meningitis y Encefalitis] Un hombre de 64 años con diabetes mellitus, asplenia postraumática e implante coclear ingresa con meningitis bacteriana confirmada por Streptococcus pneumoniae. Se encuentra estable y con Glasgow 15 tras iniciar ceftriaxona y dexametasona. ¿Cuál afirmación sobre su perfil de riesgo, lugar de hospitalización y seguimiento es CORRECTA?",
    "opciones": [
      "Por presentar estabilidad hemodinámica y Glasgow 15 puede ser dado de alta con antibióticos orales tras 24 horas de observación en urgencias.",
      "Sus antecedentes predisponen clásicamente a neumococo; aun estable debe hospitalizarse en Cuidados Intermedios por riesgo de descompensación en las primeras 24 horas, completar 10–14 días de tratamiento y vigilar complicaciones como hiponatremia y secuelas auditivas.",
      "La asplenia predispone específicamente a meningitis viral por Enterovirus, por lo que la duración habitual del esquema contra neumococo se acorta a 5 días.",
      "En la meningitis neumocócica no ocurren complicaciones metabólicas como SIADH ni pérdidas de sal, y el riesgo de secuelas neurológicas es cercano al 0%."
    ],
    "correcta": 1,
    "explicacion": "Streptococcus pneumoniae es el agente más frecuente de meningitis bacteriana comunitaria en adultos y se asocia a factores de riesgo como edad avanzada, diabetes, enfermedad cardiopulmonar/renal/hepática, asplenia (bacterias encapsuladas), VIH, fístula de LCR e implante coclear (recordar vacunación antineumocócica en diabéticos e hipertensos). Incluso estable, el paciente debe hospitalizarse en Cuidados Intermedios por riesgo de descompensación en las primeras 24 horas, recibir 10–14 días de antibióticos y monitorizar complicaciones (hiponatremia por SIADH/pérdidas de sal, edema cerebral, vasculitis) y secuelas neurológicas y auditivas."
  },
  {
    "id": "onedrive_ex_p81",
    "temaId": 31,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen Digestivo Moodle - Preg 81] Paciente masculino de 70 años con disfagia lógica progresiva de un mes de evolución, adelgazamiento y adenopatías cervicales. Antecedente de biopsia reportada como 'Esófago de Barrett' un año antes. ¿A qué esperaría que correspondiera la biopsia actual?",
    "opciones": [
      "Esofagitis crónica por reflujo",
      "Carcinoma epidermoide",
      "Adenocarcinoma",
      "Úlcera esofágica"
    ],
    "correcta": 2,
    "explicacion": "El Esófago de Barrett (metaplasia intestinal secundaria a ERGE crónico) predispone específicamente al desarrollo de Adenocarcinoma del tercio distal del esófago."
  },
  {
    "id": "clase_t31_01",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Hombre de 55 años con obesidad, tabaquismo activo y hernia hiatal consulta por pirosis y regurgitación frecuente tras iniciar un agonista GLP-1. Respecto a la fisiopatología y factores de riesgo de la ERGE revisados en clase, ¿cuál afirmación es correcta?",
    "opciones": [
      "El consumo de alcohol y la erradicación de Helicobacter pylori son los factores de riesgo establecidos con mayor respaldo causal en ERGE.",
      "La hernia hiatal expone al EEI a la presión negativa del tórax favoreciendo el reflujo, el tabaquismo aumenta las relajaciones transitorias del EEI y los agonistas GLP-1 reducen la motilidad digestiva; en cambio, el alcohol, la dieta y la erradicación de H. pylori tienen evidencia contradictoria.",
      "El reflujo gastroesofágico es siempre patológico, dado que las relajaciones transitorias del EEI no ocurren en individuos sanos.",
      "La inflamación mucosa es exclusivamente por daño cáustico directo del ácido, sin mediación de citoquinas ni hipersensibilidad visceral."
    ],
    "correcta": 1,
    "explicacion": "El RGE es un fenómeno fisiológico por relajaciones transitorias del EEI; pasa a ser ERGE cuando produce daño mucoso (mediado por citoquinas inflamatorias y en algunos casos hipersensibilidad visceral/central). Son factores establecidos hernia hiatal (EEI intratorácico expuesto a presión negativa), obesidad, >50 años, tabaquismo (aumenta relajaciones transitorias EEI), ejercicio con aumento de presión intraabdominal, genética y AINEs (y agonistas GLP-1 reducen motilidad). Alcohol, dieta y erradicación de H. pylori tienen evidencia contradictoria."
  },
  {
    "id": "clase_t31_02",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Hombre de 29 años con antecedentes de asma y rinitis alérgica consulta por pirosis intermitente, dolor retroesternal y dos episodios de impactación alimentaria. Se realiza EDA cuya mucosa esofágica se observa macroscópicamente normal. Según la clase, ¿qué conducta es indispensable y cuáles son los síntomas extraesofágicos establecidos de ERGE?",
    "opciones": [
      "No tomar biopsias al verse mucosa normal; los síntomas extraesofágicos establecidos de ERGE son faringitis, sinusitis crónica y otitis media recidivante.",
      "Diferir la EDA en menores de 40 años porque la disfagia y la impactación alimentaria no constituyen signos de alarma.",
      "Realizar manometría antes de cualquier biopsia para diagnosticar esofagitis eosinofílica; la laringitis crónica es solo un síntoma asociado no establecido.",
      "Tomar biopsias esofágicas protocolizadas pese a la EDA normal por sospecha de esofagitis eosinofílica; además, la disfagia es signo de alarma que indica EDA y los síntomas extraesofágicos establecidos de ERGE son tos crónica, exacerbación de asma, laringitis crónica y erosiones dentales."
    ],
    "correcta": 3,
    "explicacion": "Ante disfagia o impactación alimentaria en un paciente joven con atopia debe sospecharse esofagitis eosinofílica y tomar biopsias esofágicas aunque la EDA parezca normal. Son signos de alarma que indican EDA directa: disfagia, odinofagia, baja de peso, HDA, vómitos y anemia ferropénica. Los síntomas extraesofágicos establecidos de ERGE son tos crónica, exacerbación de asma, laringitis crónica y erosiones dentales."
  },
  {
    "id": "clase_t31_03",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] De acuerdo con la clasificación endoscópica de Los Ángeles y el Consenso de Lyon 2.0 (2024) revisados en clase, ¿qué hallazgo endoscópico confirma hoy de forma concluyente el diagnóstico de ERGE (constituyendo una actualización respecto al consenso previo)?",
    "opciones": [
      "Esofagitis erosiva grado B de Los Ángeles (una o más erosiones >5 mm confinadas a un pliegue sin continuidad entre pliegues), incorporada en Lyon 2.0 junto con los grados C y D, la estenosis péptica y el esófago de Barrett confirmado por biopsia.",
      "Esofagitis erosiva grado A de Los Ángeles (erosiones ≤5 mm confinadas a un pliegue), criterio diagnóstico mínimo aceptado por Lyon 2.0.",
      "Presencia aislada de una hernia hiatal deslizada de 3 cm sin erosiones esofágicas ni metaplasia columnar.",
      "Exclusivamente la esofagitis grado D (compromiso ≥75% de la circunferencia), requiriendo siempre pH-metría en los grados B y C."
    ],
    "correcta": 0,
    "explicacion": "El Consenso de Lyon 2.0 (2024) confirma ERGE ante cualquiera de 4 hallazgos: esofagitis erosiva Los Ángeles grado B, C o D (novedad: se incluyó grado B por mayor riesgo de complicaciones; grado A sigue sin confirmar ERGE), estenosis péptica, esófago de Barrett confirmado con biopsia o tiempo de exposición ácida (AET) >6% en pH-metría."
  },
  {
    "id": "clase_t31_04",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Mujer de 36 años con pirosis diaria sin síntomas de alarma no responde a 8 semanas de IBP y presenta EDA normal con biopsias negativas. Se realiza pH-metría con impedanciometría de 24 horas para definir diagnóstico, resultando en un tiempo de exposición ácida (AET) de 2,1% con asociación positiva entre síntomas y reflujo. ¿Cómo debe prepararse este examen y cuál es el diagnóstico?",
    "opciones": [
      "Se realiza manteniendo el IBP a doble dosis; el hallazgo confirma ERGE refractaria al tratamiento médico.",
      "Se suspende el IBP 24 horas antes; un AET <4% con asociación sintomática positiva diagnostica pirosis funcional.",
      "Para diagnóstico se realiza sin IBP (suspendiéndolos 7 días antes); un AET <4% con asociación sintomática positiva descarta ERGE y corresponde a hipersensibilidad esofágica al reflujo.",
      "Se suspende el IBP 30 días antes; un AET entre 2% y 6% siempre confirma ERGE sin requerir parámetros adicionales."
    ],
    "correcta": 2,
    "explicacion": "Para diagnóstico, la pH-metría/impedanciometría debe hacerse OFF IBP (suspendiéndolos 7 días antes para no falsear el estudio). Un AET >6% confirma ERGE; 4-6% es zona intermedia; y AET <4% descarta ERGE (según Roma V: con asociación sintomática positiva es hipersensibilidad esofágica al reflujo, y con asociación negativa es pirosis funcional)."
  },
  {
    "id": "clase_t31_05",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Hombre de 49 años con IMC de 32 kg/m² y diagnóstico confirmado de ERGE consulta por cambios de estilo de vida efectivos. Según la clase, ¿cuál de los siguientes grupos reúne exactamente las únicas cuatro medidas no farmacológicas que cuentan con evidencia demostrada?",
    "opciones": [
      "Suspender café, chocolate y cítricos de forma universal, eliminar alcohol en todos los pacientes, dormir en decúbito lateral derecho y beber líquidos tibios.",
      "Restringir proteínas en la cena, evitar lácteos fermentados, suspender actividad física moderada y mascar chicle tras comer.",
      "Bajar de peso, eliminar alimentos picantes, tomar antiácidos nocturnos y suspender café de forma absoluta.",
      "Bajar de peso, suspender el tabaquismo, elevar la cabecera de la cama (~30°) y realizar la última comida al menos 3 horas antes de acostarse."
    ],
    "correcta": 3,
    "explicacion": "La clase remarca que solo cuatro medidas no farmacológicas tienen evidencia demostrada en ERGE: bajar de peso, suspender el tabaquismo, elevar la cabecera de la cama (~30°) y cenar al menos 3 horas antes de acostarse. Las restricciones dietéticas y el alcohol deben individualizarse caso a caso."
  },
  {
    "id": "clase_t31_06",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Al comparar las opciones farmacológicas para ERGE disponibles en Chile (IBP, inhibidores H2, alginatos y sucralfato), ¿qué afirmación es correcta según la clase?",
    "opciones": [
      "Los inhibidores H2 (como ranitidina) tienen eficacia equivalente a los IBP para cicatrizar esofagitis erosiva y no presentan taquifilaxia.",
      "Los IBP son profármacos que inhiben solo bombas H⁺/K⁺-ATPasa activas (deben tomarse 30-60 minutos antes de comer), destacándose esomeprazol por mejores tasas de curación a 4 semanas; los alginatos alivian síntomas pero no curan esofagitis, y el sucralfato es alternativa segura en el embarazo.",
      "Los IBP deben tomarse inmediatamente después de la cena para prolongar su vida media a 12 horas y mejorar su activación ácida.",
      "Los alginatos son de primera línea para curar la esofagitis erosiva grado C/D cuando el paciente rechaza el uso de anti-H2."
    ],
    "correcta": 1,
    "explicacion": "Los IBP son de elección para síntomas y cicatrización de esofagitis: son profármacos lábiles al ácido que inhiben solo bombas activas y deben tomarse 30-60 min antes de las comidas (esomeprazol destaca por mayor curación a 4 semanas, vida media más larga y menos interacciones). Los anti-H2 son inferiores y producen taquifilaxia (no usar en esofagitis); los alginatos sirven a demanda pero no curan esofagitis; el sucralfato tiene escaso rol pero es seguro en el embarazo."
  },
  {
    "id": "clase_t31_07",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Mujer de 71 años usuaria crónica de omeprazol por 6 años sin reevaluación clínica consulta por diarrea tras antibióticos y calambres musculares. Al revisar la seguridad de los IBP según la clase, ¿qué conjunto refleja adecuadamente los efectos adversos descritos con estos fármacos?",
    "opciones": [
      "Mayor riesgo de infección por Clostridioides difficile, colitis microscópica, hipomagnesemia, menor absorción de calcio con riesgo de osteoporosis/fracturas y nefritis tubulointersticial por hipersensibilidad.",
      "Hipermagnesemia severa, hipercalcemia refractaria, síndrome nefrótico por cambios mínimos y protección frente a infecciones entéricas.",
      "Taquifilaxia rápida en la primera semana, hiperabsorción de hierro con hemocromatosis secundaria y pancreatitis aguda.",
      "Hiperkalemia severa como complicación más frecuente, fibrosis pulmonar intersticial y miopatía necrotizante."
    ],
    "correcta": 0,
    "explicacion": "Los IBP requieren una indicación clara por sus efectos adversos descritos (la mayoría en estudios observacionales): mayor riesgo de infección por C. difficile, colitis microscópica, hipomagnesemia, menor absorción de calcio (mayor riesgo de osteoporosis y fracturas), menor absorción de hierro (poco relevante clínicamente) y nefritis tubulointersticial como reacción de hipersensibilidad."
  },
  {
    "id": "clase_t31_08",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Un paciente con ERGE confirmada persiste sintomático pese a correcta adherencia a omeprazol y esomeprazol, demostrándose falta de inhibición ácida en una pH-metría bajo IBP. Se plantea indicar un P-CAB (bloqueador ácido competitivo de potasio, como tegoprazán o fexuprazán). ¿Qué características diferencian a los P-CABs de los IBP según la clase?",
    "opciones": [
      "Son profármacos lábiles al ácido que exigen cubierta entérica y deben ingerirse estrictamente 60 minutos antes del desayuno.",
      "Poseen una vida media más corta que los IBP (15-30 minutos) y dependen del metabolismo por CYP2C19 para activarse.",
      "No son profármacos, bloquean bombas activas e inactivas permitiendo tomarlos en cualquier momento, tienen vida media más larga (4-9 horas) y se metabolizan por CYP3A4/5, evitando la variabilidad de los polimorfismos de CYP2C19 frecuentes en Chile.",
      "Presentan menor costo que el omeprazol genérico y cuentan con estudios aleatorizados de seguridad a 20 años que descartan efectos adversos."
    ],
    "correcta": 2,
    "explicacion": "A diferencia de los IBP (profármacos lábiles al ácido, vida media 30-120 min, bombas solo activas, metabolismo influido por polimorfismos de CYP2C19 frecuentes en Chile), los P-CABs no son profármacos, son estables al ácido, bloquean bombas activas e inactivas (se toman en cualquier momento), tienen vida media de 4-9 h y se metabolizan por CYP3A4/5. Son más costosos y tienen datos a largo plazo más limitados."
  },
  {
    "id": "clase_t31_09",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Hombre de 62 años con pirosis crónica y disfagia progresiva presenta en la EDA una esofagitis erosiva grado D de Los Ángeles junto a una estenosis péptica corta (<2 cm) en la unión gastroesofágica, con biopsias negativas para cáncer. Según los esquemas revisados en clase, ¿qué conducta es correcta?",
    "opciones": [
      "Indicar IBP en dosis simple por 4 semanas y suspenderlo si los síntomas remiten, sin requerir EDA de control.",
      "Omitir biopsias en toda estenosis de aspecto benigno y derivar de inmediato a funduplicatura antes de intentar terapia antisecretora.",
      "Manejar con alginatos a demanda y ranitidina nocturna, indicando dilatación solo si la estenosis mide >4 cm.",
      "Indicar IBP indefinido (a doble dosis por la estenosis, considerando además recurrencia >80% a 6 meses en esofagitis C/D), realizar EDA de control (≥6 semanas en C/D y a las 8 semanas en estenosis para evaluar cicatrización, descartar Barrett/neoplasia y valorar dilatación con balón) y plantear cirugía si hay efectos adversos crónicos del IBP."
    ],
    "correcta": 3,
    "explicacion": "La esofagitis grado C/D requiere IBP indefinido (recurrencia >80% a 6 meses al suspender; cirugía si presenta efectos adversos a largo plazo) y EDA de control tras ≥6 semanas para documentar cicatrización y descartar Barrett o neoplasia. En estenosis péptica (típica <2 cm, siempre biopsiar) se indica IBP a doble dosis indefinido y EDA a las 8 semanas para evaluar dilatación con balón."
  },
  {
    "id": "clase_t31_10",
    "temaId": 31,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 31 - ERGE] Hombre de 58 años, fumador y obeso, se realiza EDA por ERGE crónica hallándose mucosa color salmón de 4 cm proximal a la unión esofagogástrica con biopsia confirmatoria de metaplasia intestinal (esófago de Barrett). Según la clase, ¿qué aseveración sobre diagnóstico, riesgo anual de progresión a adenocarcinoma y vigilancia es correcta?",
    "opciones": [
      "Una lengüeta <0,5 cm sin biopsia basta para diagnosticar Barrett, y el riesgo anual de cáncer en Barrett sin displasia alcanza el 5-8%.",
      "El diagnóstico exige compromiso >1 cm confirmado con biopsia; el riesgo anual de adenocarcinoma es 0,1-0,3% sin displasia, 0,5% en displasia de bajo grado y 5-8% en displasia de alto grado (donde deben tomarse múltiples biopsias para descartar cáncer ya presente), y en Barrett no displásico >3 cm la vigilancia es cada 3 años.",
      "Ante displasia de alto grado o carcinoma intramucoso (T1a) el manejo recomendado es observación endoscópica cada 5 años con IBP.",
      "El mayor riesgo de progresión se asocia al sexo femenino y edad menor a 40 años, sin relación con obesidad ni tabaquismo."
    ],
    "correcta": 1,
    "explicacion": "El esófago de Barrett exige hallazgo endoscópico (>1 cm de mucosa color salmón proximal a la UEG) y confirmación histológica de metaplasia columnar/intestinal. Factores de mayor riesgo de progresión: hombre, >50 años, obesidad y tabaquismo. Riesgo anual de adenocarcinoma: 0,1-0,3% sin displasia, 0,5% en DBG y 5-8% en DAG (donde hay que biopsiar distintos sitios para descartar cáncer presente). En EB no displásico >3 cm se vigila cada 3 años (cada 5 años si <3 cm); en DAG/T1a se realiza tratamiento endoscópico (resección + ablación)."
  },
  {
    "id": "pauta2025_51",
    "temaId": 32,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 51] ¿En cuál de las siguientes complicaciones de la mononucleosis infecciosa (VEB) está formalmente indicado el uso de corticoides sistémicos?",
    "opciones": [
      "Hepatitis aguda leve-moderada",
      "Esplenomegalia no complicada",
      "Púrpura trombocitopénico inmune (PTI) severo (o anemia hemolítica autoinmune / obstrucción severa de vía aérea)",
      "Exantema cutáneo maculopapular asociado a amoxicilina"
    ],
    "correcta": 2,
    "explicacion": "En la mononucleosis infecciosa no complicada no se usan corticoides; sus indicaciones formales son complicaciones inmunológicas graves como Trombocitopenia Inmune (PTI) severa, Anemia Hemolítica Autoinmune (AHAI) u obstrucción inminente de la vía aérea superior por hipertrofia amigdalina."
  },
  {
    "id": "pauta2025_q40",
    "temaId": 32,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral II 2025 - P40] Paciente de 19 años femenino sin mórbidos, consulta por cuadro de 2 semanas de decaimiento, tos, odinofagia y fiebre hasta 39 grados. A la evaluación destaca presencia de múltiples adenopatías y bazo palpable 3 cm bajo el reborde costal, sensible a la palpación. Exámenes de laboratorio solo destaca leucocitosis de 19000 con predominio linfocitario y presencia de linfocitos atípicos al frotis. TAC muestra adenopatías cervicales, axilares e inguinales, la más grande de 9 mm. ¿Cuál sería la conducta más adecuada?",
    "opciones": [
      "Solicitar biopsia del ganglio de mayor tamaño",
      "Realizar biopsia de médula ósea",
      "Solicitar Pet CT para evaluar actividad de las adenopatías",
      "Solicitar exámenes complementarios para evaluar etiología y posteriormente controlar"
    ],
    "correcta": 3,
    "explicacion": "Cuadro clásico de síndrome mononucleósico (joven, fiebre, odinofagia, esplenomegalia, linfocitosis con linfocitos atípicos y adenopatías reactivas <1 cm): corresponde estudio serológico etiológico (VEB, CMV, VIH) y observación, sin biopsia ganglionar ni PET-CT."
  },
  {
    "id": "rec1_q12",
    "temaId": 32,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P12] Paciente femenina de 10 años, quien consulta por fiebre, odinofagia y cefalea de 5 días de evolución. Al examen físico destaca amígdalas hiperémicas con placas blanquecinas, adenopatías cervicales bilaterales y discretas hepatoesplenomegalia. Laboratorio: Leucocitos 14.500 x mm³, 62% linfocitos (14% atípicos) y aumento de transaminasas GPT y GGT a veces el límite superior normal; IgG VCA virus Epstein Barr (-), IgM VCA virus Epstein Barr (+), IgG citomegalovirus (+), IgM citomegalovirus (-), test rápido VIH (-). Se tomó una muestra para cultivo faríngeo. El diagnóstico más probable es:",
    "opciones": [
      "Síndrome mononucleósico por citomegalovirus",
      "Mononucleosis infecciosa por virus Epstein Barr",
      "Síndrome retroviral agudo por VIH en periodo de ventana",
      "Faringoamigdalitis aguda por Streptococcus pyogenes"
    ],
    "correcta": 1,
    "explicacion": "IgM VCA (+) con IgG VCA (-) confirma primoinfección aguda por VEB; IgG CMV (+) con IgM (-) indica infección pasada por CMV."
  },
  {
    "id": "rec1_q13",
    "temaId": 32,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P13] Los hallazgos de laboratorio más característicos en la mononucleosis infecciosa son la linfocitosis. ¿Cuál de las siguientes también se asocia frecuentemente?",
    "opciones": [
      "Elevación de transaminasas",
      "Trombocitopenia",
      "Hiperbilirrubinemia",
      "Anemia hemolítica"
    ],
    "correcta": 0,
    "explicacion": "La elevación leve a moderada de transaminasas (hepatitis anictérica autolimitada) ocurre en hasta el 80–90% de los pacientes con mononucleosis infecciosa por VEB."
  },
  {
    "id": "clase_t32_01",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un estudiante de 19 años consulta por 6 días de odinofagia intensa, fiebre de 38,5 °C, adenopatías cervicales bilaterales y amigdalitis exudativa. Respecto a la epidemiología y microbiología del principal agente etiológico de este síndrome, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "El citomegalovirus causa alrededor del 90% de los casos de síndrome mononucleósico y presenta su máxima incidencia clínica en menores de 5 años.",
      "Mientras más precoz en la infancia ocurre la primoinfección por VEB, más sintomática y grave suele ser la presentación clínica clásica.",
      "El VEB es un virus ARN no envuelto transmitido por vía fecal-oral que infecta selectivamente linfocitos T mediante el receptor CD4.",
      "El VEB (un GammaHerpesvirinae envuelto) explica hasta el 90% de los casos, tiene su incidencia máxima entre los 15 y 24 años, y se une a linfocitos B y epitelio orofaríngeo vía glicoproteína gp350/220 y receptor CD21."
    ],
    "correcta": 3,
    "explicacion": "La tríada clásica del síndrome mononucleósico es fiebre, adenopatías y faringoamigdalitis (con odinofagia como síntoma más frecuente). Hasta en un 90% el agente causal es el VEB (mononucleosis infecciosa), un GammaHerpesvirinae envuelto cuya glicoproteína gp350/220 tiene tropismo por el receptor CD21 en linfocitos B y células epiteliales orofaríngeas. Su incidencia máxima mundial ocurre entre los 15 y 24 años, y a menor edad de primoinfección es menos sintomática (<10% en niños)."
  },
  {
    "id": "clase_t32_02",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Una mujer de 21 años consulta por 7 días de fiebre, odinofagia, adenopatías cervicales, edema periorbitario, enantema palatino y esplenomegalia leve. Se solicita laboratorio general en urgencias. ¿Qué hallazgos en el hemograma y perfil hepático apoyan con mayor fuerza una mononucleosis infecciosa por VEB?",
    "opciones": [
      "Leucopenia severa con neutrofilia >85%, ausencia de linfocitos atípicos y pruebas hepáticas estrictamente normales en más del 90% de los pacientes.",
      "Leucocitosis >35.000/µL de predominio eosinofílico y elevación aislada de bilirrubina directa con transaminasas siempre normales.",
      "Leucocitosis de 10.000–20.000/µL con predominio linfocítico (>50% o >4.500/µL), más de 10% de linfocitos atípicos (tipo Downey) y perfil hepático alterado con transaminitis leve (presente en >90% de los casos).",
      "Trombocitosis reactiva >800.000/µL con linfopenia <1.000/µL y falla hepática aguda fulminante como presentación bioquímica habitual."
    ],
    "correcta": 2,
    "explicacion": "En el laboratorio general de la mononucleosis infecciosa el hemograma suele mostrar leucocitosis de 10.000–20.000/µL con predominio linfocítico (>4.500/µL absolutos o >50%) y presencia de >10% de linfocitos atípicos (tipo Downey, con citoplasma grande y núcleos lobulados), lo cual sugiere VEB con sensibilidad de 75% y especificidad de 92%. Además, el perfil hepático es anormal en >90% de los casos (principalmente transaminitis/hepatitis leve, aumento leve de FA y alza de bilirrubina en 40%)."
  },
  {
    "id": "clase_t32_03",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un joven de 18 años con 4 días de evolución de fiebre, odinofagia, amigdalitis exudativa y adenopatías cervicales presenta 16% de linfocitos atípicos en el hemograma y una prueba de anticuerpos heterófilos (Monospot) negativa. ¿Cuál es la explicación más probable y la prueba serológica específica de mayor rendimiento en esta etapa?",
    "opciones": [
      "Los anticuerpos heterófilos son positivos solo en alrededor del 40% durante la primera semana; se debe solicitar IgM anti-VCA de VEB, que está positiva desde el inicio de los síntomas (S 97%, E 94%) y persiste hasta 3 meses.",
      "Un resultado negativo de anticuerpos heterófilos al cuarto día descarta definitivamente VEB (sensibilidad cercana al 100% en primera semana), obligando a iniciar amoxicilina por amigdalitis bacteriana.",
      "Se debe solicitar IgG anti-EBNA en esta primera semana, ya que constituye el marcador más precoz de primoinfección aguda por VEB.",
      "Conviene repetir únicamente el Monospot de inmediato porque utiliza aglutinación en látex con eritrocitos de caballo y carece de falsos positivos en otras enfermedades."
    ],
    "correcta": 0,
    "explicacion": "Los anticuerpos heterófilos (reacción de Paul-Bunnell, positivos con título ≥40) resultan positivos solo en un 40% durante la primera semana y ascienden a 80–90% hacia la tercera semana; el Monospot (con eritrocitos de caballo) tiene además más falsos positivos (enfermedad del tejido conectivo, linfoma, hepatitis viral, malaria). En cambio, la IgM anti-VCA (antígeno de la cápside viral) es positiva desde el día 0 de la clínica (por el largo período de incubación), persiste hasta 3 meses y es el marcador más confiable de infección aguda (S 97%, E 94%)."
  },
  {
    "id": "clase_t32_04",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Una mujer de 27 años consulta por 10 días de fiebre, faringitis, adenopatías cervicales e inguinales, rash cutáneo tenue y linfocitosis atípica. Su panel serológico de VEB muestra: IgM anti-VCA negativa, IgG anti-VCA positiva e IgG anti-EBNA positiva. ¿Cómo debe interpretarse este resultado?",
    "opciones": [
      "Confirma una primoinfección aguda por VEB en etapa inicial, por lo que no se requieren estudios etiológicos adicionales.",
      "Indica infección pasada/latente por VEB (IgG anti-VCA persiste de por vida e IgG anti-EBNA se expresa en latencia); el VEB no explica el cuadro actual y deben descartarse otras causas como primoinfección por VIH, CMV o Toxoplasma.",
      "Demuestra una reactivación lítica fulminante de VEB con indicación de aciclovir endovenoso y prednisona sistémica.",
      "Corresponde a un artefacto de laboratorio, ya que tanto la IgG anti-VCA como la IgG anti-EBNA se negativizan a los 3 meses de la primoinfección."
    ],
    "correcta": 1,
    "explicacion": "La IgG anti-VCA persiste de por vida y la IgG anti-EBNA (antígeno nuclear) se expresa durante el período de latencia. En un paciente con síndrome mononucleósico agudo, encontrar IgM anti-VCA negativa con IgG anti-VCA e IgG anti-EBNA positivas indica infección previa por VEB y obliga a buscar otros agentes causales del cuadro actual, fundamentalmente primoinfección por VIH, citomegalovirus, VHH-6 o Toxoplasma gondii."
  },
  {
    "id": "clase_t32_05",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un hombre de 29 años con relaciones sexuales sin protección hace 3 semanas consulta por fiebre, odinofagia, adenopatías generalizadas, exantema cutáneo y cefalea. Los anticuerpos heterófilos y la IgM anti-VCA resultan negativos. Respecto al diagnóstico diferencial infeccioso de este cuadro, ¿qué afirmación es CORRECTA?",
    "opciones": [
      "La primoinfección por VIH rara vez se comporta como un síndrome mononucleósico y suele producir anticuerpos heterófilos positivos en más del 50% de los casos.",
      "El síndrome mononucleósico por CMV suele cursar con síntomas más intensos, alteraciones de laboratorio más marcadas y mayor duración que la infección por VEB.",
      "La presencia de exudado amigdalino purulento excluye el síndrome mononucleósico viral y confirma infección bacteriana por Streptococcus pyogenes.",
      "La primoinfección por VIH (síndrome retroviral agudo) se presenta más frecuentemente como un síndrome mononucleósico (pudiendo causar también meningitis aséptica o cuadro tipo Guillain-Barré) y siempre debe descartarse junto a CMV, VHH-6 y Toxoplasma."
    ],
    "correcta": 3,
    "explicacion": "En el síndrome mononucleósico con anticuerpos heterófilos negativos (usualmente negativos en CMV, VHH-6 y Toxoplasma, y solo excepcionalmente positivos en <1% de VIH), es mandatorio descartar primoinfección por VIH (etapa A / síndrome retroviral agudo), que con mayor frecuencia se presenta como síndrome mononucleósico (y también puede dar meningitis aséptica, cuadro tipo Guillain-Barré o linfadenopatías generalizadas persistentes >3 meses). El CMV tiende a producir un cuadro más leve, de menor duración y con menor alteración de laboratorio que el VEB; además, tanto la mononucleosis infecciosa como Adenovirus pueden imitar una amigdalitis purulenta por S. pyogenes."
  },
  {
    "id": "clase_t32_06",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un paciente de 34 años que inició carbamazepina hace 3 semanas consulta por fiebre y presenta en el hemograma linfocitosis con 14% de linfocitos atípicos, pero sin amigdalitis ni adenopatías. Respecto a las causas no infecciosas y medicamentosas en el diagnóstico diferencial del síndrome mononucleósico, ¿cuál aseveración es CORRECTA?",
    "opciones": [
      "Los antiepilépticos como fenitoína y carbamazepina no producen linfocitosis atípica, hallazgo exclusivo de infecciones por virus de la familia Herpesviridae.",
      "La enfermedad de Still del adulto cursa típicamente con amigdalitis necrotizante y un exantema vesicular persistente en palmas y plantas.",
      "Fármacos como fenitoína, carbamazepina, isoniazida y minociclina pueden causar fiebre y linfocitosis atípica sin amigdalitis ni adenopatías; a su vez, la enfermedad de Still del adulto produce fiebre, odinofagia, adenopatías y un rash evanescente asalmonado.",
      "El linfoma en estadios iniciales nunca remeda una mononucleosis porque carece de fiebre y adenopatías cervicales."
    ],
    "correcta": 2,
    "explicacion": "En el diagnóstico diferencial no infeccioso del síndrome mononucleósico destacan: el linfoma (fiebre, baja de peso, sudoración nocturna, adenopatías), la enfermedad de Still del adulto (fiebre, adenopatías, odinofagia y característicamente un rash evanescente asalmonado que aparece y desaparece durante el día) y reacciones adversas a fármacos —antiepilépticos como fenitoína y carbamazepina, y antibióticos como isoniazida y minociclina—, los cuales pueden generar fiebre y linfocitosis atípica al hemograma sin cursar con amigdalitis ni adenopatías."
  },
  {
    "id": "clase_t32_07",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un adolescente de 17 años recibió amoxicilina ambulatoria por un cuadro catalogado inicialmente como amigdalitis purulenta estreptocócica. Pocas horas después desarrolla un exantema maculopapular generalizado morbiliforme pruriginoso y posteriormente se confirma IgM anti-VCA positiva para VEB. ¿Cuál es la explicación y consejería correcta para este paciente?",
    "opciones": [
      "Es una reacción de hipersensibilidad retardada reversible por alteración inmunitaria transitoria mediada por el VEB frente a aminopenicilinas; no equivale a alergia verdadera a betalactámicos y habitualmente no recurre al reexponerlo sin la infección.",
      "Corresponde a una alergia grave mediada por IgE que contraindica de forma permanente el uso futuro de todas las penicilinas, cefalosporinas y carbapenémicos.",
      "Demuestra escarlatina sobreinfectada por Streptococcus pyogenes resistente, por lo que debe duplicarse la dosis de amoxicilina por 10 días.",
      "Constituye un signo patognomónico de linfohistiocitosis hemofagocítica secundaria a VEB y requiere hospitalización inmediata con corticoides sistémicos."
    ],
    "correcta": 0,
    "explicacion": "El exantema maculopapular generalizado morbiliforme inducido por aminopenicilinas (actualmente sobre todo por amoxicilina, rara vez ampicilina oral) durante una mononucleosis infecciosa corresponde a una reacción de hipersensibilidad retardada reversible derivada de una alteración inmunitaria transitoria mediada por el VEB. Muchas veces se cataloga erróneamente como «alergia a penicilina», pero al reexponer al paciente a aminopenicilinas una vez resuelta la infección viral no debería volver a presentarse el rash."
  },
  {
    "id": "clase_t32_08",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un hombre de 22 años con mononucleosis infecciosa por VEB diagnosticada hace 14 días consulta en urgencias por dolor abdominal brusco en cuadrante superior izquierdo irradiado al hombro izquierdo (signo de Kehr), sin antecedente de trauma. Ingresa pálido, hipotenso (PA 84/52 mmHg), taquicárdico (FC 124 lpm) y con caída aguda del hematocrito. ¿Cuál es la complicación más probable y su perfil característico?",
    "opciones": [
      "Colecistitis alitiásica aguda por VEB, complicación muy frecuente (>30% de los casos) que exige siempre un golpe abdominal directo para producirse.",
      "Adenitis mesentérica reactiva benigna, que habitualmente se presenta en la cuarta semana con sangrado intraperitoneal autolimitado.",
      "Rotura esplénica, la complicación más temida y potencialmente mortal (1–2 por 1.000 casos), más común en hombres (70%), espontánea en más de la mitad de los casos y con presentación promedio a los 14 días del inicio de síntomas.",
      "Pancreatitis aguda hemorrágica secundaria a VEB, que afecta predominantemente a mujeres durante las primeras 48 horas del cuadro febril."
    ],
    "correcta": 2,
    "explicacion": "La esplenomegalia ocurre en cerca del 50% de los pacientes con mononucleosis infecciosa (más evidenciable por imágenes que al examen físico), y la rotura esplénica es su complicación más temida y potencialmente letal (1–2 por 1.000 casos). Es más frecuente en hombres (70%), ocurre de forma espontánea sin traumatismo en más de la mitad de los casos, suele presentarse en promedio a los 14 días del inicio de síntomas y se manifiesta por dolor abdominal, omalgia izquierda (signo de Kehr), caída del hematocrito y compromiso hemodinámico."
  },
  {
    "id": "clase_t32_09",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Un joven de 20 años que practica fútbol competitivo es diagnosticado con mononucleosis infecciosa no complicada por VEB (sin compromiso de vía aérea ni complicaciones hematológicas). ¿Cuál es el manejo farmacológico y la indicación exacta de reposo deportivo según lo revisado en clase?",
    "opciones": [
      "Indicar valaciclovir oral por 10 días para acortar la duración de la fiebre y autorizar retorno al fútbol apenas desaparezca la odinofagia (7 días).",
      "Manejo sintomático con paracetamol o AINEs (los antivirales no tienen beneficio clínico) e indicar 4 semanas de reposo deportivo por ser un deporte de contacto (versus 3 semanas en deportes sin contacto), con reintegro gradual por la fatiga persistente.",
      "Administrar prednisona 40 mg/día por 7 días de rutina para reducir el tamaño esplénico y prohibir toda actividad física durante 6 meses obligatorios.",
      "Hospitalizar para aciclovir endovenoso por 5 días e indicar 2 semanas de reposo deportivo independientemente de si el deporte implica contacto físico."
    ],
    "correcta": 1,
    "explicacion": "El tratamiento de la mononucleosis infecciosa no complicada es esencialmente sintomático (paracetamol o AINEs); los antivirales no han demostrado beneficio clínico y los corticoides no se indican de rutina. Para prevenir la rotura esplénica se indica reposo deportivo de 3 semanas en deportes sin contacto y 4 semanas en deportes de contacto (pudiendo discutirse ecografía de control según el caso), recomendando un aumento gradual de la actividad física por la fatiga persistente."
  },
  {
    "id": "clase_t32_10",
    "temaId": 32,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 32 - Síndrome Mononucleósico] Una paciente de 18 años con mononucleosis infecciosa confirmada evoluciona con hipertrofia amigdalina masiva, dificultad para deglutir secreciones y estridor inspiratorio incipiente por obstrucción inminente de la vía aérea. Respecto al uso de corticoides en esta enfermedad, ¿cuál afirmación y esquema terapéutico son CORRECTOS?",
    "opciones": [
      "Los corticoides están absolutamente contraindicados en toda complicación por VEB debido al riesgo de encefalitis herpética secundaria.",
      "Los metaanálisis demuestran un gran beneficio clínico de los corticoides para el control sintomático de rutina en toda mononucleosis infecciosa leve.",
      "Los corticoides se reservan únicamente para el manejo de hepatitis leve con alza de transaminasas y fatiga persistente, pero no para obstrucción de vía aérea.",
      "Aunque no muestran beneficio en síntomas no complicados, están indicados en obstrucción inminente de vía aérea (prednisona 40–60 mg/día por 2–3 días y descenso en 1–2 semanas), anemia hemolítica autoinmune, trombocitopenia severa/PTI y síndrome hemofagocítico."
    ],
    "correcta": 3,
    "explicacion": "Un metaanálisis no demostró beneficio de los corticoides para el alivio sintomático de la mononucleosis infecciosa no complicada. Su uso se reserva estrictamente para 4 complicaciones: 1) obstrucción inminente de la vía aérea por hiperplasia amigdalina/adenoidea (prednisona 40–60 mg/día por 2–3 días seguida de descenso durante 1–2 semanas), 2) anemia hemolítica autoinmune (Coombs positiva), 3) trombocitopenia severa/PTI y 4) síndrome hemofagocítico (linfohistiocitosis hemofagocítica, cuadro hiperinflamatorio con fiebre, esplenomegalia e hiperferritinemia muy elevada)."
  },
  {
    "id": "pauta2025_52",
    "temaId": 33,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Integral 2025 - Preg 52] Una mujer de 28 años, previamente sana, se encuentra hospitalizada por una pielonefritis aguda, tratada empíricamente con ceftriaxona 2 g IV día. Tras 3 días de tratamiento se mantiene febril hasta 38,5 °C y con alza de parámetros inflamatorios. El urocultivo reportó Escherichia coli con resistencia a ampicilina, cefazolina y cotrimoxazol (sensible a ceftriaxona). ¿Cuál es la conducta más apropiada?",
    "opciones": [
      "Escalar a carbapenémicos",
      "Mantener ceftriaxona y controlar en 48 h sin imágenes",
      "Solicitar PieloTC",
      "Solicitar TC de abdomen y pelvis CON contraste"
    ],
    "correcta": 3,
    "explicacion": "Ante fiebre persistente a las 72 horas de tratamiento antibiótico apropiado según antibiograma (E. coli sensible a ceftriaxona), no corresponde escalar a carbapenémicos sino descartar complicaciones supuradas (absceso renal/perirrenal o pionefrosis obstructiva) mediante TC de abdomen y pelvis CON contraste (el PieloTC sin contraste solo ve litiasis pero no caracteriza bien abscesos parenquimatosos)."
  },
  {
    "id": "rec1_q14",
    "temaId": 33,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P14] ¿Cuál de los siguientes escenarios tiene plena indicación de drenaje percutáneo como parte del tratamiento?",
    "opciones": [
      "Absceso renal de 25 mm",
      "Absceso perirrenal de 25 mm",
      "Absceso renal de 55 mm",
      "Todo absceso renal o perirrenal requiere drenaje"
    ],
    "correcta": 2,
    "explicacion": "Los abscesos renales <3 cm se tratan solo con antibióticos; los de 3–5 cm pueden ensayar terapia médica y drenarse si fracasan; los >5 cm (>50 mm, aquí 55 mm) tienen indicación formal de drenaje percutáneo asociado a antibióticos."
  },
  {
    "id": "clase_t33_01",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Una mujer de 26 años, sana, no embarazada y sin anomalías de la vía urinaria, consulta por fiebre de 38,6 °C, disuria y dolor lumbar derecho, diagnosticándose pielonefritis aguda en condiciones de manejo ambulatorio. Según la clasificación ACTUAL de infecciones del tracto urinario enfatizada en clase, ¿cómo se cataloga este cuadro?",
    "opciones": [
      "ITU no complicada, ya que ocurre en una mujer joven premenopáusica sin diabetes, sin embarazo y sin malformaciones urológicas.",
      "ITU complicada, ya que en la nueva clasificación toda infección que se extiende más allá de la vejiga —incluyendo pielonefritis o ITU febril, incluso tratada en domicilio— corresponde a ITU complicada.",
      "Cistitis aguda febril no complicada, reservándose la categoría de ITU complicada exclusivamente para pacientes hospitalizados con catéter urinario.",
      "Pielonefritis no complicada de bajo riesgo, dado que la nueva clasificación solo clasifica como complicada toda ITU en varones mayores de 50 años."
    ],
    "correcta": 1,
    "explicacion": "En la nueva clasificación revisada en clase, la ITU no complicada corresponde únicamente a la infección confinada a la vejiga (cistitis, solo síntomas urinarios bajos sin fiebre ni síntomas sistémicos) en mujeres u hombres afebriles. Toda ITU que se extiende más allá de la vejiga —incluyendo pielonefritis (aun tratada ambulatoriamente en una mujer joven sana), ITU febril o bacteriémica, CAUTI y prostatitis— corresponde a una ITU complicada."
  },
  {
    "id": "clase_t33_02",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Un hombre de 61 años con diabetes mellitus consulta por 10 días de fiebre persistente, escalofríos y dolor lumbar izquierdo. En el laboratorio presenta leucocitosis de 18.400/µL y PCR de 190 mg/L, pero su sedimento urinario y urocultivo resultan completamente normales. ¿Por qué este hallazgo NO descarta un absceso perirrenal?",
    "opciones": [
      "Porque el absceso perirrenal se localiza dentro de la cápsula prostática y bloquea selectivamente la excreción urinaria de bacterias.",
      "Porque las infecciones del espacio perirrenal son causadas en su mayoría por virus respiratorios que no generan leucocituria.",
      "Porque la fascia de Gerota envuelve únicamente los espacios pararrenales, impidiendo cualquier compromiso inflamatorio de la vía urinaria.",
      "Porque el espacio perirrenal (compuesto por grasa dentro de la fascia de Gerota) no está necesariamente comunicado con la vía urinaria salvo que exista una fístula, pudiendo cursar con examen de orina completamente normal."
    ],
    "correcta": 3,
    "explicacion": "El riñón está recubierto por la fascia de Gerota; todo lo que queda dentro de esta fascia corresponde al espacio perirrenal (grasa perirrenal), mientras fuera de ella se ubican los espacios pararrenales. Como la infección del espacio perirrenal no necesariamente se comunica con el sistema colector urinario (solo si existe una fístula), puede presentarse con un examen de orina y urocultivo completamente normales."
  },
  {
    "id": "clase_t33_03",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Una mujer de 59 años con antecedentes de litiasis renal recurrente consulta por fiebre y dolor lumbar derecho; un urocultivo correctamente tomado (sin contaminación con flora periuretral) desarrolla simultáneamente Escherichia coli y Proteus mirabilis. Sobre la microbiología y fisiopatología de los abscesos renales y perirrenales, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "Actualmente >75% surgen de una ITU ascendente por BGN (E. coli, Proteus, Klebsiella); Proteus produce ureasa alcalinizando la orina y favoreciendo cálculos de estruvita, y un urocultivo polimicrobiano no contaminado obliga a descartar absceso con imagen.",
      "En la actualidad más del 80% de los abscesos renales continúan siendo de origen hematógeno por Staphylococcus aureus secundario a bacteriemia o endocarditis.",
      "El hallazgo de más de un microorganismo en un urocultivo indica invariablemente contaminación de la muestra y descarta complicaciones parenquimatosas renales.",
      "La colonización asintomática por Candida spp. en un paciente con catéter urinario requiere tratamiento antifúngico sistémico inmediato para prevenir abscesos renales."
    ],
    "correcta": 0,
    "explicacion": "Aunque en la era preantibiótica predominaba la diseminación hematógena por S. aureus, actualmente más del 75% de los abscesos renales/perirrenales se originan por vía ascendente a partir de una ITU (principalmente E. coli, Proteus spp. y Klebsiella spp.), siendo las litiasis renales las alteraciones urológicas más prevalentes. Proteus desdobla la urea (ureasa) creando un medio alcalino que favorece cálculos de estruvita («nidos» para ITU recurrentes), y un urocultivo no contaminado con >1 microorganismo obliga a buscar un absceso renal/perirrenal mediante imagen. Por su parte, Candida tiende a colonizar vía urinaria instrumentalizada y solo se trata si es sintomática."
  },
  {
    "id": "clase_t33_04",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Una mujer de 52 años con diabetes mellitus hospitalizada por pielonefritis aguda izquierda recibe ceftriaxona endovenosa con urocultivo del ingreso positivo a E. coli multisensible. Al cuarto día de antibiótico apropiado persiste con fiebre de 38,7 °C, dolor lumbar izquierdo y PCR de 185 mg/L. ¿Cuál es la sospecha principal y el paso diagnóstico prioritario?",
    "opciones": [
      "Evolución habitual de una pielonefritis en pacientes diabéticos; continuar igual antibiótico hasta completar 10 días antes de considerar imágenes.",
      "Falla terapéutica por resistencia oculta a ceftriaxona; rotar inmediatamente a vancomicina endovenosa y suspender la búsqueda imagenológica.",
      "Sospechar un absceso renal o perirrenal por falta de respuesta tras >3 días de tratamiento antimicrobiano apropiado y solicitar una TAC de abdomen con contraste.",
      "Atribuir el cuadro a fiebre medicamentosa por betalactámicos y suspender los antibióticos por 48 horas para observar la curva térmica."
    ],
    "correcta": 2,
    "explicacion": "La clínica del absceso renal/perirrenal es esencialmente la misma que una pielonefritis (fiebre, dolor lumbar, escalofríos, anorexia, vómitos, parámetros inflamatorios elevados), pero su clave diagnóstica es tratarse de una pielonefritis que no responde o responde lentamente después de 3 días (72 horas) de tratamiento antimicrobiano apropiado según el cultivo. Frente a esta evolución se debe confirmar o descartar un absceso mediante imagen."
  },
  {
    "id": "clase_t33_05",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] En la evaluación imagenológica de un paciente con sospecha de absceso renal o perirrenal sin contraindicación para contraste yodado, ¿cuál es el estudio de elección, su hallazgo típico y un grupo válido de diagnósticos diferenciales revisados en clase?",
    "opciones": [
      "TAC de abdomen con contraste; muestra una colección de contenido hipodenso con borde/halo de hiperdensidad al contraste (y riñón comprimido si es perirrenal); entre sus diferenciales están pielonefritis enfisematosa, pielonefritis xantogranulomatosa, necrosis papilar, malacoplaquia y carcinoma de células renales.",
      "Ecografía renal en escala de grises como único estándar definitivo; demuestra una lesión hiperdensa calcificada homogénea y su principal diferencial es la nefritis lúpica aguda.",
      "Radiografía abdominal simple en bipedestación; demuestra sistemáticamente aire perirrenal en todos los abscesos simples y descarta lesiones neoplásicas.",
      "TAC de abdomen sin contraste por superioridad diagnóstica sobre el estudio contrastado; evidencia un halo hipodenso periférico que excluye carcinoma renal."
    ],
    "correcta": 0,
    "explicacion": "La TAC de abdomen con contraste es por excelencia el mejor estudio para diagnosticar y evaluar la extensión de los abscesos renales y perirrenales (la ecografía sirve especialmente si hay contraindicación absoluta de TAC). Característicamente se observa contenido hipodenso con un borde/halo de hiperdensidad al contraste (y en el absceso perirrenal, un riñón comprimido con la colección hipodensa adosada). Los 5 diagnósticos diferenciales destacados en clase son: necrosis papilar, pielonefritis enfisematosa, malacoplaquia, pielonefritis xantogranulomatosa y carcinoma de células renales."
  },
  {
    "id": "clase_t33_06",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Una mujer de 55 años con pielonefritis derecha y una colección intrarrenal inicial de 2,7 cm fue tratada inicialmente con antibióticos; sin embargo, la TAC de control a los 7 días muestra progresión a un absceso intrarrenal de 5,6 × 4,2 cm con PCR aún en 110 mg/L. Según el algoritmo por tamaño de abscesos renales, ¿qué conducta corresponde?",
    "opciones": [
      "Mantener únicamente tratamiento antibiótico oral ambulatorio por 14 días adicionales, dado que el parénquima renal resuelve espontáneamente abscesos de cualquier tamaño.",
      "Realizar nefrectomía total de urgencia como primera medida por tratarse de una colección parenquimatosa mayor de 5 cm.",
      "Indicar obligatoriamente drenaje (idealmente percutáneo) asociado a la terapia antibiótica, ya que todo absceso renal >5 cm requiere drenaje para responder (mientras los <3 cm suelen responder solo a ATB y los de 3–5 cm se drenan si evolucionan mal).",
      "Suspender los antibióticos sistémicos y efectuar únicamente aspiración diagnóstica sin dejar drenaje ni cobertura antimicrobiana."
    ],
    "correcta": 2,
    "explicacion": "El manejo del absceso estrictamente intrarrenal depende del tamaño y evolución clínica: los <3 cm suelen responder bien solo con antibióticos; los de 3–5 cm se manejan con antibióticos +/- drenaje (este ayuda si no evolucionan favorablemente); y todo absceso renal >5 cm requiere SÍ O SÍ antibiótico + drenaje, ya que de lo contrario no responderá."
  },
  {
    "id": "clase_t33_07",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Un hombre de 63 años con fiebre persistente y sedimento urinario normal presenta en la TAC con contraste una colección ubicada en el espacio perirrenal derecho de 2,5 cm. ¿Cómo se define la necesidad de drenaje en los abscesos perirrenales según su tamaño?",
    "opciones": [
      "Los abscesos perirrenales menores de 5 cm nunca deben puncionarse ni drenarse y se tratan exclusivamente con antibióticos orales.",
      "En abscesos perirrenales incluso los <3 cm requieren habitualmente drenaje diagnóstico más antibióticos (por no comunicarse con la vía urinaria), y si son >3 cm requieren drenaje terapéutico más antibióticos porque la zona resuelve mal por sí sola.",
      "El umbral para drenaje terapéutico obligatorio en el espacio perirrenal es >8 cm, dado que la grasa perirrenal posee mejor llegada antibiótica que el parénquima renal.",
      "Un absceso perirrenal de 2,5 cm se maneja únicamente con drenaje percutáneo sin necesidad de terapia antibiótica endovenosa."
    ],
    "correcta": 1,
    "explicacion": "A diferencia del absceso intrarrenal, el absceso perirrenal suele requerir drenaje incluso siendo <3 cm (drenaje diagnóstico + antibiótico) para obtener confirmación microbiológica, dado que frecuentemente no está comunicado con la vía urinaria. Cuando supera los 3 cm (>3 cm), el drenaje se vuelve terapéutico junto con antibióticos, ya que la grasa perirrenal tiene mala capacidad de resolución espontánea."
  },
  {
    "id": "clase_t33_08",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Un hombre de 49 años ingresa en un hospital chileno con diagnóstico de absceso renal comunitario sin factores de riesgo para Pseudomonas ni SARM, pendiente de cultivos. ¿Cuál es la terapia antibiótica empírica más acorde a la epidemiología nacional y por qué los aminoglucósidos no son de elección?",
    "opciones": [
      "Iniciar amikacina en monoterapia por su excelente penetrancia en colecciones purulentas ácidas y ausencia de nefrotoxicidad renal.",
      "Indicar sistemáticamente vancomicina más imipenem a todo absceso comunitario en Chile debido al predominio nacional de Enterococcus faecium.",
      "Indicar ampicilina endovenosa en monoterapia porque E. coli comunitaria en Chile conserva sensibilidad superior al 95% a aminopenicilinas.",
      "Centrar la terapia empírica en E. coli y Klebsiella con cefalosporinas de 3ª generación (ceftriaxona o cefotaxima) o ciprofloxacino; evitar aminoglucósidos como primera línea porque tienen mala penetrancia en abscesos renales, actividad limitada por el pH local y riesgo de falla renal aguda."
    ],
    "correcta": 3,
    "explicacion": "A diferencia de guías estadounidenses que cubren empíricamente con vancomicina más un antipseudomónico/carbapenémico, en Chile los agentes principales son E. coli y Klebsiella, tratándose mayoritariamente con cefalosporinas de 3ª generación (ceftriaxona o cefotaxima) o ciprofloxacino. Aunque los aminoglucósidos son efectivos en ITU no abscedadas, tienen mala penetrancia hacia los abscesos renales, ven limitada su acción por el pH y condiciones locales del absceso y pueden inducir falla renal aguda (reservándose solo si son de lo poco sensible en el cultivo)."
  },
  {
    "id": "clase_t33_09",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Una paciente con historia de anafilaxia previa a penicilina recibió meropenem empírico sin reacción cruzada por un absceso renal de 4,5 cm que fue drenado por vía percutánea. Los cultivos del absceso y orina aíslan E. coli multisensible y la paciente evoluciona afebril y con descenso de leucocitos y PCR. ¿Cuál es la conducta adecuada para el tratamiento definitivo?",
    "opciones": [
      "Mantener meropenem endovenoso durante 6 semanas completas sin de-escalar, dado que los abscesos renales por BGN nunca admiten paso a terapia oral.",
      "Suspender completamente los antibióticos tras el drenaje percutáneo, ya que la evacuación de la colección reemplaza el tratamiento antimicrobiano.",
      "De-escalar el espectro según cultivos, pudiendo pasar a régimen oral en infección por BGN una vez drenado el absceso y con mejoría clínica, completando una duración total de al menos 2 a 3 semanas según evolución clínica, imagen y parámetros inflamatorios.",
      "Cambiar de inmediato a vancomicina endovenosa por 14 días, debido a que la reacción cruzada entre penicilina y carbapenémicos supera el 30%."
    ],
    "correcta": 2,
    "explicacion": "En el tratamiento definitivo siempre se debe reducir el espectro antibiótico al mínimo necesario según los cultivos (en el caso de anafilaxia a penicilina, la reacción cruzada con carbapenémicos es muy baja, ~2%, y con cefalosporinas ~3%). En infecciones por BGN se puede pasar a vía oral una vez drenado el absceso (si corresponde) y lograda la mejoría clínica, continuando la terapia antibiótica durante y después del drenaje por al menos 2 a 3 semanas en total, ajustando la duración final según extensión, respuesta clínica, mejoría imagenológica y normalización inflamatoria."
  },
  {
    "id": "clase_t33_10",
    "temaId": 33,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 33 - Absceso Renal y Perirrenal] Respecto a la técnica y seguimiento del drenaje percutáneo y las indicaciones de resolución quirúrgica (drenaje abierto o nefrectomía) en abscesos renales y perirrenales, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "El drenaje percutáneo guiado por TC o ecografía tiene menor morbilidad que el quirúrgico y el catéter se mantiene hasta un débito mínimo (cercano a 50 cc) y no purulento; la resolución quirúrgica o nefrectomía se indica en obstrucción urológica severa, anomalía anatómica (cálculo obstructivo o RVU) o absceso grande no susceptible de manejo habitual.",
      "El catéter percutáneo debe retirarse sistemáticamente a las 24 horas aunque mantenga débito purulento abundante (>200 cc/día) para evitar sobreinfección.",
      "La cirugía abierta es siempre el procedimiento de drenaje de primera elección porque presenta menor morbilidad que el abordaje percutáneo.",
      "La coexistencia de un cálculo renal obstructivo o reflujo vesicoureteral con un absceso grande contraindica la resolución quirúrgica."
    ],
    "correcta": 0,
    "explicacion": "El drenaje se realiza idealmente de forma percutánea (guiado por TC o ecografía) por su menor morbilidad respecto al drenaje quirúrgico, manteniendo el catéter hasta que la descarga sea mínima (cercana a 50 cc) y de aspecto no purulento. La resolución quirúrgica o nefrectomía se reserva para tres escenarios principales: 1) obstrucción urológica severa, 2) absceso asociado a anomalía anatómica (cálculo renal obstructivo o reflujo vesicoureteral) y 3) absceso grande no susceptible de tratamiento habitual."
  },
  {
    "id": "pauta_nefro_9",
    "temaId": 34,
    "origen": "Oficial / Pauta",
    "pregunta": "[Pauta Reuma/Nefro] 9) Mujer de 25 años sin antecedentes mórbidos llega a urgencias con dificultad respiratoria. Al interrogatorio dirigido refiere hemoptisis de 2 días de evolución y orina oscura de 1 día. En exámenes destaca Crea 6,2 mg/dL, orina completa con glóbulos rojos 5-10 por campo, radiografía de tórax con opacidades algodonosas mal definidas bilaterales de predominio hiliar. ¿Qué medida indicaría inicialmente?",
    "opciones": [
      "Corticoides (pulsos de metilprednisolona EV)",
      "Plasmaféresis aislada sin inmunosupresión",
      "Hemodiálisis diferida",
      "Cánula nasal de alto flujo como único manejo"
    ],
    "correcta": 0,
    "explicacion": "Presenta un Síndrome Riñón-Pulmón (Glomerulonefritis Rápidamente Progresiva + Hemorragia Alveolar Difusa). La medida inmunosupresora inicial inmediata para salvar la vida y función renal es la administración de pulsos de corticoides endovenosos (metilprednisolona)."
  },
  {
    "id": "prueba3_2021_38",
    "temaId": 34,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 38] Paciente que debuta con dificultad respiratoria, hemoptisis y falla renal rápidamente progresiva con microhematuria dismórfica. Del estudio inmunológico destacan anticuerpos anti-membrana basal glomerular (anti-MBG) positivos, con ANCA (-) y ANA (-). Además de corticoides y ciclofosfamida, ¿cuál es el tratamiento de elección para remover rápidamente los anticuerpos circulantes?",
    "opciones": [
      "Diuréticos tiazídicos",
      "Plasmaféresis",
      "Trasplante renal inmediato en fase aguda activa",
      "Hidroxicloroquina"
    ],
    "correcta": 1,
    "explicacion": "En la Enfermedad por anticuerpos anti-MBG (Síndrome de Goodpasture), los anticuerpos IgG contra el dominio NC1 de la cadena alfa-3 del colágeno tipo IV son directamente patogénicos, por lo que la Plasmaféresis urgente junto a corticoides y ciclofosfamida es el tratamiento de elección."
  },
  {
    "id": "clase_t34_01",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Mujer de 71 años con antecedentes de HTA y DM2, en estudio ambulatorio hace 2 meses por anemia normocítica normocrómica (Hb 8,0 g/dL), creatinina 3,5 mg/dL, hematuria y proteinuria. Consulta en Urgencias por 5 días de disnea progresiva hasta el reposo, compromiso del estado general y oliguria, sin hemoptisis evidente al ingreso. Destacan SatO2 60% ambiental, crépitos difusos bilaterales, caída de Hb a 5,7 g/dL, creatinina 6,26 mg/dL, sedimento urinario con 25–50 eritrocitos/campo y proteinuria no nefrótica, y radiografía con opacidades alveolares difusas bilaterales. Respecto a la sospecha de hemorragia alveolar difusa (HAD), ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "La ausencia de hemoptisis al ingreso descarta razonablemente una HAD, debiendo enfocarse el manejo inicial únicamente en edema pulmonar agudo urémico.",
      "La caída aguda de la hemoglobina es un hallazgo infrecuente en la HAD y sugiere más bien un sangrado localizado en la circulación bronquial.",
      "Aproximadamente un tercio de los pacientes con HAD no presenta hemoptisis; la anemia aguda con opacidades bilaterales y sedimento urinario activo obliga a sospecharla.",
      "La proteinuria aislada en rango nefrótico sin hematuria ni deterioro renal es el hallazgo urinario más orientador de HAD por síndrome riñón-pulmón."
    ],
    "correcta": 2,
    "explicacion": "Según la clase del Dr. Lyon, la HAD es una urgencia médica con elevada mortalidad (8–50%) y presentación habitualmente aguda (< 7 días). Hasta 1/3 de los pacientes NO presenta hemoptisis, por lo que su ausencia nunca la descarta. En cambio, la anemia es casi constante ('si no tiene anemia, es raro que tenga HAD') y nunca se debe olvidar la orina completa, pues un sedimento activo (hematuria con proteinuria en rango no nefrótico) junto a compromiso pulmonar orienta fuertemente a HAD en contexto de síndrome riñón-pulmón."
  },
  {
    "id": "clase_t34_02",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] En la serie más extensa analizada en clases (~1.000 pacientes con hemorragia alveolar difusa), ¿cuáles corresponden a las dos etiologías más frecuentes de HAD a nivel global, en orden decreciente?",
    "opciones": [
      "Vasculitis asociadas a ANCA (28%), seguidas por las infecciones (21%).",
      "Enfermedad antimembrana basal glomerular (28%), seguida por vasculitis lúpica (21%).",
      "Uso de anticoagulantes orales (28%), seguido por hipertensión arterial pulmonar (21%).",
      "Hemosiderosis pulmonar idiopática (28%), seguida por síndrome antifosfolípido (21%)."
    ],
    "correcta": 0,
    "explicacion": "En la serie de aproximadamente 1.000 pacientes presentada en clases, la primera causa global (y principal causa inmunomediada) de HAD fueron las vasculitis asociadas a ANCA (28%, destacando GPA y MPA), seguidas por las infecciones (21%). Más atrás se ubicaron la hipertensión arterial pulmonar (11%), casos sin causa identificable (11%), enfermedad anti-GBM (7%), vasculitis asociada a LES (6%), hemosiderosis pulmonar idiopática (6%), uso de anticoagulantes (6%) y SAF (4%)."
  },
  {
    "id": "clase_t34_03",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Un paciente con estenosis mitral severa desarrolla HAD confirmada tras una sobrecarga de volumen extracelular, mientras que otro paciente con granulomatosis con poliangeítis (GPA) debuta con HAD grave. De acuerdo con la clasificación histopatológica revisada en clases, ¿qué patrón pulmonar corresponde a cada paciente, respectivamente?",
    "opciones": [
      "Daño alveolar difuso con formación de membranas hialinas en la estenosis mitral; hemorragia pulmonar blanda sin infiltrado celular en la GPA.",
      "Capilaritis pulmonar mediada por complejos inmunes en la estenosis mitral; daño alveolar difuso sin inflamación endotelial en la GPA.",
      "Hemorragia pulmonar blanda en ambos pacientes, diferenciándose únicamente por la prolongación concomitante del INR y del TTPK.",
      "Hemorragia pulmonar blanda (paso eritrocitario sin inflamación por aumento de la PFDVI) en la estenosis mitral; capilaritis pulmonar (necrosis fibrinoide e infiltración neutrofílica) en la GPA."
    ],
    "correcta": 3,
    "explicacion": "La HAD presenta tres patrones histológicos principales: (1) Capilaritis pulmonar, caracterizada por inflamación de capilares, lesión endotelial, necrosis fibrinoide e infiltración neutrofílica (típica de GPA y MPA por efecto directo de autoanticuerpos, anti-GBM, LES/PSH por complejos inmunes o drogas); (2) Hemorragia pulmonar blanda, con extravasación eritrocitaria sin proceso inflamatorio subyacente, clásicamente por aumento de la PFDVI (estenosis mitral con sobrecarga de volumen/precarga) o coagulopatías (CID, leptospirosis, LPMA); y (3) Daño pulmonar/alveolar difuso, con edema septal y formación de membranas hialinas."
  },
  {
    "id": "clase_t34_04",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Hombre de 54 años con alta sospecha clínica y radiológica de HAD es sometido a fibrobroncoscopía con lavado broncoalveolar (LBA) en un bronquio subsegmentario, instilando 60 mL de suero fisiológico y aspirando en 3 alícuotas sucesivas de 20 mL rotuladas como frascos 1°, 2° y 3°. ¿Qué hallazgos confirman el diagnóstico de HAD y permiten diferenciarlo de un sangrado de origen bronquial (como bronquiectasias o cáncer pulmonar)?",
    "opciones": [
      "Aclaramiento progresivo del líquido entre el 1° y el 3° frasco, junto a un recuento de hemosiderófagos menor al 5% en la tinción de Gram.",
      "Retorno progresivamente más hemorrágico con aumento secuencial de glóbulos rojos del 1° al 3° frasco y presencia de hemosiderófagos > 20% (Golde-Score) con tinción de Perls.",
      "Observación aislada de coágulos en la vía aérea proximal durante la broncoscopía, haciendo innecesario rotular los frascos o solicitar estudio microbiológico.",
      "Líquido marcadamente hemorrágico en el 1° frasco que disminuye en el 2° y 3° frasco, asociado a neutrofilia > 80% como criterio único confirmatorio."
    ],
    "correcta": 1,
    "explicacion": "La confirmación diagnóstica de HAD se realiza mediante fibrobroncoscopía + LBA (instilando 60 cc de SF y aspirando en 3 tandas de 20 cc rotuladas como 1°, 2° y 3° frasco). Los criterios diagnósticos son: evaluación cualitativa (líquido progresivamente más hemorrágico), evaluación cuantitativa (aumento secuencial del recuento de eritrocitos entre los frascos) y hemosiderófagos > 20% (Golde-Score) identificados mediante tinción de Perls, aprovechando siempre el LBA para enviar estudio infeccioso amplio (PCR múltiple y cultivos). En el sangrado bronquial (bronquiectasias, cáncer), la concentración hemática no aumenta progresivamente en las muestras sucesivas."
  },
  {
    "id": "clase_t34_05",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Respecto al estudio por imágenes en un paciente con sospecha de hemorragia alveolar difusa (HAD), ¿cuál de las siguientes afirmaciones refleja correctamente lo enseñado en clases?",
    "opciones": [
      "La TC de tórax de alta resolución (TC-AR) es la modalidad de elección y suele evidenciar opacidades en vidrio esmerilado bilaterales de predominio central, pero es poco específica para diferenciar sangre de otro contenido o causas inmunes de no inmunes.",
      "La TC-AR permite distinguir con alta especificidad la HAD inmunomediada de la secundaria a infecciones o coagulopatías, obviando la fibrobroncoscopía cuando el compromiso es bilateral.",
      "La radiografía de tórax supera en rendimiento diagnóstico a la TC-AR, mostrando de manera patognomónica condensaciones cavitadas unilaterales de distribución exclusivamente periférica.",
      "La detección de opacidades parcheadas en vidrio esmerilado en la TC-AR es suficiente por sí sola para confirmar histológicamente capilaritis pulmonar por vasculitis ANCA."
    ],
    "correcta": 0,
    "explicacion": "En el estudio radiológico de la HAD, la radiografía de tórax muestra opacidades difusas inespecíficas, mientras que la TC de alta resolución (TC-AR) es la modalidad de elección. Característicamente evidencia opacidades en vidrio esmerilado difusas bilaterales y/o parcheadas de predominio central; sin embargo, es poco específica para diferenciar sangre de otro relleno alveolar y no permite distinguir de forma fiable entre etiologías inmunomediadas y no inmunomediadas, por lo que requiere confirmación mediante FBC + LBA."
  },
  {
    "id": "clase_t34_06",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Un adulto de 24 años consulta por su tercer episodio en dos años de disnea aguda, infiltrados alveolares bilaterales y caída de hemoglobina, confirmándose nuevamente HAD en el LBA. El estudio inmunológico de vasculitis (ANCA, anti-GBM, ANA, crioglobulinas), coagulación, ecocardiograma y microbiología resulta negativo. La biopsia pulmonar no muestra capilaritis y en el laboratorio destaca una IgA sérica elevada. ¿Cuál es la principal sospecha diagnóstica y qué examen adicional debe solicitarse?",
    "opciones": [
      "Poliangeítis microscópica seronegativa; solicitar niveles de procalcitonina y repetir exclusivamente ANCA por inmunofluorescencia indirecta.",
      "Enfermedad veno-oclusiva pulmonar idiopática; solicitar cateterismo coronario y biopsia renal percutánea de forma inmediata.",
      "Hemosiderosis pulmonar idiopática (HPI); solicitar serología para enfermedad celíaca por su asociación descrita en el síndrome de Lane-Hamilton.",
      "Linfangioleiomiomatosis pulmonar esporádica; solicitar factor reumatoideo y crioglobulinas séricas para confirmar el compromiso capilar."
    ],
    "correcta": 2,
    "explicacion": "La hemosiderosis pulmonar idiopática (HPI) es un diagnóstico de descarte caracterizado por episodios recurrentes de HAD sin causa subyacente demostrada y con biopsia pulmonar SIN capilaritis. Aunque es más frecuente en edad pediátrica, un 20% se presenta en adultos; característicamente cursa con IgA elevada y se asocia a enfermedad celíaca (síndrome de Lane-Hamilton), motivo por el cual la clase enfatiza solicitar serología celíaca e IgA ante su sospecha."
  },
  {
    "id": "clase_t34_07",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Dado que las infecciones representan la segunda causa global de HAD y deben descartarse siempre en el estudio etiológico, es crucial considerar el estado inmunitario del paciente. ¿Cuál de las siguientes clasificaciones de agentes infecciosos asociados a HAD es CORRECTA según la clase?",
    "opciones": [
      "Inmunocompetentes: Aspergillus, citomegalovirus (CMV) y Strongyloides; inmunocomprometidos: Hantavirus, Dengue y Malaria.",
      "Inmunocompetentes: Influenza, Leptospirosis, Hantavirus y Staphylococcus aureus; inmunocomprometidos: CMV, Aspergillus, Adenovirus y Strongyloides.",
      "Inmunocompetentes: Legionella y Mycoplasma pneumoniae exclusivamente; inmunocomprometidos: únicamente virus Influenza y Dengue.",
      "Las infecciones son una causa excepcional de HAD en inmunocompetentes y solo requieren estudio microbiológico en receptores de trasplante de médula ósea."
    ],
    "correcta": 1,
    "explicacion": "En el estudio etiológico de la HAD no inmunomediada, las infecciones representan ~21% de los casos y el espectro depende del estado inmunitario: en pacientes inmunocompetentes se consideran Influenza, Dengue, Leptospirosis, Malaria, Staphylococcus aureus y Hantavirus; mientras que en inmunocomprometidos predominan virus, hongos y oportunistas como CMV, Adenovirus, Aspergillus, Mycoplasma pneumoniae, Legionella y Strongyloides."
  },
  {
    "id": "clase_t34_08",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Un paciente de 38 años ingresa a UPC con HAD confirmada por LBA. Dentro del estudio etiológico amplio, el equipo solicita Factor Reumatoideo (FR), serología para virus hepatitis C (VHC) y test de drogas en orina (cocaína). ¿Cuál es el fundamento clínico-fisiopatológico correcto para solicitar estos exámenes en el estudio de una HAD?",
    "opciones": [
      "El FR se solicita porque la artritis reumatoide es la principal causa inmunomediada de HAD, mientras que la cocaína solo desencadena hemorragia alveolar por crisis hipertensiva.",
      "El VHC produce típicamente hemorragia pulmonar blanda por déficit aislado de fibrinógeno, y la cocaína se asocia exclusivamente a anticuerpos anti-GBM.",
      "El FR permite diagnosticar hemosiderosis pulmonar idiopática en adultos, y el test de drogas en orina reemplaza la solicitud conjunta de ANCA por IFI y ELISA.",
      "El FR y la serología VHC orientan a vasculitis crioglobulinémica (que eleva marcadamente el FR), y la cocaína induce HAD tanto por daño inhalatorio directo como por vasculitis ANCA asociada al adulterante levamisol."
    ],
    "correcta": 3,
    "explicacion": "La clase detalla claves muy específicas del estudio etiológico en UPC: el Factor Reumatoideo (FR) se solicita no tanto por artritis reumatoide sino por su marcada elevación en la vasculitis crioglobulinémica, junto con crioglobulinas y serología VHC/VIH por la estrecha asociación entre VHC y crioglobulinemia. Asimismo, el test de cocaína en orina es relevante por dos mecanismos: daño pulmonar tóxico directo por inhalación y desarrollo de vasculitis ANCA cuando la droga está cortada con levamisol (antiparasitario). Además, el estudio de ANCA debe incluir idealmente IFI y ELISA MPO/PR3."
  },
  {
    "id": "clase_t34_09",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Mujer de 65 años con HAD grave secundaria a capilaritis por vasculitis ANCA-MPO positiva recibe soporte ventilatorio con cánula nasal de alto flujo (C-NAF) y se decide iniciar pulsos endovenosos de metilprednisolona (500 mg a 1 g/día por 3 días). ¿Cuál es el fundamento farmacológico principal para utilizar pulsos de corticoides en altas dosis en esta fase inicial?",
    "opciones": [
      "Activar exclusivamente efectos genómicos tardíos para evitar la administración posterior de inmunosupresores como ciclofosfamida.",
      "Corregir de manera inmediata una coagulopatía asociada al estimular la síntesis hepática de factores de la coagulación en pocas horas.",
      "Aprovechar los efectos antiinflamatorios no genómicos de acción rápida para frenar precozmente el daño orgánico grave.",
      "Sustituir el soporte hemodinámico y transfusional, evitando así la necesidad de manejo multidisciplinario en unidad de paciente crítico."
    ],
    "correcta": 2,
    "explicacion": "El tratamiento de la HAD se basa en 3 pilares: soporte (hemodinámico, respiratorio al menos con C-NAF, renal y transfusional; el ECMO es controversial por la anticoagulación), manejo de la enfermedad subyacente (corticoides, inmunosupresores y plasmaféresis si hay capilaritis; antibióticos si es infección; suspensión del tóxico como cocaína o gases irritantes como cloro más soda cáustica) y corrección hemostática (el ácido tranexámico nebulizado tiene muy baja evidencia). En compromiso orgánico grave se administran pulsos de metilprednisolona (500 mg–1 g por 3 días) precisamente para buscar sus efectos antiinflamatorios no genómicos de inicio rápido."
  },
  {
    "id": "clase_t34_10",
    "temaId": 34,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 34 - Hemorragia Alveolar Difusa] Un hombre de 42 años ingresa a UPC por un síndrome riñón-pulmón con HAD confirmada por LBA, deterioro rápidamente progresivo de la función renal y anticuerpos antimembrana basal glomerular (anti-GBM) positivos en títulos altos. Además del soporte orgánico, ¿cuál es el esquema terapéutico específico recomendado en clases?",
    "opciones": [
      "Plasmaféresis (intercambio de plasma por plasma fresco congelado para remover anticuerpos) durante 14 días o hasta negativización de anti-GBM, asociada a corticoides y ciclofosfamida.",
      "Ácido tranexámico nebulizado en monoterapia por 14 días, reservando los corticoides sistémicos únicamente si persiste la hemoptisis.",
      "Instauración precoz de ECMO veno-venoso con anticoagulación plena como terapia de primera línea, difiriendo toda inmunosupresión.",
      "Un ciclo breve de 48 horas de plasmaféresis aislada sin corticoides ni inmunosupresión de mantención por alto riesgo infeccioso."
    ],
    "correcta": 0,
    "explicacion": "En la enfermedad anti-MBG (síndrome de Goodpasture), el tratamiento específico busca remover los anticuerpos patogénicos circulantes mediante plasmaféresis (retiro del plasma del paciente e intercambio con plasma fresco congelado) durante 14 días o hasta que los niveles de Ac anti-GBM sean indetectables, asociada a corticoides y ciclofosfamida (existen solo pequeñas series de 5–7 pacientes con inducción con rituximab). En vasculitis ANCA grave se usan siempre corticoides en pulsos más ciclofosfamida, evaluando la indicación de plasmaféresis."
  },
  {
    "id": "prueba3_2021_35",
    "temaId": 35,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 35] Paciente con Artritis Reumatoide que se automedica Prednisona 20 mg/día en forma crónica. ¿Cuál de los siguientes NO es un efecto adverso esperable por el uso crónico de corticoides en estas dosis?",
    "opciones": [
      "Necrosis ósea avascular (cabeza femoral) y osteoporosis",
      "Hipokalemia e hipertensión arterial",
      "Hipoglicemia",
      "Glaucoma y cataratas subcapsulares posteriores"
    ],
    "correcta": 2,
    "explicacion": "Los glucocorticoides aumentan la gluconeogénesis hepática y generan resistencia periférica a la insulina produciendo HIPERGLICEMIA (y diabetes esteroidal, especialmente de predominio vespertino), no hipoglicemia."
  },
  {
    "id": "prueba3_2021_37",
    "temaId": 35,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - Preg 37] Paciente con artritis reumatoide en tratamiento con Metotrexato (que debe tomarse 1 vez por semana). Confiesa que por mala tolerancia oral se está tomando 1 comprimido TODOS LOS DÍAS en vez de semanalmente. ¿Cuál sería su principal preocupación de toxicidad aguda grave con este error de dosificación?",
    "opciones": [
      "Aumento leve del apetito",
      "Constipación leve",
      "Hipertensión arterial",
      "Riesgo severo de hepatotoxicidad aguda, mucositis ulcerativa y mielosupresión/pancitopenia letal"
    ],
    "correcta": 3,
    "explicacion": "En reumatología, el Metotrexato se prescribe en dosis bajas SEMANALES (7,5 a 25 mg una vez por semana + ácido fólico). Su ingesta diaria por error provoca toxicidad grave por folatos: mielosupresión severa (pancitopenia), mucositis gastrointestinal y hepatitis tóxica."
  },
  {
    "id": "cuestionario_47_ea",
    "temaId": 35,
    "origen": "Oficial / Pauta",
    "pregunta": "[Cuestionario MI - Preg 47] Un hombre de 27 años acude por dolor lumbar inflamatorio de > 3 meses con rigidez matinal que mejora con el ejercicio y limitación progresiva de la movilidad lumbar y expansión torácica. La radiografía muestra sacroileítis bilateral. VHS elevada, Factor Reumatoideo negativo y HLA-B27 positivo. ¿Cuál es el diagnóstico más probable?",
    "opciones": [
      "Osteoartritis (Artrosis)",
      "Síndrome de Behçet",
      "Artritis reumatoide seronegativa",
      "Síndrome de Caplan",
      "Espondilitis Anquilosante (Espondiloartritis axial)"
    ],
    "correcta": 4,
    "explicacion": "Hombre menor de 40 años con lumbago inflamatorio crónico + sacroileítis radiológica + Factor Reumatoideo negativo + asociación con el alelo de histocompatibilidad HLA-B27 (~90%) define a la Espondilitis Anquilosante."
  },
  {
    "id": "moodle422_q37_hiperuricemia",
    "temaId": 35,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P37] La hiperuricemia es la concentración plasmática de urato mayor a:",
    "opciones": [
      "7,5 mg/dl",
      "7,0 mg/dl",
      "8,0 mg/dl",
      "6,8 mg/dl",
      "5,2 mg/dl"
    ],
    "correcta": 1,
    "explicacion": "Clínicamente la hiperuricemia suele definirse por encima de 7,0 mg/dL en varones (aunque el punto fisicoquímico de saturación del urato monosódico a 37 °C es 6,8 mg/dL)."
  },
  {
    "id": "clase_t35_01",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Un hombre de 62 años consulta por dolor persistente en la rodilla derecha. Al examen físico la rodilla no presenta aumento de volumen, eritema, calor local ni limitación articular, pero la movilización pasiva de la cadera ipsilateral reproduce dolor intenso. Según los conceptos semiológicos revisados en clases sobre artralgia y artritis, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "La ausencia de calor y rubor visibles en la región inguinal descarta compromiso inflamatorio de la cadera, pues toda sinovitis produce signos locales evidentes a la inspección.",
      "El dolor en la rodilla puede corresponder a dolor referido originado en la cadera, y en articulaciones profundas o del esqueleto axial los signos inflamatorios de sinovitis son más difíciles de evaluar que en articulaciones periféricas.",
      "Toda artralgia no traumática corresponde por definición a una artritis inflamatoria de la membrana sinovial, independientemente de los hallazgos del examen físico.",
      "Las articulaciones sacroilíacas y la cadera resultan semiológicamente más fáciles de examinar para sinovitis que las muñecas, interfalángicas y rodillas."
    ],
    "correcta": 1,
    "explicacion": "La artralgia es el dolor articular de múltiples causas, mientras que la artritis implica inflamación real de la membrana sinovial (sinovitis) y la cápsula, expresada como dolor, impotencia funcional, hinchazón, rubor y calor periarticular. Estos signos son fácilmente evaluables en articulaciones periféricas (rodillas, muñecas, interfalángicas), pero difíciles de detectar en articulaciones profundas (cadera) o axiales (columna, sacroilíacas). Además, el Dr. Cruz destaca explícitamente recordar el dolor referido, como un dolor percibido en la rodilla cuyo origen real está en la cadera."
  },
  {
    "id": "clase_t35_02",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] En el enfrentamiento clínico de un paciente con inflamación articular, la clasificación según temporalidad orienta tanto la etiología como el pronóstico. ¿Cuál de las siguientes afirmaciones concuerda con lo enseñado en clases?",
    "opciones": [
      "Las artritis agudas se caracterizan por una evolución superior a 12 semanas y tienen escasa probabilidad de remisión sin terapia inmunosupresora.",
      "Todo cuadro articular de menos de 4 semanas de evolución corresponde preferentemente a artritis reumatoide o espondilitis anquilosante y nunca remite espontáneamente.",
      "Las artritis crónicas tienen una duración típica de 4 a 6 semanas, obedecen mayoritariamente a infecciones virales y requieren solo manejo sintomático.",
      "Las artritis agudas (rápida instalación, por lo general < 4–6 semanas) suelen obedecer a etiologías reactivas o virales con tendencia a remitir espontáneamente, mientras que las crónicas (> 12 semanas) no remiten solas y siempre deben investigarse."
    ],
    "correcta": 3,
    "explicacion": "La temporalidad divide las artritis en agudas (instalación rápida en horas a días, generalmente dentro de 4–6 semanas), subagudas (tiempo intermedio) y crónicas (cuadros insidiosos con > 12 semanas de evolución). Su relevancia pronóstica radica en que los cuadros agudos suelen ser reactivos, virales o de etiología desconocida con posibilidad de remitir solos (manejo sintomático), mientras que las artritis crónicas (> 12 semanas) no remiten espontáneamente y requieren estudio etiológico dirigido."
  },
  {
    "id": "clase_t35_03",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] De acuerdo con la clasificación por número de articulaciones comprometidas y el algoritmo diagnóstico presentado en clases, ¿qué asociación entre patrón articular y etiología principal es CORRECTA?",
    "opciones": [
      "Monoartritis aguda (1 articulación): artritis séptica o por cristales; oligoartritis aguda (2–4 articulaciones): artritis reactiva; oligoartritis crónica: espondiloartritis.",
      "Oligoartritis (5 a 8 articulaciones): artritis reumatoide establecida; monoartritis aguda: poliartritis viral por Parvovirus B19.",
      "Poliartritis aguda (> 5 articulaciones): espondilitis anquilosante; oligoartritis crónica: artritis séptica y crisis aguda de gota.",
      "Monoartritis crónica (2–4 articulaciones): artritis reactiva post-ITS; poliartritis crónica (> 5 articulaciones): exclusivamente artropatía por cristales."
    ],
    "correcta": 0,
    "explicacion": "Según el esquema de la clase del Dr. Cruz, las artritis se clasifican por número en monoartritis (1 articulación), oligoartritis (2–4 articulaciones, frecuentemente migratorias) y poliartritis (> 5 articulaciones simultáneas). En el algoritmo diagnóstico: monoartritis aguda orienta a artritis séptica y por cristales; oligoartritis aguda a artritis reactiva; oligoartritis crónica a espondiloartritis; poliartritis aguda a artritis viral y mesenquimopatías; y poliartritis crónica a artritis reumatoide y mesenquimopatías."
  },
  {
    "id": "clase_t35_04",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Mujer de 46 años consulta por dolor articular aditivo de 5 meses de evolución en manos y pies, acompañado de rigidez matinal prolongada tras el reposo que mejora parcialmente con la actividad física. Al examen físico se realiza la maniobra de compresión transversal de las metacarpofalángicas (Squeeze Test MCF), provocando dolor, y el laboratorio muestra VHS elevada. ¿Cuál afirmación es CORRECTA respecto a este cuadro?",
    "opciones": [
      "La mejoría de la rigidez con el ejercicio descarta compromiso inflamatorio sinovial y orienta a una patología mecánica degenerativa.",
      "El compromiso agudo y aislado de la primera articulación metatarsofalángica (hallux) constituye el hallazgo más específico para diagnosticar artritis reumatoide.",
      "El compromiso fijo o aditivo de MCF, IFP y MTF (excluido el hallux) por > 12 semanas, con rigidez prolongada, Squeeze Test positivo y VHS elevada, es altamente sugerente de artritis reumatoide.",
      "Cuando la artritis reumatoide debuta por los pies, el período diagnóstico suele ser considerablemente más corto que cuando comienza en las manos."
    ],
    "correcta": 2,
    "explicacion": "Los síntomas más característicos de sinovitis son la rigidez prolongada tras el reposo que mejora parcial o totalmente con el ejercicio (a mayor duración, mayor gravedad). Las articulaciones altamente sospechosas de artritis reumatoide son MCF, IFP y MTF (excluyendo el hallux), especialmente con evolución fija o aditiva. El Squeeze Test MCF no debiese doler en sujetos sanos. Dolor > 12 semanas especialmente en manos, rigidez prolongada, examen físico sugerente y VHS elevada orientan fuertemente a AR; además, cuando debuta en los pies el diagnóstico suele retrasarse más que en las manos por la dificultad de evaluar los artejos."
  },
  {
    "id": "clase_t35_05",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Mujer de 29 años consulta por poliartralgias inflamatorias de 4 meses de evolución asociadas a fotosensibilidad, aftas orales recurrentes, síntomas sicca y episodios desencadenados por frío en que los dedos de sus manos pasan sucesivamente por palidez, cianosis y rubor con leve edema. ¿Cuál es la explicación fisiopatológica e interpretación clínica correcta de este fenómeno digital?",
    "opciones": [
      "Corresponde a vasculitis necrotizante irreversible de arterias de gran calibre que nunca se presenta como fenómeno fisiológico en personas jóvenes.",
      "Se produce por vasodilatación inicial seguida de congestión venosa crónica, siendo un signo orientador clásico de condrocalcinosis o pseudogota.",
      "Traduce microembolias sépticas secundarias a endocarditis bacteriana, por lo que no corresponde solicitar estudio autoinmune sistémico.",
      "Corresponde a un fenómeno de Raynaud trifásico (vasoespasmo con palidez, isquemia con cianosis y reapertura vascular con rubor y edema); aunque en jóvenes puede ser fisiológico, en este contexto obliga a estudiar una enfermedad inmunológica."
    ],
    "correcta": 3,
    "explicacion": "Síntomas asociados como fotosensibilidad, aftas orales-genitales recurrentes, sicca, alopecia, fiebre persistente y fenómeno de Raynaud orientan a artritis secundarias a enfermedades inmunológicas. El fenómeno de Raynaud trifásico consiste en palidez (fase blanca por vasoconstricción intensa), cianosis (fase azul por baja oxigenación/isquemia) y rubor (fase roja por reapertura del vaso y regreso de la circulación con componente edematoso). Si bien en jóvenes puede ser fisiológico, debe estudiarse cuidadosamente porque puede expresar una enfermedad reumática autoinmune."
  },
  {
    "id": "clase_t35_06",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] En relación con el estudio de laboratorio e imágenes inicial de un paciente con sospecha de artritis inflamatoria, ¿cuál de las siguientes afirmaciones concuerda con lo enfatizado en clases?",
    "opciones": [
      "Entre los reactantes de fase aguda, la PCR siempre aporta mayor especificidad diagnóstica que la VHS, por lo que esta última suele omitirse.",
      "La radiografía simple en cuadros agudos permite visualizar calcificaciones para descartar condrocalcinosis (pseudogota), mientras que la VHS otorga mayor especificidad entre los parámetros inflamatorios.",
      "El estudio de anticuerpos ANCA debe solicitarse sistemáticamente en toda monoartritis aguda, incluso en ausencia de signos sugerentes de vasculitis.",
      "La resonancia magnética nuclear constituye el examen de primera línea obligado antes de solicitar radiografías simples o perfil inflamatorio."
    ],
    "correcta": 1,
    "explicacion": "El estudio inicial incluye parámetros inflamatorios (VHS y PCR, habitualmente elevados), destacando el Dr. Cruz que la VHS otorga mayor especificidad al diagnóstico. El estudio imagenológico básico es la radiografía simple (manos, pies), la cual en cuadros agudos resulta clave para pesquisar calcificaciones y descartar condrocalcinosis (pseudogota), dejando ecotomografía y RMN como estudios complementarios si están disponibles. El estudio autoinmune (FR, anti-CCP, ANA, ENA, anti-DNA) se activa ante sospecha sistémica, agregando ANCA solo si hay elementos que sugieran vasculitis."
  },
  {
    "id": "clase_t35_07",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Hombre de 55 años con antecedentes de HTA, diabetes mellitus tipo 2 y dislipidemia consulta en Urgencias por inicio brusco hace 18 horas de dolor intenso e invalidante en la rodilla derecha, con rubor, calor local, aumento de volumen e impotencia funcional, asociado a fiebre de 38,3 °C. ¿Cuál es la conducta diagnóstica definitiva más apropiada?",
    "opciones": [
      "Realizar artrocentesis para estudio del líquido sinovial (búsqueda de cristales, recuento leucocitario y cultivo), considerando que > 100.000 leucocitos orientan fuertemente a etiología séptica.",
      "Solicitar exclusivamente uricemia sérica y, si resulta elevada, confirmar crisis gotosa sin necesidad de puncionar la articulación.",
      "Descartar artritis séptica si el paciente niega traumatismos o procedimientos articulares previos, dado que no ocurre por diseminación embólica.",
      "Indicar antiinflamatorios empíricos por 4 semanas y reevaluar, ya que la fiebre y el perfil metabólico son exclusivos de la crisis de gota."
    ],
    "correcta": 0,
    "explicacion": "Ante un hombre de edad intermedia con factores de riesgo metabólicos (HTA, DM, dislipidemia) y monoartritis aguda intensa e invalidante con síntomas locales y fiebre, se debe pensar en gota, pero SIEMPRE diferenciar un cuadro séptico de uno no séptico (recordando además que la artritis séptica puede ocurrir sin trauma local, por fenómenos embólicos como endocarditis bacteriana). El diagnóstico definitivo exige artrocentesis y análisis del líquido sinovial con búsqueda de cristales, cultivo y recuento celular, destacando la clase que un recuento de leucocitos > 100.000 es muy orientativo de etiología séptica."
  },
  {
    "id": "clase_t35_08",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Una educadora de párvulos de 27 años, previamente sana, consulta por un cuadro de 10 días de evolución de poliartritis aguda con rigidez matinal en manos y muñecas, acompañada de adenopatías y un exantema generalizado cuyas lesiones inicialmente hicieron pensar en un brote lúpico. ¿Cuál es la principal hipótesis diagnóstica y el manejo inicial más adecuado?",
    "opciones": [
      "Artritis reumatoide de inicio hiperagudo; iniciar pulsos de metilprednisolona e inmunosupresión sistémica inmediata.",
      "Artritis séptica poliarticular por diseminación hematógena; indicar drenaje quirúrgico de urgencia en todas las articulaciones afectadas.",
      "Poliartritis viral aguda (principalmente por Parvovirus B19 o virus Epstein-Barr), que habitualmente es autolimitada y requiere manejo sintomático.",
      "Espondiloartritis periférica de curso crónico; solicitar radiografía de columna lumbar para pesquisar anquilosis vertebral."
    ],
    "correcta": 2,
    "explicacion": "La clase señala específicamente sospechar poliartritis viral —principalmente por Parvovirus B19 y virus Epstein-Barr— en pacientes jóvenes en contacto con niños que presentan de forma aguda poliartritis, rigidez, adenopatías y exantemas generalizados. Además, destaca que el Parvovirus B19 suele provocar dolor poliarticular y lesiones cutáneas similares a brotes de Lupus. Como las artritis virales agudas son generalmente autolimitadas, el tratamiento de elección es sintomático."
  },
  {
    "id": "clase_t35_09",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Un hombre de 25 años consulta por inflamación articular de una semana de evolución que comenzó en la rodilla izquierda, luego comprometió el tobillo derecho y se acompaña de intenso dolor en tendones plantares al caminar. A la anamnesis dirigida reconoce haber presentado uretritis con pérdida de flujo hace 3 semanas. ¿Cuál es la hipótesis diagnóstica más probable?",
    "opciones": [
      "Crisis aguda de gota poliarticular, caracterizada clásicamente por curso migratorio y asociación con infecciones urogenitales.",
      "Artritis reactiva asociada a infección urogenital (p. ej., Chlamydia), cuya característica principal es el patrón migratorio acompañado de dolor tendíneo.",
      "Artritis reumatoide precoz de presentación clásica en extremidades inferiores con resolución espontánea tras tratamiento antibiótico.",
      "Espondilitis anquilosante en etapa avanzada, definida por dolor plantar agudo y antecedente reciente de uretritis o diarrea disentérica."
    ],
    "correcta": 1,
    "explicacion": "Las artritis reactivas son reacciones articulares frente a infecciones urogenitales/ITS (como Chlamydia, iniciando con uretritis o cervicitis 2 a 4 semanas antes) o entéricas/disentéricas (donde se solicitan coprocultivos). Pueden ser mono, oligo o poliarticulares, pero su rasgo cardinal enseñado por el Dr. Cruz es su carácter migratorio y la asociación con dolor en tendones (plantares o al mover las manos), por lo que siempre se debe preguntar dirigidamente por síntomas urinarios, flujo genital o diarrea."
  },
  {
    "id": "clase_t35_10",
    "temaId": 35,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 35 - Generalidades de Artritis] Hombre de 31 años consulta por lumbago de 8 meses de evolución, de predominio nocturno y mantenido durante la mañana, que mejora con la actividad física y tiene buena respuesta inicial a antiinflamatorios no esteroidales (AINEs). Respecto al grupo de enfermedades que debe sospecharse y sus diagnósticos diferenciales crónicos, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "El dolor nocturno que mejora con la actividad física y los AINEs caracteriza al lumbago mecánico degenerativo, alejando una espondiloartritis.",
      "Las espondiloartritis presentan un compromiso axial clásicamente descendente, iniciándose en la columna cervical hasta afectar tardíamente las sacroilíacas.",
      "La artritis psoriásica compromete exclusivamente la columna vertebral y nunca combina manifestaciones periféricas ni formas oligoarticulares o mutilantes.",
      "El cuadro corresponde a un lumbago inflamatorio propio de las espondiloartritis, cuyo compromiso axial es habitualmente ascendente (sacroilíacas, lumbar y cervical) y puede progresar hasta la anquilosis."
    ],
    "correcta": 3,
    "explicacion": "Las espondiloartritis son artritis crónicas con compromiso axial habitualmente ascendente (inician en sacroilíacas y ascienden a columna lumbar y cervical), cuya etapa final es la calcificación vertebral o anquilosis (espondilitis anquilosante). Su síntoma cardinal es el lumbago inflamatorio: nocturno, mantenido en la mañana, que mejora con la actividad física y responde inicialmente bien a AINEs. Por su parte, la artritis psoriásica mezcla compromiso periférico y axial con cuatro formas de presentación: poliarticular, oligoarticular, mutilante y axial."
  },
  {
    "id": "moodle_reuma_68",
    "temaId": 36,
    "origen": "Oficial / Pauta",
    "pregunta": "68. Mujer de 21 años, previamente sana, presenta historia de 2 meses de evolución de compromiso del estado general, dolor articular y alergia al sol (fotosensibilidad) en región facial; ahora acude a urgencias por fiebre hace 3 días. Al examinarla destaca PA 155/95 mmHg. En exámenes llama la atención orina completa con proteínas 350 mg/dL, glóbulos rojos 50-100 por campo y creatinina en 2,0 mg/dL. ¿Cuál es la conducta más apropiada?",
    "opciones": [
      "Repetir exámenes, es una paciente joven y probablemente es error de laboratorio",
      "Solicitar proteinuria de 24 hrs y citar a control ambulatorio",
      "Hospitalizar para completar estudio inmunológico/renal e iniciar tratamiento",
      "Realizar GES de HTA, iniciar enalapril y derivar a programa cardiovascular"
    ],
    "correcta": 2,
    "explicacion": "Mujer joven con clínica clásica de Lupus Eritematoso Sistémico (artralgias, fotosensibilidad, CEG) que debuta con síndrome nefrítico agudo e injuria renal aguda (Nefritis Lúpica proliferativa grave). Requiere hospitalización urgente para estudio inmunológico (ANA, anti-dsDNA, C3/C4), biopsia renal e inicio de inmunosupresión."
  },
  {
    "id": "prueba2_2021_86",
    "temaId": 36,
    "origen": "Oficial / Pauta",
    "pregunta": "[2ª Prueba 2021 - Preg 86 / 3ª Prueba 2021 - Preg 10] Hombre de 26 años consulta por fiebre (38,9 °C) y dolor agudo en rodilla derecha de 48 hrs de evolución, con aumento de volumen, eritema e impotencia funcional articular. ¿Cuál es el diagnóstico más crítico que siempre debe descartarse en primer lugar mediante artrocentesis en toda monoartritis aguda?",
    "opciones": [
      "Ruptura de quiste de Baker",
      "Artritis reumatoidea",
      "Pseudogota",
      "Artritis séptica"
    ],
    "correcta": 3,
    "explicacion": "Toda monoartritis aguda febril es una Artritis Séptica hasta demostrar lo contrario, constituyendo una urgencia médica y quirúrgica (artrocentesis diagnóstica inmediata para recuento celular, Gram, cultivo y cristales + antibióticos EV y aseo articular) porque destruye el cartílago en pocas horas."
  },
  {
    "id": "clase_t36_01",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Mujer de 26 años sin antecedentes previos consulta en Urgencias por fiebre persistente de predominio vespertino, decaimiento progresivo, poliartralgias, alopecia en placas, xerostomía, xeroftalmia y eritema facial. ¿Qué combinación de hallazgos al examen físico apoya con mayor precisión la sospecha de un debut de lupus eritematoso sistémico (LES) en crisis lúpica?",
    "opciones": [
      "Placas faciales marcadamente solevantadas que comprometen los surcos nasogenianos, aftas orales muy dolorosas y sinovitis más intensa que en la artritis reumatoide.",
      "Eritema limitado exclusivamente a los surcos nasogenianos junto a monoartritis purulenta de rodilla sin compromiso de serosas ni piel.",
      "Ausencia de signos físicos objetivables en piel, mucosas y articulaciones, ya que el LES en debut casi nunca presenta semiología clínica detectable.",
      "Eritema malar en mariposa no solevantado que respeta los surcos nasogenianos, aftas orales habitualmente no dolorosas y artritis más sutil que la observada en la artritis reumatoide."
    ],
    "correcta": 3,
    "explicacion": "En Urgencias, el debut de LES (sin diagnóstico previo) es especialmente desafiante y debe sospecharse en mujeres en edad fértil con compromiso multiorgánico (piel, musculoesquelético, serosas), antecedentes familiares, fiebre vespertina, alopecia (difusa o en placas), fotosensibilidad y síntomas sicca. Al examen físico, el LES es semiológicamente rico: destaca la mariposa lúpica (eritematosa, NO solevantada, que respeta los surcos nasogenianos), aftas habitualmente NO dolorosas y artritis más sutil y con menos signos inflamatorios que la artritis reumatoide, además de posibles poliadenopatías, esplenomegalia o tope inspiratorio."
  },
  {
    "id": "clase_t36_02",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Al evaluar en Urgencias a dos pacientes con LES que presentan lesiones purpúricas en extremidades inferiores, la paciente A tiene púrpura con relieve (palpable) asociado a lesiones nodulares dolorosas con ulceración, mientras que la paciente B presenta petequias planas sin relieve (púrpura no palpable). ¿Cuál es la interpretación semiológica correcta de ambos hallazgos?",
    "opciones": [
      "En la paciente A el púrpura palpable y las úlceras nodulares indican trombocitopenia severa, mientras que en la paciente B el púrpura no palpable traduce vasculitis cutánea.",
      "En la paciente A el púrpura palpable y las lesiones nodulares dolorosas ulceradas orientan a vasculitis, mientras que en la paciente B el púrpura no palpable orienta a trombocitopenia.",
      "Ambos patrones de púrpura tienen idéntico significado etiopatogénico en LES y se deben exclusivamente a toxicidad cutánea por hidroxicloroquina.",
      "Las lesiones nodulares dolorosas que producen úlceras descartan compromiso vasculítico y corresponden a la evolución habitual del eritema malar agudo."
    ],
    "correcta": 1,
    "explicacion": "El Dr. Cruz remarca dos claves semiológicas cutáneas en urgencias de LES: las lesiones dolorosas, nodulares y que pueden ulcerarse orientan a vasculitis cutánea; y frente al púrpura o petequias, la diferencia clínica fundamental es que el púrpura palpable (con relieve) traduce vasculitis, mientras que el púrpura no palpable (sin relieve) traduce trombocitopenia."
  },
  {
    "id": "clase_t36_03",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Mujer de 45 años con LES de 5 años en tratamiento con hidroxicloroquina, prednisona 5 mg y azatioprina 50 mg/día consulta por 2 días de compromiso del estado general, disnea progresiva, fiebre y tope inspiratorio. Al ingreso presenta FC 121 lpm, SatO2 91% y ocupación alveolar bibasal en radiografía y TC. El laboratorio informa Hb 11,2 g/dL, leucocitos 12.000/µL, plaquetas 330.000/µL y PCR de 320 mg/L. ¿Cuál es la interpretación y conducta inicial más adecuada?",
    "opciones": [
      "Sospechar inicialmente una causa infecciosa (como neumonía), ya que la PCR tan elevada y la ausencia de citopenias (linfopenia o trombocitopenia) alejan una crisis lúpica pura, y aumentar la inmunosupresión en un paciente séptico puede complicarlo gravemente.",
      "Diagnosticar de inmediato crisis lúpica pura porque la leucocitosis y una PCR > 300 mg/L son los marcadores de laboratorio más típicos de actividad inflamatoria propia del LES.",
      "Administrar bolos de metilprednisolona y ciclofosfamida antes de realizar estudio microbiológico, dado que las infecciones son excepcionales con prednisona 5 mg y azatioprina.",
      "Descartar tanto infección como crisis lúpica, pues la combinación de tope inspiratorio, fiebre y condensación alveolar basal es patognomónica de cardiopatía coronaria."
    ],
    "correcta": 0,
    "explicacion": "Este corresponde al primer caso clínico analizado por el Dr. Cruz: en una crisis lúpica el hemograma suele mostrar citopenias (anemia, trombocitopenia o leucopenia a costa de linfopenia) y, aunque el LES es inflamatorio, no suele elevar la PCR a valores tan altos (320 mg/L). Por ello se sospecha inicialmente sobreinfección (neumonía/bronconeumonía), siendo crucial diferenciarla antes de intensificar la inmunosupresión, ya que inmunosuprimir aún más a un paciente séptico puede resultar fatal."
  },
  {
    "id": "clase_t36_04",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] En una paciente con LES que consulta en Urgencias con fiebre, hipoxemia y un síndrome ocupacional alveolar en las imágenes (diagnóstico diferencial entre pus, sangre y agua), ¿qué estudio complementario permite evaluar ordenadamente infección, crisis lúpica y hemorragia alveolar?",
    "opciones": [
      "Factor reumatoideo y anti-CCP para actividad lúpica; dímero D aislado para confirmar hemorragia alveolar; y VHS aislada para descartar sepsis bacteriana.",
      "Elevación del complemento C3 y C4 como signo cardinal de crisis lúpica activa, evitando procedimientos invasivos como pleurocentesis o fibrobroncoscopía.",
      "Cultivos (expectoración, hemocultivos, urocultivo y cultivo de líquido pleural si aplica) más procalcitonina para infección; anti-DNA y complemento C3/C4 (esperablemente bajos) para crisis lúpica; y fibrobroncoscopía para hemorragia alveolar.",
      "Anticuerpos antinucleares (ANA) seriados cada 12 horas como único parámetro capaz de diferenciar edema pulmonar, neumonía y hemorragia alveolar."
    ],
    "correcta": 2,
    "explicacion": "Frente a un síndrome ocupacional alveolar en LES (pus = neumonía, sangre = hemorragia alveolar, agua = edema pulmonar), la clase estructura el estudio en tres ejes: (1) patología infecciosa con cultivos (expectoración, hemocultivo, urocultivo y cultivo de líquido de órgano p. ej. pleurocentesis) más procalcitonina en caso de sepsis; (2) actividad de crisis lúpica con anti-DNA y niveles de complemento C3 y C4 (que se esperan bajos por consumo); y (3) estudio de hemorragia alveolar mediante muestra obtenida por fibrobroncoscopía."
  },
  {
    "id": "clase_t36_05",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Al organizar anatómicamente las distintas formas de compromiso pulmonar en el lupus eritematoso sistémico (LES), ¿cuál de las siguientes afirmaciones es CORRECTA?",
    "opciones": [
      "La neumonitis lúpica aguda es la manifestación pulmonar más frecuente del LES y excepcionalmente se acompaña de compromiso pleural.",
      "El compromiso pleural es el más frecuente (pudiendo ser un hallazgo radiológico asintomático, dar dolor pleurítico o derrame), mientras que la disfunción diafragmática se denomina síndrome de encogimiento pulmonar (shrinking lung).",
      "El tromboembolismo pulmonar (TEP) ocurre en el LES únicamente en presencia de hemorragia alveolar y no guarda relación con el síndrome antifosfolípido.",
      "Los inmunosupresores usados en LES, como metotrexato y ciclofosfamida, no producen toxicidad pulmonar y se excluyen del diagnóstico diferencial."
    ],
    "correcta": 1,
    "explicacion": "El compromiso pulmonar en LES puede afectar todas las estructuras: (A) Pleural —el más frecuente—, ya sea asintomático, como dolor pleurítico o derrame pleural (considerando DD con TBC y tumores); (B) Parénquima (neumonitis lúpica, EPID, hemorragia alveolar, obstrucción de vías aéreas); (C) Enfermedad vascular (HTP, TEP especialmente en pacientes con SAF, hipoxemia aguda reversible); (D) Disfunción diafragmática (shrinking lung o encogimiento pulmonar); y (E) Secundarias (infecciones y toxicidad a drogas como metotrexato y ciclofosfamida)."
  },
  {
    "id": "clase_t36_06",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Mujer de 28 años con antecedente familiar de LES consulta en Urgencias por tos no productiva, disnea progresiva, dolor pleurítico, fiebre y hemoptisis ocasional. Al examen presenta crépitos de predominio basal, y las imágenes evidencian infiltrados alveolares difusos con derrame pleural asociado. Descartada una infección o hemorragia alveolar masiva, se plantea una neumonitis lúpica aguda. ¿Cuál afirmación describe correctamente esta entidad y su manejo?",
    "opciones": [
      "Tiene baja incidencia (1–12%), pero en hasta un 50% puede ser la primera manifestación del LES; histológicamente cursa con daño alveolar difuso y requiere soporte ventilatorio, cobertura antibiótica amplia y corticoides (bolos de metilprednisolona más ciclofosfamida en casos severos).",
      "Presenta una incidencia superior al 60% en pacientes con LES crónico, nunca debuta como manifestación inicial y se maneja únicamente con hidroxicloroquina ambulatoria.",
      "Rara vez se asocia a derrame pleural (< 5%) y su manejo inicial contraindica el uso empírico de antibióticos para no alterar los reactantes de fase aguda.",
      "Corresponde histológicamente a neumonitis granulomatosa caseificante sin edema alveolar, respondiendo exclusivamente a tratamiento antifúngico prolongado."
    ],
    "correcta": 0,
    "explicacion": "La neumonitis lúpica es un compromiso específico de baja incidencia (1–12%), pero en un 50% de los casos puede ser la primera manifestación del LES, lo que dificulta su diagnóstico en Urgencias. Cursa con tos no productiva, disnea progresiva, dolor pleurítico, hemoptisis ocasional, crépitos basales e infiltrados alveolares difusos asociados en 40–50% a derrame pleural. Histológicamente se presenta como daño alveolar difuso (edema, membranas hialinas y grado variable de HAD). Su manejo incluye soporte ventilatorio, cobertura antibiótica amplia y corticoides, escalando a bolos de metilprednisolona e inmunosupresión (ciclofosfamida) en el compromiso alveolar severo."
  },
  {
    "id": "clase_t36_07",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Paciente de 34 años con LES conocido ingresa a UCI por insuficiencia respiratoria aguda rápidamente progresiva acompañada de oliguria, hematuria y alza aguda de creatinina. No ha presentado hemoptisis, pero su hemoglobina descendió de 11,5 a 7,4 g/dL en 24 horas y la radiografía muestra infiltrados alveolares difusos bilaterales. ¿Cuál es la sospecha prioritaria, el método diagnóstico de confirmación y el manejo indicado?",
    "opciones": [
      "Síndrome de shrinking lung en crisis; se confirma con espirometría simple y se maneja con broncodilatadores inhalados en sala básica.",
      "Pleuritis lúpica no complicada; la ausencia de hemoptisis descarta hemorragia alveolar, por lo que basta administrar AINEs y observar evolución.",
      "Toxicidad pulmonar subaguda por hidroxicloroquina; se confirma mediante niveles séricos del fármaco y se resuelve solo suspendiéndolo.",
      "Hemorragia alveolar difusa asociada a compromiso renal en crisis lúpica; la hemoptisis falta en ~50%, se confirma mediante lavado broncoalveolar (macrófagos con hemosiderina) y requiere manejo en UCI con soporte ventilatorio, corticoides en altas dosis, inmunosupresión y plasmaféresis."
    ],
    "correcta": 3,
    "explicacion": "La hemorragia alveolar en LES es infrecuente pero de muy alta letalidad. Su presentación remeda una neumonitis lúpica, pero la hemoptisis está presente solo en ~50% de los casos (su ausencia no la descarta), siendo altamente sugerente la aparición de anemia de rápida instalación en un paciente con compromiso ventilatorio. Se confirma mediante lavado broncoalveolar evidenciando macrófagos cargados de hemosiderina, suele coexistir con compromiso renal (AKI, oliguria, hematuria) y exige manejo de alta complejidad en UCI con soporte ventilatorio, corticoides en altas dosis, plasmaféresis e inmunosupresión."
  },
  {
    "id": "clase_t36_08",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Respecto al síndrome de distrés respiratorio agudo (SDRA) en pacientes con lupus eritematoso sistémico (LES), ¿cuál de las siguientes premisas del enfoque clínico de urgencia es CORRECTA según la clase?",
    "opciones": [
      "La injuria inmuno-inflamatoria lúpica constituye la causa más frecuente de SDRA en LES, por lo que los antibióticos empíricos deben diferirse hasta confirmar cultivos positivos.",
      "Los pacientes con LES presentan menor incidencia de patología cardiovascular y tromboembólica que la población general, haciendo improbable el IAM o el TEP en Urgencias.",
      "Las infecciones (por gérmenes comunes y oportunistas) son la principal causa de SDRA en LES, por lo que es imperativa una adecuada cobertura antibiótica sin olvidar toxicidad por drogas (metotrexato, ciclofosfamida) ni patologías prevalentes como TEP o IAM.",
      "En el SDRA del paciente lúpico inmunosuprimido deben investigarse exclusivamente bacterias comunitarias, descartándose virus, micobacterias u hongos como Aspergillus o Pneumocystis jirovecii."
    ],
    "correcta": 2,
    "explicacion": "El resumen del Dr. Cruz sobre SDRA en LES establece cuatro pilares: (1) es una emergencia de manejo multidisciplinario; (2) su principal causa son las infecciones (tanto por gérmenes comunes como oportunistas —bacterias, hongos como Aspergillus y P. jirovecii, virus como CMV/EBV y micobacterias— en pacientes inmunosuprimidos), obligando a iniciar cobertura antibiótica adecuada; (3) siempre considerar patología médica prevalente con mayor incidencia en LES (TEP, IAM, EPA, sepsis) y toxicidad a drogas (metotrexato, ciclofosfamida); y (4) la injuria inmuno-inflamatoria pura es poco frecuente pero de alta letalidad."
  },
  {
    "id": "clase_t36_09",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] En la clasificación clínica de gravedad de las urgencias por LES, ¿cuáles son los tres 'órganos mayores' clásicos y cuáles son las principales formas sindromáticas de presentación del compromiso renal lúpico?",
    "opciones": [
      "Órganos mayores: riñón, sistema nervioso central (SNC) y pulmón; el compromiso renal puede presentarse como síndrome nefrítico (p. ej., HTA secundaria), síndrome nefrótico (edema progresivo) o insuficiencia renal aguda (IRA) rápidamente progresiva.",
      "Órganos mayores: piel, articulaciones periféricas y glándulas exocrinas; el compromiso renal lúpico se expresa exclusivamente como nefrolitiasis recurrente asintomática.",
      "Órganos mayores: hígado, bazo y páncreas; el compromiso renal en LES rara vez provoca hipertensión arterial ni deterioro agudo de la función renal.",
      "Órganos mayores: riñón, tiroides y articulaciones axiales; el compromiso renal solo se observa en pacientes con más de 10 años de evolución de la enfermedad."
    ],
    "correcta": 0,
    "explicacion": "Según la clase del Dr. Cruz, el LES con 'compromiso de órgano mayor' abarca clásicamente riñón, sistema nervioso central (SNC) y pulmón. En particular, el compromiso renal (nefritis lúpica) tiene múltiples presentaciones clínicas posibles —pudiendo aparecer incluso en debut—, incluyendo síndrome nefrítico (p. ej., estudio de HTA secundaria), síndrome nefrótico (cuadro edematoso progresivo) o una insuficiencia renal aguda (AKI) rápidamente progresiva."
  },
  {
    "id": "clase_t36_10",
    "temaId": 36,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 36 - Urgencias en Reumatología] Mujer de 32 años consulta en Urgencias por 3 meses de compromiso del estado general, fiebre recurrente, poliartralgias, cefalea holocraneana y edema de extremidades. Al examen destacan PA 160/100 mmHg, ictericia escleral, eritema malar, crépitos basales, frote pleural, sinovitis IFP, edema y petequias (++). El laboratorio muestra Hb 9,8 g/dL, leucocitos 3.500/µL, plaquetas 45.000/µL, creatinina 1,5 mg/dL, bilirrubina total 1,5 mg/dL (directa 0,8 mg/dL) y orina completa con proteínas (+) y 50–60 eritrocitos/campo. ¿Cuál es la integración diagnóstica más precisa y el abordaje terapéutico general correspondiente?",
    "opciones": [
      "Síndrome nefrótico puro sin compromiso hematológico; manejo ambulatorio con prednisona 5 mg/día por vía oral y control diferido.",
      "Nefritis lúpica (síndrome nefrítico e IRA) con sospecha de microangiopatía trombótica (daño renal, hemólisis, trombocitopenia y compromiso neurológico); solicitar anti-DNA y complemento e iniciar soporte vital, diagnóstico diferencial (descartar infección), corticoides en dosis altas o bolo EV e inmunosupresión.",
      "Hepatitis aguda viral con púrpura trombocitopénica aislada; evitar corticoides sistémicos por la presencia de hipertensión arterial y diferir marcadores inmunológicos.",
      "Crisis hipertensiva esencial asociada a artritis viral; manejo exclusivo con antihipertensivos orales y AINEs sin requerimiento de hospitalización."
    ],
    "correcta": 1,
    "explicacion": "Este corresponde al segundo caso clínico de la clase: primero se ordenan los síndromes (insuficiencia renal aguda, síndrome nefrítico con HTA/edema/hematuria-proteinuria, trombocitopenia con petequias, anemia hemolítica con ictericia y cefalea), planteándose nefritis lúpica con sospecha de microangiopatía trombótica (tríada de daño renal, hemólisis y encefalopatía/trombocitopenia). Se solicitan marcadores diagnósticos y de actividad (anti-DNA y complemento C3/C4). El manejo de todo LES con daño de órgano mayor sigue el mismo esquema: soporte vital, diagnóstico diferencial (descartando siempre cuadros infecciosos), corticoides en dosis altas orales o en bolo EV y posterior inmunosupresión."
  },
  {
    "id": "examen2022_38_artritis_tbc",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Examen 2022 - Preg 38] Una forma habitual de presentación de la artritis tuberculosa es:",
    "opciones": [
      "Como monoartritis aguda, similar a cualquier artritis séptica bacteriana",
      "Como poliartritis aguda simétrica",
      "Como oligoartritis migratoria",
      "Como monoartritis crónica"
    ],
    "correcta": 3,
    "explicacion": "La artritis tuberculosa (TBC osteoarticular) se presenta clásicamente como una monoartritis CRÓNICA insidiosa de grandes articulaciones de carga (cadera, rodilla) o compromiso vertebral (mal de Pott), a diferencia de la artritis séptica bacteriana habitual que es una monoartritis aguda."
  },
  {
    "id": "uv2021_p2_q12",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P12] Los métodos de confirmación clínica, reunidos en tres grandes grupos, son Bacteriología, Histología y Clínica. En relación con estos métodos y su significado clínico para un/a paciente con tuberculosis, es correcto afirmar que:",
    "opciones": [
      "Nunca se da tratamiento antituberculoso cuando sólo existe confirmación por Clínica.",
      "El mejor método de confirmación, que no deja lugar a dudas sobre el diagnóstico, corresponde a la Histología.",
      "Para iniciar tratamiento en las formas Extrapulmonares de tuberculosis siempre debe haber confirmación Bacteriológica.",
      "En todo paciente con diagnóstico de tuberculosis se debe hacer el mejor esfuerzo posible por lograr la confirmación Bacteriológica."
    ],
    "correcta": 3,
    "explicacion": "Según la Norma Técnica PROCET (MINSAL Chile), el estándar de certeza es la confirmación bacteriológica (que además permite pruebas de sensibilidad), por lo que siempre se debe hacer el mayor esfuerzo por obtenerla, aunque en formas extrapulmonares o pediátricas puede tratarse con confirmación histológica o clínica."
  },
  {
    "id": "uv2021_p2_q13",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P13] En relación al método diagnóstico de reacción en cadena de la polimerasa en tiempo real para Mycobacterium tuberculosis (PCT-MTB) conocido también como XPERT, podemos afirmar que I. Tiene la ventaja sobre la baciloscopía de no requerir alta carga bacilar en la muestra para tener un resultado positivo. II. Tiene la desventaja en comparación con la baciloscopía que la técnica es mucho más lenta. III. Tiene la ventaja sobre la baciloscopía en que el XPERT prácticamente no es operador dependiente. IV. Se puede hacer la técnica si se utiliza un medio líquido tipo MGIT.",
    "opciones": [
      "Todas son correctas.",
      "Sólo I, II y IV son correctas.",
      "Sólo I, III y IV son correctas.",
      "Sólo I y III son correctas."
    ],
    "correcta": 3,
    "explicacion": "Xpert MTB/RIF detecta bajas cargas bacilares (I correcta), es rápido (~2 horas, por lo que II es falsa), es automatizado en cartucho cerrado y prácticamente no operador dependiente (III correcta). MGIT corresponde a un medio de cultivo líquido automatizado, no a la técnica Xpert (IV falsa)."
  },
  {
    "id": "uv2021_p2_q15",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P15] Una mujer de 34 años es diagnosticada de Tuberculosis Ganglionar con confirmación por Histología y Bacteriología y acaba de iniciar tratamiento en su centro de atención de salud primaria. ¿Cuál de las siguientes recomendaciones es correcta?:",
    "opciones": [
      "Si la paciente trabaja y tiene grandes dificultades de asistir a la toma de medicamentos se le pueden entregar para que se los autoadministre en casa, siempre y cuando registre las dosis en el tarjetón de tratamiento.",
      "Si la paciente presenta importante intolerancia digestiva al tratamiento y puede asistir en distintos horarios a su consultorio, los medicamentos pueden fraccionarse en dos o tres tomas diarias.",
      "Si la paciente usa anticonceptivos orales se le debe recomendar usar otro medio anticonceptivo mientras dure su tratamiento; idealmente usar método de barrera.",
      "Durante los primeros días de tratamiento y hasta que su médico se lo indique la paciente debe aislarse en su domicilio."
    ],
    "correcta": 2,
    "explicacion": "La rifampicina es un potente inductor enzimático (CYP450) que disminuye la eficacia de los anticonceptivos hormonales orales, por lo que se indica método alternativo/de barrera. El tratamiento debe ser supervisado (DOTS) y en toma única diaria, y la TBC ganglionar no es contagiosa (no requiere aislamiento respiratorio)."
  },
  {
    "id": "uv2021_p2_q16",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P16] En relación con el Estudio de Contactos que se debe efectuar cuando se diagnostica un caso índice en la comunidad, es correcto afirmar que:",
    "opciones": [
      "Se define contacto a las personas que pasan 6 horas o más bajo el mismo techo con el caso índice.",
      "Se debe hacer estudio a los contactos de todos los pacientes con Tuberculosis Pulmonar o Laríngea que sean bacilíferos.",
      "Si el caso índice es un niño siempre se debe hacer estudio, independientemente de la forma de tuberculosis que presente el menor.",
      "Todas son correctas."
    ],
    "correcta": 3,
    "explicacion": "Según la Norma Técnica PROCET MINSAL Chile, las tres afirmaciones son correctas: definición operacional de contacto estrecho (≥6 h diarias bajo el mismo techo), estudio obligatorio de contactos de TBC pulmonar/laríngea bacilífera y estudio sistemático en todo niño caso índice (sin importar la forma) para identificar al adulto bacilífero fuente."
  },
  {
    "id": "uv2021_p2_q21",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[3ª Prueba 2021 - P21] Paciente de nacionalidad peruana, vive en Chile hace 1 año. En estudio por derrame pleural izquierdo se realiza toracocentesis que muestra exudado mononuclear con ADA 42 UI/ml. La primera causa del derrame es:",
    "opciones": [
      "Mesotelioma.",
      "Tuberculosis pleural.",
      "Linfoma.",
      "Cancer pulmonar con compromiso pleural."
    ],
    "correcta": 1,
    "explicacion": "Un derrame pleural con exudado de predominio mononuclear (linfocítico) y adenosín deaminasa (ADA) > 40 UI/mL en un paciente procedente de zona de alta incidencia de TBC tiene alto rendimiento diagnóstico para pleuresía tuberculosa."
  },
  {
    "id": "moodle23_013",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Moodle - P5 (13)] Paciente de 65 años, HTA previa, es diagnosticado en su CESFAM de Tuberculosis Pulmonar. El paciente refiere que fue tratado a los 15 años por el mism[o cuadro, completando] su seguimiento en ese entonces. ¿Qué medicamentos recibirá el paciente en Fase Diaria y cuántas dosis deberá cumplir?",
    "opciones": [
      "Estreptomicina – Isoniacida – Pirazinamida – Etambutol. 50 dosis.",
      "Rifampicina – Isoniacida – Pirazinamida – Etambutol. 48 dosis.",
      "Rifampicina – Estreptomicina – Isoniacida – Etambutol. 48 dosis.",
      "Rifampicina – Isoniacida – Pirazinamida – Etambutol. 50 dosis."
    ],
    "correcta": 3,
    "explicacion": "Según la Norma Técnica MINSAL Chile de Tuberculosis, el esquema primario en fase diaria consta de Rifampicina, Isoniacida, Pirazinamida y Etambutol (HRZE) por 50 dosis (lunes a viernes durante 10 semanas / 2 meses), seguido de 48 dosis en fase trisemanal (HR)."
  },
  {
    "id": "rec1_q21",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P21] ¿Cuál de estas aseveraciones es verdadera?",
    "opciones": [
      "El contagio se produce habitualmente por vía hematógena, de paciente bacilífero a paciente sano",
      "Al toser se generan aerosoles de partículas de gran tamaño, que precipitan rápidamente",
      "Las cepas de los linajes 2 y 4 son responsables de la mayoría de los casos de tuberculosis humana que ocurren actualmente",
      "La transmisión digestiva por leche de vacas enfermas, sigue siendo un mecanismo de contagio en países de África"
    ],
    "correcta": 2,
    "explicacion": "Los linajes 2 (Beijing/East-Asian) y 4 (Euro-Americano) de M. tuberculosis concentran la mayoría de los casos globales; la transmisión es aérea por núcleos goticulares pequeños (<5 µm) que permanecen suspendidos."
  },
  {
    "id": "rec1_q46_tbc_vih",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Reconstrucción 1 - P46] Paciente con síndrome consuntivo a quien se le diagnostica en forma concomitante VIH/SIDA y TBC meníngea. Usted prefiere:",
    "opciones": [
      "Tratar TBC e inicio de TARV diferido",
      "Tratar TBC e inicio de TARV en forma simultánea",
      "Inicio de TARV e indicar Isoniacida",
      "Sólo iniciar TARV y solicitar Quantiferon MTBC"
    ],
    "correcta": 0,
    "explicacion": "En TBC meníngea asociada a VIH, iniciar TARV de forma simultánea conlleva alto riesgo de SIRI grave/fatal del SNC; se debe iniciar tratamiento antituberculoso (+ corticoides) primero y diferir el TARV (4–8 semanas). (Clave corregida clínicamente)."
  },
  {
    "id": "moodle422_q17_ppd",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Banco Medicina Interna - P17] ¿Cuál de las siguientes afirmaciones es correcta con respecto a la prueba de la tuberculina o PPD?",
    "opciones": [
      "En un sujeto con antecedentes de contacto intradomiciliario con un familiar con tuberculosis, la reacción positiva se considera mayor a 0, igual a 100 mm de induración",
      "En un sujeto reactor indica enfermedad de tuberculosis activa",
      "Todas son correctas",
      "Para hacer una adecuada interpretación de la prueba hay que tomar en cuenta factores de riesgo individual y si hay antecedente de vacunación con BCG y micobacterias",
      "La falta de respuesta descarta la posibilidad de infección y vacunación con BCG y micobacterias ambientales"
    ],
    "correcta": 3,
    "explicacion": "El punto de corte de positividad del PPD (≥5, ≥10 o ≥15 mm) depende del riesgo individual de inmunosupresión/exposición, considerando falsos positivos por BCG/micobacterias no tuberculosas y falsos negativos por anergia."
  },
  {
    "id": "preg_p1ant_q42_ada",
    "temaId": 37,
    "origen": "Oficial / Pauta",
    "pregunta": "[Prueba 1 Anteriores - P42] Paciente de nacionalidad peruana presenta derrame pleural izquierdo con exudado mononuclear y ADA de 12 UI/L. La primera causa del derrame es:",
    "opciones": [
      "Mesotelioma",
      "Tuberculosis pleural",
      "Linfoma",
      "Cáncer pulmonar con compromiso pleural"
    ],
    "correcta": 3,
    "explicacion": "Un valor de ADA bajo (<35–40 UI/L) en líquido pleural tiene altísimo valor predictivo negativo y hace muy improbable la pleuresía tuberculosa, orientando como primera causa a derrame maligno (cáncer pulmonar)."
  },
  {
    "id": "clase_t37_01",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un médico general en urgencias recibe el resultado positivo de un GeneXpert en esputo de un paciente de 46 años con tos productiva de 1 mes y cavitación pulmonar apical. Respecto a la contagiosidad, mecanismo de transmisión y marco legal en Chile, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "Solo la TBC pulmonar activa (bacilífera) es contagiosa por vía aérea mediante núcleos de 1–5 µm que alcanzan los alvéolos (riesgo alto en exposición >6 h/día por ≥2 semanas en espacios cerrados sin luz UV), y es una ENO de notificación diaria obligatoria para el primer médico que visualiza el resultado positivo.",
      "Todas las formas extrapulmonares (pleural, urinaria, meníngea u ósea) son igual de contagiosas por vía respiratoria que la TBC pulmonar cavitada.",
      "La tuberculosis es una ENO de notificación mensual cuya declaración legal corresponde exclusivamente al infectólogo referente tras recibir el cultivo de Koch.",
      "Un contacto breve al aire libre bajo luz solar conlleva el mayor riesgo de contagio, ya que Mycobacterium tuberculosis es altamente resistente a la radiación ultravioleta."
    ],
    "correcta": 0,
    "explicacion": "Según la OMS y la clase, solo la TBC pulmonar activa (bacilífera) es contagiosa; las formas extrapulmonares no se transmiten por vía aérea (aunque implican ingreso pulmonar inicial). Las partículas de 1–5 µm llegan a los alvéolos, requiriéndose habitualmente exposición estrecha y prolongada (>6 h/día por ≥2 semanas) en ambientes cerrados, oscuros y mal ventilados (M. tuberculosis es sensible al calor y a la luz UV). Bajo el Código Sanitario chileno, es una ENO de notificación diaria y el primer médico que visualiza el resultado positivo tiene obligación legal de notificar."
  },
  {
    "id": "clase_t37_02",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un paciente de 55 años con artritis reumatoide será evaluado antes de iniciar terapia biológica anti-TNF-α y su radiografía de tórax muestra una cicatriz pulmonar calcificada con adenopatía hiliar calcificada. Respecto a la patogenia e historia natural de la tuberculosis, ¿qué enunciado es CORRECTO?",
    "opciones": [
      "El foco de Ghon calcificado garantiza esterilización definitiva del pulmón, haciendo imposible cualquier reactivación ante inmunosupresión o bloqueo de TNF-α.",
      "La contención depende de la inmunidad celular (linfocitos T, IL-12, IFN-γ y TNF-α) que forma el granuloma caseoso con células gigantes de Langhans; alrededor del 10% de los infectados desarrolla TBC activa a lo largo de la vida (5% precoz y 5% tardío), mientras que en personas con VIH el riesgo asciende a 10% anual.",
      "El complejo bipolar (foco pulmonar más adenopatías mediastínicas) es exclusivo de la tuberculosis miliar y depende principalmente de inmunidad mediada por anticuerpos IgE.",
      "La primera causa mundial de inmunosupresión asociada a TBC es el uso de biológicos, mientras que el riesgo de TBC activa en VIH es de 10% a lo largo de toda la vida."
    ],
    "correcta": 1,
    "explicacion": "La inmunidad celular (presentación antigénica a LT CD4/CD8 con liberación de IL-12, TNF-α, IFN-γ y otras citocinas) organiza el granuloma caseoso con células epitelioides, macrófagos espumosos y células gigantes de Langhans; el foco pulmonar más adenopatías regionales forma el complejo bipolar, y su cicatriz fibrosa calcificada es el foco de Ghon (que puede reactivarse ante deterioro inmune). Por la regla del 10%, ~10% de los infectados desarrollará TBC activa en toda su vida (5% precoz, 5% reactivación tardía), pero en personas viviendo con VIH el riesgo sube a 10% anual (siendo además el hambre/malnutrición la 1ª causa mundial de inmunosupresión)."
  },
  {
    "id": "clase_t37_03",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un hombre de 50 años diagnosticado de TBC pulmonar sensible mediante GeneXpert completa el segundo mes de tratamiento con franca mejoría clínica y ganancia de peso, pero su baciloscopía mensual de control persiste positiva (+). ¿Cuál es la interpretación correcta de los exámenes diagnósticos y de seguimiento?",
    "opciones": [
      "Una baciloscopía positiva al segundo mes confirma inmediatamente falla terapéutica por resistencia a rifampicina y exige cambiar ese mismo día a drogas de segunda línea.",
      "Al disponer de GeneXpert (resultado en ~1 hora con detección de resistencia a rifampicina), el cultivo de Koch ha perdido utilidad clínica y ya no debe solicitarse.",
      "Antes de iniciar el esquema antituberculoso solo es obligatorio solicitar hemograma; la serología de VIH, pruebas hepáticas y creatinina únicamente se piden si aparecen complicaciones.",
      "La baciloscopía persistente durante el tratamiento puede deberse a bacilos muertos; el cultivo de Koch (30–60 días por crecimiento lento) sigue siendo indispensable para confirmar viabilidad bacteriana y susceptibilidad, junto con el antibiograma del ISP."
    ],
    "correcta": 3,
    "explicacion": "El GeneXpert amplifica ADN micobacteriano en ~1 hora (disponible en 24 h) y detecta resistencia a rifampicina, pero el cultivo de Koch (30–60 días por división lenta cada 16–20 h) sigue siendo indispensable para confirmar viabilidad bacteriana y realizar susceptibilidad completa (enviada al ISP). Durante el tratamiento, una baciloscopía mensual positiva puede corresponder a bacilos muertos, por lo que el cultivo define si hay falla terapéutica real. Además, al diagnóstico son obligatorios serología de VIH, pruebas hepáticas basales y creatinina."
  },
  {
    "id": "clase_t37_04",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un adulto mayor de 72 años consulta por disnea progresiva y baja de peso; se pesquisa un derrame pleural derecho unilateral con líquido exudativo de predominio linfocitario. Respecto a las formas extrapulmonares destacadas en clase, ¿cuál es la conducta diagnóstica e interpretación más adecuada?",
    "opciones": [
      "En adultos mayores todo derrame pleural exudativo linfocitario debe asumirse como neoplásico, omitiendo estudios de tuberculosis en el líquido pleural.",
      "Un nivel elevado de adenosín deaminasa (ADA) en líquido pleural es 100% patognomónico de tuberculosis y descarta completamente neoplasias o enfermedades autoinmunes.",
      "La TBC pleural es la primera forma extrapulmonar más frecuente y requiere solicitar GeneXpert y ADA en el líquido pleural; el ADA posee un altísimo valor predictivo negativo y, si está elevado, sus diferenciales principales son TBC, neoplasias y enfermedades autoinmunes.",
      "En sospecha de TBC de la vía urinaria, la presencia reiterada de urocultivos corrientes negativos en un paciente con cistitis crónica descarta la infección micobacteriana."
    ],
    "correcta": 2,
    "explicacion": "La TBC pleural es la forma extrapulmonar más frecuente y ante todo derrame pleural (especialmente en adultos mayores, sin asumir únicamente origen neoplásico) se debe solicitar GeneXpert y ADA en líquido pleural. El ADA destaca por su altísimo valor predictivo negativo; si resulta elevado, los diagnósticos diferenciales principales son TBC, neoplasias y enfermedades autoinmunes. Asimismo, la TBC urinaria debe sospecharse ante ITU bajas recurrentes o cistitis crónica con urocultivos negativos, solicitando baciloscopía y GeneXpert en orina."
  },
  {
    "id": "clase_t37_05",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Una mujer de 38 años, vacunada con BCG al nacer, convive hace meses con su padre diagnosticado con TBC pulmonar bacilífera. Ella está asintomática y tiene radiografía de tórax normal. Sobre estudio de contactos, TBC latente, vacuna BCG y propiedades del bacilo, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "La vacuna BCG recibida en el período neonatal protege de por vida contra el contagio y la TBC pulmonar del adulto, haciendo innecesario el estudio de contactos.",
      "La BCG (elaborada con M. bovis atenuado) no evita el contagio ni la TBC pulmonar del adulto (protege hasta ~5 años contra formas diseminadas y meningitis); para detectar TBC latente e indicar quimioprofilaxis las herramientas indicadas son PPD e IGRA.",
      "Una radiografía de tórax normal y una baciloscopía negativa permiten descartar con certeza tanto enfermedad activa como infección tuberculosa latente.",
      "En lactantes o adultos mayores postrados que no logran expectorar, el aspirado gástrico carece de utilidad porque el ácido clorhídrico del estómago lisa inmediatamente a M. tuberculosis."
    ],
    "correcta": 1,
    "explicacion": "La vacuna BCG (M. bovis atenuado) no evita el contagio ni la TBC pulmonar del adulto; su eficacia (hasta ~5 años) protege a lactantes y niños frente a formas diseminadas graves y meningitis tuberculosa. En contactos adultos (donde estudios chilenos mostraron que ≥20% de contactos intradomiciliarios estrechos pueden desarrollar TBC activa en 6–12 meses), la radiografía y baciloscopía no detectan infección latente, requiriéndose PPD (estándar mundial, aunque con escasa disponibilidad) idealmente complementado con IGRA para indicar quimioprofilaxis. Además, la ácido-alcohol resistencia permite resistir el HCl gástrico, fundamentando el aspirado gástrico con GeneXpert en lactantes y ancianos postrados."
  },
  {
    "id": "clase_t37_06",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un hombre de 44 años (72 kg, VIH negativo) inicia tratamiento ambulatorio en su CESFAM por TBC pulmonar sensible. ¿Cuál es el esquema estándar de primera línea vigente en Chile (fases, fármacos, dosis y estrategia de supervisión)?",
    "opciones": [
      "Fase intensiva de 4 meses diarios con isoniazida 800 mg y rifampicina 600 mg, seguida de 2 meses de pirazinamida y etambutol autoadministrados en el hogar.",
      "Monoterapia con rifampicina 600 mg/día durante 6 meses, pudiendo suspender el seguimiento tras la rápida mejoría clínica de la segunda semana.",
      "Fase intensiva de 2 meses con estreptomicina intramuscular, isoniazida y rifampicina, seguida de 4 meses diarios con etambutol 1.200 mg y pirazinamida 1.500 mg.",
      "Fase intensiva de 2 meses (60 dosis diarias en DFC: rifampicina 600 mg, pirazinamida 1.500 mg, isoniazida 300 mg y etambutol 800 mg), seguida de fase de continuación de 4 meses (45 dosis intermitentes L-Mi-V: isoniazida 800 mg + rifampicina 600 mg), siempre bajo TAES/DOTS y con piridoxina 50 mg/día."
    ],
    "correcta": 3,
    "explicacion": "El esquema estándar de primera línea para TBC sensible consiste en una fase intensiva de 2 meses (60 dosis diarias en Dosis Fija Combinada: R 600 mg, Z 1.500 mg [hasta 2.000 mg en obesidad severa], H 300 mg, E 800 mg [máximo 1.200 mg solo por referente]) y una fase de continuación de 4 meses (45 dosis intermitentes 3 veces/semana, lunes-miércoles-viernes: H 800 mg + R 600 mg), manteniendo siempre piridoxina 50 mg/día y supervisión directa TAES/DOTS en CESFAM (crucial porque la mejoría notable a las 2 semanas es la principal causa de abandono en el primer mes)."
  },
  {
    "id": "clase_t37_07",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un hombre de 62 años con antecedente de gota y consumo habitual de alcohol inicia fase intensiva de tratamiento antituberculoso (HRZE). Respecto al perfil de efectos adversos y manejo de isoniazida y pirazinamida, ¿cuál afirmación es CORRECTA?",
    "opciones": [
      "La pirazinamida es el agente causal principal de polineuropatía periférica motora, mientras que la isoniazida solo produce colestasia leve sin riesgo de hepatitis fulminante.",
      "Ante la aparición de poliartralgias tolerables por hiperuricemia inducida por pirazinamida debe suspenderse definitivamente todo el tratamiento antituberculoso.",
      "La isoniazida es la principal causante de hepatotoxicidad citolítica (GOT/GPT >5 veces, con riesgo de hepatitis fulminante) y polineuropatía periférica (obligando a suplementar piridoxina 50 mg/día durante todo el tratamiento), mientras la pirazinamida causa hiperuricemia y poliartralgias habitualmente manejables con AINEs sin suspenderla salvo síntomas severos.",
      "La suplementación con piridoxina 50 mg/día solo se administra en pacientes alcohólicos durante los primeros 15 días y se suspende obligatoriamente en la fase de continuación."
    ],
    "correcta": 2,
    "explicacion": "La isoniazida (profármaco activado por KatG que inhibe la síntesis de ácidos micólicos) es la principal causante de hepatotoxicidad citolítica (alza de GOT/GPT >5 veces con riesgo de hepatitis fulminante, requiriendo control hepático precoz y precaución en alcoholismo/daño hepático previo) y de polineuropatía periférica (que puede dejar secuelas motoras permanentes, por lo que se suplementa obligatoriamente piridoxina 50 mg/día durante todo el tratamiento). La pirazinamida causa hiperuricemia y poliartralgias (especialmente en adultos mayores y pacientes con gota), que generalmente se manejan con AINEs sin suspender el fármaco salvo síntomas severos."
  },
  {
    "id": "clase_t37_08",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un paciente de 58 años con diabetes mellitus y retinopatía diabética, en su sexta semana de tratamiento con HRZE, consulta porque nota orina de color anaranjado desde el inicio de la terapia y, desde hace 5 días, visión borrosa con dificultad para distinguir los colores rojo y verde. ¿Cuál es la conducta clínica correcta?",
    "opciones": [
      "Tranquilizar respecto a la pigmentación anaranjada de orina y fluidos como efecto benigno esperado de la rifampicina (sin suspenderla), pero suspender de inmediato el etambutol por sospecha de neuritis óptica (potencialmente reversible si se detecta precozmente).",
      "Suspender de inmediato la rifampicina por probable hematuria masiva y aumentar la dosis de etambutol a 1.200 mg/día porque la discromatopsia es transitoria y dosis-independiente.",
      "Suspender únicamente la pirazinamida y duplicar la dosis de piridoxina, ya que la alteración de la visión cromática rojo-verde es característica de la toxicidad por pirazinamida.",
      "Mantener los 4 fármacos sin cambios y solicitar la primera evaluación oftalmológica recién al concluir los 6 meses del esquema antituberculoso."
    ],
    "correcta": 0,
    "explicacion": "La rifampicina produce pigmentación rojiza/anaranjada («color Fanta») de orina, lágrimas, sudor, saliva y lentes de contacto —debe advertirse siempre para evitar confusión con hematuria y abandono—, además de colestasia transitoria, inducción enzimática y raramente nefritis intersticial aguda. Por otro lado, el etambutol puede causar neuritis óptica (visión borrosa, baja agudeza visual y discromatopsia rojo-verde), con mayor riesgo en >50 años y diabéticos con retinopatía (exige control visual mensual en >50 años o tratamientos >2 meses); ante síntomas visuales debe suspenderse de inmediato porque puede ser reversible precozmente."
  },
  {
    "id": "clase_t37_09",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un hombre de 35 años sin antecedentes previos es diagnosticado simultáneamente de TBC pulmonar bacilífera sensible y serología positiva para VIH. Al planificar su tratamiento antituberculoso y el esquema antirretroviral habitual TLD (tenofovir, lamivudina y dolutegravir), ¿cuál conducta es CORRECTA?",
    "opciones": [
      "Iniciar la TARV exactamente el mismo día 1 junto con HRZE, mantener la dosis habitual única de dolutegravir y completar exactamente 6 meses de terapia antituberculosa.",
      "Reemplazar rutinariamente la rifampicina por estreptomicina en todo paciente con VIH para evitar interacciones con los inhibidores de la integrasa.",
      "Prolongar la terapia antituberculosa a 9–12 meses, pero reducir a la mitad la dosis de dolutegravir porque la rifampicina inhibe el metabolismo hepático.",
      "No iniciar la TARV simultáneamente el día 1 (esperar control inicial de la carga bacilar por riesgo de deterioro inflamatorio grave/diseminación), prolongar la terapia antituberculosa a 9–12 meses y duplicar la dosis de dolutegravir durante todo el tratamiento antituberculoso, incluida la fase de continuación."
    ],
    "correcta": 3,
    "explicacion": "En la coinfección TBC-VIH: 1) la duración de la terapia antituberculosa se prolonga de 6 a 9–12 meses; 2) no se inicia la TARV simultáneamente desde el primer día hasta lograr un control inicial de la carga bacilar, dado que el inicio inmediato se asocia a deterioro inflamatorio grave o diseminación (como TBC miliar o meníngea); y 3) como la rifampicina es un potente inductor enzimático que reduce significativamente los niveles de inhibidores de la integrasa, en el esquema TLD se debe duplicar la dosis de dolutegravir (añadir una dosis extra) durante todo el tratamiento antituberculoso, incluida la fase de continuación."
  },
  {
    "id": "clase_t37_10",
    "temaId": 37,
    "origen": "Generada de Clase",
    "pregunta": "[Clase 37 - Tuberculosis] Un paciente de 41 años proveniente de Perú consulta en un servicio de urgencias en Chile por tos con expectoración hemoptoica y cavitación pulmonar. El GeneXpert en esputo informa M. tuberculosis positivo CON resistencia a rifampicina. ¿Cuál es la implicancia y conducta correcta?",
    "opciones": [
      "La monorresistencia a rifampicina se maneja retirando únicamente la rifampicina y completando 6 meses con isoniazida, pirazinamida y etambutol en atención primaria.",
      "La resistencia a rifampicina tiene implicancias equivalentes a TBC-MDR, obligando a presentar el caso al Comité de Tuberculosis para reemplazar el esquema completo por fármacos de segunda línea (como moxifloxacino, linezolid o amikacina) durante 12 meses diarios (lunes a viernes), con antibiograma completo en el ISP.",
      "Debe mantenerse el esquema estándar HRZE sin cambios durante 2 meses y solo derivar a especialista si el cultivo de Koch a los 60 días continúa positivo.",
      "Las fluoroquinolonas carecen de actividad frente a M. tuberculosis, mientras que linezolid y amikacina destacan por no presentar toxicidad medular, renal ni auditiva."
    ],
    "correcta": 1,
    "explicacion": "La resistencia a rifampicina detectada precozmente por GeneXpert (más frecuente en población proveniente de Perú y en cepas de los linajes modernos 2 y 4) tiene implicancias equivalentes a la TBC-MDR (resistencia simultánea a H y R). Obliga a presentar el caso al Comité de Tuberculosis (infectólogos y broncopulmonares) para reemplazar el esquema completo por fármacos de segunda línea durante 12 meses diarios (lunes a viernes) —como fluoroquinolonas (moxifloxacino), linezolid (riesgo de aplasia medular), amikacina (nefro y ototoxicidad), imipenem, cicloserina o etionamida—, contando con antibiograma completo del ISP en ~2 semanas."
  }
];
