/* ==========================================================================
   ARCHIVO DE CONTENIDO EDITABLE — CELIA: LA MEMORIA QUE NOS UNE
   Cómo agregar contenido nuevo:
   1. Busca la Parte correspondiente ("parte-1", "parte-2" o "parte-3").
   2. Dentro de "capitulos", pega nuevos párrafos entre comillas dentro de parrafos: [ ... ].
   3. Si quieres agregar un botón de audio en un capítulo, añade el bloque "audio: { ... }".
   ========================================================================== */

const CELIA_DATA = {
  ambientAudio: {
    src: "audio/Pasillo_fondo.mp3",
    title: "Pasillo de fondo"
  },

  partes: [
    /* ======================================================================
       PRIMERA PARTE (Capítulos I al XIII según tu manuscrito)
       ====================================================================== */
    {
      id: "parte-1",
      menuLabel: "Parte I",
      eyebrow: "PRIMERA PARTE",
      titulo: "Para ti, varios años en el futuro",
      descripcion: " ",
      capitulos: [
        {
          id: "p1-cap-1",
          numero: "Capítulo I",
          parrafos: [
            "Un acuerdo obstinado existía entre la avaricia del conductor queriendo recoger pasajeros y la imposibilidad del bus para llevar más personas. Le quedaban cuatro horas de viaje, y aunque aún le faltaba camino para llegar al clima caluroso en el que había vivido años atrás, Emma sentía el frío quedarse rezagado para darle paso al calor que se empezaba a adherir al interior del bus. El sudor que nacía en su frente servía de alivio al juntarse con la brisa que alcanzaba a colarse por entre las personas desde las ventanas.",
            "Cuando finalmente terminó el viaje, salió del bus con hastío del encierro esperando encontrar algo de alivio en la calle sobre la que se había detenido el conductor, anhelaba una brisa de esas esporádicas y efímeras que tenía por hábito aquel pueblo, sin embargo la brisa no fue quien la recibió, en su lugar, el sol incandescente, que le daba la bienvenida desde un cielo despejado, arremetía con violencia contra su piel aún entumecida. Buscando algo de sombra, caminó hasta la acera más cercana, estiró el brazo para detener un taxi. Subió cuando uno de los carros maltrechos y viejos se detuvo, dio la dirección y, con un olor a gasolina impregnando el aire, inició el último trayecto hasta la casa de su abuela.",
            "Un bache le sacudió. En ese instante, abrió los ojos para detallar los remaches de unas vigas amarillo ocre, el angosto carril de un puente y el caudal de un río que cruzaban. El viento desplazó el olor a gasolina y dio paso a un hálito pesado y seco, aquello le evocó ciertas memorias, el sabor de una mojarra, un toque de limón, yuca con salsa de cebolla y tomate, arroz tierno; la boca se le hizo agua.",
            "Con el balanceo del carro que intentaba esquivar más baches, divisó al fin la puerta de la casa a la que quería llegar. Le indicó al taxista la fachada donde debía detenerse, agradeció, pagó el trayecto, bajó del carro, y tras abrir un enrejado verde, saludó. Divisó al fondo de la casa, en el marco de la cocina, el rostro que quería ver desde hacía tanto.",
            "Avanzadas las horas y las conversaciones de la tarde para ponerse al tanto, Emma notaba que el día estaba por terminar. Pasadas las nueve, el arrullo del clima caliente iba en aumento. Tendidas sus camas, la abuela veía televisión, mientras Emma, pensativa, intentaba identificar si el grillo que sonaba era sólo uno o si eran más.",
            "Parecía una madrugada más, como las tantas que tuvo de niña, pero algo estaba fuera de lugar. Tendida en la cama, acurrucada, despierta por un siseo en el ambiente que no sabía de dónde provenía, pasó la mirada de la pared a la cama contigua: la abuela no estaba. En la cocina, una mujer en una silla encogida sobre sí misma, lloraba. La otra, encendía una vela, pues la luz se seguía yendo todas las noches por el racionamiento.",
            "Sin mayores reparo, Celia, viendo el tejado con la pequeña apertura, a su nieta algo le empezó a contar."
          ],
          audio: {
            id: "audio-cap-1",
            botonTexto: "¿Que empieza a contar Hercilia?",
            titulo: "La fe y el amor por la familia",
            src: "audio/01_Abuela_Fe_y_Familia.wav"
          }
        },
        {
          id: "p1-cap-2",
          numero: "Capítulo II",
          parrafos: [
            "«¿Habré dejado la cuerda bien amarrada? Más vale que me apure, no quiero dejarla más tiempo sola». En compañía de la brisa silbante de las montañas por donde solía ir a recoger leña, el sudor le escurría por la espalda. Airada por volver con los leños esa mañana, aceleró el paso por el camino real, rogando que la niña siguiera donde la dejó.",
            "Al llegar, dejó los leños bajo las escaleras de la entrada principal. Sacó la llave con afán, la introdujo en el candado y accedió a la casa con el corazón encogido. Al hallarla tendida junto a la pata de la mesa, dormida a pesar del ruido cuando entró, sintió el corazón descansar. La había arropado con una sábana para que no sintiera la rugosidad de las tablas.",
            "La quietud de la temprana tarde las envolvía. Una jugaba con un trapo en la sala mientras la otra lavaba platos y ollas. El corazón de la madre se oprimía otra vez. Lavar los platos era el último oficio que le faltaba a esa hora. Tendría que amarrarla de nuevo. No hallaba mejor solución para cuidarla que amarrándola a una mesa con un par de juguetes al lado para que la entretuviera hasta que ella estuviera de vuelta.",
            "Faltaba poco para acabar con la zona que estaba sembrando y seguir con la última, cuando un sonido repiqueteante, de ráfaga y con un eco seco, coincidió con el golpe del azadón abriendo la tierra. Sabía lo que había escuchado. Recordaba los panfletos que habían dejado la madrugada anterior: el conflicto iba en aumento.",
            "Al sentir la presencia de la noche y sin saber si volverían a pasar en la madrugada, alzó a Celia, la arrulló tan pronto como pudo y, cuando al fin la durmió, salió por la cocina hacia la pequeña selva de guadua que había detrás de la casa. Las luces apagadas y las guaduas, una noche más, servían de abrigo para una madre y su hija."
          ],
          audio: {
            id: "audio-cap-2",
            botonTexto: "¿Como fue para ella?",
            titulo: "La cuerda y la mochila en el campo",
            src: "audio/02_Abuela_Cuerda_Mochila.wav"
          }
        },
        {
          id: "p1-cap-3",
          numero: "Capítulo III",
          parrafos: [
            "Un pocillo caliente, la colada casi entera, una mamá que está por salir y la hija que no puede pararse de la mesa hasta no terminar el desayuno. El deseo de Celia por estar con su mamá es intenso, quiere estar con ella el mayor tiempo posible. Sabe que no volverá hasta bien entrada la noche, por lo que quiere, al menos, verla entrando en los árboles y ramas del camino real.",
            "El resto de días tiene que verla calzarse las botas, ponerse los pantalones anchos y el camisón de rayas a las tres de la mañana, tomarse un tinto justo antes de servirle el desayuno y decirle que se porte bien, que en la cocina le quedaba el almuerzo y que no dejara ir muy lejos a las perras.",
            "Aquella madrugada tampoco lo lograría. Le faltaba más de la mitad y la colada parecía estar más caliente con cada sorbo que daba. El afán no le ayudaba, y, con muecas en su cara ante el dolor en la lengua por el quemón del líquido que ni siquiera saboreaba, escuchó a su mamá despedirse y salir por la puerta sin espera.",
            "El pocillo quedaba ahora solo en la mesa. Las perras ya sabían a dónde iba la hija de la ama y, siguiéndola también, subían al peñasco al lado de la casa. Los árboles no se mecían, los zancudos abundaban, la piedra, impávida y helada, sostenía a cuatro seres. Todas lloraban: unas por instinto, otras por rabia."
          ],
          audio: {
            id: "audio-cap-3",
            botonTexto: "¿Aún aullan?",
            titulo: "El llanto en el peñasco y el aullido",
            src: "audio/03_Abuela_Trauma_Aullido.wav"
          }
        },
        {
          id: "p1-cap-4",
          numero: "Capítulo IV",
          parrafos: [
            "«¿Puedo decirle 'papá'? ¿Ese señor sí podría ser mi papá?». Eran algunas de las preguntas que Celia se hacía cuando su mamá le decía que lo llamara así. Llevaban ya unos años conviviendo con él, y durante ese tiempo, se mostraba como un hombre con virtudes pero, así mismo, con defectos: brindaba sostenibilidad en la casa, los sábados hacía mercado y llevaba los enseres que daban a la familia una comodidad mínima, aquello, siempre que no se encontrara con sus amigos.",
            "Los sábados, cuando llegaban las dos de la tarde y 'papá' no había regresado del mercado, Celia empezaba a llorar. Sabía lo que pasaría; le temblaban las piernas, se agachaba y se abrazaba a sí misma. Nela la abrazaba cuando la encontraba llorando.",
            "El último de esos sábados fue el más certero de todos. Mael llegó sobre las cuatro de la tarde. Al ver que Mael se acercaba, Nela quiso ponerse de pie, pero la fuerza no llegó a sus piernas. Apenas si mantenía el conocimiento cuando se fijó en un objeto alargado, delgado y brillante que salía de la cadera de Mael.",
            "Con los ojos hinchados y llorosos, vio a su hija con el leño que habían preparado esa tarde para el fogón en sus manos. Solo un segundo tardó Mael en hacer realidad aquel pensamiento y, con el machete encaminado, apuntó al brazo de Celia. Sin embargo, la viga de madera en la sala se interpuso y evitó que el brazo fuera cercenado.",
            "Celia salió por la puerta mientras gritaba: «¡No se vaya a subir al cuarto que arriba la remata! ¡No se suba!». Corrió hacia el corral de las vacas y pasó la noche helada acurrucada junto a las novillas. Al amanecer, entró furtivamente por la cocina y subió las escaleras hasta hallar a su madre oculta detrás de la cama: «¿Para qué te subiste, mamita?»."
          ]
        },
        /* --- Capítulos V al XIII de la Primera Parte (esquematizados desde Celia.pdf) --- */
        {
          id: "p1-cap-5",
          numero: "Capítulo V",
          enConstruccion: true,
          parrafos: [
            "Con una escoba en mano y el empeño de barrer todo rincón, Celia limpiaba lo mejor que podía la cocina mientras su madre se ocupaba de un sombrero con la caña que había recogido semanas atrás. Tras lo ocurrido el fin de semana anterior, a Nela le era apenas posible moverse, por lo que le pedía a Celia que hiciera algunas labores del hogar. La niña levantaba el polvo mientras Nela, sentada en la mecedora que Felix le había regalado hacía tiempo, se entregaba a la tarea de fabricar un sombrero de caña,  intercalando la mirada entre el portón de la casa y las fibras que hilaba.",
			"En un momento de especial detalle en el sombrero, Nela se concentró en asegurar un nudo de remache para que la costura no se deshiciera en el doblez. Necesitaba que fuera duradero para las jornadas que tendría que hacer una vez se recuperara y saliera a suplir los días que no trabajaría. Fue entonces cuando sintió una punzada en el pecho y sus ojos, apenas recobrando su forma natural, se abrieron de forma escabrosa, había escuchado el candado, que estaba sujeto al portón, sonar. ",
			"Nela temía alzar la vista. Hacía dos días que no había vuelto a ver a Mael, pero al escuchar a la niña mover las ollas, seguramente para barrer debajo de estas, dejó el sombrero en el suelo y se levantó de la silla apoyándose en los descansa-brazos. Cuando estuvo de pie, levantó la mirada encontrando los ojos de Félix, el hermano que llevaba años sin ver.",
			"Algunas voces empezó a escuchar Celia y, guiada por la curiosidad, dejó la escoba y comenzó a deslizarse entre la puerta que separaba la sala de la cocina para saber con quién hablaba mamá. Tras unos instantes, logró ubicarse detrás del clóset donde guardaban los azadones oxidados y trastes de metal que esperaban poder vender una vez fueran suficientes en cantidad para que valiera la pena el desplazamiento desde su casa hasta la recicladora del pueblo. Por lo pronto, aquel clóset servía para guardar los pocos cachivaches de los que podían prescindir y de cortina para evitar que Celia fuera vista.",
			"Al escuchar un poco la conversación, Celia seguía indecisa en su interior, pues no ubicaba de quién era la voz que escuchaba. Sabía que mamá hablaba con alguien, pero no sabía de quién se trataba. El esfuerzo mental se vio interrumpido cuando la otra voz, la que no pertenecía a su madre, hizo un comentario particular.",
			"—La pelaita se sigue escondiendo detrás de los muebles.",
			"Tan pronto escuchó aquello, se fijó en que una parte de su pie derecho estaba demasiado salida de la postura oculta que intentaba mantener. Por reflejo entonces, replegó su pie hacia sí misma, esperando que aquella voz no se hubiese dado cuenta de que le había escuchado y de que sus sospechas se habían confirmado con aquel fugaz movimiento.",
			"—Venga y salude al tío, Celia.",
			"Con aquella voz escurridiza, Celia salió del escondite y se hizo al frente de su madre. Se dejó caer un poco sobre la falda que vestía Nela para sentirse arropada, al mismo tiempo que estiraba la mano derecha en aras de saludar a aquel señor que entendía era el tío. La mano se vio apretada por una lija con forma de extremidad humana: era callosa y representaba un contraste robusto, con cada dedo pareciendo más corpulento que el otro. El apretón cesó y la idea de hacer conversación o responder a las preguntas que le hacía el señor no figuraba dentro de Celia, por lo que Nela la sentó en la mecedora mientras el tío extendía su brazo para acompañar a Nela desde la entrada de la casa hasta la esquina de la sala, donde había un par de sillas que sostenían las hilachas de caña que se estaban secando a la luz del sol. Félix soltó por un momento a la hermana e hizo a un lado las cañas para que se pudieran sentar y seguir conversando.",
			"La niña, que ahora estaba en la sala y podía ver a su madre hablar con un hombre que decía ser un tío, se extrañaba ante tal escena, pues no veía el parecido entre él y mamá o entre él y ella misma. Pero la manera en la que aquel señor hacía de sus ojos una súplica para con su mamá le hacía sentirse sobrecogida. Al parecer, sí era familia y, al parecer, se preocupaba por mamá.",
			"Una hora le tomó a Félix subir a la habitación, ubicar una maleta de la que le había hablado Nela, empacar la ropa, y encontrarse de nuevo en el primer piso de la casa, con costales, aparte de la maleta, hechos a un lado del marco de la puerta. Celia veía con escepticismo lo que ocurría mientras le preguntaba a su madre la razón por la que ese señor estaba empacando sus cosas. -¿Nos vamos, mami?, le decía, pero no obtenía respuesta.",
			"Nela tenía un brazo apoyado en el marco de la ventana, fijándose en la alambrada que dividía su casa del camino que, en pocos minutos, debía tomar con la niña para acomodarse en tierras lejanas al lado de su hermano y su familia. Celia notaba que el rostro de mamá se ponía más triste con cada costal que se acumulaba en la entrada. Vio cómo sus ojos se llenaban de brillo hasta que una estela se discurría por el pómulo derecho de aquella mujer que sostenía su cabeza con la misma dificultad con la que un tallo sostiene la rama débil y resquebrajada que, ante el menor de los vendavales, pasaría a ser madera maltrecha en el piso.",
			"Un pequeño gesto sacó a Nela de su melancolía al sentir una mano pequeña y cálida adherirse a su mentón. Tomó entonces la mano de la niña y la llevó a sus labios para darle un beso delicado. Luego, la estrechó entre sus manos y mejilla con la fuerza que esperaba seguir teniendo una vez emprendiera camino hacia aquel nuevo lugar donde Félix le brindaría cobijo.",
			"Anhelaba no preocuparse más por los panfletos, por las pisadas en las madrugadas cerca de su casa, por los disparos que se escuchaban a lo lejos, por las vacas que aparecían muertas de cuando en cuando, por las redadas que se hacían en el pueblo, por un marido que desconocía los fines de semana, por los dolores que tendría todos los lunes en las mañanas, por una niña sola en medio de todo eso. Anhelaba una vida que esperaba fuera mejor, aunque eso significara dejar atrás todo lo que construyo.",
			"Nela tenía su casa en los linderos del camino real, bordeada por cercos de alambre de púas y troncos secos que, hacía unos años, Félix le había ayudado a poner. La entrada al predio estaba señalada por un portón que en algún tiempo debió ser de un rojo vibrante, mas el sol y la lluvia lo habían convertido en un cobre rugoso que desprendía óxido al tocarlo. Un pequeño sendero conducía del portón a cinco escalones, que, tras subirlos, daba a un roble macizo de corte rectangular servía como puerta.",
			"El interior de la casa era tan discreto como el de cualquier casa de campo de un campesino, con un aire de comodidad que no se daba por los lujos o la calidad de los materiales, sino más bien por la disposición de quienes la habitaban. En una esquina de la casa, una división separaba la sala de la cocina; un espacio rectangular que se iluminaba con un tragaluz dispuesto en el techo al lado del foco de luz. Aquel espacio contaba con dos accesos: el de la sala, dividido por una puerta de mimbre aglomerado, y el del patio, separado por otro amasijo de madera como el de la entrada principal, donde un pequeño pastizal servía de colchón al salto que debía dar la persona que quería salir por allí, pues no había escalera que conectara con el suelo.",
			"El primer piso contaba con aquella única separación de espacios, ya que la sala era cortada por las escaleras hacia el segundo piso. Allí se habían construido dos pequeñas habitaciones: una con vista a la parte posterior de la casa y la otra con vista hacia el frente, donde se podía ver el sendero, la cerca, el camino real y toda la vegetación circundante con una excepción: un prado que se extendía desde el otro lado del camino real hasta la casa contigua. Así, cuando la casualidad se los permitía, Nela saludaba en las tardes a sus vecinos, quienes la veían desde su casa con claridad, pues sus fincas distaban de media hora a pie, pero de solo segundos a la vista.",
			"Celia seguía sin comprender muy bien qué ocurría, pero lo presentía cuando vio a su tío bajar con la mochila que mamá le había hecho, atiborrada de lo que parecían ser sus vestidos. Mientras Félix, que ya no acomodaba las maletas y costales en la entrada de la casa sino al lado del portón, Celia subía a su cuarto y encontrando el cajón de madera, donde solía doblar y guardar la ropa, a medio llenar. De repente, más de la mitad de sus vestidos habían desaparecido, por lo que pudo confirmar que sí iban a dejar aquel lugar.",
			"Celia se quedó pensativa por un momento, mirando por la ventana a la casa de sus vecinos, donde recordó que hacía unos días había olvidado uno de sus juguetes preferidos: una pelota de cuero que solía servir de palo para las perras cuando Celia la pateaba y ellas salían a buscarla. Pensaba en ir a recogerla el siguiente fin de semana, pero ahora tenía que bajar y decirle a mamá que, antes de irse, debían pasar por donde sus vecinos, que no podían dejar la pelota atrás. Con ello en mente, dejó de mirar por la ventana para salir al encuentro de su mamá en el primer piso, pero algo que vio por reflejo le hizo devolver la mirada a aquel techo lejano de cobrizas tonalidades.",
			"Una persona con una camisa de colores, que distinguía muy bien, salía de aquella casa y fijaba su mirada en dirección suya, aquella persona podía ver muy bien cómo Félix amarraba los costales unos a otros, haciendo así una sola carga. Fue entonces cuando aquella camisa empezó a moverse con un ritmo acelerado hacia la salida del cercado de los vecinos.",
			"El andar de Celia escaleras abajo fue ruidoso. Debía contarle a mamá lo que había visto hacía un momento; sin embargo, en el último escalón, cambió de parecer y se encaminó a Félix, el tío que hacía las maletas y amarraba los costales para salir con ella y mamá de aquel lugar.",
			"—Ya viene.",
			"Fue lo único que pudo articular Celia, con el miedo entumeciendo su pequeña garganta.",
			"Félix no preguntó de qué o de quién hablaba. Las pequeñas perlas azules que Celia tenía por ojos, junto con la curvatura de sus cejas, le decían todo lo que necesitaba saber. Terminando de amarrar los costales, se inclinó hacia ella, la tomó de los hombros y la condujo al interior de la casa. La sentó en las piernas de Nela y, sin decir palabra, volvió a ubicarse en el patio frontal. Se apostó sobre el tronco que iniciaba el cercado por el costado derecho de la casa, con la mirada fija en el camino para ver quién aparecia.",
			"Diez minutos transcurrieron desde el momento en el que Celia había visto aquella camisa de colores salir del predio de los vecinos, cuando Mael, que aceleró el paso de tal manera que lo que tomaba treinta minutos en recorrer a un ritmo constante, lo hizo en un tercio de ese tiempo, se asomaba por el camino. Con la camisa mojada y ceñida al cuerpo, un machete y un lazo suspendidos de manera accidentada en la cintura, y unas botas más empantanadas de lo que deberían estar en un camino casi seco, daba clara señal de que había tomado atajos para aminorar el tiempo. Félix, al ver la escena de aquel hombre aproximándose a la entrada, supo que Mael se había enterado de algún modo de la partida de Nela y que venía con afán a interceder en ello.",
			"—¿Y usted qué? ¡Déjeme pasar, esta es mi casa! —decía Mael, que empujaba el portón sin lograr moverlo por el pie de Félix que lo trancaba.",
			"—... usted todavía no sabe quién soy yo pero yo sí sé muy bien quién es usted.",
			"Con esa afirmación, los costales y maletas arrumbadas a un lado de la entrada, y la mirada de Nela desde el interior de la casa que no tenía intenciones de interceder por él, Mael entendió que la situación estaba ya decidida y que poco tenía que hacer allí.",
			"—Mi hermana me contó un par de cosas, señor—continuó Félix—. Y verá cómo es la vida de irónica. Yo estaba en el pueblo por un trabajo que me salió la semana pasada. Lo empecé el jueves, le di seco y parejo para terminarlo rápido y venir a ver a mi hermana; hacía mucho que no la veía. A mí me contrataron para hacer un zaguán en una de esas casas que dan a la calle principal, me dijeron que solo me podía demorar una semana, que la casa la tenía a mi disposición, que ellos no iban a estar en ese tiempo y que no sé qué y si sé más. La cuestión fue que me propuse a terminar el trabajo en menos tiempo, por eso le di duro hasta ayer, lunes, que lo terminé. Entonces, como ya tenía tiempo, me vine a ver como estaba mi hermana. Y vea con lo que me encuentro... dizque un malparido la golpea todos los fines de semana, cuando se emborracha y que el fin de semana pasado casi la mata. Dizque se fue a perseguir a mi sobrinita porque le había pegado para defender a la mamá y que del miedo, la había obligado a dormir en el monte mientras que mi hermana terminaba de recibir otra golpiza en la casa. ¿Usted qué sabe de ese señor, Mael? ¿Qué me puede contar de ese hijueputa?",
			"Mael, quien no era capaz de mirar directamente a Félix, se abría paso en su mente, nublada por la rabia y la indignación, para entender qué pasaba en su casa y con el señor que tenía enfrente, a quien ahora empezaba a verle el parecido con su mujer. «¿Es el hermano?», pensaba. «Claro, este malparido se va a llevar a la hermana».",
			"Mael había crecido con el azadón y el rejo como juguetes desde niño. No tenía nada de particular que lo distinguiera de los muchos otros hombres de campo que habían crecido en las mismas condiciones, pero sabía que su valía estaba en sus momentos de sobriedad y trabajo. Pensaba que al menos eso podía rescatar de sí mismo, que era eso lo que podía mantenerlo cerca de Nela. Y como ocurre siempre con quien es cobarde por naturaleza y busca la sombra que mejor complazca su escondite, Mael cambió su aire alebrestado por uno dócil, casi humillado.",
			"—Vea, señor, yo sé que lo que hice estuvo mal. Yo no debí pegarle a Nela ni perseguir a la niña, pero es que entiéndame: yo no estaba en mis cabales. Yo, cuando no tomo, no les hago daño ni las trato mal; por el contrario, trato de traer acá a la casa el sustento después de trabajar. Pregúntele y verá, ella no me dejará mentir. Es que cuando tomo no sé qué me pasa, que se me olvida quién soy y hago eso que usted ya sabe. Yo sé que no es excusa, pero vea, créame que yo no soy así por lo general, solo es cuando me tomo. Yo quiero mucho a Nela y a la niña y, si yo fuera usted, estaría haciendo lo mismo, empacando para llevarlas lejos de un tipo como yo, pero le juro que es por el trago nada más. Vea, yo puedo dejar el trago y estar siempre calmado, tranquilo, como soy casi todos los días. Son mis amigos, los del pueblo, los que me incitan a tomar, pero ya para la próxima que los vea les digo que no. Entiéndame, señor, déjeme entrar y en la casa hablamos los tres.",
			"A Félix, el pequeño discurso no lo había conmovido. Sabía muy bien cómo eran los mañosos como él: renuentes a aceptar su propia miseria. Pero había un detalle: lo que le había contado Nela, apenas llegó a la casa, era algo parecido a lo que decía Mael. El licor era el único dueño de su temperamento, pues el resto del tiempo se comportaba como un hombre decente. Proveía bien o mal a las necesidades de la casa y en conjunto habían sostenido su hogar los últimos tres años, incluso llegó a consentir la idea de que Celia le dijera 'papá'. ",
			"Con el pequeño monólogo de Mael aún resonando en su mente, Félix contemplaba ahora la fisonomía del hombre que tenía enfrente. Su contextura era gruesa, tanto como la de él. Tenía los brazos con músculos y tendones definidos. Se paraba erguido y se notaban los callos en los nudillos de sus manos. No era muy alto, pero lo compensaba con las botas de caucho que tendrían unos cuantos centímetros de base. Su rostro hablaba de unos treinta años, aun cuando Nela le había mencionado que era mayor que ella, que tenía cuarenta y cinco.",
			"Mientras detallaba la contextura de Mael, su mente se encontraba en paralelo hablándose a sí misma de algo que había consentido hacer tan pronto aceptó el trabajo del zaguán. En casa de Félix, él y su mujer habían arreglado dividirse la tierra que el gobierno les había dado, hacía solo unas semanas, en tres partes. Félix se quedaría con doscientas cincuenta hectáreas, su hijo mayor tendría ciento veinte y al menor le tocarían las otras ciento veinte. El trabajo del zaguán era para hacer plata extra, con la cual esperaba comprar el alambre para los cercos y los portones de las entradas que usarían los hijos en sus parcelas. Ese era el último gesto que tenía pensado tener con ellos antes de soltarles las tierras.",
			"Pero había otro detalle. Antes de que el gobierno accediera a la solicitud de terreno, Félix sólo manejaba una finca de cincuenta hectáreas. La diferencia entre lo que había que hacer antes y lo que había que hacer ahora era bastante. En sus planes figuraban unos cuantos cultivos y el manejo de ganado como empleo, pero las manos no sobraban. Antes, él con los hijos se las arreglaban de manera suelta con las cincuenta hectáreas; ahora la diferencia era tal que, con aquel trabajo en el pueblo, pretendía encontrar también a alguien que pudiera ayudarle a trabajar en la finca. Veía a Mael como un candidato para ello. Se indignaba consigo mismo al pensar en ello, pues era a su hermana y sobrina a quienes había maltratado, pero la conveniencia de aquella situación podía tener un provecho si él se aseguraba de que Mael no volviera a hacer lo que había hecho.",
			"Felix continuaba pensativo, dudaba; su propia idea era cruel, traicionaba a su hermana. Consideraba varios puntos de vista a la vez: la sobrina asustada, la hermana herida, una familia que no tenía cara de serlo y por último el hecho de que la zona pronto estaría en manos de la guerrilla.",
			"Camino a la finca de Nela, Felix notó las humarolas en las montañas próximas al pueblo, los panfletos pegados en los postes y la guardia baja de las perras, que estarían ya acostumbradas a los extraños. Sabía de eso por su hermana. Cuando llegó, ella le había contado de las caminatas en las noches, de cómo las perras cada vez ladraban menos y de los restos de huesos o carne que encontraba en los cercos.",
			"Así era como trabajaba la guerrilla cuando planeaba asaltar una casa: acostumbraban a los animales a no tenerles miedo, les llevaban comida mientras hacían ruido al pasar para que los que estuvieran adentro supieran de su presencia. Así, cuando la noche del asalto llegaba, cambiaban los roles: pisadas furtivas y el silencio del monte resguardaban a los hombres que, entrando sin alarma ni ruido, disparaban a los maridos en sus camas para luego tomar a la mujer y violarla frente a los hijos antes de matarla, por último se llevaban a los niños, reclutas nuevos, vacíos.",
			"Esta última idea era lo que contrariaba el interior de Félix. Deseaba apartar a Nela de aquel hombre y de esa situación, pero, por cómo estaban las cosas, consideraba que sería prudente contar con la fuerza y presencia de más hombres adultos en su propia casa. Podría vivir lejos de esas montañas, pero no había lugar en el campo que pudiera estar del todo apartado para evitar la influencia de la guerrilla. Si se aseguraba de mantener vigilado a Mael, cuidaría de su hermana y su sobrina mientras obtenía un trabajador más para su finca.",
			"—Espéreme acá.",
			"Sin esperar respuesta, Félix se dio la vuelta, caminó y entró a la casa para pararse frente a Nela. Desde la cerca, Mael apenas si entendía la escena: su mujer estaba escuchando a aquel sujeto de manera atenta y sumisa; la niña se había asomado a la puerta, se escondía pero mantenía una parte de su cara a la vista, fijaba toda su atención en él, se aseguraba de que no se moviera sin que ella se diera cuenta.",
			"La conversación había terminado. Félix volvió al portón al mismo tiempo que Celia se quedaba en la puerta de la casa, viendo de reojo a mamá mientras trataba de entender lo que el tío y Mael discutían. No lograba escucharles muy bien, pero comprendió que no se apartarían de él cuando su propio tío abrió el portón y dejó entrar a Mael.",
			"Las piernas 	de Celia se doblaron por la debilidad. Aquel señor se acercaba de nuevo. Buscó apoyarse en el marco de la puerta para ponerse de pie, pero fue solo escuchar el chirrido del primer escalón de madera y sus manos empezaron a temblar. Los ojos se le hacían pequeños del calor que subía desde sus pómulos, y las lágrimas no hacían ruido: solo se unían a la orina que se le escapaba sin permiso.",
          ]          
        },
        {
          id: "p1-cap-6",
          numero: "Capítulo VI",
          enConstruccion: true,
          parrafos: [
            "La vida en Guabio era muy distinta a como lo era en Tumbó. Celia notaba los cambios en lo exterior: las vigas de pino y no de roble de la casa, el color metálico del techo y el camino empedrado del frente."
          ],
          notaBorrador: "Capítulo VI de tu manuscrito (págs. 31–37): los años en Guabio, el café sin azúcar con Nela desgranando cacao y el regreso violento de Mael."
        },
        {
          id: "p1-cap-8",
          numero: "Capítulo VIII",
          enConstruccion: true,
          parrafos: [
            "Cuarenta y dos años tenía Foglia cuando recibió en sus tierras a Nela y su familia. Notó entre los tres integrantes a la niña, la misma que no veía desde que era una bebé recién nacida."
          ],
          notaBorrador: "Capítulo VIII de tu manuscrito (págs. 37–44): la vigilancia de la tía Foglia, el cortejo de Donato y el embarazo de Celia."
        },
        {
          id: "p1-cap-9",
          numero: "Capítulo IX",
          enConstruccion: true,
          parrafos: [
            "Así fue como las dos mujeres, empecinadas en sus propias opiniones, trajeron a Milar al mundo. Nela sostenía la cabeza de la niña con el orgullo y la dignidad de mantener a su nieta con vida."
          ],
          notaBorrador: "Capítulo IX de tu manuscrito (págs. 44–45): el nacimiento de Milar con sábanas colgadas a las vigas del techo."
        },
        {
          id: "p1-cap-10",
          numero: "Capítulo X",
          enConstruccion: true,
          parrafos: [
            "Al sexto año de haber conocido con sus ojos trigueños la vida en Guabio, Milar se complacía al jugar en la austeridad de usar cualquier objeto parecido a un juguete. En el puesto de arepas de la plaza, Celia soñaba con estudiar arquitectura cuando apareció Vila con un anillo de esmeralda."
          ],
          notaBorrador: "Capítulo X de tu manuscrito (págs. 45–49): el puesto de arepas, el sueño de la universidad y la promesa de Vila."
        },
        {
          id: "p1-cap-11",
          numero: "Capítulo XI",
          enConstruccion: true,
          parrafos: [
            "El decrépito aluminio de una sombrilla gastada hacía un esfuerzo apenas suficiente para separar la lluvia del cuerpo de Celia mientras regresaba a casa pensando en el Bachillerato por Radio y el valor de la esmeralda."
          ],
          notaBorrador: "Capítulo XI de tu manuscrito (págs. 49–53)."
        },
        {
          id: "p1-cap-12",
          numero: "Capítulo XII",
          enConstruccion: true,
          parrafos: [
            "Con jirones de ropa por prendas, Vila avanzaba cabizbajo hasta encontrar a Celia en la prendería de don Castaño. En la cocina de La Dorada, décadas después, Celia apretó las manos de Emma antes de confesarle cómo aceptó ir a conocer aquellas tierras."
          ],
          notaBorrador: "Capítulo XII de tu manuscrito (págs. 53–58)."
        },
        {
          id: "p1-cap-13",
          numero: "Capítulo XIII",
          enConstruccion: true,
          parrafos: [
            "«La niña no se me la lleva». En el marco de la puerta de guadua y pita, Nela impidió la salida de Milar mientras Celia partía en mula bajo la lluvia dejando atrás toda su vida."
          ],
          notaBorrador: "Capítulo XIII de tu manuscrito (págs. 58–61): cierre de la Primera Parte."
        }
      ]
    },

    /* ======================================================================
       SEGUNDA PARTE (Capítulos I al X según tu manuscrito)
       ====================================================================== */
    {
      id: "parte-2",
      menuLabel: "Parte II",
      eyebrow: "SEGUNDA PARTE",
      titulo: "El bohío, El Naranjal y el río Magdalena",
      descripcion: "La colonización en Guayabal, la resistencia frente a la guerrilla en el Caguán y la llegada a La Dorada.",
      capitulos: [
        {
          id: "p2-cap-1",
          numero: "Capítulo I",
          enConstruccion: true,
          parrafos: [
            "«Ven, abuela, vamos a acostarnos. Yo creo que por hoy es suficiente». Sin embargo, como si de voluntad y no de cera se alimentara aquella débil llama en la cocina, la vela recuperó su firmeza y Celia retomó su relato sobre Guayabal y el bohío de bejuco y palmas en El Ramal."
          ],
          notaBorrador: "Segunda Parte, Cap. I de tu manuscrito (págs. 62–64)."
        },
        {
          id: "p2-cap-2",
          numero: "Capítulo II",
          enConstruccion: true,
          parrafos: [
            "Ana recibió a la pareja en su casa del monte para el nacimiento de Roberto. En la soledad del bohío, Celia velaba el sueño del niño frente a las noches de tigrillos y el susto en el arroyo."
          ],
          notaBorrador: "Segunda Parte, Cap. II de tu manuscrito (págs. 65–68)."
        },
        {
          id: "p2-cap-3",
          numero: "Capítulo III",
          enConstruccion: true,
          parrafos: [
            "El conflicto de Vila con los cinco hermanos por los linderos corridos y la advertencia de Ana obligaron a vender las tierras de Guayabal para salvar a la familia."
          ],
          notaBorrador: "Segunda Parte, Cap. III de tu manuscrito (págs. 68–71)."
        },
        {
          id: "p2-cap-4",
          numero: "Capítulo IV",
          enConstruccion: true,
          parrafos: [
            "Nueve años llevaban en El Naranjal. Roberto y Mirela crecían entre el ordeño, la recolección de flores de caléndula y los largos viajes a pie hacia la escuela del pueblo."
          ],
          notaBorrador: "Segunda Parte, Cap. IV de tu manuscrito (págs. 71–75)."
        },
        {
          id: "p2-cap-5",
          numero: "Capítulo V",
          enConstruccion: true,
          parrafos: [
            "El panfleto en el poste del pueblo y la incursión armada en El Naranjal: mientras Vila huía por el monte, Celia cubrió con su cuerpo a Roberto frente al disparo de la cinco milímetros."
          ],
          notaBorrador: "Segunda Parte, Cap. V de tu manuscrito (págs. 75–81)."
        },
        {
          id: "p2-cap-6",
          numero: "Capítulo VI",
          enConstruccion: true,
          parrafos: [
            "Tras el nacimiento de Gilber, Celia confrontó a Vila con una determinación inquebrantable: «Si tanto le preocupa su hijueputa finca, pues quédesela, pero a mis niños no los va a exponer»."
          ],
          notaBorrador: "Segunda Parte, Cap. VI de tu manuscrito (págs. 82–84)."
        },
        {
          id: "p2-cap-7",
          numero: "Capítulo VII",
          enConstruccion: true,
          parrafos: [
            "Cándida y con brisa fresca: así fue la última mañana de ordeño junto a Roberto, evocando el recuerdo de don Tobías y el caballo gris Leopoldo."
          ],
          notaBorrador: "Segunda Parte, Cap. VII de tu manuscrito (págs. 85–87)."
        },
        {
          id: "p2-cap-8",
          numero: "Capítulo VIII",
          enConstruccion: true,
          parrafos: [
            "Los gallos cantaban en La Dorada mientras Celia narraba a Emma el éxodo por el río Caguán hacia Florencia, con Gilber amarrado al pecho y el anillo guardado como bitácora de exilio."
          ],
          notaBorrador: "Segunda Parte, Cap. VIII de tu manuscrito (págs. 87–89)."
        },
        {
          id: "p2-cap-9",
          numero: "Capítulo IX",
          enConstruccion: true,
          parrafos: [
            "La Dorada: ese era el nombre del pueblo al que se habían mudado, junto al caudal arremolinado del río Magdalena y la calle de las antenas emisoras."
          ],
          notaBorrador: "Segunda Parte, Cap. IX de tu manuscrito (págs. 89–90)."
        },
        {
          id: "p2-cap-10",
          numero: "Capítulo X",
          enConstruccion: true,
          parrafos: [
            "En La Dorada, Roberto cumplió dieciocho años trabajando en las tejas de Palma Real antes de abrir su propio camino, mientras Mirela estudiaba en el colegio Virgilio Barco."
          ],
          notaBorrador: "Capítulo en proceso de escritura en tu manuscrito (pág. 93: vida estudiantil de Mirela y su partida inesperada de casa)."
        }
      ]
    },

    /* ======================================================================
       TERCERA PARTE (En proceso de escritura — Esquema listo para ampliar)
       ====================================================================== */
    {
      id: "parte-3",
      menuLabel: "Parte III",
      eyebrow: "TERCERA PARTE",
      titulo: "La casa de los transmisores y el reencuentro",
      descripcion: "La partida de Vila, la defensa del hogar junto a Gilber y el regreso de Mirela y Roberto.",
      capitulos: [
        {
          id: "p3-cap-1",
          numero: "Capítulo I",
          enConstruccion: true,
          parrafos: [
            "Esta tercera parte recogerá el desenlace de Vila tras despilfarrar el dinero y marcharse con otra persona, dejando a Celia sola al frente de la casa junto al pequeño Gilber."
          ],
          notaBorrador: "Sección preparada en data.js según tu esquema (pág. 94): el nuevo pretendiente que intenta convencer a Celia de vender la casa, y el regreso de Mirela y Roberto para encararla y proteger el hogar familiar."
        }
      ]
    }
  ],

  /* ========================================================================
     CARTOGRAFÍA: Coordenadas reales sobre el SVG de Colombia (viewBox 500x620)
     ======================================================================== */
  /* ========================================================================
     CARTOGRAFÍA: Coordenadas calibradas dentro de imagenes/mapa_col.png (500x500)
     1. Prado -> 2. Guabio / Las Brisas -> 3. San Vicente del Caguán -> 4. La Dorada
     ======================================================================== */
  lugaresMapa: [
    {
      id: "prado",
      nombre: "Prado",
      region: "TOLIMA",
      epoca: "Infancia",
      x: 202,
      y: 261,
      descripcion:
        "En las montañas campesinas donde Nela trabajaba la tierra desde las tres de la mañana, la pequeña Hercilia aguardaba junto al peñasco y las perras guardianas."
    },
    {
      id: "guabio",
      nombre: "Finca 'Las Brisas'",
      region: "CAQUETÁ",
      epoca: "Juventud",
      x: 208,
      y: 286,
      descripcion:
        "La parcela del tío Félix donde Celia vendió arepas en la plaza, soñó con estudiar arquitectura y partio a afrontar la realidad de su porvenir"
    },
    {
      id: "caguan",
      nombre: "Finca 'El Naranjal'",
      region: "CAQUETÁ",
      epoca: "Adultez",
      x: 216,
      y: 304,
      descripcion:
        "Desde el bohío de palma en Las brisas hasta la finca El Naranjal, donde Celia levantó a Roberto, Mirela y Gilber frente al acoso armado antes de emprender el éxodo por el río Caguán."
    },
    {
      id: "la-dorada",
      nombre: "La Dorada",
      region: "CALDAS",
      epoca: "Adultez - Vejez",
      x: 209,
      y: 219,
      descripcion:
        "En la calle de los transmisores, a orillas del río Magdalena, Celia reconstruyó el nido familiar y compartió con su nieta Emma las memorias que dieron vida a esta novela."
    }
  ]
};